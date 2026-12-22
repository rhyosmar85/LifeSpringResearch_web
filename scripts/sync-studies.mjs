// Pulls every trial that lists this company as a site from ClinicalTrials.gov.
// Exits non-zero on any failure, so a scheduled deploy stops and GitHub alerts the owner
// instead of publishing a stale or empty list.
import { readFile, writeFile } from 'node:fs/promises';

const API = 'https://clinicaltrials.gov/api/v2/studies';
const NAMES = ['"Life Spring Research"', '"LifeSpring Research"'];
const OUT = new URL('../src/data/studies.json', import.meta.url);
const REVIEWS = new URL('../src/data/study-copy.json', import.meta.url);

const isOurs = (l) =>
  /life\s*spring\s*research/i.test(l.facility ?? '') && l.city === 'Miami' && l.state === 'Florida';

const found = new Map();
for (const name of NAMES) {
  let pageToken;
  do {
    const url = new URL(API);
    url.searchParams.set('query.locn', name);
    url.searchParams.set('pageSize', '100');
    if (pageToken) url.searchParams.set('pageToken', pageToken);
    const res = await fetch(url, { signal: AbortSignal.timeout(30_000) });
    if (!res.ok) throw new Error(`ClinicalTrials.gov answered ${res.status} for ${name}`);
    const body = await res.json();
    for (const { protocolSection: p } of body.studies) {
      const site = p.contactsLocationsModule?.locations?.find(isOurs);
      if (!site) continue;
      const overall = p.statusModule.overallStatus;
      found.set(p.identificationModule.nctId, {
        nct: p.identificationModule.nctId,
        title: p.identificationModule.briefTitle,
        sponsor: p.sponsorCollaboratorsModule.leadSponsor.name,
        phases: p.designModule?.phases ?? [],
        conditions: p.conditionsModule?.conditions ?? [],
        overallStatus: overall,
        // A site can close before the whole trial does, so the site's own status wins.
        siteStatus: site.status ?? overall,
        minimumAge: p.eligibilityModule?.minimumAge ?? null,
        start: p.statusModule.startDateStruct?.date ?? null,
        updated: p.statusModule.lastUpdatePostDateStruct?.date ?? null,
      });
    }
    pageToken = body.nextPageToken;
  } while (pageToken);
}

if (found.size === 0) throw new Error('No studies returned. Refusing to overwrite the list.');

const studies = [...found.values()].sort((a, b) => (b.start ?? '').localeCompare(a.start ?? ''));
await writeFile(OUT, JSON.stringify(studies, null, 2) + '\n');

const copy = JSON.parse(await readFile(REVIEWS, 'utf8'));
const waiting = studies.filter(
  (s) => ['RECRUITING', 'NOT_YET_RECRUITING'].includes(s.siteStatus) && !copy[s.nct]?.reviewed,
);
console.log(`${studies.length} studies saved.`);
for (const s of waiting) console.log(`::warning::${s.nct} is open but not reviewed, so it stays hidden: ${s.title}`);

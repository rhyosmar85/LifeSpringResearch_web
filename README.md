# LifeSpring Research website

Bilingual (English / Spanish) static site built with Astro, hosted on GitHub Pages.

```bash
npm ci
npm run dev          # local server
npm run sync         # refresh studies from ClinicalTrials.gov
npm run check        # type check
npm run build        # preview build: blocks search engines
npm run build:production
```

Behind an HTTP proxy, run the sync with `NODE_USE_ENV_PROXY=1`.

## Hosting

One-time setup: repository **Settings > Pages > Source: GitHub Actions**. Every push to `main` and a daily
schedule then sync the studies and publish. For the company domain, add it under **Settings > Pages >
Custom domain**, point DNS to GitHub, turn on **Enforce HTTPS** and run the workflow again.

GitHub Pages cannot send custom response headers. The content security policy is a `<meta>` tag, which
cannot block framing, and old Wix addresses redirect with a meta refresh instead of a 301.

## Where to edit

| What | File |
|---|---|
| Page text | `src/i18n/en.ts`, `src/i18n/es.ts` |
| Phone, address, social links | `src/data/site.ts` |
| Plain-language study text | `src/data/study-copy.json` |
| Team | `src/data/people.ts` and `people` in both language files |

The type checker fails if Spanish is missing a key that English has.

## Publishing a study

Entries keyed by an NCT number follow ClinicalTrials.gov. Any other key (such as `asthma`) is a study you manage
by hand: it stays listed until you delete `"enrolling": true`.

An open study is shown in production only when `src/data/study-copy.json` has an entry for it with
`"reviewed": true`. Set that after the sponsor or IRB has approved the wording. A study leaves the
site at the next daily sync once ClinicalTrials.gov marks it closed. The registry can lag, so remove
the entry by hand if you close enrollment first.

## Before launch

- [ ] Approve study wording and set `reviewed` to `true`
- [ ] Legal review of the privacy notice
- [ ] Confirm phone numbers, hours, team names and titles, and the FAQ answers
- [ ] Native Spanish review
- [ ] Confirm each person agrees to their photo being in the new site and repository
- [ ] Set the repository variable `SITE_STAGE=production`
- [ ] Switch DNS without changing the email (MX) records, then submit the sitemap in Search Console

GitHub disables scheduled workflows in a public repository after 60 days without activity.
Check the Actions tab, or commit the synced data on a schedule.

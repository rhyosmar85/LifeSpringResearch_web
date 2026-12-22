import raw from './studies.json';
import copy from './study-copy.json';

/** Preview builds show unreviewed content with a draft label and block indexing. */
export const isPreview = process.env.SITE_STAGE !== 'production';

export const company = {
  name: 'LifeSpring Research Foundation',
  short: 'LifeSpring Research',
  street: '432 SW 8th Ave',
  city: 'Miami',
  region: 'FL',
  zip: '33130',
  phone: '+17864093785',
  phoneLabel: '(786) 409-3785',
  whatsapp: '15613826713',
  whatsappLabel: '(561) 382-6713',
  email: 'info@lifespringresearch.com',
  map: 'https://maps.app.goo.gl/4ZG7voBGVH7SVCGCA',
  facebook: 'https://www.facebook.com/LifeSpringUS',
  instagram: 'https://www.instagram.com/lifespringr',
};

export type Lang = 'en' | 'es';
export type Area = 'metabolic' | 'heart' | 'kidney' | 'other';

const areas: Record<string, Area> = {
  NCT07861100: 'heart', NCT07797335: 'metabolic', NCT07076199: 'metabolic', NCT06131372: 'kidney',
  NCT05669755: 'heart', NCT05643573: 'heart', NCT05261139: 'other', NCT05130268: 'heart',
  NCT05021835: 'heart', NCT04828161: 'other', NCT04435626: 'heart', NCT03819153: 'kidney',
  NCT03760068: 'metabolic', NCT03547583: 'heart', NCT02019264: 'heart', NCT00346216: 'other',
};

interface StudyText { name: string; purpose: string; who: string[]; seoTitle: string; seoDescription: string }
interface StudyCopy { reviewed: boolean; slug: string; slugEs: string; en: StudyText; es: StudyText }
const copies = copy as Record<string, StudyCopy>;

export const trials = raw.map((t) => ({ ...t, area: areas[t.nct] ?? ('other' as Area) }));

/** Open studies with plain-language copy. Unreviewed ones never reach a production build. */
export const openStudies = trials
  .filter((t) => ['RECRUITING', 'NOT_YET_RECRUITING'].includes(t.siteStatus) && copies[t.nct])
  .map((t) => ({ ...t, ...copies[t.nct], recruiting: t.siteStatus === 'RECRUITING' }))
  .filter((t) => t.reviewed || isPreview)
  .sort((a, b) => Number(b.recruiting) - Number(a.recruiting));

export type OpenStudy = (typeof openStudies)[number];

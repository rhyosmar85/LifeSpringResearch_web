import type { Lang } from '../data/site';
import { openStudies } from '../data/site';

/** Project sites live in a subfolder (/repo-name/). Route paths stay base-free; add it when linking. */
export const withBase = (path: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + path;

export const pages = {
  home: { en: '/', es: '/es/' },
  studies: { en: '/studies/', es: '/es/estudios/' },
  immigration: { en: '/immigration-exam/', es: '/es/examen-inmigracion/' },
  sponsors: { en: '/sponsors/', es: '/es/patrocinadores/' },
  team: { en: '/team/', es: '/es/equipo/' },
  faq: { en: '/faq/', es: '/es/faq/' },
  contact: { en: '/contact/', es: '/es/contacto/' },
  privacy: { en: '/privacy/', es: '/es/privacidad/' },
} as const;

export type PageKey = keyof typeof pages;
export const href = (key: PageKey, lang: Lang) => withBase(pages[key][lang]);

export const studyPaths = (s: { slug: string; slugEs: string }) => ({
  en: `${pages.studies.en}${s.slug}/`,
  es: `${pages.studies.es}${s.slugEs}/`,
});

export const allRoutes = () => {
  const langs: Lang[] = ['en', 'es'];
  const base = (Object.keys(pages) as PageKey[]).flatMap((key) =>
    langs.map((lang) => ({ key: key as PageKey | 'study', lang, paths: { ...pages[key] } as Record<Lang, string>, nct: '' })),
  );
  const studies = openStudies.flatMap((s) =>
    langs.map((lang) => ({ key: 'study' as const, lang, paths: studyPaths(s) as Record<Lang, string>, nct: s.nct })),
  );
  return [...base, ...studies];
};

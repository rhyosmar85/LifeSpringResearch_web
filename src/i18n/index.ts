import type { Lang } from '../data/site';
import { company } from '../data/site';
import { en, type Copy } from './en';
import { es } from './es';

export const copy: Record<Lang, Copy> = { en, es };
export const whatsapp = (text: string) => `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(text)}`;
export const mailto = (subject: string, body = '') =>
  `mailto:${company.email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ''}`;
export const phase = (phases: string[]) => phases.map((p) => p.replace(/\D/g, '')).filter(Boolean).join('/') || 'N/A';
/** The registry gives "45 Years"; pages need the number alone. */
export const years = (age: string | null) => (age && /year/i.test(age) ? age.replace(/\D/g, '') : null);

import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The deploy workflow passes the address GitHub Pages reports, so a custom domain needs no code change.
const base = (process.env.BASE_PATH || '').replace(/\/$/, '');

// Addresses used by the previous Wix site.
const moved = {
  '/services-1': '/', '/about-1': '/team/', '/general-1': '/studies/', '/general-clean': '/immigration-exam/',
  '/patient-information': '/contact/', '/es/services-1': '/es/', '/es/about-1': '/es/equipo/',
  '/es/general-1': '/es/estudios/', '/es/general-clean': '/es/examen-inmigracion/', '/es/patient-information': '/es/contacto/',
};

export default defineConfig({
  site: process.env.SITE_URL || 'https://www.lifespringresearch.com',
  base: base || '/',
  trailingSlash: 'always',
  redirects: Object.fromEntries(Object.entries(moved).map(([from, to]) => [from, base + to])),
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  // Scripts stay external so the Content-Security-Policy can forbid inline JavaScript.
  vite: { build: { assetsInlineLimit: 0 } },
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
});

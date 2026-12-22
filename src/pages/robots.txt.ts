import type { APIRoute } from 'astro';
// Preview pages carry a noindex tag. Crawlers must be able to fetch a page to see that tag.
export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap-index.xml', site)}\n`);

// Regenerates the social share images. Needs Playwright: node scripts/make-images.mjs
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const root = new URL('..', import.meta.url);
const read = (p) => readFile(new URL(p, root));
const font = (await read('node_modules/@fontsource-variable/red-hat-display/files/red-hat-display-latin-wght-normal.woff2')).toString('base64');
const mark = (await read('public/brand/mark.png')).toString('base64');
const art = (await read('src/components/SpringArt.astro')).toString().match(/<svg[\s\S]*<\/svg>/)[0].replace('class="art"', 'style="position:absolute;right:-30px;top:30px;width:620px;height:620px;overflow:visible"');
const base = `<style>@font-face{font-family:R;src:url(data:font/woff2;base64,${font})}body{margin:0;font-family:R;background:#05343b;color:#fff;overflow:hidden}</style>`;
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const [lang, title, sub] of [['en', 'Clinical trials and immigration medical exams in Miami', 'LifeSpring Research'], ['es', 'Estudios clínicos y exámenes de inmigración en Miami', 'LifeSpring Research']]) {
  await page.setContent(`${base}${art}<div style="position:absolute;left:72px;top:64px;width:640px"><div style="display:flex;align-items:center;gap:18px;font-size:32px;font-weight:700;color:#04d6d5"><img src="data:image/png;base64,${mark}" style="width:80px;height:80px;border-radius:16px">${sub}</div><div style="font-size:66px;line-height:1.08;font-weight:800;margin-top:28px">${title}</div></div><div style="position:absolute;left:72px;bottom:56px;font-size:28px;font-weight:600">432 SW 8th Ave  ·  (786) 409-3785</div>`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: new URL(`public/og-${lang}.png`, root).pathname });
}
await browser.close();

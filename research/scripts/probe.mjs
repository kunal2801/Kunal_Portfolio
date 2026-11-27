// Quick probe: does the site load under automation, what libraries/fonts/pages does it use?
// Usage: node scripts/probe.mjs <slug> <url>
import { chromium } from 'playwright';
import fs from 'node:fs/promises';
import path from 'node:path';

const [slug, url] = process.argv.slice(2);
const outDir = path.resolve(slug);
await fs.mkdir(outDir, { recursive: true });

const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, userAgent: UA });
const page = await ctx.newPage();

const requests = [];
page.on('response', (r) => {
  requests.push({ url: r.url(), status: r.status(), type: r.request().resourceType(), ct: r.headers()['content-type'] || '' });
});
const consoleMsgs = [];
page.on('console', (m) => consoleMsgs.push(`${m.type()}: ${m.text()}`.slice(0, 300)));

const t0 = Date.now();
const resp = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
await page.waitForTimeout(4000);
const loadMs = Date.now() - t0;

const info = await page.evaluate(() => {
  const globals = {};
  const names = [
    'gsap', 'ScrollTrigger', 'TweenMax', 'TimelineMax', 'Lenis', 'lenis', 'LocomotiveScroll', 'barba', 'Barba',
    'THREE', 'OGL', 'PIXI', 'Swiper', 'lottie', 'bodymovin', 'Webflow', 'Splitting', 'SplitType', 'SplitText',
    'Framer', '__NEXT_DATA__', '__NUXT__', 'next', 'Vue', 'React', '__REACT_DEVTOOLS_GLOBAL_HOOK__', 'Alpine',
    'Highway', 'Taxi', 'Swup', 'jQuery', '$', 'Motion', 'anime', 'ScrollSmoother', 'Flip', 'CustomEase',
    '__SVELTEKIT', '__sveltekit', '__ASTRO__', 'Astro', 'Shopify', 'wp', 'Kirby', '_N_E', 'webpackChunk_N_E',
  ];
  for (const n of names) if (typeof window[n] !== 'undefined') globals[n] = typeof window[n];
  if (window.gsap) globals.gsapVersion = window.gsap.version;
  const scripts = [...document.scripts].map((s) => s.src || `[inline ${s.textContent.length} chars]`);
  const styles = [...document.querySelectorAll('link[rel=stylesheet]')].map((l) => l.href);
  const fontsLoaded = [...document.fonts].map((f) => `${f.family} ${f.weight} ${f.style} ${f.status}`);
  const links = [...document.querySelectorAll('a[href]')].map((a) => ({ href: a.href, text: a.innerText.trim().slice(0, 60) }));
  const meta = [...document.querySelectorAll('meta')].map((m) => `${m.name || m.getAttribute('property') || m.httpEquiv}=${(m.content || '').slice(0, 120)}`);
  const htmlAttrs = [...document.documentElement.attributes].map((a) => `${a.name}=${a.value}`);
  const bodyAttrs = [...document.body.attributes].map((a) => `${a.name}=${a.value.slice(0, 200)}`);
  const dataAttrs = new Set();
  document.querySelectorAll('*').forEach((el) => {
    for (const a of el.attributes) if (a.name.startsWith('data-')) dataAttrs.add(a.name);
  });
  return {
    title: document.title,
    docHeight: document.documentElement.scrollHeight,
    bodyHeight: document.body.scrollHeight,
    globals, scripts, styles, fontsLoaded, links, meta, htmlAttrs, bodyAttrs,
    dataAttrs: [...dataAttrs].slice(0, 200),
    canvasCount: document.querySelectorAll('canvas').length,
    videoCount: document.querySelectorAll('video').length,
    imgCount: document.querySelectorAll('img').length,
    svgCount: document.querySelectorAll('svg').length,
    generator: document.querySelector('meta[name=generator]')?.content || null,
  };
});

await page.screenshot({ path: path.join(outDir, 'probe-1440.png') });
await fs.writeFile(
  path.join(outDir, 'probe.json'),
  JSON.stringify({ url, finalUrl: page.url(), status: resp?.status(), loadMs, info, consoleMsgs, requests }, null, 2),
);
console.log(JSON.stringify({ slug, status: resp?.status(), finalUrl: page.url(), loadMs, title: info.title, docHeight: info.docHeight, globals: info.globals, generator: info.generator, canvas: info.canvasCount, video: info.videoCount, img: info.imgCount, requests: requests.length }, null, 1));
await browser.close();

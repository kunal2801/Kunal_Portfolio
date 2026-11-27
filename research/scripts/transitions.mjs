// Reads exact timing of page transitions / preloaders via document.getAnimations()
// (CSS animations, CSS transitions, WAAPI, view-transition pseudo-elements) plus the
// motion recorder for JS-driven tweens. Frame-rate independent.
// Usage: node scripts/transitions.mjs <slug> <url> <projectLinkSelector> [preloaderSelector]
import { launch, newContext, VIEWPORTS, declineCookies, fsP as fs, pathP as path } from './lib.mjs';

const [slug, url, projectSel, preSel = ''] = process.argv.slice(2);
const recorder = await fs.readFile(path.resolve('scripts', 'motion-recorder.js'), 'utf8');
const poller = `(() => {
  const seen = new Map();
  window.__anims = seen;
  const t0 = performance.now();
  const poll = () => {
    for (const a of document.getAnimations()) {
      const e = a.effect;
      const timing = e?.getComputedTiming?.() || {};
      const tgt = e?.target;
      const key = (a.animationName || a.transitionProperty || a.id || 'waapi') + '|' + (e?.pseudoElement || '') + '|' + (tgt?.className?.toString?.().slice(0, 40) || tgt?.tagName || '');
      if (!seen.has(key)) seen.set(key, {
        kind: a.constructor.name, name: a.animationName || a.transitionProperty || a.id || '', pseudo: e?.pseudoElement || '',
        target: tgt ? (tgt.tagName + (tgt.id ? '#' + tgt.id : '') + (typeof tgt.className === 'string' ? '.' + tgt.className.trim().split(/\\s+/).slice(0, 3).join('.') : '')) : '',
        duration: timing.duration, delay: timing.delay, easing: e?.getTiming?.().easing, firstSeen: Math.round(performance.now() - t0),
        keyframes: (() => { try { return JSON.stringify(e.getKeyframes().map(k => { const o = {...k}; delete o.computedOffset; return o; })).slice(0, 300); } catch { return ''; } })(),
      });
    }
    requestAnimationFrame(poll);
  };
  requestAnimationFrame(poll);
})();`;

const browser = await launch();
const out = {};

// 1. Preloader / intro timing on a first visit
{
  const ctx = await newContext(browser, VIEWPORTS[0]);
  await ctx.addInitScript({ content: recorder });
  await ctx.addInitScript({ content: `document.addEventListener('DOMContentLoaded', () => { ${poller} })` });
  if (preSel) await ctx.addInitScript({ content: `(() => { const t0 = performance.now(); const iv = setInterval(() => { const el = document.querySelector(${JSON.stringify(preSel)}); if (!el) return; const cs = getComputedStyle(el); const r = el.getBoundingClientRect(); window.__pre = window.__pre || { firstSeen: Math.round(performance.now()), texts: [] }; const txt = el.innerText.replace(/\\s+/g, ' ').trim().slice(0, 40); if (window.__pre.texts.at(-1)?.[1] !== txt) window.__pre.texts.push([Math.round(performance.now()), txt]); if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity === 0 || r.height === 0 || !el.isConnected) { window.__pre.gone = Math.round(performance.now()); clearInterval(iv); } }, 30); })();` });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: 'load', timeout: 90000 });
  await page.waitForTimeout(7000);
  out.intro = await page.evaluate(() => ({
    pre: window.__pre || null,
    nav: (() => { const n = performance.getEntriesByType('navigation')[0]; return n ? { domContentLoaded: Math.round(n.domContentLoadedEventEnd), load: Math.round(n.loadEventEnd) } : null; })(),
    fcp: Math.round(performance.getEntriesByName('first-contentful-paint')[0]?.startTime || 0),
    anims: [...(window.__anims?.values() || [])],
    firstTweens: (() => {
      const m = window.__motion; const first = new Map();
      for (const [t, id] of m.events) if (!first.has(id)) first.set(id, t);
      return [...first.entries()].sort((a, b) => a[1] - b[1]).slice(0, 25).map(([id, t]) => [t, m.meta[id].slice(0, 70)]);
    })(),
  }));
  await declineCookies(page);

  // 2. Page transition on click
  const link = page.locator(projectSel).first();
  await link.scrollIntoViewIfNeeded();
  await page.waitForTimeout(1500);
  out.href = await link.getAttribute('href');
  await page.evaluate(() => { window.__anims?.clear(); window.__motion.events.length = 0; window.__clickT = performance.now(); });
  const urlBefore = page.url();
  const shotTimes = [100, 300, 600, 1000, 1600];
  const tClick = Date.now();
  await link.click({ timeout: 8000 }).catch((e) => (out.clickErr = String(e).slice(0, 150)));
  for (const t of shotTimes) {
    const wait = t - (Date.now() - tClick);
    if (wait > 0) await page.waitForTimeout(wait);
    await page.screenshot({ path: path.resolve(slug, 'screenshots', 'sequences', `click-${String(t).padStart(4, '0')}ms.png`) }).catch(() => {});
  }
  await page.waitForTimeout(2500);
  out.transition = await page.evaluate(() => ({
    url: location.href,
    anims: [...(window.__anims?.values() || [])],
    tweens: (() => {
      const m = window.__motion; const by = new Map();
      for (const [t, id, v] of m.events) { const e = by.get(id) || { first: t, last: t, n: 0, firstV: v, lastV: v }; e.last = t; e.n++; e.lastV = v; by.set(id, e); }
      return [...by.entries()].filter(([, e]) => e.n >= 3).sort((a, b) => a[1].first - b[1].first).slice(0, 30)
        .map(([id, e]) => ({ el: m.meta[id].slice(0, 70), start: Math.round(e.first - window.__clickT), dur: e.last - e.first, n: e.n, from: e.firstV.slice(0, 110), to: e.lastV.slice(0, 110) }));
    })(),
  }));
  out.urlBefore = urlBefore;
  await ctx.close();
}
await fs.writeFile(path.resolve(slug, 'transitions.json'), JSON.stringify(out, null, 2));
console.log(slug, 'pre:', JSON.stringify(out.intro.pre)?.slice(0, 300), '\nanims(intro):', out.intro.anims.length, 'anims(transition):', out.transition.anims.length, 'url:', out.transition.url);
await browser.close();

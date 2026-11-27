// Design-system + motion extraction at 1440x900.
// Usage: node scripts/extract.mjs <slug> <url>
import { launch, newContext, VIEWPORTS, ensureDir, declineCookies, wheelBy, fsP as fs, pathP as path } from './lib.mjs';

const [slug, url] = process.argv.slice(2);
const root = path.resolve(slug);
const rawDir = await ensureDir(path.join(root, 'raw'));
const hoverDir = await ensureDir(path.join(root, 'screenshots', 'hover'));
const recorder = await fs.readFile(path.resolve('scripts', 'motion-recorder.js'), 'utf8');
const vp = VIEWPORTS[0];

const browser = await launch();
const ctx = await newContext(browser, vp);
await ctx.addInitScript({ content: recorder });
const page = await ctx.newPage();

// Save CSS and JS bodies for offline grep (easings, keyframes, lenis options). Not redistributed.
const saved = [];
page.on('response', async (r) => {
  const type = r.request().resourceType();
  if (!['stylesheet', 'script'].includes(type)) return;
  try {
    const body = await r.text();
    const name = `${type === 'stylesheet' ? 'css' : 'js'}-${saved.length}-${path.basename(new URL(r.url()).pathname).slice(0, 60) || 'index'}`;
    await fs.writeFile(path.join(rawDir, name.replace(/[^\w.-]/g, '_')), body);
    saved.push({ url: r.url(), file: name, bytes: body.length });
  } catch {}
});

await page.goto(url, { waitUntil: 'load', timeout: 90000 });
await page.waitForTimeout(6000);
await page.evaluate(() => window.__motionMark('load-settled'));
const cookieDeclined = await declineCookies(page);

// ---------- Design system ----------
const design = await page.evaluate(() => {
  const vis = (el) => {
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none' && +cs.opacity !== 0;
  };
  const sel = (el) => {
    const cls = typeof el.className === 'string' ? el.className.trim().split(/\s+/).slice(0, 3).join('.') : '';
    return `${el.tagName.toLowerCase()}${el.id ? '#' + el.id : ''}${cls ? '.' + cls : ''}`;
  };
  const all = [...document.querySelectorAll('body *')];

  // Typography styles in use (elements with their own text)
  const typo = new Map();
  for (const el of all) {
    if (!vis(el)) continue;
    const own = [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent.trim()).join(' ').trim();
    if (own.length < 2) continue;
    const cs = getComputedStyle(el);
    const key = [cs.fontFamily, cs.fontSize, cs.fontWeight, cs.lineHeight, cs.letterSpacing, cs.textTransform, cs.fontStyle].join(' | ');
    const e = typo.get(key) || { family: cs.fontFamily, size: cs.fontSize, weight: cs.fontWeight, lineHeight: cs.lineHeight, letterSpacing: cs.letterSpacing, transform: cs.textTransform, style: cs.fontStyle, fontFeatures: cs.fontFeatureSettings, count: 0, samples: [] };
    e.count++;
    if (e.samples.length < 3) e.samples.push(`${el.tagName.toLowerCase()}: ${own.slice(0, 50)}`);
    typo.set(key, e);
  }
  const typography = [...typo.values()].sort((a, b) => parseFloat(b.size) - parseFloat(a.size));

  // Colors
  const colors = { text: {}, bg: {}, border: {} };
  for (const el of all) {
    if (!vis(el)) continue;
    const cs = getComputedStyle(el);
    colors.text[cs.color] = (colors.text[cs.color] || 0) + 1;
    if (cs.backgroundColor !== 'rgba(0, 0, 0, 0)') colors.bg[cs.backgroundColor] = (colors.bg[cs.backgroundColor] || 0) + 1;
    if (parseFloat(cs.borderTopWidth) > 0 || parseFloat(cs.borderBottomWidth) > 0) colors.border[cs.borderTopColor] = (colors.border[cs.borderTopColor] || 0) + 1;
    if (cs.backgroundImage !== 'none' && cs.backgroundImage.includes('gradient')) colors.bg['GRADIENT ' + cs.backgroundImage.slice(0, 160)] = 1;
  }
  const htmlCs = getComputedStyle(document.documentElement);
  const bodyCs = getComputedStyle(document.body);

  // Layout: grids, max-widths, paddings
  const grids = [];
  const maxWidths = {};
  const paddingsX = {};
  const gaps = {};
  for (const el of all) {
    if (!vis(el)) continue;
    const cs = getComputedStyle(el);
    if (cs.display.includes('grid') && grids.length < 40) {
      grids.push({ sel: sel(el), cols: cs.gridTemplateColumns.slice(0, 160), colGap: cs.columnGap, rowGap: cs.rowGap, width: Math.round(el.getBoundingClientRect().width) });
    }
    if (cs.maxWidth !== 'none') maxWidths[cs.maxWidth] = (maxWidths[cs.maxWidth] || 0) + 1;
    if (cs.paddingLeft !== '0px') paddingsX[cs.paddingLeft] = (paddingsX[cs.paddingLeft] || 0) + 1;
    if (cs.gap && cs.gap !== 'normal') gaps[cs.gap] = (gaps[cs.gap] || 0) + 1;
  }

  // Sections: large blocks spanning the viewport width
  const sections = [];
  const vw = innerWidth;
  for (const el of all) {
    const r = el.getBoundingClientRect();
    if (r.width >= vw * 0.95 && r.height >= innerHeight * 0.4 && ['SECTION', 'HEADER', 'FOOTER', 'MAIN', 'ARTICLE', 'DIV', 'NAV'].includes(el.tagName)) {
      const parentSec = sections.find((s) => s.el.contains(el) && s.el !== el && Math.abs(s.h - r.height) < 4);
      if (parentSec) continue;
      const cs = getComputedStyle(el);
      sections.push({ el, sel: sel(el), tag: el.tagName, top: Math.round(r.top + scrollY), h: Math.round(r.height), bg: cs.backgroundColor, pos: cs.position, text: (el.innerText || '').trim().replace(/\s+/g, ' ').slice(0, 70) });
    }
  }
  const sectionsOut = sections.filter((s) => s.tag !== 'MAIN' && s.tag !== 'DIV' || s.h < document.documentElement.scrollHeight * 0.6).slice(0, 40).map(({ el, ...rest }) => rest);

  // Media
  const media = [...document.querySelectorAll('img, video, canvas, picture, svg')].filter((m) => m.tagName !== 'svg' || m.getBoundingClientRect().width > 150).slice(0, 80).map((m) => {
    const r = m.getBoundingClientRect();
    const cs = getComputedStyle(m);
    const p = m.parentElement ? getComputedStyle(m.parentElement) : null;
    return {
      tag: m.tagName.toLowerCase(), sel: sel(m), w: Math.round(r.width), h: Math.round(r.height), ratio: r.height ? +(r.width / r.height).toFixed(3) : null,
      radius: cs.borderRadius, parentRadius: p?.borderRadius, objectFit: cs.objectFit, filter: cs.filter, clipPath: cs.clipPath, blend: cs.mixBlendMode, parentOverflow: p?.overflow,
      loading: m.getAttribute('loading'), decoding: m.getAttribute('decoding'), srcset: !!m.getAttribute('srcset') || !!m.closest('picture'),
      src: (m.currentSrc || m.src || '').split('?')[0].slice(-80),
      video: m.tagName === 'VIDEO' ? { autoplay: m.autoplay, muted: m.muted, loop: m.loop, playsInline: m.playsInline, poster: !!m.poster, preload: m.preload, sources: [...m.querySelectorAll('source')].map((s) => s.type || s.src.split('.').pop()) } : undefined,
    };
  });

  // Misc tokens
  const radii = {}, transitions = {}, willChange = {}, zIndex = {}, shadows = {}, backdrop = {}, blend = {}, cursors = {};
  for (const el of all) {
    const cs = getComputedStyle(el);
    if (cs.borderRadius !== '0px') radii[cs.borderRadius] = (radii[cs.borderRadius] || 0) + 1;
    if (cs.transition && !/^all 0s ease 0s$/.test(cs.transition) && cs.transitionDuration !== '0s') transitions[cs.transition.slice(0, 200)] = (transitions[cs.transition.slice(0, 200)] || 0) + 1;
    if (cs.willChange !== 'auto') willChange[cs.willChange] = (willChange[cs.willChange] || 0) + 1;
    if (cs.boxShadow !== 'none') shadows[cs.boxShadow] = (shadows[cs.boxShadow] || 0) + 1;
    if (cs.backdropFilter && cs.backdropFilter !== 'none') backdrop[cs.backdropFilter] = (backdrop[cs.backdropFilter] || 0) + 1;
    if (cs.mixBlendMode !== 'normal') blend[cs.mixBlendMode + ' @ ' + sel(el)] = 1;
    if (cs.cursor !== 'auto' && cs.cursor !== 'pointer' && cs.cursor !== 'default' && cs.cursor !== 'text') cursors[cs.cursor] = 1;
  }

  // Fixed / sticky elements (header, cursor, UI chrome)
  const fixed = all.filter((el) => ['fixed', 'sticky'].includes(getComputedStyle(el).position)).slice(0, 30).map((el) => {
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    return { sel: sel(el), pos: cs.position, x: Math.round(r.left), y: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height), pe: cs.pointerEvents, z: cs.zIndex, blend: cs.mixBlendMode, text: (el.innerText || '').trim().replace(/\s+/g, ' ').slice(0, 60) };
  });

  // Stylesheet rules (same-origin only)
  const keyframes = [], rootVars = {}, mediaQueries = {}, clampUses = [], hoverRules = [], reducedMotionRules = [];
  const walk = (rules, cond = '') => {
    for (const r of rules) {
      if (r instanceof CSSKeyframesRule) keyframes.push(r.cssText.replace(/\s+/g, ' ').slice(0, 400));
      else if (r instanceof CSSMediaRule) {
        mediaQueries[r.conditionText] = (mediaQueries[r.conditionText] || 0) + 1;
        if (/reduced-motion/.test(r.conditionText)) reducedMotionRules.push(r.cssText.replace(/\s+/g, ' ').slice(0, 500));
        walk(r.cssRules, r.conditionText);
      } else if (r.cssRules && r.cssRules.length) walk(r.cssRules, cond);
      if (r instanceof CSSStyleRule) {
        if (/^(:root|html)\b/.test(r.selectorText)) for (const p of r.style) if (p.startsWith('--')) rootVars[p] = r.style.getPropertyValue(p).trim();
        if (/clamp\(|\dvw|\dsvh|\ddvh/.test(r.cssText) && clampUses.length < 60) clampUses.push(r.cssText.replace(/\s+/g, ' ').slice(0, 220));
        if (/:hover/.test(r.selectorText) && hoverRules.length < 80) hoverRules.push(`${cond ? '@media ' + cond + ' ' : ''}${r.cssText.replace(/\s+/g, ' ').slice(0, 240)}`);
      }
    }
  };
  const sheetErrors = [];
  for (const s of document.styleSheets) {
    try { walk(s.cssRules); } catch (e) { sheetErrors.push(s.href); }
  }

  const lenisOpts = window.lenis && window.lenis.options ? (() => {
    const o = window.lenis.options || {};
    const out = {};
    for (const [k, v] of Object.entries(o)) out[k] = typeof v === 'function' ? 'fn: ' + v.toString().slice(0, 200) : (v instanceof Element || v === window ? String(v.constructor?.name || v) : v);
    return out;
  })() : null;

  return {
    docHeight: document.documentElement.scrollHeight,
    html: { bg: htmlCs.backgroundColor, color: htmlCs.color, fontSize: htmlCs.fontSize, classes: document.documentElement.className, scrollBehavior: htmlCs.scrollBehavior },
    body: { bg: bodyCs.backgroundColor, color: bodyCs.color, font: bodyCs.fontFamily, size: bodyCs.fontSize, lh: bodyCs.lineHeight, smoothing: bodyCs.webkitFontSmoothing },
    fonts: [...document.fonts].map((f) => `${f.family} | ${f.weight} | ${f.style} | ${f.status} | display=${f.display}`),
    typography: typography.slice(0, 45), colors, grids, maxWidths, paddingsX, gaps, sections: sectionsOut, media,
    radii, transitions, willChange, shadows, backdrop, blend, cursors, fixed,
    css: { keyframes, rootVars, mediaQueries, clampUses, hoverRules, reducedMotionRules, sheetErrors },
    lenisOpts, lenisGlobal: window.lenis ? JSON.stringify(window.lenis).slice(0, 200) : null,
  };
});

// ---------- Lenis / scroll feel: sample scrollY per frame after one wheel tick ----------
await page.evaluate(() => (window.scrollTo(0, 0)));
await page.waitForTimeout(800);
await page.mouse.move(vp.width / 2, vp.height / 2);
const samplerP = page.evaluate(() => new Promise((res) => {
  const out = [];
  const t0 = performance.now();
  const tick = () => {
    out.push([Math.round(performance.now() - t0), Math.round(window.scrollY * 10) / 10]);
    if (performance.now() - t0 < 2500) requestAnimationFrame(tick); else res(out);
  };
  requestAnimationFrame(tick);
}));
await page.waitForTimeout(50);
await page.mouse.wheel(0, 400);
const scrollSamples = await samplerP;

// ---------- Scroll through the page to record scroll-driven motion ----------
await page.evaluate(() => (window.scrollTo(0, 0)));
await page.waitForTimeout(1000);
const scrollLog = [];
let lastY = -1;
for (let i = 0; i < 120; i++) {
  await page.evaluate((i) => window.__motionMark('scroll-' + i), i);
  const how = await wheelBy(page, 300, vp);
  await page.waitForTimeout(650);
  const y = await page.evaluate(() => window.scrollY);
  scrollLog.push({ i, y, how });
  if (Math.abs(y - lastY) < 2) break;
  lastY = y;
}
await page.evaluate(() => window.__motionMark('scroll-end'));

// Sticky/pinned detection: elements whose top stays constant while scrolling
const pinned = await page.evaluate(async () => {
  const cands = [...document.querySelectorAll('body *')].filter((el) => {
    const r = el.getBoundingClientRect();
    return r.height > innerHeight * 0.5 && r.width > innerWidth * 0.5;
  });
  return cands.slice(0, 400).map((el) => ({ el, sel: el.tagName.toLowerCase() + (typeof el.className === 'string' && el.className ? '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.') : ''), pos: getComputedStyle(el).position, transform: getComputedStyle(el).transform })).filter((c) => c.pos === 'sticky' || /matrix/.test(c.transform)).map(({ el, ...r }) => r).slice(0, 30);
});

// ---------- Hover tests ----------
await page.evaluate(() => (window.scrollTo(0, 0)));
await page.waitForTimeout(800);
const hoverTargets = await page.evaluate(() => {
  const pick = [];
  const add = (el, kind) => {
    if (!el || pick.some((p) => p.el === el) || pick.filter((p) => p.kind === kind).length >= ({ nav: 4, button: 3, card: 5, text: 2, footer: 2 }[kind] || 2)) return;
    const r = el.getBoundingClientRect();
    if (r.width < 8 || r.height < 8) return;
    pick.push({ el, kind });
  };
  const header = document.querySelector('header, nav, [data-nav]');
  header?.querySelectorAll('a, button').forEach((a) => add(a, 'nav'));
  document.querySelectorAll('button, a').forEach((a) => {
    const cs = getComputedStyle(a);
    if (cs.backgroundColor !== 'rgba(0, 0, 0, 0)' || parseFloat(cs.borderTopWidth) > 0 || parseFloat(cs.borderRadius) > 10) add(a, 'button');
  });
  document.querySelectorAll('a').forEach((a) => { if (a.querySelector('img, video, canvas, picture')) add(a, 'card'); });
  document.querySelectorAll('main p a, main li a').forEach((a) => add(a, 'text'));
  document.querySelector('footer')?.querySelectorAll('a').forEach((a) => add(a, 'footer'));
  return pick.map((p, i) => {
    p.el.setAttribute('data-probe-hover', String(i));
    return { i, kind: p.kind, text: (p.el.innerText || p.el.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 50), href: p.el.getAttribute('href') };
  });
});

const hovers = [];
const snapStyles = (i) => page.evaluate((i) => {
  const el = document.querySelector(`[data-probe-hover="${i}"]`);
  if (!el) return null;
  const nodes = [el, ...el.querySelectorAll('*')].slice(0, 40);
  return nodes.map((n) => {
    const cs = getComputedStyle(n);
    return [cs.transform, cs.opacity, cs.color, cs.backgroundColor, cs.clipPath, cs.filter, cs.scale, cs.translate, cs.textDecorationLine, cs.borderColor, cs.width].join('|');
  });
}, i);
for (const t of hoverTargets) {
  const loc = page.locator(`[data-probe-hover="${t.i}"]`);
  await page.evaluate((i) => {
    const el = document.querySelector(`[data-probe-hover="${i}"]`);
    el.scrollIntoView({ block: 'center' });
  }, t.i);
  await page.mouse.move(5, vp.height - 5);
  await page.waitForTimeout(900);
  const box = await loc.boundingBox().catch(() => null);
  if (!box || box.y < 0 || box.y > vp.height) { hovers.push({ ...t, skipped: 'not in viewport' }); continue; }
  const pad = 40;
  const clip = { x: Math.max(0, box.x - pad), y: Math.max(0, box.y - pad), width: Math.min(vp.width - Math.max(0, box.x - pad), box.width + pad * 2), height: Math.min(vp.height - Math.max(0, box.y - pad), box.height + pad * 2) };
  const before = await snapStyles(t.i);
  await page.screenshot({ path: path.join(hoverDir, `${String(t.i).padStart(2, '0')}-${t.kind}-a-rest.png`), clip });
  await page.evaluate((i) => window.__motionMark('hover-in-' + i), t.i);
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 6 });
  await page.waitForTimeout(150);
  await page.screenshot({ path: path.join(hoverDir, `${String(t.i).padStart(2, '0')}-${t.kind}-b-150ms.png`), clip });
  await page.waitForTimeout(750);
  await page.screenshot({ path: path.join(hoverDir, `${String(t.i).padStart(2, '0')}-${t.kind}-c-hover.png`), clip });
  const after = await snapStyles(t.i);
  // wide shot to catch hover previews / cursor followers outside the element
  await page.screenshot({ path: path.join(hoverDir, `${String(t.i).padStart(2, '0')}-${t.kind}-d-viewport.png`) });
  await page.evaluate((i) => window.__motionMark('hover-out-' + i), t.i);
  await page.mouse.move(5, vp.height - 5, { steps: 6 });
  await page.waitForTimeout(700);
  const changed = (before || []).map((b, k) => (after && b !== after[k] ? { node: k, before: b, after: after[k] } : null)).filter(Boolean);
  hovers.push({ ...t, box: { w: Math.round(box.width), h: Math.round(box.height) }, changed: changed.slice(0, 12) });
}

// ---------- Cursor follower detection ----------
await page.evaluate(() => (window.scrollTo(0, 0)));
await page.waitForTimeout(600);
await page.evaluate(() => window.__motionMark('cursor-test'));
for (const [x, y] of [[200, 200], [700, 450], [1200, 300], [400, 700]]) {
  await page.mouse.move(x, y, { steps: 8 });
  await page.waitForTimeout(250);
}
await page.evaluate(() => window.__motionMark('cursor-test-end'));

const motion = await page.evaluate(() => window.__motion);
await fs.writeFile(path.join(root, 'extract.json'), JSON.stringify({ url, vp, cookieDeclined, design, scrollSamples, scrollLog, pinned, hovers, saved }, null, 2));
await fs.writeFile(path.join(root, 'motion-raw.json'), JSON.stringify(motion));
await ctx.close();

// ---------- Reduced-motion run ----------
const rctx = await newContext(browser, vp, { reducedMotion: 'reduce' });
await rctx.addInitScript({ content: recorder });
const rpage = await rctx.newPage();
await rpage.goto(url, { waitUntil: 'load', timeout: 90000 });
await rpage.waitForTimeout(800);
await rpage.screenshot({ path: path.join(root, 'screenshots', 'reduced-motion-0.8s.png') });
await rpage.waitForTimeout(4000);
await rpage.screenshot({ path: path.join(root, 'screenshots', 'reduced-motion-5s.png') });
const reduced = await rpage.evaluate(() => ({
  htmlClass: document.documentElement.className,
  lenis: !!window.lenis,
  lenisSmooth: window.lenis ? { smoothWheel: window.lenis.options?.smoothWheel, isStopped: window.lenis.isStopped } : null,
  styleEvents: window.__motion.events.length,
  animatedEls: new Set(window.__motion.events.map((e) => e[1])).size,
  cssAnimations: document.getAnimations().map((a) => `${a.constructor.name} ${a.animationName || a.transitionProperty || ''} ${a.effect?.getTiming?.().duration}`).slice(0, 20),
}));
await fs.writeFile(path.join(root, 'reduced-motion.json'), JSON.stringify(reduced, null, 2));
await browser.close();
console.log(`${slug}: extract done. styles=${design.typography.length} hovers=${hovers.length} motionEvents=${motion.events.length} reducedEvents=${reduced.styleEvents}`);

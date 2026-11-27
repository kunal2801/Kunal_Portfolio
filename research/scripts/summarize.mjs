// Prints a compact, human-readable digest of extract.json + raw CSS/JS greps.
// Usage: node scripts/summarize.mjs <slug>  (writes <slug>/design-digest.md)
import fs from 'node:fs/promises';
import path from 'node:path';

const slug = process.argv[2];
const ex = JSON.parse(await fs.readFile(path.resolve(slug, 'extract.json'), 'utf8'));
const red = JSON.parse(await fs.readFile(path.resolve(slug, 'reduced-motion.json'), 'utf8').catch(() => '{}'));
const d = ex.design;
const top = (obj, n = 12) => Object.entries(obj).sort((a, b) => b[1] - a[1]).slice(0, n).map(([k, v]) => `  - ${k} (${v})`).join('\n');
let o = `# Design digest: ${slug}\n\n`;
o += `## Base\n- html: ${JSON.stringify(d.html)}\n- body: ${JSON.stringify(d.body)}\n- docHeight@1440: ${d.docHeight}\n\n`;
o += `## Fonts (document.fonts)\n${[...new Set(d.fonts)].map((f) => '  - ' + f).join('\n')}\n\n`;
o += `## Type styles in use (largest first)\n| family | size | weight | line-height | letter-spacing | transform | count | samples |\n|---|---|---|---|---|---|---|---|\n`;
for (const t of d.typography) o += `| ${t.family.slice(0, 40)} | ${t.size} | ${t.weight} | ${t.lineHeight} | ${t.letterSpacing} | ${t.transform} | ${t.count} | ${t.samples.join(' / ').replace(/\|/g, '/').slice(0, 90)} |\n`;
o += `\n## Colors\n- text:\n${top(d.colors.text)}\n- background:\n${top(d.colors.bg, 16)}\n- border:\n${top(d.colors.border, 8)}\n\n`;
o += `## Layout\n- grids:\n${d.grids.slice(0, 25).map((g) => `  - ${g.sel.slice(0, 60)} | cols: ${g.cols} | gap ${g.colGap}/${g.rowGap} | w ${g.width}`).join('\n')}\n- max-widths:\n${top(d.maxWidths, 10)}\n- padding-left:\n${top(d.paddingsX, 10)}\n- gaps:\n${top(d.gaps, 10)}\n`;
o += `- sections:\n${d.sections.map((s) => `  - ${s.tag} ${s.sel.slice(0, 50)} top ${s.top} h ${s.h} bg ${s.bg} pos ${s.pos} :: ${s.text.slice(0, 60)}`).join('\n')}\n\n`;
o += `## Media\n${d.media.map((m) => `  - ${m.tag} ${m.w}x${m.h} r=${m.ratio} radius=${m.radius}/${m.parentRadius} fit=${m.objectFit} filter=${m.filter} clip=${m.clipPath} blend=${m.blend} loading=${m.loading} srcset=${m.srcset} src=${m.src}${m.video ? ' video=' + JSON.stringify(m.video) : ''}`).join('\n')}\n\n`;
o += `## Tokens\n- radii:\n${top(d.radii, 12)}\n- transitions:\n${top(d.transitions, 25)}\n- will-change:\n${top(d.willChange)}\n- shadows:\n${top(d.shadows, 8)}\n- backdrop:\n${top(d.backdrop)}\n- blend: ${Object.keys(d.blend).join('; ')}\n- cursors: ${Object.keys(d.cursors).join('; ')}\n\n`;
o += `## Fixed / sticky\n${d.fixed.map((f) => `  - ${f.pos} ${f.sel.slice(0, 60)} @${f.x},${f.y} ${f.w}x${f.h} pe=${f.pe} z=${f.z} blend=${f.blend} :: ${f.text}`).join('\n')}\n\n`;
o += `## CSS (same-origin rules)\n- root vars (${Object.keys(d.css.rootVars).length}):\n${Object.entries(d.css.rootVars).slice(0, 80).map(([k, v]) => `  - ${k}: ${v}`).join('\n')}\n- media queries:\n${top(d.css.mediaQueries, 30)}\n- keyframes:\n${d.css.keyframes.map((k) => '  - ' + k).join('\n')}\n- reduced-motion rules:\n${d.css.reducedMotionRules.map((k) => '  - ' + k).join('\n')}\n- fluid sizing samples:\n${d.css.clampUses.slice(0, 30).map((k) => '  - ' + k).join('\n')}\n- hover rules:\n${d.css.hoverRules.slice(0, 50).map((k) => '  - ' + k).join('\n')}\n- unreadable sheets: ${d.css.sheetErrors.join(', ')}\n\n`;
o += `## Lenis\n- global: ${d.lenisGlobal}\n- options: ${JSON.stringify(d.lenisOpts)}\n`;
const s = ex.scrollSamples;
const moves = s.filter((x, i) => i && x[1] !== s[i - 1][1]);
if (moves.length) {
  const start = moves[0][0], end = moves.at(-1)[0], total = moves.at(-1)[1];
  const at = (ms) => (s.find((x) => x[0] >= start + ms) || s.at(-1))[1];
  o += `- one wheel tick of 400px: scroll moved ${total}px over ${end - start}ms (first move at ${start}ms). Progress at +100ms ${at(100)}, +200ms ${at(200)}, +400ms ${at(400)}, +800ms ${at(800)}\n- frame count during motion: ${moves.length}\n\n`;
}
o += `## Hover results\n`;
for (const h of ex.hovers) o += `- [${h.i}] ${h.kind} "${h.text}" ${h.href || ''} ${h.skipped ? 'SKIPPED ' + h.skipped : ''}\n${(h.changed || []).map((c) => `    - node ${c.node}: ${c.before.slice(0, 140)}\n      → ${c.after.slice(0, 140)}`).join('\n')}\n`;
o += `\n## Pinned / transformed large elements\n${ex.pinned.map((p) => `  - ${p.sel} ${p.pos} ${p.transform.slice(0, 60)}`).join('\n')}\n\n`;
o += `## Reduced motion run\n${JSON.stringify(red, null, 1)}\n\n`;

// Grep raw CSS/JS for easings, durations, cubic-beziers, keyframes, reduced-motion
const rawDir = path.resolve(slug, 'raw');
const files = await fs.readdir(rawDir).catch(() => []);
const counts = { ease: {}, bez: {}, dur: {}, stagger: {}, lenis: new Set(), libs: new Set(), rm: 0, transitions: {} };
for (const f of files) {
  const txt = await fs.readFile(path.join(rawDir, f), 'utf8');
  for (const m of txt.matchAll(/ease\s*:\s*["'`]([\w.()\d,\s-]+)["'`]/g)) counts.ease[m[1]] = (counts.ease[m[1]] || 0) + 1;
  for (const m of txt.matchAll(/cubic-bezier\(([^)]+)\)/g)) counts.bez[m[1].replace(/\s/g, '')] = (counts.bez[m[1].replace(/\s/g, '')] || 0) + 1;
  for (const m of txt.matchAll(/duration\s*:\s*([\d.]+)/g)) counts.dur[m[1]] = (counts.dur[m[1]] || 0) + 1;
  for (const m of txt.matchAll(/stagger\s*:\s*(\{[^}]{0,80}\}|[\d.]+)/g)) counts.stagger[m[1]] = (counts.stagger[m[1]] || 0) + 1;
  for (const m of txt.matchAll(/(lerp|wheelMultiplier|touchMultiplier|smoothWheel|syncTouch|autoRaf)\s*:\s*([^,}]{1,20})/g)) counts.lenis.add(`${m[1]}: ${m[2]}`);
  for (const lib of ['ScrollTrigger', 'SplitText', 'ScrollSmoother', 'CustomEase', 'Flip', 'Observer', 'MorphSVG', 'DrawSVG', 'InertiaPlugin', 'three', 'WebGLRenderer', 'ogl', 'Barba', 'swup', 'framer-motion', 'motion/react', 'lottie', 'Swiper', 'Lenis', 'startViewTransition', 'IntersectionObserver', 'getContext("webgl', "getContext('webgl", 'webgl2', 'requestVideoFrameCallback', 'matchMedia', 'prefers-reduced-motion'])
    if (txt.includes(lib)) counts.libs.add(lib);
  counts.rm += (txt.match(/prefers-reduced-motion/g) || []).length;
  for (const m of txt.matchAll(/transition(?:-timing-function|-duration)?\s*:\s*([^;}{]{3,120})/g)) counts.transitions[m[1].trim()] = (counts.transitions[m[1].trim()] || 0) + 1;
}
o += `## Raw source greps (${files.length} files)\n- library markers: ${[...counts.libs].join(', ')}\n- prefers-reduced-motion mentions: ${counts.rm}\n- ease strings:\n${top(counts.ease, 30)}\n- cubic-beziers:\n${top(counts.bez, 20)}\n- duration values:\n${top(counts.dur, 25)}\n- stagger values:\n${top(counts.stagger, 15)}\n- lenis-like options: ${[...counts.lenis].slice(0, 20).join('; ')}\n- CSS transition declarations:\n${top(counts.transitions, 30)}\n`;
await fs.writeFile(path.resolve(slug, 'design-digest.md'), o);
console.log(`wrote ${slug}/design-digest.md (${o.length} chars)`);

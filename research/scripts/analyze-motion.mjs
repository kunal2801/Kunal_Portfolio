// Turns motion-raw.json (style/class mutation log) into a readable tween table with
// measured durations, staggers and best-fit easing curves.
// Usage: node scripts/analyze-motion.mjs <slug>
import fs from 'node:fs/promises';
import path from 'node:path';

const slug = process.argv[2];
const raw = JSON.parse(await fs.readFile(path.resolve(slug, 'motion-raw.json'), 'utf8'));
const { events, meta, mark } = raw;

// ---- easing candidates (GSAP naming) ----
const pOut = (p) => (x) => 1 - Math.pow(1 - x, p);
const pIn = (p) => (x) => Math.pow(x, p);
const pInOut = (p) => (x) => (x < 0.5 ? Math.pow(2 * x, p) / 2 : 1 - Math.pow(2 * (1 - x), p) / 2);
const EASES = {
  linear: (x) => x,
  'sine.out': (x) => Math.sin((x * Math.PI) / 2),
  'power1.out': pOut(2), 'power2.out': pOut(3), 'power3.out': pOut(4), 'power4.out': pOut(5),
  'expo.out': (x) => (x === 1 ? 1 : 1 - Math.pow(2, -10 * x)),
  'circ.out': (x) => Math.sqrt(1 - Math.pow(x - 1, 2)),
  'power1.in': pIn(2), 'power2.in': pIn(3), 'power3.in': pIn(4),
  'sine.inOut': (x) => -(Math.cos(Math.PI * x) - 1) / 2,
  'power1.inOut': pInOut(2), 'power2.inOut': pInOut(3), 'power3.inOut': pInOut(4), 'power4.inOut': pInOut(5),
  'expo.inOut': (x) => (x === 0 ? 0 : x === 1 ? 1 : x < 0.5 ? Math.pow(2, 20 * x - 10) / 2 : (2 - Math.pow(2, -20 * x + 10)) / 2),
  'back.out(1.7)': (x) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); },
};

function fitEase(series) {
  // series: [[t, v]], fit normalized progress against each ease; time is normalized
  // from first to last sample (start may be up to one frame late, so error is reported).
  const t0 = series[0][0], t1 = series.at(-1)[0];
  const v0 = series[0][1], v1 = series.at(-1)[1];
  if (t1 - t0 < 50 || Math.abs(v1 - v0) < 1e-6) return null;
  let best = null;
  for (const [name, f] of Object.entries(EASES)) {
    let err = 0;
    for (const [t, v] of series) {
      const x = (t - t0) / (t1 - t0);
      const p = (v - v0) / (v1 - v0);
      err += (f(x) - p) ** 2;
    }
    err = Math.sqrt(err / series.length);
    if (!best || err < best.err) best = { name, err: +err.toFixed(3) };
  }
  return best;
}

// ---- parse a style string into numeric channels ----
function channels(style) {
  const out = {};
  if (style.startsWith('class:')) return out;
  for (const decl of style.split(';')) {
    const i = decl.indexOf(':');
    if (i < 0) continue;
    const prop = decl.slice(0, i).trim();
    const val = decl.slice(i + 1).trim();
    const nums = val.match(/-?\d*\.?\d+(e-?\d+)?/g);
    if (!nums) continue;
    nums.slice(0, 6).forEach((n, k) => (out[`${prop}#${k}`] = parseFloat(n)));
  }
  return out;
}

// ---- phases from marks ----
const marks = [[0, 'load'], ...mark];
const phaseOf = (t) => {
  let p = marks[0];
  for (const m of marks) if (m[0] <= t) p = m; else break;
  return p;
};

// group events by phase+element
const groups = new Map();
for (const [t, id, v] of events) {
  const [pt, pname] = phaseOf(t);
  const key = `${pname}::${id}`;
  if (!groups.has(key)) groups.set(key, { phase: pname, phaseT: pt, id, desc: meta[id], seq: [] });
  groups.get(key).seq.push([t, v]);
}

const tweens = [];
const classToggles = [];
for (const g of groups.values()) {
  const styled = g.seq.filter(([, v]) => !v.startsWith('class:'));
  const classes = g.seq.filter(([, v]) => v.startsWith('class:'));
  if (classes.length) classToggles.push({ phase: g.phase, desc: g.desc, at: classes[0][0] - g.phaseT, n: classes.length, last: classes.at(-1)[1].slice(6, 140) });
  if (styled.length < 4) continue;
  // split into runs separated by > 120ms gaps
  const runs = [];
  let cur = [styled[0]];
  for (let i = 1; i < styled.length; i++) {
    if (styled[i][0] - styled[i - 1][0] > 120) { runs.push(cur); cur = []; }
    cur.push(styled[i]);
  }
  runs.push(cur);
  for (const run of runs) {
    if (run.length < 4) continue;
    const parsed = run.map(([t, v]) => [t, channels(v)]);
    const keys = new Set(parsed.flatMap(([, c]) => Object.keys(c)));
    let bestKey = null, bestRange = 0;
    const ranges = {};
    for (const k of keys) {
      const vals = parsed.map(([, c]) => c[k]).filter((x) => x !== undefined);
      if (vals.length < run.length * 0.8) continue;
      const range = Math.max(...vals) - Math.min(...vals);
      if (range > 0) ranges[k] = { from: vals[0], to: vals.at(-1), min: Math.min(...vals), max: Math.max(...vals) };
      const rel = range / (Math.abs(vals[0]) + Math.abs(vals.at(-1)) + 1e-3);
      if (range > 0 && rel > bestRange) { bestRange = rel; bestKey = k; }
    }
    if (!bestKey) continue;
    const series = parsed.filter(([, c]) => c[bestKey] !== undefined).map(([t, c]) => [t, c[bestKey]]);
    const monotonic = series.every((s, i) => i === 0 || Math.sign(s[1] - series[i - 1][1]) * Math.sign(series.at(-1)[1] - series[0][1]) >= 0);
    tweens.push({
      phase: g.phase,
      desc: g.desc,
      start: run[0][0] - g.phaseT,
      dur: run.at(-1)[0] - run[0][0],
      frames: run.length,
      channel: bestKey,
      from: series[0][1], to: series.at(-1)[1],
      ease: monotonic ? fitEase(series) : { name: 'non-monotonic (scroll-linked/looping?)', err: null },
      props: Object.keys(ranges).map((k) => `${k}:${+ranges[k].from.toFixed(3)}→${+ranges[k].to.toFixed(3)}`).slice(0, 6).join(' '),
      firstStyle: run[0][1].slice(0, 160),
      lastStyle: run.at(-1)[1].slice(0, 160),
    });
  }
}

// ---- collapse siblings (same desc without text) into groups with stagger ----
const shape = (d) => d.replace(/ ".*"$/, '');
const collapsed = new Map();
for (const tw of tweens) {
  const k = `${tw.phase}::${shape(tw.desc)}::${tw.channel}`;
  if (!collapsed.has(k)) collapsed.set(k, []);
  collapsed.get(k).push(tw);
}
const rows = [];
for (const [k, list] of collapsed) {
  list.sort((a, b) => a.start - b.start);
  const starts = list.map((t) => t.start);
  const deltas = starts.slice(1).map((s, i) => s - starts[i]).filter((d) => d > 5);
  const med = (a) => (a.length ? a.slice().sort((x, y) => x - y)[Math.floor(a.length / 2)] : null);
  const easeVotes = {};
  list.forEach((t) => t.ease && (easeVotes[t.ease.name] = (easeVotes[t.ease.name] || 0) + 1));
  const ease = Object.entries(easeVotes).sort((a, b) => b[1] - a[1])[0]?.[0];
  rows.push({
    phase: list[0].phase,
    el: list[0].desc.slice(0, 90),
    n: list.length,
    start: Math.round(starts[0]),
    dur: med(list.map((t) => t.dur)),
    stagger: med(deltas),
    channel: list[0].channel,
    ease,
    easeErr: med(list.map((t) => t.ease?.err ?? 1)),
    props: list[0].props,
    first: list[0].firstStyle,
    last: list[0].lastStyle,
  });
}

// scroll-linked detection: same element shape animating across many scroll phases
const scrollPhaseCount = {};
for (const r of rows) if (r.phase.startsWith('scroll-')) scrollPhaseCount[shape(r.el) + r.channel] = (scrollPhaseCount[shape(r.el) + r.channel] || 0) + 1;
for (const r of rows) r.scrollLinked = r.phase.startsWith('scroll-') && scrollPhaseCount[shape(r.el) + r.channel] >= 3;

const phaseOrder = (p) => (p === 'load' ? -1 : p.startsWith('scroll-') ? 1000 + parseInt(p.slice(7)) : p.startsWith('hover') ? 5000 : 9000);
rows.sort((a, b) => phaseOrder(a.phase) - phaseOrder(b.phase) || a.start - b.start);

let md = `# Motion log: ${slug}\n\nGenerated by scripts/analyze-motion.mjs from inline-style/class mutations. Durations are measured from first to last changed frame (±1 frame ≈ 17ms). Ease = best fit among GSAP-named curves (err = RMS of progress, <0.03 is a good fit, >0.08 is weak). "scrollLinked" = element animates in ≥3 scroll steps (likely scrubbed).\n\n`;
md += `Total events: ${events.length}, elements: ${meta.length}, tweens: ${tweens.length}\n\n`;
md += `| phase | element | n | start ms | dur ms | stagger ms | channel | ease (err) | scrollLinked | from → to |\n|---|---|---|---|---|---|---|---|---|---|\n`;
for (const r of rows) {
  if (r.phase.startsWith('scroll-') && r.scrollLinked && rows.filter((x) => x.el === r.el && x.scrollLinked).indexOf(r) > 1) continue; // only first 2 per scrubbed el
  md += `| ${r.phase} | ${r.el.replace(/\|/g, '/')} | ${r.n} | ${r.start} | ${r.dur} | ${r.stagger ?? ''} | ${r.channel} | ${r.ease ?? ''} (${r.easeErr}) | ${r.scrollLinked ? 'yes' : ''} | ${r.props.replace(/\|/g, '/').slice(0, 120)} |\n`;
}
md += `\n## Class toggles (CSS-transition driven candidates)\n\n| phase | element | at ms | n | final class |\n|---|---|---|---|---|\n`;
const seen = new Set();
for (const c of classToggles.sort((a, b) => phaseOrder(a.phase) - phaseOrder(b.phase))) {
  const k = c.phase + shape(c.desc);
  if (seen.has(k)) continue;
  seen.add(k);
  md += `| ${c.phase} | ${c.desc.slice(0, 80).replace(/\|/g, '/')} | ${Math.round(c.at)} | ${c.n} | ${c.last.replace(/\|/g, '/')} |\n`;
}
await fs.writeFile(path.resolve(slug, 'motion-log.md'), md);
await fs.writeFile(path.resolve(slug, 'motion-rows.json'), JSON.stringify(rows, null, 1));
console.log(`${slug}: ${rows.length} rows, ${classToggles.length} class toggles`);

// WCAG 2.x contrast checker for the proposed palette.
// Usage: node scripts/contrast.mjs
const hex = (h) => h.replace('#', '').match(/../g).map((x) => parseInt(x, 16) / 255);
const lin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const L = (h) => { const [r, g, b] = hex(h).map(lin); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const ratio = (a, b) => { const [x, y] = [L(a), L(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

const layers = {
  'L0 interface (light)': { bg: '#F2F1EC', fg: '#121417', muted: '#5B5F66', line: '#CFCDC4', field: '#83878D', accent: '#B4400F' },
  'L1 service (light)': { bg: '#E3E5E1', fg: '#121417', muted: '#50555C', line: '#C3C7C2', field: '#7A7F85', accent: '#A83B0C' },
  'L2 data (dark)': { bg: '#171A1E', fg: '#ECEDE8', muted: '#9BA1A8', line: '#2C3137', field: '#6A7179', accent: '#FF8A4C' },
  'L3 core (darkest)': { bg: '#0C0E10', fg: '#ECEDE8', muted: '#8E959C', line: '#23272C', field: '#646B73', accent: '#FF8A4C' },
  // Dark theme ramp, mirrors src/styles/tokens.css
  'Dark L0': { bg: '#1E2125', fg: '#ECEDE8', muted: '#A3A9B0', line: '#2F3338', field: '#70777E', accent: '#FF8A4C' },
  'Dark L1': { bg: '#171A1D', fg: '#ECEDE8', muted: '#A3A9B0', line: '#2A2E33', field: '#70777E', accent: '#FF8A4C' },
  'Dark L2': { bg: '#111316', fg: '#ECEDE8', muted: '#A3A9B0', line: '#24282D', field: '#70777E', accent: '#FF8A4C' },
  'Dark L3': { bg: '#0B0C0E', fg: '#ECEDE8', muted: '#A3A9B0', line: '#1E2125', field: '#70777E', accent: '#FF8A4C' },
};
const rows = [];
for (const [name, c] of Object.entries(layers)) {
  for (const k of ['fg', 'muted', 'accent']) {
    const r = ratio(c[k], c.bg);
    rows.push({ layer: name, pair: `${k} ${c[k]} on ${c.bg}`, ratio: r.toFixed(2), AA_text: r >= 4.5 ? 'pass' : r >= 3 ? 'large only' : 'FAIL', AA_ui: r >= 3 ? 'pass' : 'FAIL' });
  }
  const fr = ratio(c.field, c.bg);
  rows.push({ layer: name, pair: `field ${c.field} on ${c.bg} (UI border)`, ratio: fr.toFixed(2), AA_text: 'n/a', AA_ui: fr >= 3 ? 'pass' : 'FAIL' });
  const lr = ratio(c.line, c.bg);
  rows.push({ layer: name, pair: `line ${c.line} on ${c.bg} (decorative)`, ratio: lr.toFixed(2), AA_text: 'n/a', AA_ui: lr >= 3 ? 'pass' : 'decorative only' });
}
// accent as button background with text
for (const [bg, fg] of [['#B4400F', '#FFFFFF'], ['#FF8A4C', '#0C0E10']]) {
  const r = ratio(fg, bg);
  rows.push({ layer: 'button', pair: `${fg} on ${bg}`, ratio: r.toFixed(2), AA_text: r >= 4.5 ? 'pass' : 'FAIL', AA_ui: r >= 3 ? 'pass' : 'FAIL' });
}
console.table(rows);

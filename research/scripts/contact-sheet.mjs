// Builds contact-sheet PNGs (grid of screenshots with captions) so many frames can be reviewed at once.
// Usage: node scripts/contact-sheet.mjs <dir> <regex> <outPrefix> [cols=3] [perSheet=12] [sheetWidth=1500]
import { chromium } from 'playwright';
import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const [dir, pattern, outPrefix, cols = '3', per = '12', width = '1500'] = process.argv.slice(2);
const re = new RegExp(pattern);
const files = (await fs.readdir(dir)).filter((f) => re.test(f) && f.endsWith('.png')).sort();
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: +width, height: 800 } });
const outs = [];
for (let s = 0; s * +per < files.length; s++) {
  const chunk = files.slice(s * +per, (s + 1) * +per);
  const html = `<html><body style="margin:0;background:#222;font:12px monospace;color:#eee">
  <div style="display:grid;grid-template-columns:repeat(${cols},1fr);gap:6px;padding:6px">
  ${chunk.map((f) => `<figure style="margin:0"><img src="${pathToFileURL(path.resolve(dir, f)).href}" style="width:100%;display:block;outline:1px solid #555"><figcaption>${f}</figcaption></figure>`).join('')}
  </div></body></html>`;
  // file:// pages may load file:// images; setContent (about:blank) may not.
  const tmp = path.resolve(`${outPrefix}-tmp.html`);
  await fs.writeFile(tmp, html);
  await page.goto(pathToFileURL(tmp).href, { waitUntil: 'load' });
  const out = `${outPrefix}-${String(s + 1).padStart(2, '0')}.png`;
  await page.screenshot({ path: out, fullPage: true });
  outs.push(out);
}
await browser.close();
console.log(outs.join('\n'));

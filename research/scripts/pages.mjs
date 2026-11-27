// Top + full-page captures of extra routes at 1440 and 390.
// Usage (Git Bash: prefix MSYS_NO_PATHCONV=1): node scripts/pages.mjs <slug> <baseUrl> <path1,path2,...>
import { launch, newContext, VIEWPORTS, ensureDir, declineCookies, wheelBy, pathP as path } from './lib.mjs';

const [slug, base, list] = process.argv.slice(2);
const browser = await launch();
for (const vp of [VIEWPORTS[0], VIEWPORTS[3]]) {
  const dir = await ensureDir(path.resolve(slug, 'screenshots', 'pages'));
  const ctx = await newContext(browser, vp);
  const page = await ctx.newPage();
  for (const p of list.split(',')) {
    const name = `${p.replace(/[^\w]+/g, '_').replace(/^_|_$/g, '') || 'root'}-${vp.name}`;
    const res = await page.goto(new URL(p, base).href, { waitUntil: 'load', timeout: 90000 }).catch((e) => null);
    await page.waitForTimeout(3500);
    await declineCookies(page);
    await page.screenshot({ path: path.join(dir, `${name}-top.png`) });
    for (let i = 0; i < 20; i++) { await wheelBy(page, vp.height, vp); await page.waitForTimeout(300); }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(1200);
    await page.screenshot({ path: path.join(dir, `${name}-full.png`), fullPage: true }).catch(() => {});
    console.log(slug, name, res?.status(), page.url());
  }
  await ctx.close();
}
await browser.close();

// Visual capture at all viewports: load frames, viewport/full-page, scroll steps,
// plus (desktop) page transition + inner pages and (mobile) menu open frames.
// Usage: node scripts/capture.mjs <slug> <url> <projectLinkSelector> [extraPaths comma-separated] [viewportNames]
import { launch, newContext, VIEWPORTS, ensureDir, declineCookies, wheelBy, fsP as fs, pathP as path } from './lib.mjs';

const [slug, url, projectSel, extra = '', only = ''] = process.argv.slice(2);
const extraPaths = extra ? extra.split(',') : [];
const vps = only ? VIEWPORTS.filter((v) => only.split(',').includes(v.name)) : VIEWPORTS;
const root = path.resolve(slug, 'screenshots');
const log = { slug, url, viewports: {} };

const browser = await launch();

const shoot = async (page, file, opts = {}) => {
  try { await page.screenshot({ path: file, ...opts }); return true; } catch (e) { return String(e).slice(0, 120); }
};
const toTop = (page) => page.evaluate(() => (window.scrollTo(0, 0)));

async function framesFor(page, dir, prefix, targets) {
  const t0 = Date.now();
  const got = [];
  for (const target of targets) {
    const wait = target - (Date.now() - t0);
    if (wait > 0) await page.waitForTimeout(wait);
    const actual = Date.now() - t0;
    await shoot(page, path.join(dir, `${prefix}-${String(target).padStart(4, '0')}ms.png`));
    got.push({ target, actual });
  }
  return got;
}

for (const vp of vps) {
  const dir = await ensureDir(path.join(root, vp.name));
  const entry = (log.viewports[vp.name] = {});
  const ctx = await newContext(browser, vp);
  const page = await ctx.newPage();

  // 1. Load / preloader frames (fresh context = first visit)
  await page.goto(url, { waitUntil: 'commit', timeout: 90000 });
  entry.loadFrames = await framesFor(page, dir, 'load', [0, 500, 1000, 2000, 3000]);
  await page.waitForLoadState('load').catch(() => {});
  await page.waitForTimeout(2500);
  entry.cookieDeclined = await declineCookies(page);
  await toTop(page);
  await page.waitForTimeout(800);
  await shoot(page, path.join(dir, 'viewport-top.png'));

  // 2. Scroll steps at 25% of viewport height
  const step = Math.round(vp.height * 0.25);
  const steps = [];
  let lastY = -1;
  for (let i = 1; i <= 80; i++) {
    const how = await wheelBy(page, step, vp);
    await page.waitForTimeout(550);
    const y = await page.evaluate(() => Math.round(window.scrollY));
    if (Math.abs(y - lastY) < 2) break;
    lastY = y;
    await shoot(page, path.join(dir, `scroll-${String(i).padStart(3, '0')}-y${y}.png`));
    steps.push({ i, y, how });
  }
  entry.scrollSteps = steps.length;
  entry.maxScrollY = lastY;

  // 3. Full page (after scrolling, so lazy content is loaded)
  await toTop(page);
  await page.waitForTimeout(1000);
  entry.fullPage = await shoot(page, path.join(dir, 'fullpage.png'), { fullPage: true });

  // 4. Mobile: menu open frames
  if (vp.mobile) {
    await toTop(page);
    await page.waitForTimeout(600);
    const menuBtn = page.locator('header button, nav button, button[aria-label*="menu" i], button:has-text("menu"), [aria-controls*="menu" i]').first();
    if (await menuBtn.isVisible({ timeout: 1500 }).catch(() => false)) {
      await menuBtn.click().catch(() => {});
      entry.menuFrames = await framesFor(page, dir, 'menu-open', [0, 150, 300, 600, 1000, 1500]);
      entry.menuLabel = await menuBtn.getAttribute('aria-label').catch(() => null);
      await page.keyboard.press('Escape');
    } else {
      // fall back to any visible header link that looks like a toggle
      entry.menuFrames = 'no menu button found';
    }
  }

  // 5. Desktop 1440: page transition + inner pages
  if (vp.name === '1440') {
    await toTop(page);
    await page.waitForTimeout(800);
    const link = page.locator(projectSel).first();
    if (await link.count()) {
      await link.scrollIntoViewIfNeeded().catch(() => {});
      await page.waitForTimeout(900);
      entry.transitionHref = await link.getAttribute('href');
      await shoot(page, path.join(dir, 'transition-before.png'));
      await link.click({ timeout: 5000 }).catch((e) => (entry.transitionClickErr = String(e).slice(0, 120)));
      const t0 = Date.now();
      const frames = [];
      let n = 0;
      while (Date.now() - t0 < 3000 && n < 30) {
        const t = Date.now() - t0;
        await shoot(page, path.join(dir, `transition-${String(n).padStart(2, '0')}-${String(t).padStart(4, '0')}ms.png`));
        frames.push(t);
        n++;
      }
      entry.transitionFrames = frames;
      entry.transitionUrl = page.url();
      await page.waitForTimeout(1500);
      await shoot(page, path.join(dir, 'inner-project-top.png'));
      // scroll the project page in full-viewport steps
      const innerSteps = [];
      let ly = -1;
      for (let i = 1; i <= 30; i++) {
        await wheelBy(page, vp.height * 0.75, vp);
        await page.waitForTimeout(650);
        const y = await page.evaluate(() => Math.round(window.scrollY));
        if (Math.abs(y - ly) < 2) break;
        ly = y;
        await shoot(page, path.join(dir, `inner-project-scroll-${String(i).padStart(2, '0')}.png`));
        innerSteps.push(y);
      }
      entry.innerProjectSteps = innerSteps.length;
      await toTop(page);
      await page.waitForTimeout(800);
      await shoot(page, path.join(dir, 'inner-project-full.png'), { fullPage: true });
    } else entry.transition = 'project link not found';

    for (const p of extraPaths) {
      const name = p.replace(/[^\w]+/g, '_').replace(/^_|_$/g, '') || 'root';
      await page.goto(new URL(p, url).href, { waitUntil: 'load', timeout: 90000 }).catch(() => {});
      await page.waitForTimeout(3500);
      await shoot(page, path.join(dir, `page-${name}-top.png`));
      // scroll through so lazy/scroll-revealed content renders, then full page
      for (let i = 0; i < 25; i++) { await wheelBy(page, vp.height, vp); await page.waitForTimeout(350); }
      await toTop(page);
      await page.waitForTimeout(1000);
      await shoot(page, path.join(dir, `page-${name}-full.png`), { fullPage: true });
    }
  }
  await ctx.close();
  console.log(`${slug} ${vp.name}: ${JSON.stringify({ steps: entry.scrollSteps, maxY: entry.maxScrollY, menu: entry.menuFrames && typeof entry.menuFrames !== 'string', transition: entry.transitionUrl })}`);
}

await fs.writeFile(path.resolve(slug, 'capture-log.json'), JSON.stringify(log, null, 2));
await browser.close();

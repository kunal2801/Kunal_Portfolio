// Records frame-accurate sequences via the CDP screencast (frames arrive at render rate,
// unlike page.screenshot which is slow on WebGL pages). Saves JPEG frames with timestamps.
// Usage: node scripts/screencast.mjs <slug> <url> <projectLinkSelector>
import { launch, newContext, VIEWPORTS, ensureDir, declineCookies, fsP as fs, pathP as path } from './lib.mjs';

const [slug, url, projectSel] = process.argv.slice(2);
const outRoot = path.resolve(slug, 'screenshots', 'sequences');
const browser = await launch();
const report = {};

async function record(page, name, ms, action) {
  const dir = await ensureDir(path.join(outRoot, name));
  const cdp = await page.context().newCDPSession(page);
  const frames = [];
  let t0 = null;
  cdp.on('Page.screencastFrame', async ({ data, metadata, sessionId }) => {
    const ts = metadata.timestamp * 1000;
    if (t0 === null) t0 = ts;
    frames.push({ t: Math.round(ts - t0), data });
    await cdp.send('Page.screencastFrameAck', { sessionId }).catch(() => {});
  });
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 70, everyNthFrame: 1 });
  const started = Date.now();
  await action?.();
  const remaining = ms - (Date.now() - started);
  if (remaining > 0) await page.waitForTimeout(remaining);
  await cdp.send('Page.stopScreencast').catch(() => {});
  // keep at most ~40 evenly spaced frames
  const step = Math.max(1, Math.ceil(frames.length / 40));
  const kept = frames.filter((_, i) => i % step === 0 || i === frames.length - 1);
  for (const f of kept) await fs.writeFile(path.join(dir, `f-${String(f.t).padStart(5, '0')}ms.jpg`), Buffer.from(f.data, 'base64'));
  report[name] = { frames: frames.length, kept: kept.length, spanMs: frames.at(-1)?.t ?? 0 };
  await cdp.detach().catch(() => {});
}

for (const vp of [VIEWPORTS[0], VIEWPORTS[3]]) {
  const ctx = await newContext(browser, vp);
  const page = await ctx.newPage();
  await page.goto('about:blank');
  // Preloader / intro: start recording before navigation (fresh context = first visit)
  await record(page, `load-${vp.name}`, 5000, () => page.goto(url, { waitUntil: 'commit', timeout: 90000 }));
  await page.waitForTimeout(1500);
  await declineCookies(page);

  if (vp.name === '1440') {
    const link = page.locator(projectSel).first();
    await link.scrollIntoViewIfNeeded().catch(() => {});
    await page.waitForTimeout(1200);
    await record(page, 'transition-1440', 4000, () => link.click({ timeout: 5000 }).catch(() => {}));
    report.transitionUrl = page.url();
    // back navigation transition
    await record(page, 'transition-back-1440', 3500, () => page.goBack().catch(() => {}));
  } else {
    const menuBtn = page.locator('header button, nav button, button[aria-label*="menu" i], [aria-controls]').first();
    if (await menuBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
      await record(page, 'menu-390', 2500, () => menuBtn.click().catch(() => {}));
      await page.keyboard.press('Escape').catch(() => {});
    } else report.menu = 'no menu button visible';
  }
  await ctx.close();
}
// Second visit in same context: does the preloader repeat?
{
  const ctx = await newContext(browser, VIEWPORTS[0]);
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: 'load' });
  await page.waitForTimeout(3000);
  await record(page, 'reload-1440', 3500, () => page.reload({ waitUntil: 'commit' }));
  await ctx.close();
}
await fs.writeFile(path.join(outRoot, 'report.json'), JSON.stringify(report, null, 2));
console.log(slug, JSON.stringify(report));
await browser.close();

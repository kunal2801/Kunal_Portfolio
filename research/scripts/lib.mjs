import { chromium } from 'playwright';
import fs from 'node:fs/promises';
import path from 'node:path';

export const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
export const UA_MOBILE =
  'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36';

export const VIEWPORTS = [
  { name: '1440', width: 1440, height: 900, mobile: false },
  { name: '1920', width: 1920, height: 1080, mobile: false },
  { name: '768', width: 768, height: 1024, mobile: true },
  { name: '390', width: 390, height: 844, mobile: true },
];

export async function launch() {
  return chromium.launch({ args: ['--enable-webgl', '--ignore-gpu-blocklist'] });
}

export async function newContext(browser, vp, extra = {}) {
  return browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    userAgent: vp.mobile ? UA_MOBILE : UA,
    isMobile: vp.mobile && vp.width < 700,
    hasTouch: vp.mobile,
    deviceScaleFactor: 1,
    reducedMotion: 'no-preference',
    ...extra,
  });
}

export async function ensureDir(p) {
  await fs.mkdir(p, { recursive: true });
  return p;
}

/** Decline non-essential cookies if a banner is present (privacy-preserving default). */
export async function declineCookies(page) {
  const btn = page.getByRole('button', { name: /decline|reject|refuse|only necessary|deny/i }).first();
  if (await btn.isVisible({ timeout: 1500 }).catch(() => false)) {
    await btn.click().catch(() => {});
    await page.waitForTimeout(600);
    return true;
  }
  return false;
}

/** Scroll via wheel (so smooth-scroll libraries see real input), fall back to scrollBy. */
export async function wheelBy(page, dy, vp) {
  const before = await page.evaluate(() => window.scrollY);
  await page.mouse.move(vp.width / 2, vp.height / 2);
  await page.mouse.wheel(0, dy);
  await page.waitForTimeout(150);
  const after = await page.evaluate(() => window.scrollY);
  if (Math.abs(after - before) < 2) {
    await page.evaluate((d) => window.scrollBy(0, d), dy);
    return 'scrollBy';
  }
  return 'wheel';
}

export const fsP = fs;
export const pathP = path;

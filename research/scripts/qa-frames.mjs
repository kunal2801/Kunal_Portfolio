// Key-moment frames of the site's animations (production build) into docs/qa/frames.
// Usage: node scripts/qa-frames.mjs [baseUrl]
import { chromium } from 'playwright'
import fs from 'node:fs/promises'
import path from 'node:path'

const base = process.argv[2] ?? 'http://localhost:3100'
const out = path.resolve('..', 'docs', 'qa', 'frames')
await fs.mkdir(out, { recursive: true })
const browser = await chromium.launch()

async function timed(page, prefix, times, start) {
  const t0 = Date.now()
  await start?.()
  for (const t of times) {
    const wait = t - (Date.now() - t0)
    if (wait > 0) await page.waitForTimeout(wait)
    await page.screenshot({ path: path.join(out, `${prefix}-${String(t).padStart(4, '0')}ms.png`) })
  }
}

// Preloader + hero reveal (first visit)
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } })
  const page = await ctx.newPage()
  await timed(page, 'intro', [100, 500, 900, 1300, 1700, 2100, 2600, 3200], () =>
    page.goto(base + '/', { waitUntil: 'commit' }),
  )
  // Scroll sections: layer descent
  for (const [i, y] of [[1, 900], [2, 2200], [3, 3600], [4, 5200]]) {
    await page.mouse.wheel(0, y - (await page.evaluate(() => scrollY)))
    await page.waitForTimeout(1600)
    await page.screenshot({ path: path.join(out, `scroll-${i}.png`) })
  }
  // Route transition: home → work
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.waitForTimeout(800)
  await timed(page, 'route', [60, 200, 350, 500, 700, 1000], () =>
    page.click('header nav a[href="/work"]'),
  )
  await ctx.close()
}
await browser.close()
console.log('frames saved to', out)

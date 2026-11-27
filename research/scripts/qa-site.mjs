// Phase 4 QA for Kunal's portfolio (production build on :3100).
// Screenshots (4 viewports), axe, keyboard pass, reduced-motion pass, route-transition timing.
// Usage: node scripts/qa-site.mjs [baseUrl]
import { chromium } from 'playwright'
import AxeBuilder from '@axe-core/playwright'
import fs from 'node:fs/promises'
import path from 'node:path'

const base = process.argv[2] ?? 'http://localhost:3100'
const out = path.resolve('..', 'docs', 'qa')
const shots = path.join(out, 'screenshots')
await fs.mkdir(shots, { recursive: true })

const VIEWPORTS = [
  { name: '1440', width: 1440, height: 900 },
  { name: '1920', width: 1920, height: 1080 },
  { name: '768', width: 768, height: 1024, mobile: true },
  { name: '390', width: 390, height: 844, mobile: true },
]
const ROUTES = [
  ['home', '/'],
  ['work', '/work'],
  ['case-lis', '/work/lis-platform-modules'],
  ['case-perf', '/work/query-performance-postgres-migration'],
  ['about', '/about'],
  ['contact', '/contact'],
  ['404', '/this-route-does-not-exist'],
]
const skipPreloader = () => sessionStorage.setItem('kv', '1')
const report = { base, axe: {}, keyboard: {}, reducedMotion: {}, transition: null, errors: [] }

const browser = await chromium.launch()

async function scrollThrough(page) {
  const h = await page.evaluate(() => document.documentElement.scrollHeight)
  for (let y = 0; y < h; y += 500) {
    await page.mouse.wheel(0, 500)
    await page.waitForTimeout(120)
  }
  await page.waitForTimeout(800)
}

// 1. Screenshots: viewport (motion on, light), full page (reduced motion = static layer colours)
for (const vp of VIEWPORTS) {
  for (const reduced of [false, true]) {
    const ctx = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      isMobile: vp.width < 700,
      hasTouch: !!vp.mobile,
      colorScheme: 'light',
      reducedMotion: reduced ? 'reduce' : 'no-preference',
    })
    await ctx.addInitScript(skipPreloader)
    const page = await ctx.newPage()
    page.on('pageerror', (e) => report.errors.push(`${vp.name} ${e.message}`))
    for (const [name, route] of ROUTES) {
      await page.goto(base + route, { waitUntil: 'networkidle' })
      await page.waitForTimeout(1800)
      if (!reduced) {
        await page.screenshot({ path: path.join(shots, `${vp.name}-${name}-top.png`) })
      } else {
        await scrollThrough(page)
        await page.evaluate(() => window.scrollTo(0, 0))
        await page.waitForTimeout(300)
        await page.screenshot({ path: path.join(shots, `${vp.name}-${name}-full.png`), fullPage: true })
      }
    }
    await ctx.close()
  }
}

// Dark theme samples
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: 'dark', reducedMotion: 'reduce' })
  await ctx.addInitScript(skipPreloader)
  const page = await ctx.newPage()
  for (const [name, route] of ROUTES.slice(0, 3)) {
    await page.goto(base + route, { waitUntil: 'networkidle' })
    await page.waitForTimeout(800)
    await page.screenshot({ path: path.join(shots, `dark-1440-${name}-full.png`), fullPage: true })
  }
  await ctx.close()
}

// 2. axe (WCAG 2.x A/AA) on every route, light + dark, desktop + phone. Reduced motion so nothing is mid-animation.
for (const [scheme, vp] of [['light', VIEWPORTS[0]], ['dark', VIEWPORTS[0]], ['light', VIEWPORTS[3]]]) {
  const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, colorScheme: scheme, reducedMotion: 'reduce' })
  await ctx.addInitScript(skipPreloader)
  const page = await ctx.newPage()
  for (const [name, route] of ROUTES) {
    await page.goto(base + route, { waitUntil: 'networkidle' })
    await page.waitForTimeout(500)
    const res = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze()
    report.axe[`${scheme}-${vp.name}-${name}`] = res.violations.map((v) => ({
      id: v.id,
      impact: v.impact,
      help: v.help,
      nodes: v.nodes.slice(0, 4).map((n) => `${n.target.join(' ')} :: ${(n.failureSummary || '').replace(/\s+/g, ' ').slice(0, 160)}`),
    }))
  }
  await ctx.close()
}

// 3. Keyboard pass (home, desktop): tab order, visible focus, skip link
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } })
  await ctx.addInitScript(skipPreloader)
  const page = await ctx.newPage()
  await page.goto(base + '/', { waitUntil: 'networkidle' })
  await page.waitForTimeout(1500)
  const stops = []
  for (let i = 0; i < 18; i++) {
    await page.keyboard.press('Tab')
    stops.push(
      await page.evaluate(() => {
        const el = document.activeElement
        const cs = getComputedStyle(el)
        const r = el.getBoundingClientRect()
        return {
          tag: el.tagName.toLowerCase(),
          text: (el.getAttribute('aria-label') || el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40),
          outline: `${cs.outlineStyle} ${cs.outlineWidth} ${cs.outlineColor}`,
          visible: r.width > 0 && r.height > 0 && r.top < innerHeight && r.bottom > 0,
        }
      }),
    )
    if (i === 0) await page.screenshot({ path: path.join(shots, 'keyboard-skip-link.png'), clip: { x: 0, y: 0, width: 600, height: 120 } })
  }
  // Skip link moves focus into <main>
  await page.goto(base + '/', { waitUntil: 'networkidle' })
  await page.keyboard.press('Tab')
  await page.keyboard.press('Enter')
  await page.waitForTimeout(300)
  const afterSkip = await page.evaluate(() => document.activeElement?.id || document.activeElement?.tagName)
  // Focus a work row: preview docks
  await page.focus('a[href="/work/lis-platform-modules"]')
  await page.waitForTimeout(500)
  await page.screenshot({ path: path.join(shots, 'keyboard-work-row-focus.png') })
  report.keyboard = { stops, afterSkip }
  await ctx.close()
}

// 4. Reduced motion: no Lenis, no hidden reveal content, no preloader
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' })
  const page = await ctx.newPage()
  await page.goto(base + '/', { waitUntil: 'networkidle' })
  await page.waitForTimeout(300)
  report.reducedMotion = await page.evaluate(() => ({
    htmlClass: document.documentElement.className,
    lenis: document.documentElement.classList.contains('lenis'),
    preloaderVisible: getComputedStyle(document.querySelector('.preloader')).display !== 'none',
    hiddenReveals: [...document.querySelectorAll('[data-reveal]')].filter((el) => getComputedStyle(el).visibility === 'hidden').length,
    heroText: document.querySelector('h1')?.textContent,
  }))
  await page.screenshot({ path: path.join(shots, 'reduced-motion-home-0.3s.png') })
  await ctx.close()
}

// 5. No-JS: content visible
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, javaScriptEnabled: false })
  const page = await ctx.newPage()
  await page.goto(base + '/work/lis-platform-modules', { waitUntil: 'load' })
  report.noJs = await page.evaluate(() => ({
    h1: document.querySelector('h1')?.textContent,
    hiddenReveals: [...document.querySelectorAll('[data-reveal]')].filter((el) => getComputedStyle(el).visibility === 'hidden').length,
    chapters: document.querySelectorAll('[data-chapter]').length,
  }))
  await page.screenshot({ path: path.join(shots, 'no-js-case-study.png') })
  await ctx.close()
}

await fs.writeFile(path.join(out, 'qa-results.json'), JSON.stringify(report, null, 2))
const axeCount = Object.values(report.axe).reduce((n, v) => n + v.length, 0)
console.log(`screenshots done; axe violations (rule×page): ${axeCount}; pageerrors: ${report.errors.length}`)
console.log(JSON.stringify({ reduced: report.reducedMotion, noJs: report.noJs, afterSkip: report.keyboard.afterSkip }))
await browser.close()

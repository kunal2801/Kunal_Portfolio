// Lighthouse (mobile, default throttling) against the production build.
// Usage: node scripts/qa-lighthouse.mjs [baseUrl]
import lighthouse from 'lighthouse'
import { launch } from 'chrome-launcher'
import { chromium } from 'playwright'
import fs from 'node:fs/promises'
import path from 'node:path'

const base = process.argv[2] ?? 'http://localhost:3100'
const routes = ['/', '/work', '/work/query-performance-postgres-migration', '/about', '/contact']
const out = path.resolve('..', 'docs', 'qa', 'lighthouse')
await fs.mkdir(out, { recursive: true })

const chrome = await launch({ chromePath: chromium.executablePath(), chromeFlags: ['--headless=new', '--no-sandbox'] })
const rows = []
for (const r of routes) {
  const res = await lighthouse(base + r, {
    port: chrome.port,
    output: ['html', 'json'],
    onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
    formFactor: 'mobile',
  })
  const name = r === '/' ? 'home' : r.replace(/\//g, '_').replace(/^_/, '')
  await fs.writeFile(path.join(out, `${name}.html`), res.report[0])
  const lhr = res.lhr
  const score = (k) => Math.round((lhr.categories[k]?.score ?? 0) * 100)
  const audit = (k) => lhr.audits[k]?.displayValue ?? ''
  const failing = Object.values(lhr.audits)
    .filter((a) => a.score !== null && a.score < 0.9 && a.scoreDisplayMode !== 'informative' && a.scoreDisplayMode !== 'notApplicable' && a.scoreDisplayMode !== 'manual')
    .map((a) => `${a.id}(${a.score})`)
    .slice(0, 12)
  rows.push({
    route: r,
    perf: score('performance'),
    a11y: score('accessibility'),
    bp: score('best-practices'),
    seo: score('seo'),
    LCP: audit('largest-contentful-paint'),
    CLS: audit('cumulative-layout-shift'),
    TBT: audit('total-blocking-time'),
    FCP: audit('first-contentful-paint'),
    failing: failing.join(' '),
  })
  console.log(JSON.stringify(rows.at(-1)))
}
await fs.writeFile(path.join(out, 'summary.json'), JSON.stringify(rows, null, 2))
await chrome.kill()

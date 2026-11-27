import lighthouse from 'lighthouse'
import { launch } from 'chrome-launcher'
import { chromium } from 'playwright'
const url = process.argv[2] ?? 'http://localhost:3100/'
const chrome = await launch({ chromePath: chromium.executablePath(), chromeFlags: ['--headless=new'] })
for (let i = 0; i < 3; i++) {
  const { lhr } = await lighthouse(url, { port: chrome.port, onlyCategories: ['performance'], formFactor: 'mobile' })
  const a = lhr.audits
  const js = (a['network-requests'].details.items || []).filter((r) => r.resourceType === 'Script').reduce((n, r) => n + r.transferSize, 0)
  console.log(JSON.stringify({ run: i + 1, perf: Math.round(lhr.categories.performance.score * 100), TBT: a['total-blocking-time'].displayValue, benchmarkIndex: lhr.environment.benchmarkIndex, jsKB: Math.round(js / 1024) }))
}
await chrome.kill()

import lighthouse from 'lighthouse'
import { launch } from 'chrome-launcher'
import { chromium } from 'playwright'
const url = process.argv[2] ?? 'http://localhost:3100/'
const chrome = await launch({ chromePath: chromium.executablePath(), chromeFlags: ['--headless=new'] })
const { lhr } = await lighthouse(url, { port: chrome.port, onlyCategories: ['accessibility', 'performance'], formFactor: 'mobile' })
for (const ref of lhr.categories.accessibility.auditRefs) {
  const a = lhr.audits[ref.id]
  if (a.score !== null && a.score < 1) console.log('A11Y FAIL', a.id, a.title, JSON.stringify(a.details?.items?.slice(0, 3)?.map((i) => i.node?.snippet || i.node?.selector)))
}
const a = lhr.audits
console.log('perf', Math.round(lhr.categories.performance.score * 100), 'TBT', a['total-blocking-time'].displayValue)
for (const i of (a['long-tasks']?.details?.items ?? []).slice(0, 8)) console.log(' long', Math.round(i.startTime), Math.round(i.duration), (i.url || '').slice(-50))
await chrome.kill()

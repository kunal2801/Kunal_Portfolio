// Main-thread breakdown for one URL (helps find TBT sources).
import lighthouse from 'lighthouse'
import { launch } from 'chrome-launcher'
import { chromium } from 'playwright'
const url = process.argv[2] ?? 'http://localhost:3100/'
const chrome = await launch({ chromePath: chromium.executablePath(), chromeFlags: ['--headless=new'] })
const { lhr } = await lighthouse(url, { port: chrome.port, onlyCategories: ['performance'], formFactor: 'mobile' })
const a = lhr.audits
console.log('perf', Math.round(lhr.categories.performance.score * 100), 'TBT', a['total-blocking-time'].displayValue)
console.log('bootup:'); for (const i of a['bootup-time'].details.items.slice(0, 8)) console.log(' ', Math.round(i.total), 'ms total /', Math.round(i.scripting), 'ms script', i.url.slice(-70))
console.log('mainthread:'); for (const i of a['mainthread-work-breakdown'].details.items) console.log(' ', i.groupLabel, Math.round(i.duration))
console.log('long tasks:'); for (const i of (a['long-tasks']?.details?.items ?? []).slice(0, 8)) console.log(' ', Math.round(i.startTime), Math.round(i.duration), (i.url || '').slice(-60))
console.log('unused js:'); for (const i of (a['unused-javascript']?.details?.items ?? []).slice(0, 6)) console.log(' ', Math.round(i.totalBytes / 1024), 'KB total,', Math.round(i.wastedBytes / 1024), 'KB unused', i.url.slice(-60))
await chrome.kill()

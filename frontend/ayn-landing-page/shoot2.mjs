import { chromium } from 'playwright'
const AR = process.argv[2] === 'ar'
const W = parseInt(process.argv[3] || '1440')
const targets = JSON.parse(process.argv[4])
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'] })
const ctx = await b.newContext({ viewport: { width: W, height: W < 500 ? 844 : 1000 }, deviceScaleFactor: 1 })
if (AR) await ctx.addInitScript(() => { localStorage.setItem('ayn-ui-language','ar') })
const p = await ctx.newPage()
await p.goto('http://localhost:3142/', { waitUntil: 'networkidle', timeout: 60000 })
await p.waitForTimeout(1500)
for (const [needle, name] of targets) {
  const ok = await p.evaluate((n) => {
    const all = Array.from(document.querySelectorAll('h1,h2,h3,h4,p,span,div,footer,a'))
    const el = all.find(e => e.textContent && e.textContent.trim() === n) || all.find(e => e.textContent && e.textContent.includes(n))
    if (!el) return false
    el.scrollIntoView({ block: 'center' })
    return true
  }, needle)
  await p.waitForTimeout(1200)
  await p.evaluate(() => document.querySelectorAll('nextjs-portal').forEach(e => e.remove()))
  await p.screenshot({ path: `/tmp/shots/${name}.png` })
  console.log(name, ok ? 'found' : 'MISSING')
}
await b.close()

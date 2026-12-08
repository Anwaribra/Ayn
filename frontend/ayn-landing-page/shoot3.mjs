import { chromium } from 'playwright'
const AR = process.argv[2] === 'ar'
const W = parseInt(process.argv[3])
const targets = JSON.parse(process.argv[4])
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'] })
const ctx = await b.newContext({ viewport: { width: W, height: W < 500 ? 844 : 1000 } })
if (AR) await ctx.addInitScript(() => { localStorage.setItem('ayn-ui-language','ar') })
const p = await ctx.newPage()
await p.goto('http://localhost:3142/', { waitUntil: 'networkidle', timeout: 60000 })
await p.waitForTimeout(1500)
for (const [needle, name] of targets) {
  const ok = await p.evaluate((n) => {
    const leaf = Array.from(document.querySelectorAll('p,span,h1,h2,h3,h4,a,li'))
      .filter(e => e.children.length === 0 && e.textContent && e.textContent.includes(n))
    if (!leaf.length) return false
    leaf[0].scrollIntoView({ block: 'center' })
    return true
  }, needle)
  await p.waitForTimeout(1100)
  await p.evaluate(() => document.querySelectorAll('nextjs-portal').forEach(e => e.remove()))
  await p.screenshot({ path: `/tmp/shots/${name}.png` })
  console.log(name, ok ? 'found' : 'MISSING')
}
await b.close()

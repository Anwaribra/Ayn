import { chromium } from 'playwright'
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'] })
for (const [lang,w] of [['ar',1440],['en',1440]]) {
  const ctx = await b.newContext({ viewport: { width: w, height: 1000 } })
  if (lang==='ar') await ctx.addInitScript(() => { localStorage.setItem('ayn-ui-language','ar') })
  const p = await ctx.newPage()
  await p.goto('http://localhost:3142/', { waitUntil: 'networkidle' })
  await p.waitForTimeout(1200)
  const el = p.locator('a[href*="thinkerlab"]').first()
  await el.scrollIntoViewIfNeeded()
  await p.waitForTimeout(800)
  const t = await el.innerText()
  const box = await el.boundingBox()
  await p.screenshot({ path: `/tmp/shots/qa4-${lang}-credit.png`, clip: { x: Math.max(0, box.x-60), y: Math.max(0, box.y-40), width: Math.min(600, box.width+120), height: box.height+80 } })
  console.log(lang, JSON.stringify(t), JSON.stringify(box))
  await ctx.close()
}
await b.close()

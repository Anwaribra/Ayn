import { chromium } from 'playwright'
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'] })
for (const [lang,w] of [['ar',1440],['en',1440]]) {
  const ctx = await b.newContext({ viewport: { width: w, height: 1000 } })
  if (lang==='ar') await ctx.addInitScript(() => { localStorage.setItem('ayn-ui-language','ar') })
  const p = await ctx.newPage()
  await p.goto('http://localhost:3142/', { waitUntil: 'networkidle' }); await p.waitForTimeout(1000)
  const r = await p.evaluate(() => {
    const a = document.querySelector('a[href*="thinkerlab"]')
    const cs = getComputedStyle(a)
    const mark = a.querySelector('span')
    const mb = mark.getBoundingClientRect(), ab = a.getBoundingClientRect()
    const rng = document.createRange(); rng.selectNodeContents(a)
    const tb = rng.getBoundingClientRect()
    return { dir: cs.direction, anchor: [Math.round(ab.x), Math.round(ab.width)], mark: [Math.round(mb.x), Math.round(mb.width)], text: [Math.round(tb.x), Math.round(tb.width)], htmlDir: document.documentElement.dir, bodyDir: getComputedStyle(document.body).direction }
  })
  console.log(lang, JSON.stringify(r))
  await ctx.close()
}
// AR 390 fold
const ctx = await b.newContext({ viewport: { width: 390, height: 844 } })
await ctx.addInitScript(() => { localStorage.setItem('ayn-ui-language','ar') })
const p = await ctx.newPage(); await p.goto('http://localhost:3142/', { waitUntil: 'networkidle' }); await p.waitForTimeout(1600)
await p.evaluate(() => window.scrollTo(0,0)); await p.waitForTimeout(400)
await p.screenshot({ path: '/tmp/shots/qa5-ar-390-fold.png' })
const hero = await p.evaluate(() => (document.body.innerText.match(/\d+\s*من\s*\d+\s*معيارًا/)||['none'])[0])
console.log('390 hero', hero)
await b.close()

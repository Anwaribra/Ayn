import { chromium } from 'playwright'
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'] })
const ctx = await b.newContext({ viewport: { width: 1440, height: 1000 } })
await ctx.addInitScript(() => { localStorage.setItem('ayn-ui-language','ar') })
const p = await ctx.newPage(); await p.goto('http://localhost:3142/', { waitUntil: 'networkidle' }); await p.waitForTimeout(1400)
const r = await p.evaluate(() => {
  const list = Array.from(document.querySelectorAll('a[href*="thinkerlab"]'))
  return list.map((a, i) => {
    const ab = a.getBoundingClientRect()
    const mark = a.querySelector('span')
    const mb = mark.getBoundingClientRect()
    const tn = Array.from(a.childNodes).find(n => n.nodeType === 3)
    const rg = document.createRange(); rg.selectNodeContents(tn)
    const rects = Array.from(rg.getClientRects()).map(x => Math.round(x.x))
    return { i, inFooter: !!a.closest('footer'), anchorX: Math.round(ab.x), anchorW: Math.round(ab.width), markX: Math.round(mb.x), markRight: Math.round(mb.right), textRects: rects, text: tn.textContent.trim(), dir: getComputedStyle(a).direction }
  })
})
console.log(JSON.stringify(r, null, 1))
await b.close()

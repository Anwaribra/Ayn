import { chromium } from 'playwright'
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'] })
const ctx = await b.newContext({ viewport: { width: 390, height: 844 } })
await ctx.addInitScript(() => { localStorage.setItem('ayn-ui-language','ar') })
const p = await ctx.newPage(); await p.goto('http://localhost:3142/', { waitUntil: 'networkidle' }); await p.waitForTimeout(1500)
const h = await p.evaluateHandle(() => {
  const leaf = Array.from(document.querySelectorAll('span,p,div')).filter(e => e.children.length===0 && e.textContent.includes('معيارًا'))
  const el = leaf[0]; const wrap = el.closest('div') || el
  wrap.scrollIntoView({ block: 'center' }); return wrap
})
await p.waitForTimeout(600)
await p.evaluate(() => document.querySelectorAll('nextjs-portal').forEach(e=>e.remove()))
const el = h.asElement()
await el.screenshot({ path: '/tmp/shots/qa6-ar-390-criteria.png' })
console.log(await el.innerText())
await b.close()

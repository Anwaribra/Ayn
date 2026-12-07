import { chromium } from '/tmp/ayn/frontend/ayn-landing-page/node_modules/playwright/index.mjs'
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'] })
const p = await b.newPage({ viewport: { width: 1440, height: 1000 } })
await p.addInitScript(() => window.localStorage.setItem('ayn-ui-language', 'ar'))
await p.goto('http://localhost:3118/', { waitUntil: 'domcontentloaded', timeout: 120000 })
await p.waitForTimeout(4500)
await p.addStyleTag({ content: 'nextjs-portal{display:none!important}' })
// scroll through so reveal-on-scroll sections mount
for (let y = 0; y < 12; y++) { await p.evaluate(v => window.scrollTo(0, v), y * 900); await p.waitForTimeout(320) }
await p.evaluate(() => window.scrollTo(0, 0)); await p.waitForTimeout(600)
const left = await p.evaluate(() => {
  const wl = /^(Ayn|Horus|ISO|NCAAA|ABET|QS|MOE|AES|AI|EN|AR|Ayn Platform|Thinker)$/i
  const out = new Map()
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
  while (walk.nextNode()) {
    const n = walk.currentNode, t = n.textContent.trim()
    if (!t || t.length < 3) continue
    if (!/[A-Za-z]{3}/.test(t)) continue
    const el = n.parentElement
    if (!el || el.closest('script,style,nextjs-portal')) continue
    const cs = getComputedStyle(el)
    if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity === 0) continue
    if (el.closest('[aria-hidden="true"]')) continue
    const words = t.split(/\s+/).filter(w => /[A-Za-z]{3}/.test(w) && !wl.test(w.replace(/[.,:;!?()]/g, '')))
    if (!words.length) continue
    const r = el.getBoundingClientRect()
    out.set(t.slice(0, 90), Math.round(r.top + window.scrollY))
  }
  return [...out.entries()].map(([t, y]) => y + ' :: ' + t).sort((a, b) => parseInt(a) - parseInt(b))
})
console.log(left.join('\n'))
console.log('---count', left.length)
await p.screenshot({ path: '/tmp/shots/ar-audit-1440.png', fullPage: true })
await b.close()

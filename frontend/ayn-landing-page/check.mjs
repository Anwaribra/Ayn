import { chromium } from 'playwright'
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'] })
for (const [lang, w] of [['en',1440],['ar',1440],['ar',390]]) {
  const ctx = await b.newContext({ viewport: { width: w, height: 900 } })
  if (lang==='ar') await ctx.addInitScript(() => { localStorage.setItem('ayn-ui-language','ar') })
  const p = await ctx.newPage()
  await p.goto('http://localhost:3142/', { waitUntil: 'networkidle' })
  await p.waitForTimeout(1200)
  const out = await p.evaluate(() => {
    const txt = document.body.innerText
    const has = (s) => txt.includes(s)
    const latin = (txt.match(/[A-Za-z][A-Za-z ]{3,}/g)||[]).slice(0,0)
    return { autoTag: has('Auto-tag')||has('auto-tag'), tagged: has('Tagged and mapped'), arSign: has('الاعتماد النهائي بيدك'), arHow: has('سير العمل'), arRep: has('التقارير'), arTrace: has('جاهز للتدقيق'), arGap: has('تحليل الفجوات من حورس'), arCredit: has('صُنع بواسطة Thinker'), enGap: has('Horus Gap Analysis'), hero: (txt.match(/\d+\s*(?:of|من)\s*\d+\s*(?:criteria|معيارًا)/)||['none'])[0] }
  })
  console.log(lang, w, JSON.stringify(out))
  await ctx.close()
}
await b.close()

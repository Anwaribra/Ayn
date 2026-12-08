const { chromium } = require('playwright');
const tag = process.argv[2]||'p2';
const cases = [[1440,'en'],[1440,'ar'],[390,'en'],[390,'ar']];
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'] });
  for (const [w,lang] of cases) {
    const ctx = await b.newContext({ viewport: { width: w, height: w===390?844:900 } });
    const p = await ctx.newPage();
    await p.addInitScript(l => { try { localStorage.setItem('ayn-ui-language', l); } catch(e){} }, lang);
    await p.goto('http://localhost:3142/', { waitUntil: 'networkidle', timeout: 60000 });
    await p.waitForTimeout(2000);
    await p.evaluate(() => document.querySelectorAll('nextjs-portal').forEach(n => n.remove()));
    await p.screenshot({ path: `/tmp/shots/${tag}-${lang}-${w}-fold.png` });
    for (const [name, sel] of [['band','#horus-intelligence'],['how','#how-it-works'],['foot','footer']]) {
      const el = await p.$(sel); if (!el) { console.log('missing', sel); continue; }
      await p.evaluate(s => { const e=document.querySelector(s); window.scrollTo(0, e.getBoundingClientRect().top + window.scrollY - 40); }, sel);
      await p.waitForTimeout(900);
      await p.screenshot({ path: `/tmp/shots/${tag}-${lang}-${w}-${name}.png` });
    }
    await ctx.close();
  }
  await b.close();
})();

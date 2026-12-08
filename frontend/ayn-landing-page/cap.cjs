const { chromium } = require('playwright');
const cases = process.argv[2] ? JSON.parse(process.argv[2]) : [[1440,'en'],[1280,'en'],[390,'en'],[1440,'ar'],[390,'ar']];
const tag = process.argv[3] || 'p';
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'] });
  for (const [w,lang] of cases) {
    const ctx = await b.newContext({ viewport: { width: w, height: w===390?844:(w===1280?800:900) } });
    const p = await ctx.newPage();
    await p.addInitScript(l => { try { localStorage.setItem('ayn-ui-language', l); } catch(e){} }, lang);
    await p.goto('http://localhost:3142/', { waitUntil: 'networkidle', timeout: 60000 });
    await p.waitForTimeout(2200);
    await p.evaluate(() => document.querySelectorAll('nextjs-portal').forEach(n => n.remove()));
    await p.screenshot({ path: `/tmp/shots/${tag}-${lang}-${w}-fold.png` });
    await p.screenshot({ path: `/tmp/shots/${tag}-${lang}-${w}-full.png`, fullPage: true });
    const m = await p.evaluate(() => {
      const h1 = document.querySelector('h1'); const cs = getComputedStyle(h1);
      const mock = document.querySelector('[aria-hidden="true"][dir]') || document.querySelector('section');
      const r = mock.getBoundingClientRect();
      return { h1px: cs.fontSize, h1lh: cs.lineHeight, h1h: Math.round(h1.getBoundingClientRect().height), mockTop: Math.round(r.top), pageH: document.body.scrollHeight };
    });
    console.log(w, lang, JSON.stringify(m));
    await ctx.close();
  }
  await b.close();
})();

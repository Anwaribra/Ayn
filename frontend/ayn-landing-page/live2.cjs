const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'] });
  for (const [w,lang] of [[1440,'en'],[1280,'en'],[390,'ar']]) {
    const ctx = await b.newContext({ viewport: { width: w, height: w===390?844:(w===1280?800:900) } });
    const p = await ctx.newPage();
    await p.addInitScript(l => { try { localStorage.setItem('ayn-ui-language', l); } catch(e){} }, lang);
    await p.goto('https://aynplatform.app/', { waitUntil: 'networkidle', timeout: 60000 });
    await p.waitForTimeout(2000);
    await p.evaluate(() => document.querySelectorAll('nextjs-portal').forEach(n => n.remove()));
    await p.screenshot({ path: `/tmp/shots/L2-${lang}-${w}-fold.png` });
    const m = await p.evaluate(() => {
      const h1 = document.querySelector('h1'); const cs = getComputedStyle(h1);
      const nav = document.querySelector('header'); const f = document.querySelector('footer');
      return { h1: cs.fontSize, navH: nav ? Math.round(nav.getBoundingClientRect().height) : 0,
        footW: f ? Math.round(f.firstElementChild.getBoundingClientRect().width) : 0,
        horusAI: document.body.innerText.includes('Horus AI') };
    });
    console.log(w, lang, JSON.stringify(m));
    if (w === 1440) { const f = await p.$('footer'); await p.evaluate(() => { const e=document.querySelector('footer'); window.scrollTo(0, e.getBoundingClientRect().top + window.scrollY - 60); }); await p.waitForTimeout(700); await p.screenshot({ path: '/tmp/shots/L2-foot.png' }); }
    await ctx.close();
  }
  await b.close();
})();

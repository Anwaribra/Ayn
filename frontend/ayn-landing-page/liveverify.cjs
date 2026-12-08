const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'] });
  const cases = [[1440,'en'],[1440,'ar'],[390,'en'],[390,'ar']];
  for (const [w,lang] of cases) {
    const ctx = await b.newContext({ viewport: { width: w, height: w===390?844:900 }, deviceScaleFactor: 1 });
    const p = await ctx.newPage();
    await p.addInitScript(l => { try { localStorage.setItem('ayn-ui-language', l); } catch(e){} }, lang);
    await p.goto('https://aynplatform.app/', { waitUntil: 'networkidle', timeout: 60000 });
    await p.waitForTimeout(2500);
    await p.evaluate(() => document.querySelectorAll('nextjs-portal').forEach(n => n.remove()));
    await p.screenshot({ path: `/tmp/shots/lv-${lang}-${w}-fold.png` });
    await p.screenshot({ path: `/tmp/shots/lv-${lang}-${w}-full.png`, fullPage: true });
    const info = await p.evaluate(() => {
      const t = document.body.innerText;
      return { lang: document.documentElement.lang, dir: document.documentElement.dir,
        cba: t.includes('CBA-2026'), vault: t.includes('Evidence Vault'), sample: /SAMPLE|نموذج توضيحي/.test(t),
        h1: (document.querySelector('h1')||{}).innerText, height: document.body.scrollHeight };
    });
    console.log(w, lang, JSON.stringify(info));
    await ctx.close();
  }
  await b.close();
})();

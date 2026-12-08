const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'] });
  for (const [W, L] of [[390,'ar'],[1440,'en']]) {
    const p = await b.newPage({ viewport: { width: W, height: W < 500 ? 844 : 1000 } });
    await p.addInitScript((l) => { try { localStorage.setItem('ayn-ui-language', l); } catch (e) {} }, L);
    await p.goto('http://localhost:3142/', { waitUntil: 'networkidle', timeout: 90000 });
    await p.waitForTimeout(900);
    const nav = await p.evaluate(() => {
      const out = [];
      document.querySelectorAll('header, nav').forEach(e => {
        const r = e.getBoundingClientRect(); const cs = getComputedStyle(e);
        out.push({ tag: e.tagName, pos: cs.position, top: Math.round(r.top), bottom: Math.round(r.bottom), h: Math.round(r.height) });
      });
      const brand = Array.from(document.querySelectorAll('a')).find(a => /ayn|عين/i.test(a.textContent || '') && a.getBoundingClientRect().top < 120 && a.getBoundingClientRect().height > 10);
      if (brand) { const r = brand.closest('div').getBoundingClientRect(); out.push({ brandPillTop: Math.round(r.top), brandPillBottom: Math.round(r.bottom) }); }
      return out;
    });
    console.log(W, L, JSON.stringify(nav));
    await p.close();
  }
  await b.close();
})();

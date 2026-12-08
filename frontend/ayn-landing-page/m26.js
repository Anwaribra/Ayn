const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'] });
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  await p.addInitScript(() => { try { localStorage.setItem('ayn-ui-language','ar'); } catch (e) {} });
  await p.goto('http://localhost:3142/', { waitUntil: 'networkidle', timeout: 90000 });
  await p.evaluate(async () => { const s = innerHeight * 0.8; for (let y = 0; y < document.body.scrollHeight; y += s) { scrollTo({ top: y, behavior: 'instant' }); await new Promise(r => setTimeout(r, 60)); } });
  await p.waitForTimeout(600);
  const r = await p.evaluate(() => {
    const wrap = document.querySelector('.dark-features-card');
    const sec = wrap.querySelector('section');
    const sr = sec.getBoundingClientRect();
    const wide = [];
    sec.querySelectorAll('*').forEach(el => {
      const rect = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      if (rect.width > 380) wide.push({ w: Math.round(rect.width), pos: cs.position, left: Math.round(rect.left - sr.left), right: Math.round(rect.right - sr.right), cls: (el.className||'').toString().slice(0,60) });
    });
    return { secW: Math.round(sr.width), secSW: sec.scrollWidth, wide: wide.slice(0,6) };
  });
  console.log(JSON.stringify(r, null, 1));
  await b.close();
})();

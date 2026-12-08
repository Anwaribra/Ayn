const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'] });
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  await p.addInitScript(() => { try { localStorage.setItem('ayn-ui-language','ar'); } catch (e) {} });
  await p.goto('http://localhost:3142/', { waitUntil: 'networkidle', timeout: 90000 });
  await p.evaluate(async () => { const s = innerHeight * 0.8; for (let y = 0; y < document.body.scrollHeight; y += s) { scrollTo({ top: y, behavior: 'instant' }); await new Promise(r => setTimeout(r, 60)); } });
  await p.waitForTimeout(600);
  const r = await p.evaluate(() => {
    const sec = document.querySelector('.dark-card-base section');
    const sr = sec.getBoundingClientRect();
    const out = [];
    sec.querySelectorAll('*').forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 380 && getComputedStyle(el).position === 'absolute') {
        out.push({ w: Math.round(rect.width), leftVsSection: Math.round(rect.left - sr.left), rightVsSection: Math.round(rect.right - sr.right), cls: (el.className||'').toString().slice(0,70) });
      }
    });
    return { secW: Math.round(sr.width), glow: out.slice(0,5) };
  });
  console.log(JSON.stringify(r, null, 1));
  await b.close();
})();

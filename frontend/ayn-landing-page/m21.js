const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'] });
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  await p.addInitScript(() => { try { localStorage.setItem('ayn-ui-language','ar'); } catch (e) {} });
  await p.goto('http://localhost:3142/', { waitUntil: 'networkidle', timeout: 90000 });
  await p.evaluate(async () => { const s = innerHeight * 0.8; for (let y = 0; y < document.body.scrollHeight; y += s) { scrollTo({ top: y, behavior: 'instant' }); await new Promise(r => setTimeout(r, 60)); } });
  await p.waitForTimeout(600);
  const r = await p.evaluate(() => {
    const root = document.querySelector('#horus-intelligence');
    const wide = [];
    root.querySelectorAll('*').forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 360) wide.push({ tag: el.tagName, w: Math.round(rect.width), left: Math.round(rect.left), right: Math.round(rect.right), cls: (el.className||'').toString().slice(0,80), txt: (el.textContent||'').trim().slice(0,25) });
    });
    // also the product surface filename column
    const prod = document.querySelector('#product');
    const names = prod ? Array.from(prod.querySelectorAll('span.min-w-0')).slice(0,3).map(s => ({ w: Math.round(s.getBoundingClientRect().width), sw: s.scrollWidth, txt: (s.textContent||'').slice(0,30) })) : [];
    const grid = prod ? Array.from(prod.querySelectorAll('div')).filter(d => (d.className||'').toString().includes('grid-cols-[')).slice(0,3).map(d => ({ cls: (d.className||'').toString().slice(0,90), w: Math.round(d.getBoundingClientRect().width), sw: d.scrollWidth })) : [];
    return { wide: wide.slice(0, 12), names, grid };
  });
  console.log(JSON.stringify(r, null, 1));
  await b.close();
})();

const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'] });
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  await p.addInitScript(() => { try { localStorage.setItem('ayn-ui-language','ar'); } catch (e) {} });
  await p.goto('http://localhost:3142/', { waitUntil: 'networkidle', timeout: 90000 });
  await p.evaluate(async () => { const s = innerHeight * 0.8; for (let y = 0; y < document.body.scrollHeight; y += s) { scrollTo({ top: y, behavior: 'instant' }); await new Promise(r => setTimeout(r, 60)); } });
  await p.waitForTimeout(600);
  const r = await p.evaluate(() => {
    const card = document.querySelector('.dark-card-base');
    const out = [];
    card.querySelectorAll('*').forEach(el => {
      const over = el.scrollWidth - el.clientWidth;
      if (over > 8 && el.clientWidth > 0) {
        const cs = getComputedStyle(el);
        out.push({ over, tag: el.tagName, sw: el.scrollWidth, cw: el.clientWidth, ox: cs.overflowX, ws: cs.whiteSpace, cls: (el.className||'').toString().slice(0,70), txt: (el.textContent||'').trim().slice(0,35) });
      }
    });
    out.sort((a,b) => b.over - a.over);
    return { cardSW: card.scrollWidth, cardCW: card.clientWidth, top: out.slice(0, 10) };
  });
  console.log(JSON.stringify(r, null, 1));
  await b.close();
})();

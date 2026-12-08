const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'] });
  for (const [W, L] of [[390,'ar'],[1440,'en']]) {
    const p = await b.newPage({ viewport: { width: W, height: W < 500 ? 844 : 1000 } });
    await p.addInitScript((l) => { try { localStorage.setItem('ayn-ui-language', l); } catch (e) {} }, L);
    await p.goto('http://localhost:3142/', { waitUntil: 'networkidle', timeout: 90000 });
    await p.evaluate(async () => { const s = innerHeight * 0.8; for (let y = 0; y < document.body.scrollHeight; y += s) { scrollTo({ top: y, behavior: 'instant' }); await new Promise(r => setTimeout(r, 80)); } scrollTo({ top: 0, behavior: 'instant' }); });
    await p.waitForTimeout(900);
    const r = await p.evaluate(() => {
      const out = { docCells: [], featureDeco: [] };
      document.querySelectorAll('*').forEach(el => {
        if (el.children.length) return;
        const txt = (el.textContent || '').trim();
        if (/^(المستند|Document)$/.test(txt)) {
          const pr = el.parentElement.getBoundingClientRect();
          out.docCells.push({ w: Math.round(el.getBoundingClientRect().width), pw: Math.round(pr.width), scrollOver: el.parentElement.scrollWidth - el.parentElement.clientWidth });
        }
      });
      // feature cards: children wider than card
      document.querySelectorAll('section .group').forEach(card => {
        const cr = card.getBoundingClientRect();
        Array.from(card.children).forEach(ch => {
          const r2 = ch.getBoundingClientRect();
          if (r2.width > cr.width + 1) out.featureDeco.push({ card: Math.round(cr.width), child: Math.round(r2.width), cls: (ch.className||'').slice(0,50) });
        });
      });
      return out;
    });
    console.log(W, L, JSON.stringify(r));
    await p.close();
  }
  await b.close();
})();

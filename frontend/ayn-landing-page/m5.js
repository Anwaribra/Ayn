const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'] });
  for (const [W, L] of [[1440,'en'],[1440,'ar'],[390,'ar'],[390,'en']]) {
    const p = await b.newPage({ viewport: { width: W, height: W < 500 ? 844 : 1000 } });
    await p.addInitScript((l) => { try { localStorage.setItem('ayn-ui-language', l); } catch (e) {} }, L);
    await p.goto('http://localhost:3142/', { waitUntil: 'networkidle', timeout: 90000 });
    await p.evaluate(async () => { const s = innerHeight * 0.8; for (let y = 0; y < document.body.scrollHeight; y += s) { scrollTo({ top: y, behavior: 'instant' }); await new Promise(r => setTimeout(r, 80)); } scrollTo({ top: 0, behavior: 'instant' }); });
    await p.waitForTimeout(900);
    const r = await p.evaluate(() => {
      const out = {};
      // 1. vault card + its icon
      const card = Array.from(document.querySelectorAll('#how-it-works div')).find(d => d.className.includes('light-card'));
      if (card) {
        const cr = card.getBoundingClientRect();
        const icon = card.querySelector('svg');
        const ir = icon.getBoundingClientRect();
        out.card = { x: Math.round(cr.x), w: Math.round(cr.width), right: Math.round(cr.right) };
        out.icon = { x: Math.round(ir.x), w: Math.round(ir.width), right: Math.round(ir.right), outside: Math.round(Math.max(ir.right - cr.right, cr.x - ir.x)) };
      }
      // 2. comparison scroller
      const sc = document.querySelector('table.min-w-\\[750px\\]') || document.querySelector('#comparison table') || Array.from(document.querySelectorAll('table')).find(t => t.className.includes('min-w'));
      if (sc) {
        const wrap = sc.parentElement; const wr = wrap.getBoundingClientRect();
        out.cmp = { table: Math.round(sc.getBoundingClientRect().width), wrap: Math.round(wr.width), scrollW: wrap.scrollWidth, clientW: wrap.clientWidth, overflowX: getComputedStyle(wrap).overflowX };
      }
      // 3. chips in how it works
      const chips = Array.from(document.querySelectorAll('#how-it-works .light-card'));
      out.chips = chips.map(c => ({ w: Math.round(c.getBoundingClientRect().width), parent: Math.round(c.parentElement.getBoundingClientRect().width), over: Math.round(c.getBoundingClientRect().width - c.parentElement.getBoundingClientRect().width) })).slice(0, 6);
      // 4. inside ayn header cell
      const doc = Array.from(document.querySelectorAll('*')).filter(e => e.children.length === 0 && /المستند|Document/.test(e.textContent || ''));
      if (doc[0]) { const d = doc[0]; const p2 = d.parentElement; out.docCell = { textW: Math.round(d.getBoundingClientRect().width), parentW: Math.round(p2.getBoundingClientRect().width), parentScroll: p2.scrollWidth, over: p2.scrollWidth - p2.clientWidth }; }
      return out;
    });
    console.log(W, L, JSON.stringify(r));
    await p.close();
  }
  await b.close();
})();

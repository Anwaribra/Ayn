const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'] });
  for (const [W, L] of [[1440,'en'],[1440,'ar'],[390,'ar']]) {
    const p = await b.newPage({ viewport: { width: W, height: W < 500 ? 844 : 1000 } });
    await p.addInitScript((l) => { try { localStorage.setItem('ayn-ui-language', l); } catch (e) {} }, L);
    await p.goto('http://localhost:3142/', { waitUntil: 'networkidle', timeout: 90000 });
    await p.evaluate(async () => { const s = innerHeight * 0.8; for (let y = 0; y < document.body.scrollHeight; y += s) { scrollTo({ top: y, behavior: 'instant' }); await new Promise(r => setTimeout(r, 60)); } });
    await p.waitForTimeout(600);
    const r = await p.evaluate(() => {
      const row = document.querySelector('#comparison tbody tr');
      if (!row) return { missing: true };
      const tds = row.querySelectorAll('td');
      const out = [];
      [1, 2].forEach((i) => {
        const cell = tds[i];
        const wrap = cell.firstElementChild;
        const icon = wrap.querySelector('svg');
        const span = wrap.querySelector('span');
        const ir = icon.getBoundingClientRect(), sr = span.getBoundingClientRect(), cr = cell.getBoundingClientRect();
        out.push({
          col: i,
          dir: getComputedStyle(wrap).direction,
          flexDir: getComputedStyle(wrap).flexDirection,
          cell: [Math.round(cr.left), Math.round(cr.right)],
          icon: [Math.round(ir.left), Math.round(ir.right)],
          text: [Math.round(sr.left), Math.round(sr.right)],
          iconIsRightmost: ir.left > sr.right,
          iconIsLeftmost: ir.right < sr.left,
        });
      });
      return out;
    });
    console.log(W, L, JSON.stringify(r));
    await p.close();
  }
  await b.close();
})();

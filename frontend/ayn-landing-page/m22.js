const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'] });
  for (const [W, L, tag] of [[390,'ar','390'],[1440,'ar','1440'],[390,'en','390en']]) {
    const p = await b.newPage({ viewport: { width: W, height: W < 500 ? 844 : 1000 } });
    await p.addInitScript((l) => { try { localStorage.setItem('ayn-ui-language', l); } catch (e) {} }, L);
    await p.goto('http://localhost:3142/', { waitUntil: 'networkidle', timeout: 90000 });
    await p.evaluate(async () => { const s = innerHeight * 0.8; for (let y = 0; y < document.body.scrollHeight; y += s) { scrollTo({ top: y, behavior: 'instant' }); await new Promise(r => setTimeout(r, 60)); } scrollTo({ top: 0, behavior: 'instant' }); });
    await p.waitForTimeout(800);
    await p.evaluate(() => document.querySelectorAll('nextjs-portal').forEach(e => e.remove()));
    const sec = p.locator('#product');
    await sec.scrollIntoViewIfNeeded(); await p.waitForTimeout(500);
    await sec.screenshot({ path: `/tmp/shots/s8-product-${tag}.png` });
    const m = await p.evaluate(() => {
      const sec = document.querySelector('#product');
      const row = Array.from(sec.querySelectorAll('div')).find(d => (d.className||'').toString().includes('flex-col gap-1 border-b') || (d.className||'').toString().includes('md:grid-cols-[minmax(0,1fr)_150px'));
      if (!row) return { missing: true };
      const nameSpan = row.querySelector('span.min-w-0.truncate');
      const chip = row.querySelector('span.ms-auto');
      const r = row.getBoundingClientRect(), nr = nameSpan.getBoundingClientRect();
      return { rowW: Math.round(r.width), rowH: Math.round(r.height), nameW: Math.round(nr.width), nameSW: nameSpan.scrollWidth, chipOnRow2: chip ? Math.round(chip.getBoundingClientRect().top - r.top) : null };
    });
    console.log(W, L, JSON.stringify(m));
    await p.close();
  }
  await b.close();
})();

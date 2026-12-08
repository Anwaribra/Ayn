const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'] });
  for (const [W, L, tag] of [[1440,'ar','1440'],[1440,'en','1440en'],[390,'ar','390']]) {
    const p = await b.newPage({ viewport: { width: W, height: W < 500 ? 844 : 1000 } });
    await p.addInitScript((l) => { try { localStorage.setItem('ayn-ui-language', l); } catch (e) {} }, L);
    await p.goto('http://localhost:3142/', { waitUntil: 'networkidle', timeout: 90000 });
    await p.evaluate(async () => { const s = innerHeight * 0.8; for (let y = 0; y < document.body.scrollHeight; y += s) { scrollTo({ top: y, behavior: 'instant' }); await new Promise(r => setTimeout(r, 80)); } scrollTo({ top: 0, behavior: 'instant' }); });
    await p.waitForTimeout(900);
    await p.evaluate(() => document.querySelectorAll('nextjs-portal').forEach(e => e.remove()));
    const sec = p.locator('#horus-intelligence');
    await sec.scrollIntoViewIfNeeded(); await p.waitForTimeout(700);
    await sec.screenshot({ path: `/tmp/shots/s4-horus-${tag}.png` });
    if (W === 390) {
      await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      await p.waitForTimeout(600);
      await p.screenshot({ path: '/tmp/shots/s4-390-bottom.png' });
      const m = await p.evaluate(() => {
        const dock = document.querySelector('.fixed.bottom-6');
        const dr = dock.getBoundingClientRect();
        const footer = document.querySelector('footer');
        const fr = footer.getBoundingClientRect();
        return { dockTop: Math.round(dr.top), dockH: Math.round(dr.height), footerBottom: Math.round(fr.bottom), gap: Math.round(dr.top - fr.bottom) };
      });
      console.log('390 bottom', JSON.stringify(m));
      const faq = p.locator('#faq').first();
      if (await faq.count()) {
        const fr = await faq.boundingBox();
        await p.evaluate((y) => window.scrollTo(0, y), Math.max(0, fr.y + fr.height - 764));
        await p.waitForTimeout(500);
        await p.screenshot({ path: '/tmp/shots/s4-390-faq.png' });
        console.log('faq shot');
      } else { console.log('no #faq'); }
    }
    await p.close();
  }
  await b.close();
})();

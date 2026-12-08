const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'] });
  // 1. keyboard test at 390
  {
    const p = await b.newPage({ viewport: { width: 390, height: 844 } });
    await p.addInitScript(() => { try { localStorage.setItem('ayn-ui-language','ar'); } catch (e) {} });
    await p.goto('http://localhost:3142/', { waitUntil: 'networkidle', timeout: 90000 });
    await p.waitForTimeout(900);
    const before = await p.evaluate(() => { const a = document.querySelector('a[href="#main-content"]'); const r = a.getBoundingClientRect(); return { top: Math.round(r.top), bottom: Math.round(r.bottom) }; });
    await p.keyboard.press('Tab');
    await p.waitForTimeout(400);
    const after = await p.evaluate(() => { const a = document.querySelector('a[href="#main-content"]'); const r = a.getBoundingClientRect(); return { top: Math.round(r.top), bottom: Math.round(r.bottom), focused: document.activeElement === a }; });
    await p.screenshot({ path: '/tmp/shots/s7-skip-focused-390.png' });
    console.log('skip before', JSON.stringify(before), 'afterTab', JSON.stringify(after));
    // 2. anchored how-it-works
    await p.evaluate(() => { location.hash = '#how-it-works'; });
    await p.waitForTimeout(600);
    const land = await p.evaluate(() => { const s = document.getElementById('how-it-works').getBoundingClientRect(); const h = document.querySelector('header').getBoundingClientRect(); return { secTop: Math.round(s.top), navBottom: Math.round(h.bottom) }; });
    console.log('anchor how-it-works', JSON.stringify(land));
    await p.screenshot({ path: '/tmp/shots/s7-anchor-how-390.png' });
    await p.close();
  }
  // 3. comparison frames
  for (const [W, L, tag] of [[1440,'ar','1440'],[1440,'en','1440en'],[390,'ar','390']]) {
    const p = await b.newPage({ viewport: { width: W, height: W < 500 ? 844 : 1000 } });
    await p.addInitScript((l) => { try { localStorage.setItem('ayn-ui-language', l); } catch (e) {} }, L);
    await p.goto('http://localhost:3142/', { waitUntil: 'networkidle', timeout: 90000 });
    await p.evaluate(async () => { const s = innerHeight * 0.8; for (let y = 0; y < document.body.scrollHeight; y += s) { scrollTo({ top: y, behavior: 'instant' }); await new Promise(r => setTimeout(r, 60)); } scrollTo({ top: 0, behavior: 'instant' }); });
    await p.waitForTimeout(800);
    await p.evaluate(() => document.querySelectorAll('nextjs-portal').forEach(e => e.remove()));
    const sec = p.locator('#comparison');
    await sec.scrollIntoViewIfNeeded(); await p.waitForTimeout(500);
    await sec.screenshot({ path: `/tmp/shots/s7-cmp-${tag}.png` });
    await p.close();
  }
  await b.close();
})();

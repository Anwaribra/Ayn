const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'] });
  for (const [W, L, tag] of [[390,'ar','390'],[390,'en','390en'],[1440,'ar','1440']]) {
    const p = await b.newPage({ viewport: { width: W, height: W < 500 ? 844 : 1000 } });
    await p.addInitScript((l) => { try { localStorage.setItem('ayn-ui-language', l); } catch (e) {} }, L);
    await p.goto('http://localhost:3142/', { waitUntil: 'networkidle', timeout: 90000 });
    await p.evaluate(async () => { const s = innerHeight * 0.8; for (let y = 0; y < document.body.scrollHeight; y += s) { scrollTo({ top: y, behavior: 'instant' }); await new Promise(r => setTimeout(r, 80)); } scrollTo({ top: 0, behavior: 'instant' }); });
    await p.waitForTimeout(900);
    await p.evaluate(() => document.querySelectorAll('nextjs-portal').forEach(e => e.remove()));
    // comparison section
    const cmp = p.locator('section').filter({ has: p.locator('table') }).first();
    await cmp.scrollIntoViewIfNeeded(); await p.waitForTimeout(500);
    await cmp.screenshot({ path: `/tmp/shots/s3-cmp-${tag}.png` });
    // vault card
    const card = p.locator('#how-it-works .light-card').first();
    await card.scrollIntoViewIfNeeded(); await p.waitForTimeout(500);
    await card.screenshot({ path: `/tmp/shots/s3-card-${tag}.png` });
    // measure icon
    const m = await p.evaluate(() => {
      const c = document.querySelector('#how-it-works .light-card'); const cr = c.getBoundingClientRect(); const i = c.querySelector('svg').getBoundingClientRect();
      const t = document.querySelector('table'); const wrap = t.parentElement; const hint = wrap.nextElementSibling;
      return { iconInside: Math.round(Math.min(i.left - cr.left, cr.right - i.right)), hint: hint ? getComputedStyle(hint).display + '|' + hint.innerText.trim() : 'none', tableScroll: wrap.scrollWidth - wrap.clientWidth };
    });
    console.log(tag, JSON.stringify(m));
    await p.close();
  }
  await b.close();
})();

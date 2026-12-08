const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'] });
  for (const [W, L, tag] of [[1440,'ar','1440'],[1440,'en','1440en'],[390,'ar','390']]) {
    const p = await b.newPage({ viewport: { width: W, height: W < 500 ? 844 : 1000 } });
    await p.addInitScript((l) => { try { localStorage.setItem('ayn-ui-language', l); } catch (e) {} }, L);
    await p.goto('http://localhost:3142/', { waitUntil: 'networkidle', timeout: 90000 });
    await p.evaluate(async () => { const s = innerHeight * 0.8; for (let y = 0; y < document.body.scrollHeight; y += s) { scrollTo({ top: y, behavior: 'instant' }); await new Promise(r => setTimeout(r, 70)); } scrollTo({ top: 0, behavior: 'instant' }); });
    await p.waitForTimeout(900);
    await p.evaluate(() => document.querySelectorAll('nextjs-portal').forEach(e => e.remove()));
    const sec = p.locator('#how-it-works');
    await sec.scrollIntoViewIfNeeded(); await p.waitForTimeout(600);
    await sec.screenshot({ path: `/tmp/shots/s6-how-${tag}.png` });
    const t = await sec.innerText();
    console.log(tag, 'sample:', /نموذج توضيحي|SAMPLE/.test(t), 'run:', /RUN · CBA-2026/.test(t), 'foot:', /من الدليل إلى التقرير|Evidence in, report out/.test(t));
    await p.close();
  }
  await b.close();
})();

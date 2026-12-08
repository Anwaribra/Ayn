const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'] });
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  await p.addInitScript(() => { try { localStorage.setItem('ayn-ui-language','ar'); } catch (e) {} });
  await p.goto('http://localhost:3142/', { waitUntil: 'networkidle', timeout: 90000 });
  await p.evaluate(async () => { const s = innerHeight * 0.8; for (let y = 0; y < document.body.scrollHeight; y += s) { scrollTo({ top: y, behavior: 'instant' }); await new Promise(r => setTimeout(r, 70)); } });
  await p.waitForTimeout(700);
  const btns = p.locator('#landing-faq button');
  const n = await btns.count();
  for (let i = 0; i < n; i++) { try { await btns.nth(i).click({ timeout: 1500 }); await p.waitForTimeout(120); } catch (e) {} }
  console.log('faq buttons', n);
  // put the last FAQ item's bottom just above the dock
  const last = p.locator('#landing-faq').last();
  const items = p.locator('#landing-faq [data-state], #landing-faq div');
  const box = await p.evaluate(() => {
    const sec = document.querySelector('#landing-faq');
    const r = sec.getBoundingClientRect();
    const dock = document.querySelector('.fixed.bottom-6').getBoundingClientRect();
    // scroll so the section's last child bottom sits 12px above the dock top
    const kids = sec.querySelectorAll('*');
    let bottom = 0; kids.forEach(k => { const kr = k.getBoundingClientRect(); if (kr.height > 0) bottom = Math.max(bottom, kr.bottom); });
    const delta = bottom - (dock.top - 12);
    window.scrollBy(0, delta);
    return { dockTop: Math.round(dock.top), moved: Math.round(delta) };
  });
  await p.waitForTimeout(500);
  await p.evaluate(() => document.querySelectorAll('nextjs-portal').forEach(e => e.remove()));
  await p.screenshot({ path: '/tmp/shots/s4-390-faq.png' });
  const m = await p.evaluate(() => {
    const sec = document.querySelector('#landing-faq');
    const dock = document.querySelector('.fixed.bottom-6').getBoundingClientRect();
    let bottom = 0; sec.querySelectorAll('*').forEach(k => { const kr = k.getBoundingClientRect(); if (kr.height > 0) bottom = Math.max(bottom, kr.bottom); });
    return { faqBottom: Math.round(bottom), dockTop: Math.round(dock.top), clear: Math.round(dock.top - bottom) };
  });
  console.log(JSON.stringify(box), JSON.stringify(m));
  await b.close();
})();

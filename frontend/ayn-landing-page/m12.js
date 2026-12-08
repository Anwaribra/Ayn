const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'] });
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  await p.addInitScript(() => { try { localStorage.setItem('ayn-ui-language','ar'); } catch (e) {} });
  await p.goto('http://localhost:3142/', { waitUntil: 'networkidle', timeout: 90000 });
  await p.waitForTimeout(1200);
  const info = await p.evaluate(() => Array.from(document.querySelectorAll('button')).map((b, i) => {
    const r = b.getBoundingClientRect(); const cs = getComputedStyle(b);
    if (cs.position !== 'fixed' && !b.closest('.fixed')) return null;
    return { i, x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height), cls: b.className.toString().slice(0, 60) };
  }).filter(Boolean));
  console.log(JSON.stringify(info));
  // click the leftmost fixed button (assistant)
  const target = info.sort((a,b) => a.x - b.x)[0];
  if (target) {
    await p.evaluate((i) => document.querySelectorAll('button')[i].click(), target.i);
    await p.waitForTimeout(1200);
    const a = await p.evaluate(() => ({ demo: /مساعد تجريبي/.test(document.body.innerText), online: /Online assistant/.test(document.body.innerText), open: !!document.querySelector('[class*="AnimatePresence"]') }));
    console.log('after click', JSON.stringify(a));
    await p.screenshot({ path: '/tmp/shots/s5-assistant-390.png' });
  }
  await b.close();
})();

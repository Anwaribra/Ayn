const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'] });
  const p = await b.newPage({ viewport: { width: 1440, height: 1000 } });
  await p.addInitScript(() => { try { localStorage.setItem('ayn-ui-language','ar'); } catch (e) {} });
  await p.goto('http://localhost:3142/', { waitUntil: 'networkidle', timeout: 90000 });
  await p.waitForTimeout(1500);
  const idx = await p.evaluate(() => {
    const list = Array.from(document.querySelectorAll('button'));
    const hit = list.map((b, i) => ({ i, r: b.getBoundingClientRect() })).filter(o => o.r.width > 20 && o.r.x < 120 && o.r.y > 600);
    return hit.map(o => o.i);
  });
  console.log('candidates', JSON.stringify(idx));
  for (const i of idx) {
    await p.evaluate((k) => document.querySelectorAll('button')[k].click(), i);
    await p.waitForTimeout(900);
    const a = await p.evaluate(() => ({ demo: /مساعد تجريبي/.test(document.body.innerText), online: /Online assistant/.test(document.body.innerText) }));
    console.log('click', i, JSON.stringify(a));
    if (a.demo || a.online) { await p.screenshot({ path: '/tmp/shots/s5-assistant-1440.png' }); break; }
  }
  await b.close();
})();

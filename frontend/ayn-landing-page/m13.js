const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'] });
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  await p.addInitScript(() => { try { localStorage.setItem('ayn-ui-language','ar'); } catch (e) {} });
  await p.goto('http://localhost:3142/', { waitUntil: 'networkidle', timeout: 90000 });
  await p.waitForTimeout(1200);
  await p.locator('button').nth(6).click({ timeout: 4000 }).catch(e => console.log('fail', String(e).slice(0,60)));
  await p.waitForTimeout(1200);
  const a = await p.evaluate(() => ({ demo: /مساعد تجريبي/.test(document.body.innerText), online: /Online assistant/.test(document.body.innerText) }));
  console.log('after click 6', JSON.stringify(a));
  await p.screenshot({ path: '/tmp/shots/s5-assistant-390.png' });
  await b.close();
})();

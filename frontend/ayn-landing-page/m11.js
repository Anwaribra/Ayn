const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'] });
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  await p.addInitScript(() => { try { localStorage.setItem('ayn-ui-language','ar'); } catch (e) {} });
  await p.goto('http://localhost:3142/', { waitUntil: 'networkidle', timeout: 90000 });
  await p.waitForTimeout(1200);
  const r = await p.evaluate(() => {
    const sec = document.querySelector('#horus-intelligence');
    const t = sec.innerText;
    return { snippetLabel: /مثال توضيحي ببيانات تجريبية/.test(t), headerSample: /نموذج توضيحي/.test(t) };
  });
  console.log(JSON.stringify(r));
  const btns = p.locator('.fixed.bottom-6 button');
  const n = await btns.count();
  const labels = [];
  for (let i = 0; i < n; i++) labels.push((await btns.nth(i).getAttribute('aria-label')) || (await btns.nth(i).innerText()) || '');
  console.log('dock buttons', n, JSON.stringify(labels));
  await btns.nth(3).click({ timeout: 4000 }).catch(e => console.log('click fail', String(e).slice(0,80)));
  await p.waitForTimeout(1000);
  const a = await p.evaluate(() => ({ demo: /مساعد تجريبي/.test(document.body.innerText), online: /Online assistant/.test(document.body.innerText) }));
  console.log('assistant', JSON.stringify(a));
  await p.screenshot({ path: '/tmp/shots/s5-assistant-390.png' });
  await b.close();
})();

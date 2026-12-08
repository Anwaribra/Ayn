const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'] });
  const p = await b.newPage({ viewport: { width: 1440, height: 1000 } });
  p.on('console', m => { if (m.type() === 'error') console.log('CONSOLE', m.text().slice(0, 300)); });
  p.on('pageerror', e => console.log('PAGEERROR', String(e).slice(0, 400)));
  await p.goto('http://localhost:3142/', { waitUntil: 'networkidle', timeout: 90000 });
  await p.waitForTimeout(2500);
  const ids = await p.evaluate(() => Array.from(document.querySelectorAll('section[id]')).map(s => s.id));
  console.log('sections', JSON.stringify(ids));
  await b.close();
})();

const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'] });
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  await p.addInitScript(() => { try { localStorage.setItem('ayn-ui-language','ar'); } catch (e) {} });
  await p.goto('http://localhost:3142/', { waitUntil: 'networkidle', timeout: 90000 });
  await p.evaluate(async () => { const s = innerHeight * 0.8; for (let y = 0; y < document.body.scrollHeight; y += s) { scrollTo({ top: y, behavior: 'instant' }); await new Promise(r => setTimeout(r, 60)); } });
  await p.waitForTimeout(600);
  const r = await p.evaluate(() => {
    const docScroll = { docSW: document.documentElement.scrollWidth, docCW: document.documentElement.clientWidth, bodySW: document.body.scrollWidth };
    const out = [];
    document.querySelectorAll('body *').forEach((el) => {
      const cs = getComputedStyle(el);
      if (cs.overflowX === 'auto' || cs.overflowX === 'scroll') return;
      if (el.scrollWidth > el.clientWidth + 2 && el.clientWidth > 0) {
        const rect = el.getBoundingClientRect();
        out.push({
          tag: el.tagName,
          sw: el.scrollWidth, cw: el.clientWidth,
          w: Math.round(rect.width),
          cls: (el.className || '').toString().slice(0, 90),
          parentCls: (el.parentElement ? (el.parentElement.className || '').toString() : '').slice(0, 60),
          txt: (el.textContent || '').trim().slice(0, 30),
        });
      }
    });
    return { docScroll, out: out.slice(0, 14) };
  });
  console.log(JSON.stringify(r, null, 1));
  await b.close();
})();

const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'] });
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  await p.addInitScript(() => { try { window.localStorage.setItem('ayn-ui-language','ar'); } catch(e){} });
  await p.goto('http://localhost:3142/', { waitUntil: 'networkidle', timeout: 90000 });
  await p.waitForTimeout(1500);
  const r = await p.evaluate(() => {
    const out = {};
    const cmp = document.querySelector('#comparison');
    if (cmp) {
      const scrollers = Array.from(cmp.querySelectorAll('*')).filter((e) => {
        const s = getComputedStyle(e);
        return (s.overflowX === 'auto' || s.overflowX === 'scroll') && e.scrollWidth > e.clientWidth;
      });
      out.comparisonScrollers = scrollers.length;
      out.comparisonScroll = scrollers.map((e) => ({ sw: e.scrollWidth, cw: e.clientWidth }));
    }
    const f = document.querySelector('#features');
    if (f) {
      const wide = Array.from(f.querySelectorAll('*')).filter((e) => {
        const r = e.getBoundingClientRect();
        return r.right > window.innerWidth + 1 || r.left < -1;
      });
      out.featuresOutOfViewport = wide.slice(0, 5).map((e) => ({ tag: e.tagName, cls: (e.className||'').toString().slice(0,50), right: Math.round(e.getBoundingClientRect().right) }));
    }
    out.docScrollW = document.documentElement.scrollWidth;
    out.vw = window.innerWidth;
    return out;
  });
  console.log(JSON.stringify(r, null, 1));
  await b.close();
})();

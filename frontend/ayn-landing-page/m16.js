const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'] });
  for (const [W, L] of [[390,'ar'],[1440,'en']]) {
    const p = await b.newPage({ viewport: { width: W, height: W < 500 ? 844 : 1000 } });
    await p.addInitScript((l) => { try { localStorage.setItem('ayn-ui-language', l); } catch (e) {} }, L);
    await p.goto('http://localhost:3142/', { waitUntil: 'networkidle', timeout: 90000 });
    await p.waitForTimeout(1000);
    const skip = await p.evaluate(() => {
      const a = document.querySelector('a[href="#main-content"]');
      const r = a.getBoundingClientRect(); const cs = getComputedStyle(a);
      const before = { top: Math.round(r.top), bottom: Math.round(r.bottom), transform: cs.transform, position: cs.position };
      a.focus(); const r2 = a.getBoundingClientRect();
      const after = { top: Math.round(r2.top), bottom: Math.round(r2.bottom) };
      a.blur();
      return { before, after, visiblePixels: r.bottom > 0 };
    });
    console.log(W, L, 'skip', JSON.stringify(skip));
    // navbar height
    const nav = await p.evaluate(() => {
      const cands = Array.from(document.querySelectorAll('header, nav, .fixed')).filter(e => { const r = e.getBoundingClientRect(); return r.top <= 4 && r.height > 20 && r.height < 160 && getComputedStyle(e).position === 'fixed'; });
      return cands.map(e => ({ tag: e.tagName, h: Math.round(e.getBoundingClientRect().height), top: Math.round(e.getBoundingClientRect().top), cls: e.className.toString().slice(0, 40) }));
    });
    console.log(W, L, 'fixed-top', JSON.stringify(nav));
    // anchor landing for each section
    const anchors = await p.evaluate(async () => {
      const ids = ['how-it-works','comparison','about','pricing','landing-faq','horus-intelligence','features'];
      const out = [];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) { out.push({ id, missing: true }); continue; }
        location.hash = '#' + id;
        await new Promise(r => setTimeout(r, 260));
        const r = el.getBoundingClientRect();
        const navH = (() => { const c = Array.from(document.querySelectorAll('.fixed')).filter(e => { const b = e.getBoundingClientRect(); return b.top <= 4 && b.height > 20 && b.height < 160; }); return c.length ? Math.round(c[0].getBoundingClientRect().height) : 0; })();
        out.push({ id, top: Math.round(r.top), navH, clear: Math.round(r.top - navH), scrollMt: getComputedStyle(el).scrollMarginTop });
      }
      location.hash = '';
      return out;
    });
    console.log(W, L, 'anchors', JSON.stringify(anchors));
    await p.close();
  }
  await b.close();
})();

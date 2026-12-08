const { chromium } = require('playwright');
const W = parseInt(process.argv[2], 10), L = process.argv[3] || 'en';
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'] });
  const p = await b.newPage({ viewport: { width: W, height: W < 500 ? 844 : 1000 } });
  await p.addInitScript((l) => { try { localStorage.setItem('ayn-ui-language', l); } catch (e) {} }, L);
  await p.goto('http://localhost:3142/', { waitUntil: 'networkidle', timeout: 90000 });
  await p.evaluate(async () => { const s = innerHeight * 0.8; for (let y = 0; y < document.body.scrollHeight; y += s) { scrollTo({ top: y, behavior: 'instant' }); await new Promise(r => setTimeout(r, 100)); } scrollTo({ top: 0, behavior: 'instant' }); });
  await p.waitForTimeout(1200);
  const out = await p.evaluate(() => {
    const secOf = (el) => { let n = el; while (n && n !== document.body) { if (n.id) return n.id; n = n.parentElement; } return 'body'; };
    const vis = (el) => { const r = el.getBoundingClientRect(); const s = getComputedStyle(el); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none'; };
    const res = [];
    document.querySelectorAll('body *').forEach((el) => {
      if (!vis(el)) return;
      const r = el.getBoundingClientRect();
      let a = el.parentElement;
      while (a && a !== document.body) {
        const cs = getComputedStyle(a);
        if (cs.overflowX === 'hidden' || cs.overflowX === 'clip' || cs.overflow === 'hidden') break;
        a = a.parentElement;
      }
      if (!a || a === document.body) return;
      const ar = a.getBoundingClientRect();
      const over = Math.round(Math.max(r.right - ar.right, ar.left - r.left));
      if (over > 1 && r.width > 20) res.push({ sec: secOf(el), tag: el.tagName, w: Math.round(r.width), ancW: Math.round(ar.width), over, cls: (el.className || '').toString().slice(0, 70), txt: (el.textContent || '').trim().slice(0, 40) });
    });
    return res;
  });
  const seen = new Set(); const uniq = out.filter(o => { const k = o.sec + o.cls + o.w + o.over; if (seen.has(k)) return false; seen.add(k); return true; });
  console.log(W, L, JSON.stringify(uniq.slice(0, 25), null, 0));
  await b.close();
})();

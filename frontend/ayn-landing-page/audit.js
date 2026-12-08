const { chromium } = require('playwright');
const L = process.argv[2] || 'ar';
const W = parseInt(process.argv[3] || '1440', 10);
const H = W === 390 ? 844 : 1000;

const inPage = () => {
  const latin = [];
  const overflow = [];
  const contrast = [];
  const secOf = (el) => {
    let n = el;
    while (n && n !== document.body) {
      if (n.id) return n.id;
      const h = n.querySelector && n.querySelector('h2');
      n = n.parentElement;
    }
    return 'body';
  };
  const vis = (el) => {
    const r = el.getBoundingClientRect();
    const s = getComputedStyle(el);
    return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none' && parseFloat(s.opacity) > 0.05;
  };
  const parse = (c) => {
    const m = c.match(/rgba?\(([^)]+)\)/);
    if (!m) return null;
    const p = m[1].split(',').map(Number);
    return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 };
  };
  const lum = ({ r, g, b }) => {
    const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };
  const ratio = (a, b) => { const l1 = lum(a), l2 = lum(b); return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05); };
  const bgOf = (el) => {
    let n = el;
    while (n) {
      const s = getComputedStyle(n);
      const c = parse(s.backgroundColor);
      if (c && c.a > 0.85) return c;
      n = n.parentElement;
    }
    return { r: 255, g: 255, b: 255, a: 1 };
  };
  const seen = new Set();
  document.querySelectorAll('body *').forEach((el) => {
    if (!vis(el)) return;
    const own = Array.from(el.childNodes).filter((n) => n.nodeType === 3).map((n) => n.textContent.trim()).filter(Boolean).join(' ');
    if (own) {
      if (/[A-Za-z]/.test(own) && !/[a-z]/.test(own.replace(/[^A-Za-z]/g, '').length > 3 ? '' : own)) {}
      if (/[A-Za-z]{2,}/.test(own)) {
        const k = own.slice(0, 60) + '|' + secOf(el);
        if (!seen.has(k)) { seen.add(k); latin.push({ text: own.slice(0, 70), section: secOf(el), tag: el.tagName }); }
      }
      const cs = getComputedStyle(el);
      const fg = parse(cs.color);
      if (fg) {
        const bg = bgOf(el);
        const cr = ratio(fg, bg);
        const size = parseFloat(cs.fontSize);
        const bold = parseInt(cs.fontWeight, 10) >= 700;
        const large = size >= 24 || (size >= 18.66 && bold);
        if (cr < (large ? 3 : 4.5)) contrast.push({ text: own.slice(0, 50), section: secOf(el), ratio: Math.round(cr * 100) / 100, size });
      }
    }
    if (el.scrollWidth > el.clientWidth + 2 && el.clientWidth > 0) {
      const cs = getComputedStyle(el);
      if (cs.overflowX === 'hidden' || cs.overflowX === 'clip') return;
      if (el.tagName === 'HTML' || el.tagName === 'BODY') return;
      overflow.push({ section: secOf(el), tag: el.tagName, sw: el.scrollWidth, cw: el.clientWidth, text: (el.textContent || '').trim().slice(0, 50) });
    }
  });
  return { latin, overflow, contrast };
};

(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'] });
  const p = await b.newPage({ viewport: { width: W, height: H } });
  await p.addInitScript((l) => { try { window.localStorage.setItem('ayn-ui-language', l); } catch (e) {} }, L);
  await p.goto('http://localhost:3142/', { waitUntil: 'networkidle', timeout: 90000 });
  // walk the page so lazy sections mount
  await p.evaluate(async () => {
    const step = window.innerHeight * 0.8;
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo({ top: y, behavior: 'instant' });
      await new Promise((r) => setTimeout(r, 120));
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  });
  await p.waitForTimeout(1500);
  const out = await p.evaluate(inPage);
  console.log(JSON.stringify(out));
  await b.close();
})();

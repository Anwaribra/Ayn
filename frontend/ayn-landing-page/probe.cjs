const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'] });
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage();
  await p.goto('http://localhost:3142/', { waitUntil: 'networkidle' });
  await p.waitForTimeout(1500);
  const r = await p.evaluate(() => {
    const out = {};
    const h2s = [...document.querySelectorAll('h2')];
    const t = h2s.find(h => /Deploy your compliance/.test(h.innerText));
    if (t) { const cs = getComputedStyle(t); out.cta = { color: cs.color, fs: cs.fontSize, parentTheme: t.closest('[data-section-theme]')?.dataset.sectionTheme || 'none', fgVar: getComputedStyle(document.querySelector('.landing-scale')).getPropertyValue('--foreground') }; }
    const sub = [...document.querySelectorAll('button')].find(x => /Subscribe/i.test(x.innerText));
    if (sub) { const cs = getComputedStyle(sub); out.sub = { bg: cs.backgroundColor, color: cs.color, cls: sub.className.slice(0,120) }; }
    const foot = document.querySelector('footer > div:nth-child(2)');
    if (foot) out.footCard = getComputedStyle(foot).maxWidth;
    return out;
  });
  console.log(JSON.stringify(r, null, 1));
  await b.close();
})();

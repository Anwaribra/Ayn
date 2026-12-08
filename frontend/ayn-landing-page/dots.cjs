const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'] });
  const out = {};
  for (const w of [1440, 390]) {
    const ctx = await b.newContext({ viewport: { width: w, height: w===390?844:900 } });
    const p = await ctx.newPage();
    await p.goto('https://dots.thinkerlab.tech/', { waitUntil: 'networkidle', timeout: 60000 });
    await p.waitForTimeout(2000);
    await p.screenshot({ path: `/tmp/shots/dots-${w}-fold.png` });
    await p.screenshot({ path: `/tmp/shots/dots-${w}-full.png`, fullPage: true });
    out[w] = await p.evaluate(() => {
      const cs = (e) => getComputedStyle(e);
      const box = (e) => { const r = e.getBoundingClientRect(); return { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) }; };
      const body = cs(document.body);
      const fonts = {};
      document.querySelectorAll('h1,h2,h3,h4,p,li,a,button,span').forEach(e => {
        const t = (e.innerText||'').trim(); if (!t || t.length < 3) return;
        const s = cs(e); const k = e.tagName.toLowerCase()+':'+s.fontSize+'/'+s.lineHeight+'/'+s.fontWeight;
        if (!fonts[k]) fonts[k] = { n: 0, sample: t.slice(0, 40) }; fonts[k].n++;
      });
      const widths = {};
      document.querySelectorAll('*').forEach(e => { const mw = cs(e).maxWidth; if (mw && mw !== 'none' && parseFloat(mw) > 300 && parseFloat(mw) < 1600) widths[mw] = (widths[mw]||0)+1; });
      const nav = document.querySelector('header') || document.querySelector('nav');
      const navInfo = nav ? { box: box(nav), pad: cs(nav).padding, pos: cs(nav).position, bg: cs(nav).backgroundColor, radius: cs(nav).borderRadius, child: nav.firstElementChild ? { box: box(nav.firstElementChild), pad: cs(nav.firstElementChild).padding, gap: cs(nav.firstElementChild).gap, radius: cs(nav.firstElementChild).borderRadius, maxw: cs(nav.firstElementChild).maxWidth } : null } : null;
      const btn = [...document.querySelectorAll('a,button')].filter(e=>/get started|start|try|download|open|launch/i.test(e.innerText||''))[0];
      const secs = [...document.querySelectorAll('section')].slice(0,10).map(e => ({ box: box(e), pad: cs(e).padding }));
      const foot = document.querySelector('footer');
      const walk = (e, d=0) => { if (d>3) return null; return { tag: e.tagName.toLowerCase(), box: box(e), gap: cs(e).gap, pad: cs(e).padding, fs: cs(e).fontSize, kids: [...e.children].slice(0,8).map(k => walk(k, d+1)).filter(Boolean) }; };
      const radii = {}; document.querySelectorAll('*').forEach(e=>{const r=cs(e).borderRadius; if(r&&r!=='0px'){radii[r]=(radii[r]||0)+1;}});
      return { bodyFont: body.fontFamily.slice(0,50), bodySize: body.fontSize, pageH: document.body.scrollHeight,
        h1: (document.querySelector('h1')||{}).innerText, fonts, widths, nav: navInfo,
        btn: btn ? { text: btn.innerText.trim().slice(0,25), box: box(btn), pad: cs(btn).padding, fs: cs(btn).fontSize, radius: cs(btn).borderRadius } : null,
        secs, footer: foot ? walk(foot) : null, radii };
    });
    await ctx.close();
  }
  require('fs').writeFileSync('/tmp/dots.json', JSON.stringify(out, null, 1));
  console.log(JSON.stringify(out[1440]).slice(0, 6000));
  console.log('---390---');
  console.log(JSON.stringify({ nav: out[390].nav, bodySize: out[390].bodySize, fonts: out[390].fonts, widths: out[390].widths, footer: out[390].footer, radii: out[390].radii }).slice(0, 3500));
  await b.close();
})();

const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'] });
  const out = {};
  for (const [w,lang] of [[1440,'en'],[390,'en'],[1440,'ar'],[390,'ar']]) {
    const ctx = await b.newContext({ viewport: { width: w, height: w===390?844:900 } });
    const p = await ctx.newPage();
    await p.addInitScript(l => { try { localStorage.setItem('ayn-ui-language', l); } catch(e){} }, lang);
    await p.goto('https://aynplatform.app/', { waitUntil: 'networkidle', timeout: 60000 });
    await p.waitForTimeout(2000);
    out[w+lang] = await p.evaluate(() => {
      const cs = e => getComputedStyle(e);
      const box = e => { const r = e.getBoundingClientRect(); return [Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height)]; };
      const fonts = {};
      document.querySelectorAll('h1,h2,h3,h4,p,li,a,button').forEach(e => {
        const t=(e.innerText||'').trim(); if(!t||t.length<3) return;
        const s=cs(e); const k=e.tagName.toLowerCase()+':'+s.fontSize+'/'+s.lineHeight;
        if(!fonts[k]) fonts[k]={n:0,sample:t.slice(0,30)}; fonts[k].n++;
      });
      const widths={}; document.querySelectorAll('*').forEach(e=>{const mw=cs(e).maxWidth; if(mw&&mw!=='none'&&parseFloat(mw)>300&&parseFloat(mw)<1700) widths[mw]=(widths[mw]||0)+1;});
      const nav=document.querySelector('header')||document.querySelector('nav');
      const foot=document.querySelector('footer');
      const h1=document.querySelector('h1');
      const heroSec=document.querySelector('section');
      return { fonts, widths,
        h1: h1?{box:box(h1),fs:cs(h1).fontSize,lh:cs(h1).lineHeight,text:h1.innerText.slice(0,40)}:null,
        nav: nav?{box:box(nav),pad:cs(nav).padding,pos:cs(nav).position,inner:nav.firstElementChild?{box:box(nav.firstElementChild),pad:cs(nav.firstElementChild).padding,gap:cs(nav.firstElementChild).gap,radius:cs(nav.firstElementChild).borderRadius,maxw:cs(nav.firstElementChild).maxWidth}:null}:null,
        hero: heroSec?{box:box(heroSec),pad:cs(heroSec).padding}:null,
        footer: foot?{box:box(foot),pad:cs(foot).padding,bg:cs(foot).backgroundColor,fs:cs(foot).fontSize}:null,
        pageH: document.body.scrollHeight };
    });
    await ctx.close();
  }
  require('fs').writeFileSync('/tmp/aynmeas.json', JSON.stringify(out,null,1));
  for (const k of Object.keys(out)) {
    const o=out[k];
    console.log('==',k,'pageH',o.pageH,'h1',JSON.stringify(o.h1),'hero',JSON.stringify(o.hero));
    console.log('  nav',JSON.stringify(o.nav));
    console.log('  footer',JSON.stringify(o.footer));
    console.log('  widths',JSON.stringify(o.widths));
    console.log('  fonts',JSON.stringify(o.fonts).slice(0,1600));
  }
  await b.close();
})();

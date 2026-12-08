const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'] });
  // glow check + band frame at 390
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  await p.addInitScript(() => { try { localStorage.setItem('ayn-ui-language','ar'); } catch (e) {} });
  await p.goto('http://localhost:3142/', { waitUntil: 'networkidle', timeout: 90000 });
  await p.evaluate(async () => { const s = innerHeight * 0.8; for (let y = 0; y < document.body.scrollHeight; y += s) { scrollTo({ top: y, behavior: 'instant' }); await new Promise(r => setTimeout(r, 80)); } scrollTo({ top: 0, behavior: 'instant' }); });
  await p.waitForTimeout(1800);
  const glow = await p.evaluate(() => {
    const card = document.querySelector('.dark-card-base');
    const secs = Array.from(card.querySelectorAll('section')).map(s => ({ cls: (s.className||'').slice(0,40), w: s.clientWidth, sw: s.scrollWidth }));
    const cands = [];
    card.querySelectorAll('div').forEach(d => {
      const r = d.getBoundingClientRect();
      if (Math.round(r.width) === 600) cands.push({ w: Math.round(r.width), h: Math.round(r.height), cls: (d.className||'').toString().slice(0,60), blur: getComputedStyle(d).filter });
    });
    return { sections: secs, glow600: cands.slice(0,3) };
  });
  console.log('GLOW', JSON.stringify(glow));
  const snip = p.locator('#horus-intelligence').first();
  await snip.scrollIntoViewIfNeeded(); await p.waitForTimeout(400);
  await p.evaluate(() => document.querySelectorAll('nextjs-portal').forEach(e => e.remove()));
  await snip.screenshot({ path: '/tmp/shots/s9-band-390.png' });
  await p.close();
  // pricing badge at 1440
  const p2 = await b.newPage({ viewport: { width: 1440, height: 1000 } });
  await p2.addInitScript(() => { try { localStorage.setItem('ayn-ui-language','ar'); } catch (e) {} });
  await p2.goto('http://localhost:3142/', { waitUntil: 'networkidle', timeout: 90000 });
  await p2.evaluate(async () => { const s = innerHeight * 0.8; for (let y = 0; y < document.body.scrollHeight; y += s) { scrollTo({ top: y, behavior: 'instant' }); await new Promise(r => setTimeout(r, 60)); } scrollTo({ top: 0, behavior: 'instant' }); });
  await p2.waitForTimeout(700);
  const badge = p2.locator('#pricing span', { hasText: 'وصول مبكر' }).first();
  await badge.scrollIntoViewIfNeeded(); await p2.waitForTimeout(400);
  const box = await badge.boundingBox();
  await p2.screenshot({ path: '/tmp/shots/s9-pricing-badge.png', clip: { x: Math.max(0, box.x - 40), y: Math.max(0, box.y - 30), width: box.width + 80, height: box.height + 60 } });
  console.log('badge color', await badge.evaluate(el => getComputedStyle(el).color));
  await b.close();
})();

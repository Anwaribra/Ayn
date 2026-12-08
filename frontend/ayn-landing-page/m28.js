const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'] });
  const p = await b.newPage({ viewport: { width: 1440, height: 1000 } });
  await p.addInitScript(() => { try { localStorage.setItem('ayn-ui-language','ar'); } catch (e) {} });
  await p.goto('http://localhost:3142/', { waitUntil: 'networkidle', timeout: 90000 });
  await p.evaluate(async () => { const s = innerHeight * 0.8; for (let y = 0; y < document.body.scrollHeight; y += s) { scrollTo({ top: y, behavior: 'instant' }); await new Promise(r => setTimeout(r, 60)); } scrollTo({ top: 0, behavior: 'instant' }); });
  await p.waitForTimeout(800);
  const r = await p.evaluate(() => {
    const el = Array.from(document.querySelectorAll('div,span')).find(e => e.children.length <= 1 && (e.textContent||'').trim() === 'وصول مبكر');
    if (!el) return { missing: true };
    const cs = getComputedStyle(el);
    return { color: cs.color, bg: getComputedStyle(el.parentElement).backgroundColor, size: cs.fontSize };
  });
  console.log(JSON.stringify(r));
  const el = p.locator('text=وصول مبكر').first();
  await el.scrollIntoViewIfNeeded().catch(()=>{});
  await p.waitForTimeout(400);
  const box = await el.boundingBox();
  if (box) await p.screenshot({ path: '/tmp/shots/s9-pricing-badge.png', clip: { x: Math.max(0, box.x - 60), y: Math.max(0, box.y - 30), width: box.width + 120, height: box.height + 60 } });
  await b.close();
})();

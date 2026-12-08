const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'] });
  for (const [W, L, tag] of [[1440,'ar','1440'],[390,'ar','390']]) {
    const p = await b.newPage({ viewport: { width: W, height: W < 500 ? 844 : 1000 } });
    await p.addInitScript((l) => { try { localStorage.setItem('ayn-ui-language', l); } catch (e) {} }, L);
    await p.goto('http://localhost:3142/', { waitUntil: 'networkidle', timeout: 90000 });
    await p.evaluate(async () => { const s = innerHeight * 0.8; for (let y = 0; y < document.body.scrollHeight; y += s) { scrollTo({ top: y, behavior: 'instant' }); await new Promise(r => setTimeout(r, 70)); } scrollTo({ top: 0, behavior: 'instant' }); });
    await p.waitForTimeout(900);
    await p.evaluate(() => document.querySelectorAll('nextjs-portal').forEach(e => e.remove()));
    const sec = p.locator('#horus-intelligence');
    await sec.scrollIntoViewIfNeeded(); await p.waitForTimeout(600);
    await sec.screenshot({ path: `/tmp/shots/s5-horus-${tag}.png` });
    const txt = await sec.innerText();
    console.log(tag, 'hasSampleLabel:', /نموذج توضيحي/.test(txt), 'hasLive:', /مباشر/.test(txt));
    if (W === 390) {
      const open = p.locator('button[aria-label], button').filter({ hasText: '' });
      const dockBtn = p.locator('.fixed.bottom-6 button').first();
      try { await dockBtn.click({ timeout: 3000 }); await p.waitForTimeout(900);
        await p.screenshot({ path: '/tmp/shots/s5-assistant-390.png' });
        const panel = await p.evaluate(() => { const t = document.body.innerText; return { demo: /مساعد تجريبي/.test(t), online: /Online assistant|متصل/.test(t) }; });
        console.log('assistant', JSON.stringify(panel));
      } catch (e) { console.log('assistant open failed', String(e).slice(0,120)); }
    }
    await p.close();
  }
  await b.close();
})();

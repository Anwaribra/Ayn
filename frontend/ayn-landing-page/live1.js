const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'] });
  for (const [W, L, tag] of [[1440,'ar','1440'],[1440,'en','1440en'],[390,'ar','390'],[390,'en','390en']]) {
    const p = await b.newPage({ viewport: { width: W, height: W < 500 ? 844 : 1000 } });
    await p.addInitScript((l) => { try { localStorage.setItem('ayn-ui-language', l); } catch (e) {} }, L);
    await p.goto('https://aynplatform.app/', { waitUntil: 'networkidle', timeout: 90000 });
    await p.evaluate(async () => { const s = innerHeight * 0.8; for (let y = 0; y < document.body.scrollHeight; y += s) { scrollTo({ top: y, behavior: 'instant' }); await new Promise(r => setTimeout(r, 70)); } scrollTo({ top: 0, behavior: 'instant' }); });
    await p.waitForTimeout(1200);
    const checks = await p.evaluate(() => {
      const txt = document.body.innerText;
      return {
        runPanel: txt.includes('RUN · CBA-2026'),
        sampleAr: txt.includes('نموذج توضيحي'),
        sampleEn: /SAMPLE/.test(txt),
        live: txt.includes('مباشر'),
        howSpine: txt.includes('EVIDENCE IN, REPORT OUT') || txt.includes('من الدليل إلى التقرير'),
        cmpBand: !!document.querySelector('#comparison table'),
        product: !!document.querySelector('#product'),
        hasOldChips: txt.includes('Evidence Vault') || txt.includes('خزينة الأدلة'),
      };
    });
    console.log(W, L, JSON.stringify(checks));
    await p.evaluate(() => document.querySelectorAll('nextjs-portal').forEach(e => e.remove()));
    for (const [sel, name] of [['#horus-intelligence','band'],['#how-it-works','how'],['#comparison','cmp'],['#product','inside']]) {
      const el = p.locator(sel).first();
      try { await el.scrollIntoViewIfNeeded({ timeout: 5000 }); await p.waitForTimeout(350); await el.screenshot({ path: `/tmp/shots/live-${name}-${tag}.png`, timeout: 8000 }); } catch (e) { console.log('shot fail', name, tag, String(e).slice(0,60)); }
    }
    await p.close();
  }
  await b.close();
})();

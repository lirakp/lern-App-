const { chromium } = require('playwright');
const path = require('path');
const SH = process.argv[2];
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  await p.goto('file://' + path.resolve(__dirname, '../dist/index.html'));
  await p.waitForTimeout(400);
  await p.screenshot({ path: SH + '/01-onboard.png' });
  await p.fill('#nm', 'Lena'); await p.click('[data-act="start"]');
  await p.evaluate(() => { const k = 'ascheron-lernabenteuer-v1'; const s = JSON.parse(localStorage.getItem(k)); s.xp = 420; s.silver = 365; s.streak = { last: '', n: 3 }; s.stars = { 'de-wortarten': 3, 'de-artikel': 2, 'en-animals': 1 }; s.mistakes = [{ t: 'choice', prompt: 'x', opts: [{ l: 'a' }, { l: 'b' }], a: 0 }]; localStorage.setItem(k, JSON.stringify(s)); });
  await p.reload(); await p.waitForTimeout(300);
  await p.screenshot({ path: SH + '/02-home.png', fullPage: true });
  await p.click('[data-realm="de"]'); await p.waitForTimeout(300);
  await p.screenshot({ path: SH + '/03-realm-de.png', fullPage: true });
  await p.click('[data-topic="de-artikel"]'); await p.waitForTimeout(300);
  await p.screenshot({ path: SH + '/04-quiz-choice.png' });
  await p.click('.opt >> nth=1'); await p.waitForTimeout(500);
  await p.screenshot({ path: SH + '/05-feedback.png' });
  // gezielt Fragetypen zeigen
  const show = async (tid, pred, name) => {
    await p.evaluate(() => { const b = document.querySelector('[data-act="leave"]'); });
    for (let tries = 0; tries < 30; tries++) {
      await p.goto('file://' + path.resolve(__dirname, '../dist/index.html')); await p.waitForTimeout(150);
      await p.click(`[data-realm="${tid.slice(0, 2)}"]`); await p.click(`[data-topic="${tid}"]`);
      for (let i = 0; i < 10; i++) {
        if (await p.$(pred)) { await p.waitForTimeout(300); await p.screenshot({ path: SH + '/' + name + '.png' }); return; }
        if (await p.$('.opt')) await p.click('.opt >> nth=0'); else if (await p.$('.chip')) await p.click('.chip >> nth=0');
        else if (await p.$('.tile')) { while (await p.$('.tile:not(.used)') && !(await p.$('#sheet.show'))) await p.click('.tile:not(.used) >> nth=0'); }
        else break;
        await p.waitForSelector('#sheet.show'); await p.click('[data-act="next"]');
      }
    }
  };
  await show('en-colours', '.opt.sw', '06-colours-listen');
  await show('en-colours', '.swatch', '07-colours-swatch');
  await show('en-clock', '.qvisual svg', '08-clock');
  await show('en-animals', '.tile', '09-tiles');
  await show('en-animals', '.mbtn', '10-match');
  await show('de-wortarten', '.chip', '11-tap');
  await show('de-lesen-narr', '.passage', '12-reading');
  await show('en-grammar', '#gap', '13-gap');
  await p.goto('file://' + path.resolve(__dirname, '../dist/index.html')); await p.waitForTimeout(150);
  await p.click('[data-go="shop"]'); await p.waitForTimeout(200); await p.screenshot({ path: SH + '/14-shop.png', fullPage: true });
  await p.click('[data-go="book"]'); await p.waitForTimeout(200); await p.screenshot({ path: SH + '/15-book.png' });
  await p.click('[data-go="pass"]'); await p.waitForTimeout(200); await p.screenshot({ path: SH + '/16-pass.png', fullPage: true });
  // Ergebnis
  await p.click('[data-go="home"]'); await p.click('[data-realm="en"]'); await p.click('[data-topic="en-numbers"]');
  for (let i = 0; i < 10; i++) {
    const a = await p.evaluate(() => 0);
    if (await p.$('.opt')) { const idx = await p.evaluate(() => [...document.querySelectorAll('.opt')].findIndex((el, k) => true)); await p.click('.opt >> nth=0'); }
    else if (await p.$('.tile')) { while (await p.$('.tile:not(.used)') && !(await p.$('#sheet.show'))) await p.click('.tile:not(.used) >> nth=0'); }
    await p.waitForSelector('#sheet.show'); await p.click('[data-act="next"]');
  }
  await p.waitForTimeout(1200); await p.screenshot({ path: SH + '/17-result.png' });
  await b.close();
})();

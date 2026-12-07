const { chromium } = require('playwright');
const path = require('path');
const SH = process.argv[2];
const URL = 'file://' + path.resolve(__dirname, '../dist/index.html');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  await p.goto(URL);
  await p.fill('#nm', 'Lena'); await p.click('[data-act="start"]');
  await p.screenshot({ path: SH + '/m01-home.png', fullPage: true });
  await p.click('[data-realm="ma"]'); await p.waitForTimeout(200);
  await p.screenshot({ path: SH + '/m02-realm.png', fullPage: true });
  const show = async (tid, pred, name, after) => {
    for (let tries = 0; tries < 40; tries++) {
      await p.goto(URL); await p.waitForTimeout(100);
      await p.click(`[data-realm="${tid.slice(0, 2)}"]`); await p.click(`[data-topic="${tid}"]`);
      for (let i = 0; i < 10; i++) {
        if (await p.$(pred)) { if (after) await after(); await p.waitForTimeout(300); await p.screenshot({ path: SH + '/' + name + '.png', fullPage: true }); return; }
        if (await p.$('.opt')) await p.click('.opt >> nth=0');
        else if (await p.$('.key')) { await p.click('[data-key="1"]'); await p.click('[data-act="check"]'); }
        else break;
        await p.waitForSelector('#sheet.show'); await p.click('[data-act="next"]');
      }
    }
  };
  await show('ma-kopf', '.key', 'm03-num', async () => { await p.click('[data-key="7"]'); await p.click('[data-key="2"]'); });
  await show('ma-schrift-plus', '.column', 'm04-column');
  await show('ma-formen', '.qvisual svg', 'm05-shape');
  await show('ma-flaeche', '.qvisual svg', 'm06-grid');
  await show('ma-diagramm', '.qvisual svg', 'm07-chart');
  await show('ma-sach', '.bigword.story', 'm08-sach', async () => { await p.click('[data-key="9"]'); await p.click('[data-act="check"]'); });
  await show('en-read-fool', '.passage', 'm09-story', async () => { await p.click('.gloss summary'); });
  await show('ma-geld', '.numdisp .unit', 'm10-geld');
  await b.close();
})();

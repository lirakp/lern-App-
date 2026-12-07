const { chromium } = require('playwright');
const path = require('path');
const SH = process.argv[2], URL = 'file://' + path.resolve(__dirname, '../dist/index.html');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  await p.goto(URL);
  const mk = async (n, col) => { await p.fill('#nm', n); if (col) await p.click(`[data-col="${col}"]`); await p.fill('#nm', n); await p.click('[data-act="start"]'); };
  await mk('Lena');
  await p.evaluate(() => { const P = JSON.parse(localStorage.getItem('ascheron-abenteurer-v1')); const k = 'ascheron-lernabenteuer-v1-' + P.active; const s = JSON.parse(localStorage.getItem(k)); Object.assign(s, { xp: 1250, silver: 940, correct: 180, best: 4, fixed: 6, emblem: 'eule', color: 'saphir', owned: s.owned.concat(['eule', 'narrenkappe', 'kristall', 'pilz']), stars: { 'ma-kopf': 3, 'ma-geld': 3, 'de-artikel': 3, 'en-animals': 2 } }); localStorage.setItem(k, JSON.stringify(s)); });
  for (const [n, c] of [['Jonas', 'smaragd'], ['Mila', 'burgund']]) { await p.goto(URL); await p.waitForTimeout(100); if (await p.$('[data-go="profiles"]')) await p.click('[data-go="profiles"]'); await p.click('[data-act="newprof"]'); await mk(n, c); }
  await p.goto(URL); await p.waitForTimeout(400);
  await p.screenshot({ path: SH + '/p01-profiles.png' });
  await p.click('[data-prof] >> nth=0'); await p.waitForTimeout(400);
  await p.screenshot({ path: SH + '/p02-home.png' });
  await p.click('[data-realm="ma"]'); await p.waitForTimeout(300);
  await p.screenshot({ path: SH + '/p03-ma-eur.png' });
  await p.click('[data-cur="gold"]'); await p.waitForTimeout(2000);
  await p.screenshot({ path: SH + '/p04-ma-gold.png' });
  await p.click('[data-go="shop"]'); await p.waitForTimeout(300);
  await p.screenshot({ path: SH + '/p05-shop.png', fullPage: true });
  await p.click('[data-buy="e:schmetterling"]'); await p.waitForTimeout(200);
  await p.screenshot({ path: SH + '/p06-locked-toast.png' });
  await b.close();
})();

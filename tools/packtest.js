// Testet den Elternbereich: Lernpakete anlegen, üben, Bossprüfung, Einfügen, Teilen, Löschen
const { chromium } = require('playwright');
const path = require('path');
const URL = 'file://' + path.resolve(__dirname, '../dist/index.html');
const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  const errs = [];
  p.on('pageerror', (e) => errs.push(e.message));
  p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto(URL);

  // 1) Viele Pakete mit unordentlichen Eingaben durch alle Generatoren schicken
  const gp = await p.evaluate(() => {
    const PK = window.__PK, out = [];
    const W = ['Fahr-rad', 'der Helm (die Helme)', 'die Straße', 'fahren', 'schnell', 'Vogel', 'Kiste', 'Hund', 'Bäume', 'die Ampel', 'Schule', 'Fuß', 'Quelle', 'Pflanze', 'das Eis', 'Fluss', 'lustig', 'Schmetterling', 'Fenster', 'Ei', 'Uhr', 'ab', 'Tag', 'Rad fahren', 'ihr', 'Käse', 'Mäuse', 'Eule'];
    const V = ['dog = Hund', 'apple = Apfel', 'red = rot', 'school bag = Schultasche', 'cat: Katze', 'ruler – Lineal', 'to swim = schwimmen', 'blue = blau', 'Monday = Montag'];
    const QQ = ['Wann fallen die Blätter? = im Herbst | im Sommer | im Frühling', 'Wie viele Beine hat eine Spinne? = 8', 'Ist der Wal ein Fisch? = nein', 'Wo wohnt der Igel? = in der Hecke', 'Was frisst ein Eichhörnchen? = Nüsse', 'Stimmt: Pinguine können fliegen = stimmt nicht', 'Wie viel ist 3 + 4 = 7', 'Hauptstadt von Deutschland? = Berlin'];
    const sub = (a) => a.filter(() => Math.random() < 0.5);
    for (let r = 0; r < 400; r++) {
      const pk = { de: sub(W).join(', '), en: sub(V).join('\n'), qs: sub(QQ).join('\n'), ma: { mal: Math.random() < 0.4 ? [ri(1, 10)] : [], pm: Math.random() < 0.4 ? [[10, 20, 100, 1000][ri(0, 3)]] : [], topics: Math.random() < 0.3 ? ['ma-k2-uhr', 'ma-geld'] : [] } };
      if (r < 20) { pk.de = W[r]; pk.en = ''; pk.qs = ''; } // ein einziges Wort
      const ks = PK.kinds(pk);
      for (const k of ks.concat(ks.length ? ['boss', 'mix'] : [])) for (let kl = 1; kl <= 4; kl++) {
        let qs;
        try { qs = PK.gen(pk, k, kl, 10); } catch (e) { out.push(`${k} warf ${e.message} bei ${JSON.stringify(pk).slice(0, 120)}`); continue; }
        if (!qs.length) out.push(`${k} leer bei ${JSON.stringify(pk).slice(0, 100)}`);
        if (k === 'boss' && qs.length !== 15) out.push(`boss hat ${qs.length} bei ${JSON.stringify(pk).slice(0, 100)}`);
        if (['de', 'diktat', 'en', 'ma'].includes(k) && qs.length !== 10) out.push(`${k} hat ${qs.length} bei ${JSON.stringify(pk).slice(0, 100)}`);
        qs.forEach((q) => {
          if (!q || !q.prompt) { out.push(k + ' ohne Frage'); return; }
          if (q.t === 'choice') {
            const ls = q.opts.map((o) => o.key || o.l);
            if (q.a < 0 || q.a >= q.opts.length) out.push(`${k}: Antwort fehlt: ${q.prompt} ${ls.join('|')}`);
            if (new Set(ls).size !== ls.length) out.push(`${k}: doppelte Optionen ${ls.join('|')}`);
            if (q.opts.length < 2) out.push(`${k}: <2 Optionen ${q.prompt}`);
            if (ls.some((l) => !l || /undefined|NaN/.test(l))) out.push(`${k}: leere Option ${ls.join('|')}`);
          } else if (q.t === 'num') { if (!Number.isFinite(q.ans) || q.ans < 0) out.push(`${k}: Zahl ${q.ans} ${q.big}`); }
          else if (q.t === 'tiles') { if (!q.target || q.target.length > 12) out.push(`${k}: tiles ${q.target}`); }
          else if (q.t === 'match') { if (q.pairs.length !== 4 || new Set(q.pairs.map((x) => x[1])).size !== 4) out.push(`${k}: match ${JSON.stringify(q.pairs)}`); }
          if (/undefined|NaN/.test(JSON.stringify([q.prompt, q.big, q.tip, q.gapText]))) out.push(`${k}: undefined im Text ${q.prompt}`);
        });
      }
    }
    function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
    return [...new Set(out)];
  });
  console.log('Generator-Probleme:', gp.length, gp.slice(0, 12));

  // 2) Zwei Kinder anlegen
  await p.fill('#nm', 'Mia'); await p.click('[data-okl="2"]'); await p.click('[data-act="start"]');
  await p.click('[data-go="profiles"]'); await p.click('[data-act="newprof"]');
  await p.fill('#nm', 'Ben'); await p.click('[data-okl="4"]'); await p.click('[data-act="start"]');
  await p.click('[data-go="profiles"]');
  await p.click('.prof >> nth=0'); // Mia
  // 3) Elternbereich mit Sperre
  await p.click('[data-go="pass"]'); await p.click('[data-act="parents"]');
  await p.fill('#gate', '1'); await p.click('[data-act="gateok"]');
  console.log('falsches Ergebnis gesperrt:', !(await p.$('[data-act="packnew"]')));
  await p.click('[data-act="parents"]');
  const g = await p.textContent('.gatebig'); const [x, y] = g.match(/\d+/g).map(Number);
  await p.fill('#gate', String(x * y)); await p.press('#gate', 'Enter');
  console.log('Elternbereich offen:', !!(await p.$('[data-act="packnew"]')));
  // 4) Paket anlegen
  await p.click('[data-act="packnew"]');
  await p.fill('#f-title', 'Diktat Woche 12');
  const due = new Date(Date.now() + 3 * 864e5);
  await p.fill('#f-due', iso(due));
  await p.fill('[data-f="de"]', 'Fahr-rad, der Helm (die Helme), die Straße, fahren, bremsen, schnell, die Ampel, Vogel');
  await p.fill('[data-f="en"]', 'dog = Hund\napple = Apfel\nred = rot\nschool bag = Schultasche\nkaputt');
  await p.fill('[data-f="qs"]', 'Wann fallen die Blätter? = im Herbst | im Sommer | im Frühling\nWie viele Beine hat eine Spinne? = 8\nIst der Wal ein Fisch? = nein');
  console.log('Status de:', await p.textContent('#st-de'));
  console.log('Status en:', await p.textContent('#st-en'));
  console.log('Status qs:', await p.textContent('#st-qs'));
  await p.click('[data-mal="6"]'); await p.click('[data-mal="7"]'); await p.click('[data-pm="20"]');
  await p.click('[data-kid] >> nth=1'); // Ben abwählen
  console.log('Felder bleiben nach Chip-Klick:', (await p.inputValue('#f-title')) === 'Diktat Woche 12', (await p.inputValue('[data-f="de"]')).length > 10);
  // Vorschau ändert keinen Spielstand
  const before = await p.evaluate(() => JSON.parse(localStorage.getItem('ascheron-lernabenteuer-v1-' + JSON.parse(localStorage.getItem('ascheron-abenteurer-v1')).active)).correct);
  await p.click('[data-act="packprev"]');
  await play(p, false, 12);
  console.log('Vorschau zurück im Editor:', !!(await p.$('[data-act="packsave"]')), '| Titel noch da:', await p.inputValue('#f-title'));
  const after = await p.evaluate(() => JSON.parse(localStorage.getItem('ascheron-lernabenteuer-v1-' + JSON.parse(localStorage.getItem('ascheron-abenteurer-v1')).active)).correct);
  console.log('Spielstand unverändert nach Vorschau:', before === after);
  await p.click('[data-act="packsave"]');
  console.log('Elternliste:', (await p.textContent('.packadmin')).replace(/\s+/g, ' ').trim());
  // 5) Kind sieht Auftrag
  await p.click('[data-act="parentsback"]'); await p.click('[data-go="home"]');
  console.log('Auftragstafel:', (await p.textContent('.packcard')).replace(/\s+/g, ' ').trim(), '| leuchtet:', await p.$eval('.packcard', (e) => e.classList.contains('soon')));
  console.log('Tagesquest-Text:', (await p.textContent('.quest')).replace(/\s+/g, ' ').trim().slice(0, 60));
  await p.click('.packcard');
  const kinds = await p.$$eval('[data-pq]', (els) => els.map((e) => e.dataset.pq));
  console.log('Übungen:', kinds.join(', '), '|', await p.textContent('.duechip'));
  for (const k of kinds.filter((x) => x !== 'boss')) { await p.click(`[data-pq="${k}"]`); await play(p, true, 12); await p.waitForTimeout(1000); if (await p.$('.modal [data-act="close"]')) await p.click('.modal [data-act="close"]'); console.log('  geübt', k, await p.textContent('.result h1'), await p.textContent('.result >> text=/richtig/')); await p.click('[data-act="resback"]'); }
  await p.click('[data-pq="boss"]');
  console.log('Boss-Fragen:', await p.evaluate(() => window.__Q().qs.length));
  await play(p, true, 16);
  console.log('Boss:', await p.textContent('.result h1'), '| Siegel gezeigt:', !!(await p.$('.sealwrap')), '|', ((await p.textContent('.result')).match(/Bossprüfung bestanden!/) || ['nein'])[0]);
  await p.waitForTimeout(1200);
  const mtxt = await p.$('.modal') ? (await p.textContent('.modal')).replace(/\s+/g, ' ') : '';
  console.log('Trophäe:', mtxt.slice(0, 90));
  if (await p.$('.modal')) await p.click('[data-act="close"]');
  await p.click('[data-act="resback"]');
  console.log('Boss-Karte:', (await p.textContent('.topic.boss')).replace(/\s+/g, ' ').trim());
  await p.click('[data-go="home"]');
  await p.click('[data-act="daily"]');
  console.log('Tagesquest mit Paket-Aufgaben:', await p.evaluate(() => window.__Q().qs.filter((q) => String(q.tid).startsWith('pk-')).length), 'von', await p.evaluate(() => window.__Q().qs.length));
  await p.click('[data-act="leave"]'); await p.click('[data-act="leaveyes"]');
  // Ben sieht das Paket nicht
  await p.click('[data-go="profiles"]'); await p.click('.prof >> nth=1');
  console.log('Ben sieht Auftrag:', !!(await p.$('.packcard')));
  // 6) Einfügen, Teilen, Löschen (aus der Profilauswahl, Sperre bleibt offen)
  await p.click('[data-go="profiles"]'); await p.click('[data-act="parents"]');
  console.log('ohne neue Sperre offen:', !!(await p.$('[data-act="packpaste"]')));
  await p.click('[data-act="packpaste"]');
  await p.fill('#pastetxt', 'LERNPAKET\nTitel: Vokabeltest Body\nTermin: 20.12.\n\n[Vokabeln]\nhead = Kopf\narm = Arm\nleg = Bein\nnose = Nase\n\n[Mathe]\nEinmaleins: 8, 9\n\n[Fragen]\nWie viele Knochen hat ein Erwachsener ungefähr? = 206 | 50 | 1000');
  await p.click('[data-act="pasteok"]');
  console.log('Eingefügt:', await p.inputValue('#f-title'), '|', await p.inputValue('#f-due'), '|', (await p.inputValue('[data-f="en"]')).split('\n').length, 'Vokabeln | 8er an:', await p.$eval('[data-mal="8"]', (e) => e.classList.contains('on')));
  await p.click('[data-act="packsave"]');
  await p.click('[data-act="packpaste"]');
  await p.fill('#pastetxt', 'Hund, Katze, Maus, Haus, Baum');
  await p.click('[data-act="pasteok"]');
  console.log('Nur Wortliste:', await p.inputValue('[data-f="de"]'));
  await p.click('[data-act="editcancel"]');
  await p.click('[data-pshare] >> nth=0');
  console.log('Teilen-Text:', (await p.inputValue('#copysrc')).split('\n').slice(0, 3).join(' / '));
  await p.click('[data-act="close"]');
  await p.click('[data-act="kicopy"]');
  console.log('KI-Vorlage:', (await p.inputValue('#copysrc')).slice(0, 60));
  await p.click('[data-act="close"]');
  const n0 = (await p.$$('.packadmin')).length;
  await p.click('[data-pdel] >> nth=0'); await p.click('[data-act="pdelyes"]');
  console.log('Löschen:', n0, '→', (await p.$$('.packadmin')).length);
  console.log('Fehler:', errs.length ? errs : 'keine');
  await b.close();

  async function play(p, right, max) {
    for (let i = 0; i < max; i++) {
      await p.waitForTimeout(50);
      if (await p.$('.modal [data-act="close"]')) await p.click('.modal [data-act="close"]');
      if (!(await p.$('.qprompt'))) break;
      const q = await p.evaluate(() => { const Q = window.__Q(); return Q.qs[Q.i]; });
      if (q.t === 'choice') await p.click(`.opt >> nth=${right ? q.a : (q.a + 1) % q.opts.length}`);
      else if (q.t === 'num') { for (const c of String(right ? q.ans : q.ans + 1)) await p.click(`[data-key="${c}"]`); await p.click('[data-act="check"]'); }
      else if (q.t === 'tiles') {
        for (const c of q.target) { const tiles = await p.$$eval('.tile', (els) => els.map((e) => [e.dataset.tile, e.textContent, e.classList.contains('used')])); const t = tiles.find((x) => x[1] === c && !x[2]); await p.click(`[data-tile="${t[0]}"]`); }
      } else if (q.t === 'match') {
        const M = await p.evaluate(() => window.__Q().m);
        for (const [l, r] of q.pairs) { await p.click(`[data-ml="${M.left.indexOf(l)}"]`); await p.click(`[data-mr="${M.right.indexOf(r)}"]`); }
      }
      await p.waitForSelector('#sheet.show', { timeout: 3000 });
      await p.click('[data-act="next"]');
    }
    await p.waitForTimeout(150);
  }
})();

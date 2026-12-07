// Prüft alle Themen-Generatoren und spielt Quizze im echten Browser durch
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  const errs = [];
  p.on('pageerror', (e) => errs.push('pageerror: ' + e.message));
  p.on('console', (m) => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
  await p.goto('file://' + path.resolve(__dirname, '../dist/index.html'));
  const problems = await p.evaluate(() => {
    const out = [];
    for (let kl = 1; kl <= 10; kl++) {
      window.__setKl(kl);
      for (const t of window.__TOPICS.filter((x) => x.kl[0] <= kl)) {
        for (let k = 0; k < (t.kl[0] === kl || (kl === 4 && t.kl[1] >= 4) || (kl === 9 && t.kl[1] >= 9) ? 120 : 10); k++) {
          let qs; try { qs = t.gen(); } catch (e) { out.push(t.id + ' gen threw ' + e.message); break; }
          if (!qs.length) out.push(t.id + ' empty');
          if (!t.reading && qs.length !== 10) out.push(`${t.id} (Kl ${kl}) count ${qs.length}`);
          qs.forEach((q) => {
            if (!q.prompt) out.push(t.id + ' no prompt');
            if (q.t === 'choice') {
              if (q.a < 0 || q.a >= q.opts.length) out.push(t.id + ' bad answer idx ' + JSON.stringify(q).slice(0, 160));
              if (q.opts.length < 2) out.push(t.id + ' <2 opts ' + q.prompt);
              const labels = q.opts.map((o) => o.key || o.l);
              if (new Set(labels).size !== labels.length) out.push(t.id + ' dup opts ' + labels.join('|'));
              if (labels.some((l) => l === undefined || l === '' || /undefined|NaN/.test(l))) out.push(t.id + ' empty opt ' + labels.join('|'));
            } else if (q.t === 'tiles') { if (!q.target) out.push(t.id + ' tiles no target'); }
            else if (q.t === 'tap') { if (!q.ok || !q.ok.length || q.ok.some((i) => !q.words[i])) out.push(t.id + ' tap bad'); }
            else if (q.t === 'num') { if (!Number.isFinite(q.ans) || (q.ans < 0 && !q.neg) || (!q.dec && !Number.isInteger(q.ans))) out.push(t.id + ' bad num ' + q.ans + ' ' + (q.big || q.prompt)); if (q.dec && q.dec !== 'any' && Math.abs(q.ans * 100 - Math.round(q.ans * 100)) > 1e-6) out.push(t.id + ' dec'); if (q.dec === 'any' && Math.abs(q.ans * 1e4 - Math.round(q.ans * 1e4)) > 1e-6) out.push(t.id + ' dec'); if (String(q.ans).length > 9) out.push(t.id + ' too long'); }
            else if (q.t === 'match') { if (q.pairs.length !== 4 || new Set(q.pairs.map((x) => x[0])).size !== 4 || new Set(q.pairs.map((x) => x[1])).size !== 4) out.push(t.id + ' match bad ' + JSON.stringify(q.pairs)); }
            else out.push(t.id + ' unknown type ' + q.t);
            if (/undefined|NaN/.test(JSON.stringify([q.prompt, q.big, q.tip, q.gapText, q.statement]))) out.push(t.id + ' undefined text ' + JSON.stringify([q.prompt, q.big, q.tip]).slice(0, 140));
          });
        }
      }
    }
    window.__setKl(4);
    return [...new Set(out)];
  });
  const perKl = await p.evaluate(() => [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((kl) => ['de', 'en', 'ma', 'sk', 'gw'].map((r) => window.__TOPICS.filter((t) => t.realm === r && t.kl[0] <= kl && kl <= t.kl[1]).length).join('/')));
  console.log('Themen je Klasse (de/en/ma/sk/gw):', perKl.map((x, i) => `Kl${i + 1}: ${x}`).join('  '));
  const perSf = await p.evaluate(() => ['gy', 'rs', 'hs'].map((sf) => sf + ': ' + [5, 6, 7, 8, 9, 10].map((kl) => 'Kl' + kl + ' ' + ['de', 'en', 'ma', 'sk', 'gw'].map((r) => window.__TOPICS.filter((t) => t.realm === r && t.kl[0] <= kl && kl <= t.kl[1] && (!t.sf || t.sf.includes(sf))).length).join('/')).join('  ')));
  console.log('Themen je Schulform:'); perSf.forEach((x) => console.log('  ', x));
  console.log('TOPICS:', await p.evaluate(() => window.__TOPICS.length), 'problems:', problems.length);
  problems.slice(0, 30).forEach((x) => console.log('  ', x));
  // Onboarding + ein Quiz komplett durchklicken (immer erste Antwort / Kacheln der Reihe nach)
  await p.fill('#nm', 'Testi');
  await p.click('[data-act="start"]'); // ohne Klasse: Hinweis
  console.log('ohne Klasse gestartet?', !!(await p.$('.pass .name')));
  await p.click('[data-okl="4"]');
  console.log('Name bleibt nach Klassenwahl:', await p.inputValue('#nm'));
  await p.click('[data-act="start"]');
  for (const tid of ['de-wortarten', 'en-animals', 'en-colours', 'en-clock', 'de-lesen-borin', 'en-read-ember', 'ma-kopf', 'ma-schrift-plus', 'ma-geld', 'ma-formen', 'ma-diagramm', 'ma-zahlen']) {
    await p.click('[data-go="home"]').catch(() => {});
    await p.click(`[data-realm="${tid.slice(0, 2)}"]`);
    if (!(await p.$(`[data-topic="${tid}"]`))) { const sm = await p.$('details.older summary'); if (sm) await sm.click(); }
    await p.click(`[data-topic="${tid}"]`);
    for (let i = 0; i < 12; i++) {
      if (!(await p.$('.qprompt'))) break;
      if (await p.$('.opt')) await p.click('.opt >> nth=0');
      else if (await p.$('.key')) { await p.click('[data-key="4"]'); await p.click('[data-key="2"]'); await p.click('[data-act="check"]'); }
      else if (await p.$('.chip')) await p.click('.chip >> nth=0');
      else if (await p.$('.tile')) { while (await p.$('.tile:not(.used)') && !(await p.$('#sheet.show'))) await p.click('.tile:not(.used) >> nth=0'); }
      else if (await p.$('.mbtn')) {
        // Paare korrekt lösen über interne Daten
        for (let k = 0; k < 4; k++) {
          await p.click(`[data-ml="${k}"]`);
          const r = await p.evaluate((k) => { const L = document.querySelector(`[data-ml="${k}"]`).textContent; return window.__matchRight ? window.__matchRight(L) : null; }, k);
          const rights = await p.$$('[data-mr]:not(.done)');
          for (const rb of rights) { await rb.click(); if (await p.$(`[data-ml="${k}"].done`)) break; }
        }
      }
      await p.waitForSelector('#sheet.show', { timeout: 3000 });
      await p.click('[data-act="next"]');
    }
    await p.waitForSelector('.result', { timeout: 3000 });
    console.log('finished', tid, await p.textContent('.result h1'));
    await p.click('[data-act="resback"]');
  }
  const st = await p.evaluate(() => { const P = JSON.parse(localStorage.getItem('ascheron-abenteurer-v1')); return JSON.parse(localStorage.getItem('ascheron-lernabenteuer-v1-' + P.active)); });
  console.log('state xp', st.xp, 'silver', st.silver, 'mistakes', st.mistakes.length, 'stars', JSON.stringify(st.stars));

  // --- Mehrere Abenteurer: getrennte Spielstände ---
  await p.goto('file://' + path.resolve(__dirname, '../dist/index.html'));
  await p.click('[data-go="profiles"]');
  await p.click('[data-act="newprof"]');
  await p.fill('#nm', 'Zweitkind'); await p.click('[data-okl="1"]'); await p.click('[data-act="start"]');
  const two = await p.evaluate(() => { const P = JSON.parse(localStorage.getItem('ascheron-abenteurer-v1')); return P.ids.map((id) => { const s = JSON.parse(localStorage.getItem('ascheron-lernabenteuer-v1-' + id)); return { id, name: s.name, xp: s.xp, active: P.active === id }; }); });
  console.log('profiles:', JSON.stringify(two));
  console.log('Zweitkind Klasse:', await p.evaluate(() => { const P = JSON.parse(localStorage.getItem('ascheron-abenteurer-v1')); return JSON.parse(localStorage.getItem('ascheron-lernabenteuer-v1-' + P.active)).kl; }));
  for (const tid of ['de-k1-anlaut', 'de-k1-wortbild', 'de-lesen-mo', 'en-k1-animals', 'en-k1-numbers', 'ma-k1-plus20', 'ma-k1-geld', 'sk-tierkinder', 'sk-wetter', 'sk-schwimmen']) {
    await p.click('[data-go="home"]').catch(() => {});
    await p.click(`[data-realm="${tid.slice(0, 2)}"]`);
    await p.click(`[data-topic="${tid}"]`);
    for (let i = 0; i < 12; i++) {
      if (!(await p.$('.qprompt'))) break;
      if (await p.$('.opt')) await p.click('.opt >> nth=0');
      else if (await p.$('.key')) { await p.click('[data-key="7"]'); await p.click('[data-act="check"]'); }
      else if (await p.$('.mbtn')) { for (let k = 0; k < 4; k++) { await p.click(`[data-ml="${k}"]`); for (const rb of await p.$$('[data-mr]:not(.done)')) { await rb.click(); if (await p.$(`[data-ml="${k}"].done`)) break; } } }
      await p.waitForSelector('#sheet.show', { timeout: 3000 });
      await p.click('[data-act="next"]');
    }
    await p.waitForSelector('.result', { timeout: 3000 });
    console.log('Kl1 finished', tid, await p.textContent('.result h1'));
    await p.click('[data-act="resback"]');
  }
  await p.click('[data-go="home"]').catch(() => {});
  console.log('Kl1 Mathe-Themen sichtbar:', await p.evaluate(() => { document.querySelector('[data-realm="ma"]').click(); return [...document.querySelectorAll('[data-topic]')].map((b) => b.dataset.topic).join(','); }));
  while (await p.$('.modal [data-act="close"]')) { await p.click('.modal [data-act="close"]'); await p.waitForTimeout(150); }
  await p.click('[data-go="pass"]'); await p.click('[data-kl="3"]');
  console.log('Klassenwechsel-Modal:', (await p.textContent('.modal')).replace(/\s+/g, ' ').slice(0, 80)); await p.click('[data-act="close"]');
  await p.click('[data-go="home"]'); await p.click('[data-realm="ma"]');
  console.log('Kl3 Mathe: Themen', (await p.$$('main > [data-topic]')).length, '| Wiederholen:', (await p.textContent('details.older summary')).replace(/\s+/g, ' ').trim());
  await p.click('[data-go="home"]');
  // Zweitkind wechselt die Währung – Testi darf das nicht betreffen
  await p.click('[data-realm="ma"]'); await p.click('[data-cur="gold"]');
  const curs = await p.evaluate(() => { const P = JSON.parse(localStorage.getItem('ascheron-abenteurer-v1')); return P.ids.map((id) => JSON.parse(localStorage.getItem('ascheron-lernabenteuer-v1-' + id)).cur); });
  console.log('currencies per profile:', curs.join(','));
  const units = await p.evaluate(() => { const t = window.__TOPICS.find((x) => x.id === 'ma-geld'); return [...new Set(t.gen().map((q) => q.unit))].join(','); });
  console.log('geld units (gold):', units);
  await p.click('[data-cur="eur"]');
  console.log('geld units (eur):', await p.evaluate(() => [...new Set(window.__TOPICS.find((x) => x.id === 'ma-geld').gen().map((q) => q.unit))].join(',')));
  // Fünfter Abenteurer darf nicht gehen: 2 weitere anlegen (=4), dann kein "Neu"-Knopf mehr
  for (const n of ['Drei', 'Vier']) { await p.click('[data-go="home"]').catch(() => {}); await p.goto('file://' + path.resolve(__dirname, '../dist/index.html')); await p.click('[data-act="newprof"]'); await p.fill('#nm', n); await p.click('[data-okl="2"]'); await p.click('[data-act="start"]'); }
  await p.goto('file://' + path.resolve(__dirname, '../dist/index.html'));
  console.log('start screen:', await p.textContent('h1'), '| new-button present with 4:', !!(await p.$('[data-act="newprof"]')), '| cards:', (await p.$$('[data-prof]')).length);
  // Löschen eines Abenteurers
  await p.click('[data-prof] >> nth=3'); await p.click('[data-go="pass"]'); await p.click('[data-act="reset"]'); await p.click('[data-act="resetyes"]');
  console.log('after delete cards:', (await p.$$('[data-prof]')).length);
  // Migration aus alter Version
  await p.evaluate(() => { localStorage.clear(); localStorage.setItem('ascheron-lernabenteuer-v1', JSON.stringify({ v: 1, name: 'Alt', xp: 950, silver: 120, correct: 310, owned: ['stern', 'burgund'], stars: {} })); });
  await p.goto('file://' + path.resolve(__dirname, '../dist/index.html')); await p.waitForTimeout(800);
  console.log('migrated:', await p.textContent('.pass .name'), '| award modal:', (await p.$('.modal')) ? (await p.textContent('.modal')).replace(/\s+/g, ' ').slice(0, 90) : 'none');
  // --- Klasse 5–9 ---
  await p.evaluate(() => localStorage.clear());
  await p.goto('file://' + path.resolve(__dirname, '../dist/index.html'));
  await p.fill('#nm', 'Sek'); await p.click('[data-okl="7"]'); await p.click('[data-act="start"]');
  console.log('Kl7 Fächer:', await p.$$eval('[data-realm]', (bs) => bs.map((b) => b.dataset.realm + '=' + b.querySelector('.big').textContent).join(', ')));
  const closeModals = async () => { await p.waitForTimeout(600); while (await p.$('.modal [data-act="close"]')) { await p.click('.modal [data-act="close"]'); await p.waitForTimeout(300); } };
  async function play(tid, label) {
    await closeModals();
    await p.click('[data-go="home"]').catch(() => {});
    await p.click(`[data-realm="${tid.slice(0, 2)}"]`);
    if (!(await p.isVisible(`[data-topic="${tid}"]`))) { const sm = await p.$('details.older summary'); if (sm) await sm.click(); }
    await p.click(`[data-topic="${tid}"]`);
    for (let i = 0; i < 12; i++) {
      if (!(await p.$('.qprompt'))) break;
      if (await p.$('.opt')) await p.click('.opt >> nth=0');
      else if (await p.$('.key')) { if (await p.$('[data-key="−"]')) await p.click('[data-key="−"]'); await p.click('[data-key="4"]'); await p.click('[data-act="check"]'); }
      else if (await p.$('.tile')) { while (await p.$('.tile:not(.used)') && !(await p.$('#sheet.show'))) await p.click('.tile:not(.used) >> nth=0'); }
      await p.waitForSelector('#sheet.show', { timeout: 3000 });
      await p.click('[data-act="next"]');
    }
    await p.waitForSelector('.result', { timeout: 3000 });
    console.log(label, 'finished', tid, await p.textContent('.result h1'));
    await p.click('[data-act="resback"]');
    while (await p.$('.modal [data-act="close"]')) await p.click('.modal [data-act="close"]');
  }
  const visible = async (realm, tid) => { await closeModals(); await p.click('[data-go="home"]').catch(() => {}); await p.click(`[data-realm="${realm}"]`); return !!(await p.$(`[data-topic="${tid}"]`)); };
  for (const tid of ['de-k7-konjunktiv', 'de-k5-kasus', 'de-k5-satzglieder', 'en-k7-if', 'en-k5-verbs', 'en-k5-jobs', 'ma-k7-gleichungen', 'ma-k6-negativ', 'sk-nw-strom', 'sk-nw-stoffe', 'gw-europa', 'gw-antike']) {
    await p.click('[data-go="home"]').catch(() => {});
    await p.click(`[data-realm="${tid.slice(0, 2)}"]`);
    if (!(await p.isVisible(`[data-topic="${tid}"]`))) { const sm = await p.$('details.older summary'); if (sm) await sm.click(); }
    await p.click(`[data-topic="${tid}"]`);
    for (let i = 0; i < 12; i++) {
      if (!(await p.$('.qprompt'))) break;
      if (await p.$('.opt')) await p.click('.opt >> nth=0');
      else if (await p.$('.key')) { if (await p.$('[data-key="−"]')) await p.click('[data-key="−"]'); await p.click('[data-key="4"]'); await p.click('[data-act="check"]'); }
      else if (await p.$('.tile')) { while (await p.$('.tile:not(.used)') && !(await p.$('#sheet.show'))) await p.click('.tile:not(.used) >> nth=0'); }
      else if (await p.$('.mbtn')) { for (let k = 0; k < 4; k++) { await p.click(`[data-ml="${k}"]`); for (const rb of await p.$$('[data-mr]:not(.done)')) { await rb.click(); if (await p.$(`[data-ml="${k}"].done`)) break; } } }
      await p.waitForSelector('#sheet.show', { timeout: 3000 });
      await p.click('[data-act="next"]');
    }
    await p.waitForSelector('.result', { timeout: 3000 });
    console.log('Kl7 finished', tid, await p.textContent('.result h1'));
    await p.click('[data-act="resback"]');
  }
  await p.click('[data-go="home"]').catch(() => {}); await p.click('[data-go="pass"]'); await p.click('[data-kl="9"]');
  console.log('Klasse 9 Modal:', (await p.textContent('.modal')).replace(/\s+/g, ' ').slice(0, 80)); await p.click('[data-act="close"]');
  // --- Schulformen ---
  await p.evaluate(() => localStorage.clear());
  await p.goto('file://' + path.resolve(__dirname, '../dist/index.html'));
  await p.fill('#nm', 'Haupt'); await p.click('[data-okl="7"]'); await p.click('[data-osf="hs"]');
  console.log('Name nach Schulwahl erhalten:', await p.inputValue('#nm'));
  await p.click('[data-act="start"]');
  while (await p.$('.modal [data-act="close"]')) await p.click('.modal [data-act="close"]');
  console.log('Chip:', await p.textContent('.pass .klchip'));
  for (const tid of ['ma-hs-k7-alltag', 'ma-hs-k5-einheiten', 'ma-hs-k5-schaetzen', 'de-hs-k5-fehlerwoerter', 'de-hs-k6-alltagstexte', 'en-hs-k6-everyday', 'sk-hs-k7-technik', 'sk-hs-k6-gesundheit', 'gw-hs-k7-beruf', 'gw-hs-k7-geld']) await play(tid, 'HS Kl7');
  console.log('HS Kl7 sieht Gymnasium-Thema gw-gy-k7-methoden:', await visible('gw', 'gw-gy-k7-methoden'), '(soll false)');
  await p.click('[data-go="home"]').catch(() => {}); await p.click('[data-go="pass"]'); await p.click('[data-kl="9"]'); await p.click('[data-act="close"]');
  for (const tid of ['ma-hs-k9-abschluss', 'ma-hs-k8-lohn', 'en-hs-k8-work', 'de-hs-k8-bewerbung']) await play(tid, 'HS Kl9');
  console.log('HS Kl9 sieht quadratische Gleichungen:', await visible('ma', 'ma-k9-quadratisch'), '| Trigonometrie:', await visible('ma', 'ma-gy-k9-trigo'), '(beide sollen false)');
  await p.click('[data-go="home"]').catch(() => {}); await p.click('[data-go="pass"]'); await p.click('[data-sf="gy"]');
  console.log('Toast:', (await p.textContent('.toast').catch(() => '-')).trim()); await p.click('[data-go="home"]');
  console.log('Chip nach Wechsel:', await p.textContent('.pass .klchip'));
  for (const tid of ['ma-gy-k9-trigo', 'ma-gy-k9-strahlensatz', 'ma-gy-k9-wachstum', 'ma-gy-k8-baum', 'de-gy-k8-epochen', 'de-gy-k8-eroerterung', 'de-gy-k7-nebensatz', 'en-gy-k9-tenses', 'en-gy-k8-gerund', 'en-gy-k7-culture', 'sk-gy-k9-kern', 'sk-gy-k8-atome', 'sk-gy-k8-druck', 'sk-gy-k8-steuerung', 'gw-gy-k9-weimar', 'gw-gy-k7-methoden', 'ma-k9-quadratisch']) await play(tid, 'GY Kl9');
  console.log('GY Kl9 sieht Prüfungstraining Hauptschule:', await visible('ma', 'ma-hs-k9-abschluss'), '(soll false)');
  // --- Klasse 10 & Abschlussprüfungen ---
  const exGen = await p.evaluate(() => {
    const out = [], cnt = {};
    window.EXAMS.LIST.forEach((ex) => ['de', 'ma', 'en'].forEach((f) => {
      const want = ex.parts[f].sections.reduce((a, s) => a + s.n, 0);
      for (let k = 0; k < 150; k++) {
        const qs = window.__examQs(ex.id, f);
        cnt[ex.id + '-' + f] = want;
        if (qs.length !== want) out.push(`${ex.id}-${f} count ${qs.length}/${want}`);
        const keys = qs.map((q) => [q.prompt, q.statement, q.gapText, q.big, q.ans, q.opts ? q.opts[q.a].l : ''].join('|'));
        if (new Set(keys).size !== keys.length) out.push(`${ex.id}-${f} doppelte Aufgabe`);
        qs.forEach((q) => {
          if (q.t !== 'choice' && q.t !== 'num') out.push(`${ex.id}-${f} type ${q.t}`);
          if (q.t === 'choice' && (q.a < 0 || new Set(q.opts.map((o) => o.l)).size !== q.opts.length)) out.push(`${ex.id}-${f} opts ${q.prompt}`);
          if (!q.pts || q.sec == null) out.push(`${ex.id}-${f} pts/sec fehlen`);
          if (/undefined|NaN/.test(JSON.stringify([q.prompt, q.statement, q.gapText, q.big, q.opts]))) out.push(`${ex.id}-${f} undefined ${q.prompt}`);
        });
      }
    }));
    return { out: [...new Set(out)], cnt };
  });
  console.log('Prüfungen (je 150x erzeugt):', JSON.stringify(exGen.cnt), 'Probleme:', exGen.out.length ? exGen.out.slice(0, 20) : 'keine');
  await p.click('[data-go="home"]').catch(() => {}); await p.click('[data-go="pass"]'); await p.click('[data-kl="10"]');
  console.log('Klasse 10 Modal:', (await p.textContent('.modal')).replace(/\s+/g, ' ').slice(0, 160)); await p.click('[data-act="close"]');
  for (const tid of ['ma-k10-parabel', 'ma-gy-k10-log', 'ma-gy-k10-kosinus', 'de-gy-k10-drama', 'de-k10-sachtext', 'en-gy-k10-analysis', 'en-k10-world', 'sk-k10-organik', 'sk-k10-induktion', 'gw-k10-nachkrieg', 'gw-k10-politik', 'ma-gy-k9-trigo']) await play(tid, 'GY Kl10');
  console.log('GY Kl10 sieht Mathe im Beruf (HS):', await visible('ma', 'ma-hs-k10-beruf'), '(soll false)');
  async function exam(key, good) {
    await p.waitForTimeout(1200); await closeModals();
    await p.click('[data-go="home"]').catch(() => {}); await p.click('[data-go="exams"]');
    await p.click(`[data-exam="${key}"]`); await p.click('[data-act="exgo"]');
    let n = 0;
    for (let i = 0; i < 40; i++) {
      await p.waitForTimeout(60);
      if (!(await p.$('.qprompt'))) break;
      const q = await p.evaluate(() => { const Q = window.__Q(), q = Q.qs[Q.i]; return { t: q.t, a: q.a, ans: q.ans }; });
      const right = n < good;
      if (q.t === 'choice') await p.click(`.opt >> nth=${right ? q.a : (q.a + 1) % 2}`);
      else {
        const s = right ? String(q.ans).replace('.', ',').replace('-', '−') : '987';
        for (const ch of s) await p.click(`[data-key="${ch}"]`);
        await p.click('[data-act="check"]');
      }
      n++;
      await p.waitForFunction((k) => { const Q = window.__Q(); return !document.querySelector('.qprompt') || (Q && Q.i >= k); }, n, { timeout: 3000 });
    }
    await p.waitForSelector('.examres', { timeout: 3000 });
    console.log('Prüfung', key, n, 'Aufgaben:', (await p.textContent('.examres .notebig')).trim(), '|', (await p.textContent('.examres .hero div:last-child')).trim());
  }
  await exam('gy:de', 99); await exam('gy:ma', 99); await exam('gy:en', 9);
  await p.waitForTimeout(1500);
  while (await p.$('.modal [data-act="close"]')) await p.click('.modal [data-act="close"]');
  await p.click('[data-zeug="gy"]');
  console.log('Zeugnis GY:', (await p.textContent('.zeugnis')).replace(/\s+/g, ' ').trim().slice(0, 220));
  await exam('hs:ma', 3);
  console.log('Wappen Zeugnisrolle:', await p.evaluate(() => JSON.parse(localStorage.getItem('ascheron-lernabenteuer-v1-' + JSON.parse(localStorage.getItem('ascheron-abenteurer-v1')).active)).owned.includes('zeugnis')));
  await p.waitForTimeout(1200); await closeModals();
  await p.click('.examres [data-go="exams"]'); await p.click('[data-go="home"]'); await p.click('[data-go="profiles"]');
  console.log('Profilkarte:', await p.textContent('.prof .klchip'));
  console.log('errors:', errs.length ? errs : 'none');
  await b.close();
})();

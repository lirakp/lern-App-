// Inhalts-Prüfung: sucht doppeldeutige Antworten und Sprachfehler in sehr vielen erzeugten Aufgaben
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.goto('file://' + path.resolve(__dirname, '../dist/index.html'));
  const res = await p.evaluate(() => {
    const out = [], lines = [];
    const fill = (q, o) => (q.gapText || '').replace('___', o).replace(/^(der|die|das) /, '');
    for (let kl = 1; kl <= 10; kl++) {
      window.__setKl(kl);
      for (const t of window.__TOPICS.filter((x) => x.kl[0] <= kl && kl <= x.kl[1])) for (let k = 0; k < (t.sf ? 60 : 25); k++) for (const q of t.gen()) {
        const opts = q.opts ? q.opts.map((o) => o.key || o.l) : [];
        lines.push([t.id, q.prompt, q.big, q.gapText, q.statement, q.tip, q.opts ? opts.join('|') : ''].join(' ¦ '));
        if (q.mark && q.mark.split(' … ').some((part) => !q.statement.includes(part))) out.push(`${t.id}: Zielwort „${q.mark}“ fehlt im Satz`);
        if (q.prompt && /\{w\}/.test(q.prompt)) out.push(`${t.id}: Platzhalter in Frage`);
        if (q.gapText && (q.gapText.match(/___/g) || []).length !== 1) out.push(`${t.id}: Lücke fehlt/doppelt`);
        if (q.opts) {
          const norm = opts.map((x) => String(x).toLowerCase().replace(/[.!?]|,(?!\d)/g, '').trim());
          if (new Set(norm).size !== norm.length && !/groß|klein|Satzzeichen|richtig geschrieben|Satz ist richtig|Schreibweise/i.test(q.prompt)) out.push(`${t.id}: fast gleiche Antworten ${opts.join(' | ')}`);
        }
      }
    }
    // Situationen: nie zwei passende Grüße
    window.__setKl(1);
    const hello = window.__TOPICS.find((t) => t.id.includes('hello'));
    if (hello) for (let k = 0; k < 300; k++) for (const q of hello.gen()) {
      const o = q.opts ? q.opts.map((x) => x.l) : [];
      if (/morgens/.test(q.big || '') && o.includes('Hello!')) out.push('Morgens: Hello! als falsche Antwort');
      if (/Freund\.$/.test(q.big || '') && /Nachmittag/.test(q.big) && o.includes('Good morning!')) out.push('Nachmittag: Good morning! als falsche Antwort');
    }
    // Lernpakete: falsche Schreibweisen dürfen keine echten Wörter sein
    const REAL = 'kirche buch flache mache lache rauchen saite laib weise waise hacken schal rate hüte ofen helle ratte mite leid lid beine hase rase man kam den wen her sohle sole wal mal rat bunt seit wirt meer lehre fälle wände ähre sehne läute häute reisen masse buße fund fad rum ur'.split(' ');
    const pk = { de: 'Kirsche, Busch, Flasche, Seite, Leib, Wiese, Haken, Schall, Ratte, Hütte, offen, Hölle, Lied, Biene, Hose, Mann, Kamm, denn, wenn, Herr, Sohle, Wahl, Mahl, Rad, Bund, seid, wird, mehr, Lehre, Felle, Wende, Ehre, Söhne, Leute, heute, reißen, Maße, Busse, Pfund, Pfad, Ruhm, Uhr', en: '', qs: '', ma: { mal: [], pm: [], topics: [] } };
    for (let kl = 1; kl <= 4; kl++) for (let r = 0; r < 150; r++) for (const q of window.__PK.gen(pk, 'de', kl, 10)) {
      if (!q.opts) continue;
      q.opts.forEach((o, i) => {
        if (i === q.a) return;
        const w = (q.gapText ? fill(q, o.l) : String(o.key || o.l)).toLowerCase();
        if (REAL.includes(w) && /geschrieben|fehl/i.test(q.prompt) && !/Groß oder klein/.test(q.prompt)) out.push(`Paket: echtes Wort „${w}“ als falsche Antwort (${q.prompt} ${q.gapText || ''})`);
      });
    }
    window.__setKl(4);
    return { out: [...new Set(out)], lines };
  });
  const bad = [
    [/\b1 (Tage|Reihen|Stunden|Minuten|Punkte|Silben|Kinder)\b/, 'Einzahl/Mehrzahl'],
    [/Silber sind das/, 'Wie viel Silber IST das'],
    [/Er fliegt in den Süden\..*(Fledermaus|Eidechse|Eichhörnchen)|(Fledermaus|Eidechse|Eichhörnchen).*Er fliegt in den Süden/, 'falsches Pronomen'],
    [/undefined|NaN|\[object/, 'kaputter Text'],
    [/  +[^ ]/, null],
  ];
  for (const l of res.lines) for (const [re, why] of bad) if (why && re.test(l)) res.out.push(`${why}: ${l.slice(0, 160)}`);
  const out = [...new Set(res.out)];
  console.log('geprüfte Aufgaben:', res.lines.length, '· Auffälligkeiten:', out.length);
  out.slice(0, 40).forEach((x) => console.log('  ', x));
  await b.close();
  process.exitCode = out.length ? 1 : 0;
})();

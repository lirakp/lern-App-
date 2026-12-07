/* Lernpakete: Eltern geben Lernwörter, Vokabeln, Rechenarten und eigene Fragen ein.
   Hier wird daraus ein Paket gelesen (Formular oder Text) und es werden Aufgaben im Stil der App erzeugt. */
window.PACK = function (X) {
  'use strict';
  const { choice, shuffle, pick, uniq, rnd } = X;
  const ri = (a, b) => a + rnd(b - a + 1);
  const DE = 'de-DE';
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const isUp = (c) => c !== c.toLowerCase() && c === c.toUpperCase();

  /* ---------- Lesen ---------- */
  const clean = (s) => String(s || '').replace(/\s+/g, ' ').trim();
  function parseWords(str) {
    const out = [], seen = new Set();
    String(str || '').split(/[,;\n]+/).forEach((raw) => {
      let s = clean(raw).replace(/[.!?:]+$/, '');
      if (!s) return;
      let pl = '';
      const pm = s.match(/^(.*?)\s*\((?:die\s+)?([^)]+)\)$/i);
      if (pm) { s = pm[1].trim(); pl = pm[2].trim(); }
      let art = '';
      const am = s.match(/^(der|die|das)\s+(.+)$/i);
      if (am) { art = am[1].toLowerCase(); s = am[2].trim(); }
      let syl = '';
      if (/^[A-Za-zÄÖÜäöüß]+([-·][A-Za-zÄÖÜäöüß]+)+$/.test(s)) { syl = s.replace(/·/g, '-'); s = s.replace(/[-·]/g, ''); }
      if (!/[A-Za-zÄÖÜäöüß]/.test(s) || s.length > 30) return;
      const key = s.toLowerCase();
      if (seen.has(key)) return;
      seen.add(key);
      out.push({ w: s, art, syl, pl: pl.replace(/^die\s+/i, '') });
    });
    return out;
  }
  const SEP = /\s*(?:=|→|->|–|—|\t| - |:)\s*/;
  function parseVocab(str) {
    const out = [], seen = new Set();
    String(str || '').split(/[\n;]+/).forEach((line) => {
      const parts = (line.match(/=|→|->|–|—|:/g) || []).length > 1 ? line.split(',') : [line];
      parts.forEach((p) => {
        const s = clean(p);
        if (!s) return;
        const m = s.split(SEP);
        if (m.length < 2) return;
        const en = clean(m[0]), de = clean(m.slice(1).join(' '));
        if (!en || !de || seen.has(en.toLowerCase())) return;
        seen.add(en.toLowerCase());
        out.push([en, de]);
      });
    });
    return out;
  }
  function parseQuestions(str) {
    const out = [];
    String(str || '').split('\n').forEach((line) => {
      const s = clean(line);
      const k = s.lastIndexOf('=');
      if (k < 1) return;
      const q = clean(s.slice(0, k)), rest = s.slice(k + 1).split(/\s*\|\s*/).map(clean).filter(Boolean);
      if (!q || !rest.length) return;
      out.push({ q, a: rest[0], w: uniq(rest.slice(1)).filter((x) => x !== rest[0]) });
    });
    return out;
  }
  // Was ist schlecht lesbar? (für Hinweise im Formular)
  function problems(kind, str) {
    const bad = [];
    String(str || '').split('\n').forEach((line, i) => {
      const s = clean(line);
      if (!s) return;
      if (kind === 'en' && !SEP.test(s)) bad.push(`Zeile ${i + 1}: Es fehlt „=“ zwischen Englisch und Deutsch.`);
      if (kind === 'qs' && s.lastIndexOf('=') < 1) bad.push(`Zeile ${i + 1}: Es fehlt „=“ zwischen Frage und Antwort.`);
    });
    return bad;
  }

  /* ---------- Rechtschreib-Stellen ---------- */
  const RULES = [
    [/ie/g, () => ['ie', 'i', 'ih']],
    [/ck/g, () => ['ck', 'k', 'kk']],
    [/tz/g, () => ['tz', 'z', 'zz']],
    [/ß/g, () => ['ß', 'ss', 's']],
    [/ss/g, () => ['ss', 'ß', 's']],
    [/sch/gi, (m) => (m[0] === 'S' ? [m, 'Sh', 'Sc'] : [m, 'sh', 'ssch'])],
    [/(ll|mm|nn|tt|pp|ff|rr)/g, (m) => [m, m[0]]],
    [/[aeoäöü]h(?=[lmnr])/g, (m) => [m, m[0]].concat('aeo'.includes(m[0]) ? [m[0] + m[0]] : [])],
    [/[uü]h(?=[lmnr])/g, (m) => [m, m[0]]],
    [/äu/g, () => ['äu', 'eu', 'oi']],
    [/eu/g, () => ['eu', 'äu', 'oi']],
    [/ei/gi, (m) => [m, m[0] === 'E' ? 'Ai' : 'ai', m + 'h']],
    [/ai/g, () => ['ai', 'ei']],
    [/ä(?!u)/g, () => ['ä', 'e']],
    [/ö/g, () => ['ö', 'e']],
    [/pf/gi, (m) => [m, m[1]]],
    [/qu/gi, (m) => [m, m[0] === 'Q' ? 'Kw' : 'kw']],
    [/chs/g, () => ['chs', 'x', 'ks']],
    [/^V/g, () => ['V', 'F']],
    [/^v/g, () => ['v', 'f']],
    [/d$/g, () => ['d', 't']],
    [/b$/g, () => ['b', 'p']],
    [/g$/g, () => ['g', 'k']],
  ];
  // Echte Wörter, die beim Verfälschen entstehen können (Kirsche → Kirche, Seite → Saite …): nie als „falsch“ anbieten
  const REAL = new Set(`leid lid lied beine biene weise waise wiese hacken haken seite saite leib laib rein rain mine miene stil stiel
    wal wahl wall mal mahl rad rat bad bat tod tot bund bunt seid seit wird wirt mehr meer moor mohr leere lehre sole sohle ware wahre
    mann man kamm kam denn den wenn wen schall schal herr her ratte rate hütte hüte offen ofen hölle helle höhle mitte miete
    lerche lärche felle fälle wende wände ehre ähre sehne söhne leute läute heute häute reisen reißen weiße masse maße busse buße
    kirche kirsche buch busch flache flasche mache masche lache lasche rauchen rauschen fund pfund fad pfad ruhm rum uhr ur
    hase hose rose rase dose hand hund rand rind wand wind band bonbon kanne kahn fiel viel fehle stelle stellen bitten bieten
    ihn in ihm im ist isst bett beet saal seen sehen malen mahlen ende ente hai hei mais meis`.split(/\s+/));
  const realWord = (x, w, all) => x.toLowerCase() !== w.toLowerCase() && (REAL.has(x.toLowerCase()) || (all || []).some((o) => o.w.toLowerCase() === x.toLowerCase()));
  function spots(w) {
    const out = [];
    RULES.forEach(([re, f]) => {
      re.lastIndex = 0;
      let m;
      while ((m = re.exec(w))) {
        const i = m.index, s = m[0];
        if (w.length > 3 || i > 0) {
          const opts = uniq(f(s)).filter((x) => x !== '');
          if (!out.some((o) => i < o.i + o.s.length && o.i < i + s.length) && opts.length >= 2) out.push({ i, s, opts });
        }
        if (!re.global) break;
      }
    });
    return out;
  }
  function vowelSpot(w) {
    const V = 'aeiouäöü', c = [];
    for (let i = 1; i < w.length; i++) {
      const ch = w[i].toLowerCase();
      if (V.includes(ch) && !V.includes((w[i - 1] || '').toLowerCase()) && !V.includes((w[i + 1] || '').toLowerCase())) c.push(i);
    }
    if (!c.length) return null;
    const i = pick(c);
    return { i, s: w[i], opts: [w[i]].concat(shuffle('aeiou'.split('').filter((x) => x !== w[i])).slice(0, 3)) };
  }
  function misspell(w) {
    const out = new Set();
    spots(w).forEach((p) => p.opts.slice(1).forEach((o) => out.add(w.slice(0, p.i) + o + w.slice(p.i + p.s.length))));
    if (out.size < 3) {
      for (let i = 1; i < w.length - 1 && out.size < 6; i++) {
        const c = w[i];
        if (/[bdfgklmnprt]/.test(c) && /[aeiouäöü]/.test(w[i - 1]) && w[i + 1] !== c && w[i - 1] !== c) out.add(w.slice(0, i) + c + w.slice(i));
      }
    }
    if (out.size < 2 && w.length > 4) { const i = ri(1, w.length - 2); out.add(w.slice(0, i) + w.slice(i + 1)); }
    out.delete(w);
    return shuffle([...out]);
  }
  const UML = { a: 'ä', o: 'ö', u: 'ü', A: 'Ä', O: 'Ö', U: 'Ü' };
  function pluralWrongs(w, pl) {
    const um = w.replace(/([aouAOU])(?!.*[aouAOU])/, (c) => UML[c]);
    return uniq([w + 'e', w + 'en', w + 'n', w + 's', w + 'er', um + 'e', um + 'er', w]).filter((x) => x !== pl).slice(0, 6);
  }
  const anlautOf = (w) => (/^sch/i.test(w) ? 'Sch' : w[0].toUpperCase());
  const ABC = 'ABDEFGHKLMNOPRSTUWZ'.split('');

  /* ---------- Deutsch ---------- */
  function deTypes(o, kl, n) {
    const t = ['luecke', 'richtig', 'luecke'];
    if (/^[A-Za-zÄÖÜäöü]/.test(o.w) && !/\s/.test(o.w)) t.push('gross');
    if (o.art) t.push('artikel', 'artikel');
    if (o.pl) t.push('mehrzahl');
    if (o.syl) t.push('silben');
    if (kl <= 2 && !/^(st|sp|ch|qu|pf|ph|v|c|j|x|y|ä|ö|ü|ei|eu|au|äu)/i.test(o.w)) t.push('anlaut');
    if (kl <= 2 && X.BILD && X.BILD.some((b) => b.w === o.w)) t.push('bild');
    if (n >= 3) t.push('abc');
    return t;
  }
  function deQ(o, type, all) {
    const w = o.w, full = (o.art ? o.art + ' ' : '') + w, bild = X.BILD && X.BILD.find((b) => b.w === w);
    const em = bild ? bild.e : undefined;
    if (type === 'luecke') {
      const fill = (q, o) => w.slice(0, q.i) + o + w.slice(q.i + q.s.length);
      const ok = (q) => q && Object.assign(q, { opts: [q.s].concat(q.opts.slice(1).filter((o) => !realWord(fill(q, o), w, all))) }).opts.length >= 2;
      const sp = shuffle(spots(w)).filter(ok);
      let p = sp[0];
      if (!p) { p = vowelSpot(w); if (!ok(p)) return null; }
      const g = w.slice(0, p.i) + '___' + w.slice(p.i + p.s.length);
      return choice({ prompt: p.opts.some((x) => x.length > 1) ? 'Welche Buchstaben fehlen?' : 'Welcher Buchstabe fehlt?', em, gapText: (o.art ? o.art + ' ' : '') + g, say: full, sl: DE, noread: true, tip: `Richtig geschrieben: ${full}` }, p.s, p.opts.slice(1));
    }
    if (type === 'richtig') {
      const wr = misspell(w).filter((x) => !realWord(x, w, all));
      if (wr.length < 1) return null;
      return choice({ prompt: 'Welches Wort ist richtig geschrieben?', em, tip: `Richtig: ${full}` }, w, wr.slice(0, 3));
    }
    if (type === 'gross') {
      const up = isUp(w[0]), a = cap(w), b = w[0].toLowerCase() + w.slice(1);
      return choice({ prompt: 'Groß oder klein? Welches Wort ist richtig geschrieben?', em, say: full, sl: DE, noread: true,
        tip: up ? `${w} ist ein Namenwort (Nomen). Namenwörter schreibt man groß. Probe: der, die oder das passt davor.` : `${w} ist kein Namenwort. Tunwörter und Wiewörter schreibt man klein.` }, up ? a : b, [], [a, b]);
    }
    if (type === 'artikel') return choice({ prompt: 'der, die oder das?', em, big: w, say: full, sl: DE, sayAfter: full, noread: true, tip: `Es heißt: ${full}` }, o.art, [], ['der', 'die', 'das']);
    if (type === 'mehrzahl') return choice({ prompt: 'Wie heißt die Mehrzahl?', em, big: `ein${o.art === 'die' ? 'e' : ''} ${w}`, tip: `${full} – die ${o.pl}` }, 'die ' + o.pl, shuffle(pluralWrongs(w, o.pl)).slice(0, 3).map((x) => 'die ' + x));
    if (type === 'silben') {
      const n = o.syl.split('-').length;
      return choice({ prompt: 'Klatsche mit! Wie viele Silben hat das Wort?', em, big: w, say: w, sl: DE, noread: true, tip: `${o.syl.replace(/-/g, ' – ')}: ${n} ${n === 1 ? 'Silbe' : 'Silben'}` }, String(n), [], n > 4 ? ['3', '4', '5', '6'] : ['1', '2', '3', '4']);
    }
    if (type === 'anlaut') {
      const c = anlautOf(w);
      return choice({ prompt: 'Hör genau hin! Mit welchem Buchstaben beginnt das Wort?', em, listen: !em, say: w, sl: DE, auto: true, noread: true, tip: `${full} beginnt mit ${c}.` }, c, shuffle(ABC.filter((x) => x !== c[0])).slice(0, 3));
    }
    if (type === 'bild' && bild) {
      const opts = shuffle([bild].concat(shuffle(X.BILD.filter((x) => x.e !== bild.e)).slice(0, 3))).map((x) => ({ l: x.e, key: x.w, em: true, name: `${x.a} ${x.w}` }));
      return choice({ prompt: 'Lies das Wort. Welches Bild passt?', big: `${bild.a} ${bild.w}`, noread: true, tip: `${bild.a} ${bild.w} ${bild.e}` }, { key: bild.w }, [], opts);
    }
    if (type === 'abc') {
      const set = shuffle(all.filter((x) => x.w.toLowerCase() !== w.toLowerCase())).slice(0, 3).map((x) => x.w).concat([w]);
      const names = uniq(set);
      if (names.length < 3) return null;
      const sorted = names.slice().sort((a, b) => a.localeCompare(b, 'de', { sensitivity: 'base' }));
      if (sorted[0].toLowerCase() === sorted[1].toLowerCase()) return null;
      return choice({ prompt: 'Welches Wort kommt im ABC zuerst?', tip: `ABC-Reihenfolge: ${sorted.join(', ')}. Bei gleichem Anfangsbuchstaben entscheidet der nächste Buchstabe.` }, sorted[0], sorted.slice(1));
    }
    return null;
  }
  // Abwechslung: jeder Aufgabentyp der Reihe nach, jedes Wort möglichst gleich oft
  function spread(items, typesOf, make, n) {
    const qs = [], use = new Map(), seen = new Set(), tuse = {};
    let guard = 0;
    while (qs.length < n && guard++ < n * 30) {
      const cands = [];
      items.forEach((o) => typesOf(o).forEach((t) => cands.push([o, t])));
      if (!cands.length) break;
      const minU = Math.min(...items.map((o) => use.get(o) || 0));
      let pool = cands.filter(([o, t]) => (use.get(o) || 0) === minU && !seen.has(o.w + t));
      if (!pool.length) pool = cands.filter(([o, t]) => !seen.has(o.w + t));
      if (!pool.length) { seen.clear(); continue; }
      const minT = Math.min(...pool.map(([, t]) => tuse[t] || 0));
      const [o, t] = pick(pool.filter(([, t]) => (tuse[t] || 0) === minT));
      tuse[t] = (tuse[t] || 0) + 1;
      seen.add(o.w + t);
      const q = make(o, t);
      if (!q) continue;
      use.set(o, (use.get(o) || 0) + 1);
      qs.push(q);
    }
    return qs;
  }
  function deGen(words, kl, n) {
    return spread(words, (o) => deTypes(o, kl, words.length), (o, t) => deQ(o, t, words), n);
  }
  const tileOk = (w) => /^[A-Za-zÄÖÜäöüß]{2,12}$/.test(w);
  function diktatGen(words, n) {
    const ok = words.filter((o) => tileOk(o.w));
    const qs = [];
    let pool = [];
    while (qs.length < n && ok.length) {
      if (!pool.length) pool = shuffle(ok);
      const o = pool.pop();
      qs.push({ t: 'tiles', prompt: 'Hör genau zu und schreibe das Wort!', listen: true, say: o.w, sl: DE, target: o.w, tip: `Richtig geschrieben: ${(o.art ? o.art + ' ' : '') + o.w}` });
    }
    return qs;
  }

  /* ---------- Englisch ---------- */
  function enGen(pairs, n) {
    const extra = (X.ENWORDS || []).filter(([e]) => !pairs.some((p) => p[0].toLowerCase() === e.toLowerCase()));
    const others = (it, k, f) => {
      let pool = pairs.filter((p) => p !== it);
      if (pool.length < k) pool = pool.concat(shuffle(extra).slice(0, k - pool.length + 2));
      return uniq(shuffle(pool).map(f)).filter((x) => x !== f(it)).slice(0, k);
    };
    const EM = X.EM || {};
    const types = (it) => {
      const t = ['en2de', 'de2en', 'listen'];
      if (/^[A-Za-z]{2,10}$/.test(it[0])) t.push('tiles');
      if (EM[it[0]]) t.push('pic');
      return t;
    };
    const make = ([en, de], t) => {
      const tip = `${en} = ${de}`, learn = en, it = pairs.find((p) => p[0] === en);
      if (t === 'tiles') return { t: 'tiles', prompt: 'Schreibe das Wort auf Englisch!', big: de, target: en, say: en, tip, learn };
      if (t === 'de2en') return choice({ prompt: 'Wie heißt das auf Englisch?', big: de, tip, learn, sayAfter: en }, en, others(it, 3, (x) => x[0]));
      if (t === 'listen') return choice({ prompt: 'Hör genau hin! Welches Wort hörst du?', listen: true, say: en, tip, learn }, en, others(it, 3, (x) => x[0]));
      if (t === 'pic') {
        const ws = shuffle(Object.keys(EM).filter((k) => k !== en && EM[k] !== EM[en])).slice(0, 3);
        const opts = shuffle([en].concat(ws)).map((k) => ({ l: EM[k], key: k, em: true, name: k }));
        return choice({ prompt: 'Hör zu! Tippe auf das richtige Bild.', listen: true, say: en, tip, learn }, { key: en }, [], opts);
      }
      return choice({ prompt: 'Was heißt das auf Deutsch?', big: en, say: en, auto: true, tip, learn }, de, others(it, 3, (x) => x[1]));
    };
    const items = pairs.map((p) => ({ w: p[0], p }));
    const qs = spread(items, (o) => types(o.p), (o, t) => make(o.p, t), pairs.length >= 4 ? n - 1 : n);
    if (pairs.length >= 4) {
      const mi = shuffle(pairs).slice(0, 4);
      if (new Set(mi.map((x) => x[1])).size === 4) qs.splice(Math.min(4, qs.length), 0, { t: 'match', prompt: 'Finde die Paare!', pairs: mi.map((x) => [x[0], x[1]]), learn: mi.map((x) => x[0]), tip: mi.map((x) => `${x[0]} = ${x[1]}`).join(' · ') });
      else qs.push(make(pick(pairs), 'en2de'));
    }
    return qs;
  }

  /* ---------- Eigene Fragen ---------- */
  const FIX = [['ja', 'nein'], ['stimmt', 'stimmt nicht'], ['richtig', 'falsch'], ['wahr', 'falsch']];
  function oneQ(x, all) {
    const tip = `${x.q} – ${x.a}`;
    const fx = FIX.find((f) => f.includes(x.a.toLowerCase()));
    if (fx && !x.w.length) return choice({ prompt: x.q, tip, left: x.q.length > 60 }, x.a.toLowerCase(), [], fx.slice());
    if (x.w.length) return choice({ prompt: x.q, tip, left: [x.a].concat(x.w).some((s) => s.length > 24) }, x.a, x.w.slice(0, 3));
    if (/^\d{1,7}$/.test(x.a)) return { t: 'num', prompt: x.q, ans: +x.a, tip };
    const isN = (a) => /^\d+$/.test(a);
    const ws = shuffle(uniq(all.filter((y) => y !== x).map((y) => y.a)).filter((a) => a !== x.a && isN(a) === isN(x.a) && !/^(ja|nein|stimmt|stimmt nicht|richtig|falsch|wahr)$/i.test(a))).slice(0, 3);
    if (!ws.length) return null;
    return choice({ prompt: x.q, tip, left: [x.a].concat(ws).some((s) => s.length > 24) }, x.a, ws);
  }
  function qsGen(list, n) {
    const ok = list.filter((x) => oneQ(x, list));
    if (!ok.length) return [];
    const want = Math.min(n, Math.max(ok.length, Math.min(2 * ok.length, 6)));
    const out = [];
    let pool = [];
    while (out.length < want) { if (!pool.length) pool = shuffle(ok); out.push(oneQ(pool.pop(), list)); }
    return out;
  }

  /* ---------- Mathe ---------- */
  const num = (prompt, big, ans, tip) => ({ t: 'num', prompt, big, ans, tip });
  function malGen(rs, n) {
    const qs = [];
    for (let i = 0; i < n; i++) {
      const r = pick(rs), a = ri(1, 10), p = a * r, k = i % 5;
      if (k === 0) qs.push(num('Rechne!', `${a} · ${r} =`, p, `${a} · ${r} = ${p}`));
      else if (k === 1) qs.push(num('Rechne!', `${r} · ${a} =`, p, `${r} · ${a} = ${p}. Tauschaufgabe: ${a} · ${r} = ${p}`));
      else if (k === 2) qs.push(num('Welche Zahl fehlt?', `___ · ${r} = ${p}`, a, `${a} · ${r} = ${p}`));
      else if (k === 3) qs.push(num('Teile!', `${p} : ${r} =`, a, `${p} : ${r} = ${a}, denn ${a} · ${r} = ${p}`));
      else qs.push(num(`In jeder Kiste liegen ${r} Äpfel. Wie viele Äpfel sind in ${a} Kisten?`, null, p, `${a} · ${r} = ${p}`));
    }
    return qs;
  }
  function pmGen(lim, n) {
    const qs = [];
    for (let i = 0; i < n; i++) {
      const plus = i % 2 === 0;
      let a, b;
      if (lim === 10) { if (plus) { a = ri(1, 8); b = ri(1, 10 - a); } else { a = ri(3, 10); b = ri(1, a - 1); } }
      else if (lim === 20) { if (plus) { a = ri(4, 9); b = ri(11 - a, 9); } else { a = ri(11, 18); b = ri(a - 9, 9); } }
      else if (lim === 100) { if (plus) { a = ri(12, 78); b = ri(5, 99 - a); } else { a = ri(30, 99); b = ri(5, a - 10); } }
      else { if (plus) { a = ri(120, 780); b = ri(15, 999 - a); } else { a = ri(300, 999); b = ri(15, a - 50); } }
      if (plus) {
        const tip = lim === 20 ? `Erst bis 10: ${a} + ${10 - a} = 10, dann + ${b - (10 - a)} = ${a + b}` : `${a} + ${b} = ${a + b}`;
        qs.push(num('Rechne!', `${a} + ${b} =`, a + b, tip));
      } else {
        const tip = lim === 20 ? `Erst bis 10: ${a} − ${a - 10} = 10, dann − ${b - (a - 10)} = ${a - b}` : `${a} − ${b} = ${a - b}`;
        qs.push(num('Rechne!', `${a} − ${b} =`, a - b, tip));
      }
    }
    return qs;
  }
  function maGen(ma, n) {
    const src = [];
    if (ma.mal && ma.mal.length) src.push(() => malGen(ma.mal, 10));
    (ma.pm || []).forEach((l) => src.push(() => pmGen(l, 10)));
    (ma.topics || []).forEach((id) => { const t = X.topic(id); if (t) src.push(() => t.gen().filter((q) => q.t !== 'match')); });
    if (!src.length) return [];
    const lists = shuffle(src).map((f) => shuffle(f()));
    const qs = [];
    for (let k = 0; qs.length < n && k < 40; k++) { const l = lists[k % lists.length]; if (l.length) qs.push(l.pop()); }
    return qs;
  }

  /* ---------- Paket ---------- */
  function parts(p) {
    return { words: parseWords(p.de), vocab: parseVocab(p.en), qs: parseQuestions(p.qs), ma: p.ma || {} };
  }
  const hasMa = (ma) => !!((ma.mal && ma.mal.length) || (ma.pm && ma.pm.length) || (ma.topics && ma.topics.length));
  function kinds(p) {
    const c = parts(p), k = [];
    if (c.words.length) k.push('de');
    if (c.words.some((o) => tileOk(o.w))) k.push('diktat');
    if (c.vocab.length) k.push('en');
    if (hasMa(c.ma)) k.push('ma');
    if (qsGen(c.qs, 1).length) k.push('qs');
    return k;
  }
  const KIND = {
    de: { title: 'Lernwörter üben', icon: 'quill', flavor: 'Lücken, Schreibweise, der/die/das' },
    diktat: { title: 'Hördiktat', icon: 'speaker', flavor: 'Hören und Buchstaben legen' },
    en: { title: 'Vokabeln üben', icon: 'ship', flavor: 'Hören, Übersetzen, Buchstabieren' },
    ma: { title: 'Rechnen', icon: 'coins', flavor: 'Aufgaben für die Prüfung' },
    qs: { title: 'Wissensfragen', icon: 'flask', flavor: 'Deine eigenen Fragen' },
    boss: { title: 'Bossprüfung', icon: 'trophy', flavor: '15 Aufgaben · ab 12 richtig bestanden' },
  };
  function gen(p, kind, kl, n) {
    const c = parts(p);
    n = n || 10;
    if (kind === 'de') return deGen(c.words, kl, n);
    if (kind === 'diktat') return diktatGen(c.words, n);
    if (kind === 'en') return enGen(c.vocab, n);
    if (kind === 'ma') return maGen(c.ma, n);
    if (kind === 'qs') return qsGen(c.qs, n);
    if (kind === 'boss' || kind === 'mix') {
      const ks = kinds(p);
      if (!ks.length) return [];
      const total = kind === 'boss' ? 15 : n, out = [];
      const per = Math.ceil(total / ks.length) + 1;
      const lists = ks.map((k) => shuffle(gen(p, k, kl, per).filter((q) => q.t !== 'match')));
      for (let k = 0; out.length < total && k < total * 4; k++) { const l = lists[k % lists.length]; if (l.length) out.push(l.pop()); }
      return shuffle(out);
    }
    return [];
  }

  /* ---------- Text (teilen, einfügen, KI) ---------- */
  const isoOf = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  function parseDate(s) {
    s = String(s || '');
    let m = s.match(/(\d{4})-(\d{1,2})-(\d{1,2})/);
    if (m) return isoOf(new Date(+m[1], +m[2] - 1, +m[3]));
    m = s.match(/(\d{1,2})\.\s*(\d{1,2})\.?\s*(\d{2,4})?/);
    if (!m) return '';
    const now = new Date();
    let y = m[3] ? +m[3] : now.getFullYear();
    if (y < 100) y += 2000;
    const d = new Date(y, +m[2] - 1, +m[1]);
    if (!m[3] && d < new Date(now.getFullYear(), now.getMonth(), now.getDate() - 30)) d.setFullYear(y + 1);
    return isoOf(d);
  }
  const LIMITS = [10, 20, 100, 1000];
  function maFromLines(lines) {
    const ma = { mal: [], pm: [], topics: [] };
    lines.forEach((l) => {
      const s = clean(l);
      if (!s) return;
      const low = s.toLowerCase();
      if (/einmaleins|1\s*x\s*1|1\s*·\s*1|reihe/.test(low)) {
        (low.replace(/1\s*[x·]\s*1/, '').match(/\d+/g) || []).map(Number).filter((x) => x >= 1 && x <= 10).forEach((x) => { if (!ma.mal.includes(x)) ma.mal.push(x); });
        return;
      }
      if (/plus|minus|addi|subtra/.test(low)) {
        const nmb = (low.match(/\d+/g) || []).map(Number);
        const lim = nmb.length ? LIMITS.find((x) => x >= Math.max(...nmb)) || 1000 : 100;
        if (!ma.pm.includes(lim)) ma.pm.push(lim);
        return;
      }
      const name = low.replace(/^thema:\s*/, '');
      const t = (X.MATOPICS || []).find((x) => x.title.toLowerCase() === name) || (X.MATOPICS || []).find((x) => name.length > 3 && x.title.toLowerCase().includes(name));
      if (t && !ma.topics.includes(t.id)) ma.topics.push(t.id);
    });
    return ma;
  }
  function secOf(h) {
    h = h.toLowerCase();
    if (/vokab|englisch|english/.test(h)) return 'en';
    if (/wört|wort|deutsch|diktat|rechtschreib/.test(h)) return 'de';
    if (/mathe|rechnen|einmaleins/.test(h)) return 'ma';
    if (/frage|sachkunde|wissen|quiz/.test(h)) return 'qs';
    return null;
  }
  function fromText(text) {
    const p = { title: '', due: '', de: '', en: '', qs: '', ma: { mal: [], pm: [], topics: [] } };
    const buf = { de: [], en: [], qs: [], ma: [] };
    let sec = null;
    String(text || '').replace(/\r/g, '').split('\n').forEach((raw) => {
      const line = raw.replace(/^\s*[-*•]\s+/, '').replace(/\*\*/g, '').trim();
      if (!line || /^`{3}/.test(line) || /^lernpaket\s*$/i.test(line)) return;
      const h = line.match(/^\[(.+)\]$/) || line.match(/^#+\s*(.+)$/) || line.match(/^(Deutsch|Lernwörter|Englisch|Vokabeln|Mathe|Rechnen|Fragen|Sachkunde|Wissensfragen)[^=:]*:?\s*$/i);
      if (h && secOf(h[1])) { sec = secOf(h[1]); return; }
      const kv = line.match(/^(Titel|Name|Termin|Prüfung|Datum|Klasse)\s*:\s*(.*)$/i);
      if (kv && !sec) {
        const k = kv[1].toLowerCase();
        if (k === 'titel' || k === 'name') p.title = kv[2].slice(0, 40);
        else if (k !== 'klasse') p.due = parseDate(kv[2]);
        return;
      }
      if (sec) buf[sec].push(line);
    });
    p.de = buf.de.join('\n');
    p.en = buf.en.join('\n');
    p.qs = buf.qs.join('\n');
    p.ma = maFromLines(buf.ma);
    return p;
  }
  function toText(p) {
    const ma = p.ma || {}, L = ['LERNPAKET', 'Titel: ' + (p.title || 'Lernpaket')];
    if (p.due) { const [y, m, d] = p.due.split('-'); L.push(`Termin: ${+d}.${+m}.${y}`); }
    if (clean(p.de)) L.push('', '[Lernwörter]', String(p.de).trim());
    if (clean(p.en)) L.push('', '[Vokabeln]', String(p.en).trim());
    if (hasMa(ma)) {
      L.push('', '[Mathe]');
      if (ma.mal && ma.mal.length) L.push('Einmaleins: ' + ma.mal.slice().sort((a, b) => a - b).join(', '));
      (ma.pm || []).forEach((l) => L.push('Plus & Minus bis ' + l));
      (ma.topics || []).forEach((id) => { const t = X.topic(id); if (t) L.push('Thema: ' + t.title); });
    }
    if (clean(p.qs)) L.push('', '[Fragen]', String(p.qs).trim());
    return L.join('\n');
  }
  const KI = `Du hilfst Eltern, Schulmaterial für die Lern-App „Lernabenteuer“ aufzubereiten.
Lies das Foto bzw. den Text vom Arbeitsblatt und antworte NUR mit einem Lernpaket in genau diesem Format:

LERNPAKET
Titel: (kurzer Titel, z. B. Lernwörter Woche 12)
Termin: (Datum der Prüfung, falls bekannt, z. B. 14.12.)

[Lernwörter]
(deutsche Lernwörter mit Komma getrennt. Namenwörter mit Artikel und Mehrzahl in Klammern, z. B.: der Helm (die Helme), fahren, schnell. Silben gern mit Bindestrich: Fahr-rad)

[Vokabeln]
(eine Vokabel pro Zeile: englisch = deutsch)

[Mathe]
(nur diese Zeilen sind möglich: „Einmaleins: 6, 7“ und „Plus & Minus bis 20“ (10, 20, 100 oder 1000))

[Fragen]
(eine Frage pro Zeile: Frage = richtige Antwort | falsche Antwort | falsche Antwort)

Regeln: kindgerecht für die Grundschule, keine Namen von Kindern, kurze Antworten (höchstens 6 Wörter), höchstens 20 Fragen. Abschnitte ohne Inhalt weglassen.`;

  return { parseWords, parseVocab, parseQuestions, problems, kinds, KIND, gen, fromText, toText, parseDate, hasMa, KI, tileOk, spots, misspell, parts };
};

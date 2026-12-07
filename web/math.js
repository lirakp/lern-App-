/* Mathe – Münzhaus des Konsortiums. Stoff Klasse 1–4, alle Aufgaben werden zufällig erzeugt. */
window.MATH = function (H) {
  'use strict';
  const { choice, shuffle, rnd, pick, uniq } = H;
  const ri = (a, b) => a + rnd(b - a + 1);
  const NB = ' ';
  const fmt = (n) => { const s = String(n); return Math.abs(n) >= 10000 ? s.replace(/\B(?=(\d{3})+(?!\d))/g, NB) : s; };
  const eur = (c) => (c / 100).toFixed(2).replace('.', ',');
  const num = (base, ans, extra) => Object.assign({ t: 'num', ans, ansText: extra && extra.ansText }, base, extra || {});
  const ten = (n) => Array.from({ length: 10 }, (_, i) => n(i));
  // Währung der Mathe-Aufgaben: 'eur' (Euro/Cent, wie in der Schule) oder 'gold' (Gold/Silber aus Ascheron)
  const GOLD = () => !!(H.cur && H.cur() === 'gold');
  const gs = (c) => { const g = Math.floor(c / 100), r = c % 100; return [g ? g + ' Gold' : '', r || !g ? r + ' Silber' : ''].filter(Boolean).join(' '); };

  /* Zahlwörter Deutsch (bis 999 999) */
  const E = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn'];
  const Z = ['', '', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'];
  function under1000(n) {
    let s = '';
    const h = Math.floor(n / 100), r = n % 100;
    if (h) s += (h === 1 ? 'ein' : E[h]) + 'hundert';
    if (r) {
      if (r < 20) s += r === 1 ? 'eins' : E[r];
      else { const o = r % 10, t = Math.floor(r / 10); s += (o ? (o === 1 ? 'ein' : E[o]) + 'und' : '') + Z[t]; }
    }
    return s;
  }
  function wordDe(n) {
    if (n === 0) return 'null';
    const t = Math.floor(n / 1000), r = n % 1000;
    let s = '';
    if (t) s += (t === 1 ? 'ein' : under1000(t).replace(/eins$/, 'ein')) + 'tausend';
    if (r) s += under1000(r);
    return s;
  }

  /* ---------- Rechnen ---------- */
  function kopf() {
    return ten((i) => {
      const k = i % 5;
      if (k === 0) { const a = ri(12, 89) * 10 + pick([0, 5]), b = ri(11, 69) * 10; const bh = Math.floor(b / 100) * 100;
        return num({ prompt: 'Rechne im Kopf!', big: `${a} + ${b} =`, tip: bh && b % 100 ? `${a} + ${bh} = ${a + bh}, dann + ${b - bh} = ${a + b}` : `${a} + ${b} = ${a + b}` }, a + b); }
      if (k === 1) { const a = ri(30, 99) * 10, b = ri(11, a / 10 - 2) * 10 - pick([0, 5]); const bh = Math.floor(b / 100) * 100;
        return num({ prompt: 'Rechne im Kopf!', big: `${a} − ${b} =`, tip: bh && b % 100 ? `${a} − ${bh} = ${a - bh}, dann − ${b - bh} = ${a - b}` : `${a} − ${b} = ${a - b}` }, a - b); }
      if (k === 2) { const a = ri(11, 98) * 10 + pick([0, 5]); return num({ prompt: 'Ergänze bis 1000!', big: `${a} + ___ = 1000`, tip: `Bis zum nächsten Hunderter, dann bis 1000: ${a} + ${1000 - a} = 1000` }, 1000 - a); }
      if (k === 3) { const a = ri(11, 89) * 1000, b = ri(2, 9) * 1000; const plus = rnd(2) === 0 || a <= b;
        return num({ prompt: 'Große Zahlen im Kopf', big: `${fmt(a)} ${plus ? '+' : '−'} ${fmt(b)} =`, tip: `Rechne mit Tausendern: ${a / 1000} ${plus ? '+' : '−'} ${b / 1000} = ${plus ? (a + b) / 1000 : (a - b) / 1000} Tausender.` }, plus ? a + b : a - b); }
      const a = ri(2, 9) * 100 + ri(1, 9) * 10, b = ri(1, 4) * 100 + ri(1, 9) * 10 + ri(1, 9);
      if (i % 2) return num({ prompt: 'Verdopple!', big: `Das Doppelte von ${b}`, tip: `${b} + ${b} = ${b * 2}` }, b * 2);
      return num({ prompt: 'Halbiere!', big: `Die Hälfte von ${a * 2}`, tip: `${a * 2} : 2 = ${a}` }, a);
    });
  }
  function einmaleins() {
    return ten((i) => {
      const a = ri(3, 9), b = ri(3, 9);
      const k = i % 5;
      if (k === 0) return num({ prompt: 'Einmaleins', big: `${a} · ${b} =`, tip: `${a} · ${b} = ${a * b}. Tauschaufgabe: ${b} · ${a} = ${a * b}` }, a * b);
      if (k === 1) return num({ prompt: 'Geteilt', big: `${a * b} : ${a} =`, tip: `Umkehraufgabe: ${a} · ${b} = ${a * b}, also ${a * b} : ${a} = ${b}` }, b);
      if (k === 2) return num({ prompt: 'Welche Zahl fehlt?', big: `${a} · ___ = ${a * b}`, tip: `${a * b} : ${a} = ${b}` }, b);
      if (k === 3) { const t = a * 10; return num({ prompt: 'Mal mit Zehnern', big: `${t} · ${b} =`, tip: `${a} · ${b} = ${a * b}, also ${t} · ${b} = ${a * b * 10}` }, t * b); }
      const t = a * b * 10; return num({ prompt: 'Geteilt mit Zehnern', big: `${t} : ${b} =`, tip: `${a * b} : ${b} = ${a}, also ${t} : ${b} = ${a * 10}` }, a * 10);
    });
  }
  function regeln() {
    return ten((i) => {
      const a = ri(2, 20), b = ri(2, 9), c = ri(2, 9);
      const k = i % 5;
      if (k === 0) return num({ prompt: 'Punkt vor Strich!', big: `${a} + ${b} · ${c} =`, tip: `Erst mal: ${b} · ${c} = ${b * c}. Dann plus: ${a} + ${b * c} = ${a + b * c}` }, a + b * c);
      if (k === 1) { const x = b * c + ri(1, 20); return num({ prompt: 'Punkt vor Strich!', big: `${x} − ${b} · ${c} =`, tip: `Erst mal: ${b} · ${c} = ${b * c}. Dann minus: ${x} − ${b * c} = ${x - b * c}` }, x - b * c); }
      if (k === 2) return num({ prompt: 'Klammern zuerst!', big: `(${a} + ${b}) · ${c} =`, tip: `Erst die Klammer: ${a} + ${b} = ${a + b}. Dann ${a + b} · ${c} = ${(a + b) * c}` }, (a + b) * c);
      if (k === 3) { const d = b * c; return num({ prompt: 'Punkt vor Strich!', big: `${a + 40} − ${d} : ${b} =`, tip: `Erst geteilt: ${d} : ${b} = ${c}. Dann ${a + 40} − ${c} = ${a + 40 - c}` }, a + 40 - c); }
      const h = a + b * c > 90 ? 150 : 100;
      return num({ prompt: 'Klammern zuerst!', big: `${h} − (${a} + ${b * c}) =`, tip: `Erst die Klammer: ${a} + ${b * c} = ${a + b * c}. Dann ${h} − ${a + b * c} = ${h - a - b * c}` }, h - a - b * c);
    });
  }
  function folgen() {
    return ten((i) => {
      const k = i % 4;
      let seq, next, tip;
      if (k === 0) { const s = ri(1, 20), d = ri(3, 12); seq = [0, 1, 2, 3].map((j) => s + j * d); next = s + 4 * d; tip = `Immer + ${d}`; }
      else if (k === 1) { const d = ri(4, 25), s = ri(5, 10) * d; seq = [0, 1, 2, 3].map((j) => s - j * d); next = s - 4 * d; tip = `Immer − ${d}`; }
      else if (k === 2) { const s = ri(1, 4), f = pick([2, 3]); seq = [0, 1, 2, 3].map((j) => s * Math.pow(f, j)); next = s * Math.pow(f, 4); tip = `Immer · ${f}`; }
      else { const s = ri(2, 20), a = ri(2, 6), b = ri(1, 3); seq = [s, s + a, s + a - b, s + 2 * a - b]; next = s + 2 * a - 2 * b; tip = `Abwechselnd + ${a} und − ${b}`; }
      return num({ prompt: 'Wie geht die Zahlenfolge weiter?', big: seq.join(', ') + ', ___', tip }, next);
    });
  }

  /* ---------- Schriftlich ---------- */
  function schriftPlus() {
    return ten((i) => {
      if (i % 2 === 0) {
        const n = i < 6 ? 2 : 3;
        const xs = Array.from({ length: n }, () => ri(1000, i < 4 ? 9999 : 99999));
        const s = xs.reduce((a, b) => a + b, 0);
        return num({ prompt: 'Rechne schriftlich!', column: { nums: xs, op: '+' }, tip: `Von rechts nach links rechnen, Überträge klein notieren. Ergebnis: ${fmt(s)}` }, s);
      }
      const a = ri(3000, i < 5 ? 9999 : 99999), b = ri(1000, a - 500);
      return num({ prompt: 'Rechne schriftlich!', column: { nums: [a, b], op: '−' }, tip: `Von rechts nach links: Ergänze unten bis oben. Probe: ${fmt(a - b)} + ${fmt(b)} = ${fmt(a)}` }, a - b);
    });
  }
  function schriftMal() {
    return ten((i) => {
      const k = i % 3;
      if (k === 0) { const a = ri(120, 4999), b = ri(3, 9); return num({ prompt: 'Rechne schriftlich!', column: { nums: [a], op: '·', by: b }, tip: `Rechne jede Stelle mal ${b}, von rechts nach links. ${fmt(a)} · ${b} = ${fmt(a * b)}` }, a * b); }
      if (k === 1) { const a = ri(21, 399), b = ri(12, 49); return num({ prompt: 'Rechne schriftlich!', column: { nums: [a], op: '·', by: b }, tip: `${a} · ${Math.floor(b / 10) * 10} = ${a * Math.floor(b / 10) * 10}, plus ${a} · ${b % 10} = ${a * (b % 10)}. Zusammen: ${fmt(a * b)}` }, a * b); }
      const d = ri(2, 9), q = ri(21, 999);
      return num({ prompt: 'Teile schriftlich!', big: `${fmt(q * d)} : ${d} =`, tip: `Stelle für Stelle teilen. Probe: ${q} · ${d} = ${fmt(q * d)}` }, q);
    });
  }

  /* ---------- Zahlen & Größen ---------- */
  const STELLEN = ['Einer', 'Zehner', 'Hunderter', 'Tausender', 'Zehntausender', 'Hunderttausender'];
  const KURZ = ['E', 'Z', 'H', 'T', 'ZT', 'HT'];
  function zahlenraum() {
    return ten((i) => {
      const n = ri(100000, 999999);
      const k = i % 6;
      if (k === 0) {
        const p = ri(0, 5), d = String(n)[5 - p];
        return choice({ prompt: `Welche Ziffer steht an der ${STELLEN[p]}stelle?`, big: fmt(n), tip: `Von rechts: ${KURZ.join(', ')}. An der ${STELLEN[p]}stelle steht die ${d}.` }, d, uniq(String(n).split('')).filter((x) => x !== d).concat(['0', '5', '9']).filter((x, j, a) => a.indexOf(x) === j));
      }
      if (k === 1) {
        const ds = String(n).split('').map(Number);
        return num({ prompt: 'Schreibe als Zahl!', big: ds.map((x, j) => `${x} ${KURZ[5 - j]}`).join('  '), long: true, tip: `Stellenwerttafel: HT ZT T H Z E → ${fmt(n)}` }, n);
      }
      if (k === 2) {
        const r = Math.round(n / 1000) * 1000, m = Math.floor(n / 100) % 10;
        return num({ prompt: 'Runde auf Tausender!', big: fmt(n), tip: `Die Hunderterziffer ist ${m}. ${m >= 5 ? 'Ab 5 wird aufgerundet' : 'Bei 0 bis 4 wird abgerundet'}: ${fmt(r)}` }, r);
      }
      if (k === 3) {
        const a = ri(10000, 99999); let b = Number(String(a).slice(0, 3) + String(a).slice(3).split('').reverse().join(''));
        if (b === a) b = a + ri(1, 9) * pick([1, 10, 100]);
        const sign = a < b ? '<' : a > b ? '>' : '=';
        return choice({ prompt: 'Welches Zeichen passt?', gapText: `${fmt(a)} ___ ${fmt(b)}`, tip: 'Vergleiche von links Stelle für Stelle. Das Krokodil frisst immer die größere Zahl.' }, sign, [], ['<', '=', '>']);
      }
      if (k === 4) {
        const m = pick([9999, 99999, 19999, 49999, 109999, 999]); const after = rnd(2) === 0;
        const v = after ? m : m + 1;
        return num({ prompt: after ? 'Welche Zahl kommt danach?' : 'Welche Zahl kommt davor?', big: fmt(v), tip: after ? `Nachfolger: ${fmt(v)} + 1 = ${fmt(v + 1)}` : `Vorgänger: ${fmt(v)} − 1 = ${fmt(v - 1)}` }, after ? v + 1 : v - 1);
      }
      const w = ri(11, 999) * pick([1000, 100, 1]) % 1000000 || 4500;
      return num({ prompt: 'Schreibe das Zahlwort als Zahl!', big: wordDe(w), long: true, tip: `${wordDe(w)} = ${fmt(w)}` }, w);
    });
  }
  function geldGold() {
    return ten((i) => {
      const k = i % 5;
      if (k === 0) { const a = ri(120, 899), b = ri(105, 599); return num({ prompt: 'Wie viel Silber ist das zusammen?', big: `${gs(a)} + ${gs(b)}`, long: true, unit: 'Silber', tip: `Alles in Silber: ${a} + ${b} = ${a + b} Silber = ${gs(a + b)}` }, a + b, { ansText: `${a + b} Silber (= ${gs(a + b)})` }); }
      if (k === 1) { const p = ri(105, 995), mm = p < 1000 ? 1000 : 2000;
        return num({ prompt: `Du bezahlst mit ${mm / 100} Gold. Wie viel Silber bekommst du zurück?`, big: `Preis: ${gs(p)}`, unit: 'Silber', tip: `${mm / 100} Gold = ${mm} Silber. ${mm} − ${p} = ${mm - p} Silber = ${gs(mm - p)}` }, mm - p, { ansText: `${mm - p} Silber (= ${gs(mm - p)})` }); }
      if (k === 2) { const c = ri(101, 999); return num({ prompt: 'Wie viel Silber ist das?', big: gs(c), unit: 'Silber', tip: `1 Gold = 100 Silber, also ${gs(c)} = ${c} Silber` }, c); }
      if (k === 3) { const g = ri(2, 9), r = ri(0, 99), c = g * 100 + r; return num({ prompt: 'Wie viele ganze Goldmünzen kannst du dafür eintauschen?', big: `${c} Silber`, unit: 'Gold', tip: `100 Silber = 1 Gold. ${c} Silber = ${gs(c)}` }, g); }
      const p = ri(115, 450), n = ri(2, 6);
      return num({ prompt: `${n} Brote kosten je ${gs(p)}. Wie viel Silber kosten alle?`, big: `${n} · ${gs(p)}`, long: true, unit: 'Silber', tip: `In Silber rechnen: ${n} · ${p} = ${n * p} Silber = ${gs(n * p)}` }, n * p, { ansText: `${n * p} Silber (= ${gs(n * p)})` });
    });
  }
  function geld() {
    if (GOLD()) return geldGold();
    return ten((i) => {
      const k = i % 5;
      if (k === 0) { const a = ri(120, 899), b = ri(105, 599); return num({ prompt: 'Rechne mit Geld!', big: `${eur(a)} € + ${eur(b)} € =`, unit: '€', dec: true, tip: `Erst Euro, dann Cent: ${eur(a + b)} €` }, (a + b) / 100, { ansText: eur(a + b) + ' €' }); }
      if (k === 1) { const p = ri(105, 995), m = pick([1000, 2000, 500]); const mm = m > p ? m : 2000;
        return num({ prompt: `Du bezahlst mit ${mm / 100} €. Wie viel Rückgeld bekommst du?`, big: `Preis: ${eur(p)} €`, unit: '€', dec: true, tip: `Ergänze von ${eur(p)} € bis ${mm / 100},00 €: ${eur(mm - p)} €` }, (mm - p) / 100, { ansText: eur(mm - p) + ' €' }); }
      if (k === 2) { const c = ri(101, 999); return num({ prompt: 'Wie viel Cent sind das?', big: `${eur(c)} €`, unit: 'ct', tip: `1 € = 100 ct, also ${eur(c)} € = ${c} ct` }, c); }
      if (k === 3) { const c = ri(105, 995); return num({ prompt: 'Schreibe in Euro (mit Komma)!', big: `${c} ct`, unit: '€', dec: true, tip: `100 ct = 1 €, also ${c} ct = ${eur(c)} €` }, c / 100, { ansText: eur(c) + ' €' }); }
      const p = ri(115, 450), n = ri(2, 6);
      return num({ prompt: `${n} Brote kosten je ${eur(p)} €. Was kosten alle?`, big: `${n} · ${eur(p)} € =`, unit: '€', dec: true, tip: `Rechne in Cent: ${n} · ${p} ct = ${n * p} ct = ${eur(n * p)} €` }, (n * p) / 100, { ansText: eur(n * p) + ' €' });
    });
  }
  const UNITS = [
    ['m', 'cm', 100], ['cm', 'mm', 10], ['km', 'm', 1000], ['kg', 'g', 1000], ['t', 'kg', 1000],
    ['h', 'min', 60], ['min', 's', 60], ['l', 'ml', 1000], ['Tag', 'h', 24],
  ];
  const SCHAETZ = [
    ['Ein Pferd wiegt etwa 500', 'kg', ['g', 't']], ['Ein Apfel wiegt etwa 150', 'g', ['kg', 't']],
    ['Ein Elefant wiegt etwa 5', 't', ['kg', 'g']], ['Ein Bleistift ist etwa 17', 'cm', ['m', 'mm']],
    ['Eine Tür ist etwa 2', 'm', ['cm', 'km']], ['Von Velmora bis zur Küste sind es 30', 'km', ['m', 'cm']],
    ['Eine Ameise ist etwa 5', 'mm', ['cm', 'm']], ['Eine Schulstunde dauert 45', 'min', ['h', 's']],
    ['In einen Eimer passen etwa 10', 'l', ['ml', 'kg']], ['Ein Fußballspiel dauert 90', 'min', ['h', 's']],
  ];
  function groessen() {
    return ten((i) => {
      if (i % 4 === 3) { const [s, c, w] = pick(SCHAETZ); return choice({ prompt: 'Welche Einheit passt?', gapText: `${s} ___.`, tip: `${s} ${c}.` }, c, w); }
      const [big, small, f] = pick(UNITS), U = (n) => (big === 'Tag' && n !== 1 ? 'Tage' : big);
      if (i % 4 === 0) { const a = ri(2, 9); return num({ prompt: 'Rechne um!', big: `${a} ${U(a)} = ___ ${small}`, unit: small, tip: `1 ${big} = ${f} ${small}, also ${a} ${U(a)} = ${a * f} ${small}` }, a * f); }
      if (i % 4 === 1) { const a = ri(1, 5), b = ri(1, f - 1); return num({ prompt: 'Rechne um!', big: `${a} ${U(a)} ${b} ${small} = ___ ${small}`, unit: small, tip: `${a} ${U(a)} = ${a * f} ${small}, plus ${b} ${small} = ${a * f + b} ${small}` }, a * f + b); }
      const a = ri(2, 9); return num({ prompt: 'Rechne um!', big: `${a * f} ${small} = ___ ${U(a)}`, unit: U(a), tip: `${f} ${small} = 1 ${big}, also ${a * f} ${small} = ${a} ${U(a)}` }, a);
    });
  }
  const hm = (m) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;
  function zeit() {
    return ten((i) => {
      const s = ri(7 * 12, 18 * 12) * 5, d = ri(3, 30) * 5;
      if (i % 2 === 0) {
        const e = s + d;
        return choice({ prompt: `Die Kutsche fährt um ${hm(s)} Uhr ab. Die Fahrt dauert ${d} Minuten. Wann kommt sie an?`, big: `${hm(s)} Uhr + ${d} min`, tip: `Rechne bis zur vollen Stunde und dann weiter: ${hm(e)} Uhr` }, hm(e) + ' Uhr', [hm(e + 10), hm(e - 10), hm(s + d + 60), hm(s + d - 5)].map((x) => x + ' Uhr'));
      }
      return num({ prompt: 'Wie viele Minuten sind das?', big: `von ${hm(s)} Uhr bis ${hm(s + d)} Uhr`, long: true, unit: 'min', tip: `Von ${hm(s)} bis ${hm(s + d)} sind es ${d} Minuten.` }, d);
    });
  }

  /* ---------- Geometrie ---------- */
  const F = '#f3e6c6', T = '#fff6dc', D = '#d9c393', L = '#7a6234';
  const sv = (inner, w, h) => `<svg viewBox="0 0 ${w || 120} ${h || 120}" width="${(w || 120) * 1.3}" height="${(h || 120) * 1.3}" role="img" aria-label="Figur" stroke="${L}" stroke-width="2.5" stroke-linejoin="round">${inner}</svg>`;
  const SHAPES = {
    Quadrat: { k: 2, svg: `<rect x="30" y="30" width="60" height="60" fill="${F}"/>`, e: 4 },
    Rechteck: { k: 2, svg: `<rect x="12" y="38" width="96" height="46" fill="${F}"/>`, e: 4 },
    Dreieck: { k: 2, svg: `<polygon points="60,16 104,98 16,98" fill="${F}"/>`, e: 3 },
    Kreis: { k: 2, svg: `<circle cx="60" cy="60" r="42" fill="${F}"/>`, e: 0 },
    Würfel: { k: 3, svg: `<polygon points="25,45 45,28 95,28 75,45" fill="${T}"/><polygon points="75,45 95,28 95,78 75,95" fill="${D}"/><rect x="25" y="45" width="50" height="50" fill="${F}"/>`, e: 8, ka: 12, f: 6 },
    Quader: { k: 3, svg: `<polygon points="12,58 30,42 106,42 88,58" fill="${T}"/><polygon points="88,58 106,42 106,82 88,98" fill="${D}"/><rect x="12" y="58" width="76" height="40" fill="${F}"/>`, e: 8, ka: 12, f: 6 },
    Kugel: { k: 3, svg: `<circle cx="60" cy="60" r="42" fill="${F}"/><ellipse cx="60" cy="60" rx="42" ry="12" fill="none" stroke-dasharray="5 4"/><circle cx="46" cy="44" r="8" fill="${T}" stroke="none"/>` },
    Zylinder: { k: 3, svg: `<path d="M28 30 V92 A32 10 0 0 0 92 92 V30" fill="${D}"/><ellipse cx="60" cy="30" rx="32" ry="10" fill="${T}"/>` },
    Kegel: { k: 3, svg: `<path d="M60 14 L22 94 A38 10 0 0 0 98 94 Z" fill="${F}"/><path d="M22 94 A38 10 0 0 1 98 94" fill="none" stroke-dasharray="5 4"/>` },
    Pyramide: { k: 3, svg: `<polygon points="60,14 18,92 70,104" fill="${F}"/><polygon points="60,14 70,104 104,84" fill="${D}"/><path d="M18 92 L52 76 L104 84 M52 76 L60 14" fill="none" stroke-dasharray="5 4"/>`, e: 5, ka: 8, f: 5 },
  };
  function formen() {
    const names = Object.keys(SHAPES);
    return ten((i) => {
      if (i % 3 !== 2) {
        const n = pick(names), s = SHAPES[n];
        const same = names.filter((x) => SHAPES[x].k === s.k && x !== n);
        return choice({ prompt: s.k === 2 ? 'Wie heißt diese Form?' : 'Wie heißt dieser Körper?', svg: sv(s.svg), tip: s.k === 2 ? `Das ist ein ${n}. Flache Figuren nennt man Formen.` : `Das ist ${n === 'Kugel' || n === 'Pyramide' ? 'eine' : 'ein'} ${n}. Körper sind dreidimensional.` }, n, shuffle(same).slice(0, 3));
      }
      const n = pick(['Würfel', 'Quader', 'Pyramide']), s = SHAPES[n];
      const [w, v] = pick([['Ecken', s.e], ['Kanten', s.ka], ['Flächen', s.f]]);
      const art = n === 'Pyramide' ? 'eine' : 'ein';
      return num({ prompt: `Wie viele ${w} hat ${art} ${n}?`, svg: sv(s.svg), tip: `${n}: ${s.e} Ecken, ${s.ka} Kanten, ${s.f} Flächen.` }, v);
    });
  }
  function grid(w, h) {
    const c = 22, W = w * c + 2, Hh = h * c + 2;
    let g = '';
    for (let x = 0; x <= w; x++) g += `<line x1="${1 + x * c}" y1="1" x2="${1 + x * c}" y2="${Hh - 1}" stroke="#b9a074" stroke-width="1"/>`;
    for (let y = 0; y <= h; y++) g += `<line x1="1" y1="${1 + y * c}" x2="${W - 1}" y2="${1 + y * c}" stroke="#b9a074" stroke-width="1"/>`;
    return `<svg viewBox="0 0 ${W} ${Hh}" width="${W * 1.2}" height="${Hh * 1.2}" role="img" aria-label="Rechteck ${w} mal ${h} Kästchen"><rect x="1" y="1" width="${W - 2}" height="${Hh - 2}" fill="#f3e6c6"/>${g}<rect x="1" y="1" width="${W - 2}" height="${Hh - 2}" fill="none" stroke="#7a2a1f" stroke-width="3"/></svg>`;
  }
  function flaeche() {
    return ten((i) => {
      const w = ri(2, 9), h = ri(2, 6);
      const U = 2 * (w + h), A = w * h;
      const k = i % 4;
      if (k === 0) return num({ prompt: 'Jedes Kästchen ist 1 cm lang. Wie groß ist der Umfang?', svg: grid(w, h), unit: 'cm', tip: `Umfang = alle Seiten zusammen: ${w} + ${h} + ${w} + ${h} = ${U} cm` }, U);
      if (k === 1) return num({ prompt: 'Jedes Kästchen ist 1 cm². Wie groß ist der Flächeninhalt?', svg: grid(w, h), unit: 'cm²', tip: `Fläche = Länge · Breite = ${w} · ${h} = ${A} cm²` }, A);
      if (k === 2) return num({ prompt: `Ein Rechteck ist ${w} cm lang und ${h} cm breit. Wie groß ist der Umfang?`, big: `${w} cm · ${h} cm`, unit: 'cm', tip: `Umfang = 2 · (${w} + ${h}) = ${U} cm` }, U);
      return num({ prompt: `Ein Beet ist ${w} m lang und ${h} m breit. Wie groß ist die Fläche?`, big: `${w} m · ${h} m`, unit: 'm²', tip: `Fläche = ${w} · ${h} = ${A} m²` }, A);
    });
  }

  /* ---------- Sachaufgaben ---------- */
  const SACH = [
    () => { const a = ri(3, 9), b = ri(12, 25); return [`Borin backt ${a} Bleche mit je ${b} Brötchen. Wie viele Brötchen sind das?`, a * b, `${a} · ${b} = ${a * b}`, 'Brötchen']; },
    () => { const b = ri(3, 8), q = ri(6, 15); return [`Die Elfen verteilen ${b * q} Äpfel gerecht auf ${b} Körbe. Wie viele Äpfel kommen in jeden Korb?`, q, `${b * q} : ${b} = ${q}`, 'Äpfel']; },
    () => { const a = ri(15, 85); return GOLD()
      ? [`Lina hat ${a} Silber gespart. Eine Landkarte kostet 1 Gold (100 Silber). Wie viel fehlt noch?`, 100 - a, `100 − ${a} = ${100 - a}`, 'Silber']
      : [`Lina hat ${a} Cent gespart. Ein Heft kostet 1 Euro (100 Cent). Wie viel fehlt noch?`, 100 - a, `100 − ${a} = ${100 - a}`, 'ct']; },
    () => { const a = ri(35, 95), b = ri(3, 7); return [`Ein Schiff fährt ${a} km am Tag. Wie weit fährt es in ${b} Tagen?`, a * b, `${a} · ${b} = ${a * b}`, 'km']; },
    () => { const a = ri(45, 180); return [`Der Chaos-Club hat 400 Regeln. ${a} Regeln handeln von Socken. Wie viele Regeln handeln nicht von Socken?`, 400 - a, `400 − ${a} = ${400 - a}`, 'Regeln']; },
    () => { const b = ri(3, 9), q = ri(4, 12); return [`Der Narr verschenkt ${b * q} Münzen an ${b} Kinder. Jedes Kind bekommt gleich viele. Wie viele bekommt jedes Kind?`, q, `${b * q} : ${b} = ${q}`, 'Münzen']; },
    () => { const a = ri(3, 9), b = ri(6, 14); return [`Ein Dungeon hat ${a} Etagen mit je ${b} Räumen. Wie viele Räume sind es?`, a * b, `${a} · ${b} = ${a * b}`, 'Räume']; },
    () => { const a = ri(12, 45); return [`Ein Zwerg schmiedet jeden Tag ${a} Nägel. Wie viele Nägel schmiedet er in einer Woche (7 Tage)?`, a * 7, `${a} · 7 = ${a * 7}`, 'Nägel']; },
    () => { if (GOLD()) { const p = ri(4, 9), q = ri(15, 35); return [`Mia kauft 3 Äpfel zu je ${p} Silber und ein Brot für ${q} Silber. Wie viel Silber bezahlt sie?`, 3 * p + q, `3 · ${p} = ${3 * p}, dann + ${q} = ${3 * p + q}`, 'Silber']; }
      const p = ri(35, 90), q = ri(120, 290); return [`Mia kauft 3 Äpfel zu je ${p} Cent und ein Brot für ${q} Cent. Wie viel Cent bezahlt sie?`, 3 * p + q, `3 · ${p} = ${3 * p}, dann + ${q} = ${3 * p + q}`, 'ct']; },
    () => { const a = ri(2, 9); return [`Eine Reise nach Velmora dauert ${a} Stunden. Wie viele Minuten sind das?`, a * 60, `${a} · 60 = ${a * 60}`, 'min']; },
    () => { const g = ri(2, 4), s = ri(10, 60), h = ri(60, 140); return GOLD()
      ? [`Finn hat ${g} Gold und ${s} Silber. Er kauft einen Hut für ${h} Silber. Wie viel Silber hat er dann noch?`, g * 100 + s - h, `${g} Gold ${s} Silber = ${g * 100 + s} Silber. ${g * 100 + s} − ${h} = ${g * 100 + s - h}`, 'Silber']
      : [`Finn hat ${g} Euro und ${s} Cent. Er kauft eine Mütze für ${eur(h)} €. Wie viel Cent hat er dann noch?`, g * 100 + s - h, `${g} € ${s} ct = ${g * 100 + s} ct, ${eur(h)} € = ${h} ct. ${g * 100 + s} − ${h} = ${g * 100 + s - h}`, 'ct']; },
    () => { const b = ri(4, 9), q = ri(15, 40); return [`In der Bibliothek stehen ${b * q} Bücher in ${b} Regalen, in jedem gleich viele. Wie viele Bücher stehen in einem Regal?`, q, `${b * q} : ${b} = ${q}`, 'Bücher']; },
    () => { const a = ri(210, 380), b = ri(60, 200); return [`Am Hafen liegen ${a} Fässer. ${b} werden auf ein Schiff geladen, dann kommen 75 neue an. Wie viele Fässer liegen jetzt am Hafen?`, a - b + 75, `${a} − ${b} = ${a - b}, dann + 75 = ${a - b + 75}`, 'Fässer']; },
    () => { const k = ri(4, 8); return GOLD()
      ? [`Eine Eintrittskarte für die Krönungsspiele kostet 15 Silber. Eine Familie kauft ${k} Karten. Wie viel Silber zahlt sie?`, 15 * k, `15 · ${k} = ${15 * k}`, 'Silber']
      : [`Eine Eintrittskarte für das Stadtfest kostet 15 €. Eine Familie kauft ${k} Karten. Wie viel Euro zahlt sie?`, 15 * k, `15 · ${k} = ${15 * k}`, '€']; },
  ];
  function sach() {
    return shuffle(SACH).slice(0, 10).map((f) => { const [t, a, tip, unit] = f(); return num({ prompt: 'Sachaufgabe', big: t, long: true, story: true, unit, tip: `Rechnung: ${tip} ${unit}` }, a); });
  }
  const CHARTS = [
    ['Lieblingstiere der Klasse 4b', ['Eule', 'Drache', 'Pferd', 'Katze'], 'Kinder'],
    ['Gefangene Fische am Hafen', ['Mo', 'Di', 'Mi', 'Do', 'Fr'], 'Fische'],
    ['Borins gebackene Brote', ['Mo', 'Di', 'Mi', 'Do', 'Fr'], 'Brote'],
    ['Gesammelte Silbermünzen', ['Lina', 'Finn', 'Mia', 'Tim'], 'Silber'],
  ];
  function chartSvg(title, cats, vals) {
    const W = 300, Hh = 200, l = 34, b = 30, top = 12, max = 16, ch = Hh - b - top, bw = (W - l - 10) / cats.length;
    let g = '';
    for (let v = 0; v <= max; v += 2) { const y = top + ch - (v / max) * ch; g += `<line x1="${l}" x2="${W - 6}" y1="${y}" y2="${y}" stroke="#5a4626" stroke-width="1"/><text x="${l - 6}" y="${y + 4}" text-anchor="end" font-size="11" fill="#e8d5a9" font-family="Andika,sans-serif">${v}</text>`; }
    cats.forEach((c, j) => { const h = (vals[j] / max) * ch, x = l + j * bw + bw * 0.18; g += `<rect x="${x}" y="${top + ch - h}" width="${bw * 0.64}" height="${h}" rx="3" fill="#e3c47e" stroke="#9a7c42"/><text x="${x + bw * 0.32}" y="${Hh - 10}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#f4ead2" font-family="Andika,sans-serif">${c}</text>`; });
    return `<svg viewBox="0 0 ${W} ${Hh}" width="${W}" height="${Hh}" role="img" aria-label="Säulendiagramm: ${title}">${g}<line x1="${l}" x2="${l}" y1="${top}" y2="${top + ch}" stroke="#c9a55c" stroke-width="2"/></svg>`;
  }
  function diagramm() {
    return ten((i) => {
      const [title, cats, unit] = pick(CHARTS);
      let vals; do { vals = cats.map(() => ri(1, 8) * 2); } while (uniq(vals).length < cats.length);
      const svg = `<div class="muted small" style="font-weight:700">${title}</div>` + chartSvg(title, cats, vals);
      const mx = Math.max(...vals), mn = Math.min(...vals);
      const k = i % 4;
      if (k === 0) { const j = rnd(cats.length); return num({ prompt: `Wie viele ${unit} bei „${cats[j]}“?`, svg, tip: `Lies die Höhe der Säule „${cats[j]}“ ab: ${vals[j]}` }, vals[j]); }
      if (k === 1) { const most = rnd(2) === 0; const j = vals.indexOf(most ? mx : mn);
        return choice({ prompt: most ? 'Welche Säule ist am höchsten?' : 'Welche Säule ist am niedrigsten?', svg, tip: `${cats[j]}: ${vals[j]} ${unit}` }, cats[j], cats.filter((c) => c !== cats[j])); }
      if (k === 2) return num({ prompt: 'Wie groß ist der Unterschied zwischen der höchsten und der niedrigsten Säule?', svg, tip: `${mx} − ${mn} = ${mx - mn}` }, mx - mn);
      const s = vals.reduce((a, b2) => a + b2, 0);
      return num({ prompt: `Wie viele ${unit} sind es zusammen?`, svg, tip: `${vals.join(' + ')} = ${s}` }, s);
    });
  }

  /* =====================================================================
     Klasse 1–3: eigene Themen mit kleinerem Zahlenraum
     ===================================================================== */
  const RED = '#b8452f', BLUE = '#2f5f9e', EMPTY = '#f3e6c6', LINE = '#7a6234';
  // Zwanzigerfeld: 2 Reihen à 10, Fünfergruppen
  function dotField(n, max, split) {
    max = max || 20; if (split == null) split = 10; const rows = max > 10 ? 2 : 1, r = 11, g = 27;
    let s = '';
    for (let i = 0; i < max; i++) {
      const row = Math.floor(i / 10), col = i % 10, x = 18 + col * g + (col >= 5 ? 10 : 0), y = 18 + row * 30;
      s += `<circle cx="${x}" cy="${y}" r="${r}" fill="${i < n ? (i < split ? RED : BLUE) : EMPTY}" stroke="${LINE}" stroke-width="2"/>`;
    }
    const W = 18 + 9 * g + 10 + 18, Hh = rows * 30 + 6;
    return `<svg viewBox="0 0 ${W} ${Hh}" width="${W}" height="${Hh}" role="img" aria-label="${n} Punkte"><rect x="1" y="1" width="${W - 2}" height="${Hh - 2}" rx="8" fill="#e9d9b0" stroke="${LINE}"/>${s}</svg>`;
  }
  // Zehnerstangen und Einerwürfel
  function tensOnes(n) {
    const t = Math.floor(n / 10), e = n % 10, u = 11;
    let s = '', x = 6;
    for (let i = 0; i < t; i++) { for (let k = 0; k < 10; k++) s += `<rect x="${x}" y="${6 + k * u}" width="${u}" height="${u}" fill="${RED}" stroke="#4a1c12" stroke-width="1"/>`; x += u + 7; }
    x += 6;
    for (let k = 0; k < e; k++) s += `<rect x="${x + (k % 2) * (u + 3)}" y="${6 + Math.floor(k / 2) * (u + 3)}" width="${u}" height="${u}" fill="${BLUE}" stroke="#16304f" stroke-width="1"/>`;
    const W = x + 2 * (u + 3) + 6, Hh = 10 * u + 12;
    return `<svg viewBox="0 0 ${W} ${Hh}" width="${Math.min(W * 1.6, 320)}" height="${Math.min(W * 1.6, 320) / W * Hh}" role="img" aria-label="${t} Zehner und ${e} Einer">${s}</svg>`;
  }
  // Punktefeld für Malaufgaben
  function arrayField(r, c) {
    let s = ''; const g = 24;
    for (let i = 0; i < r; i++) for (let k = 0; k < c; k++) s += `<circle cx="${16 + k * g}" cy="${16 + i * g}" r="8.5" fill="${i % 2 ? BLUE : RED}" stroke="${LINE}" stroke-width="1.5"/>`;
    const W = 8 + c * g, Hh = 8 + r * g;
    return `<svg viewBox="0 0 ${W} ${Hh}" width="${W * 1.15}" height="${Hh * 1.15}" role="img" aria-label="${r} Reihen mit je ${c} Punkten">${s}</svg>`;
  }
  // Münzen und Scheine
  function coinSvg(v, unit) {
    // unit: 'ct', 'eur', 'gold', 'silber'
    const big = unit === 'eur' && v >= 5;
    if (big) {
      const col = v === 5 ? '#9aa39a' : v === 10 ? '#d58a7a' : v === 20 ? '#7ea3d6' : '#e3a95c';
      return `<g><rect x="0" y="6" width="78" height="44" rx="5" fill="${col}" stroke="#3a2a18" stroke-width="2"/><text x="39" y="35" text-anchor="middle" font-size="19" font-weight="700" fill="#1a130d" font-family="Andika,sans-serif">${v} €</text></g>`;
    }
    const r = unit === 'eur' ? 24 : unit === 'gold' ? 24 : 15 + Math.min(v, 50) / 8;
    const fill = unit === 'gold' ? '#e0b64a' : unit === 'silber' ? '#c9cdd2' : unit === 'eur' ? '#d9b44a' : v >= 10 ? '#d9b44a' : '#c07a3e';
    const ring = unit === 'eur' ? `<circle cx="${r}" cy="28" r="${r - 6}" fill="${v === 2 ? '#c9cdd2' : '#d9b44a'}" stroke="none"/>` : '';
    const outer = unit === 'eur' ? (v === 2 ? '#d9b44a' : '#c9cdd2') : fill;
    const lbl = unit === 'eur' ? v + ' €' : unit === 'ct' ? v + ' ct' : unit === 'gold' ? v + ' G' : v + ' S';
    return `<g><circle cx="${r}" cy="28" r="${r}" fill="${outer}" stroke="#3a2a18" stroke-width="2"/>${ring}<text x="${r}" y="${28 + 5.5}" text-anchor="middle" font-size="${r > 20 ? 14 : 12}" font-weight="700" fill="#1a130d" font-family="Andika,sans-serif">${lbl}</text></g>`;
  }
  function coinsSvg(list, unit) {
    // list: Werte; unit wie bei coinSvg (Scheine ab 5 € bei 'eur')
    let x = 0, y = 0, rowH = 60, s = '';
    const maxW = 300;
    list.forEach((v) => {
      const w = unit === 'eur' && v >= 5 ? 82 : 2 * (unit === 'eur' || unit === 'gold' ? 24 : 15 + Math.min(v, 50) / 8) + 6;
      if (x + w > maxW) { x = 0; y += rowH; }
      s += `<g transform="translate(${x} ${y})">${coinSvg(v, unit)}</g>`; x += w;
    });
    const Hh = y + rowH;
    return `<svg viewBox="-2 -2 ${maxW + 4} ${Hh + 4}" width="${maxW}" height="${Hh}" role="img" aria-label="Geld: ${list.join(', ')}">${s}</svg>`;
  }
  // Lineal mit Strich
  function rulerSvg(len) {
    const c = 22, W = 13 * c + 20;
    let t = '';
    for (let i = 0; i <= 12; i++) { const x = 10 + i * c; t += `<line x1="${x}" y1="52" x2="${x}" y2="${i % 5 ? 64 : 70}" stroke="#2a1d10" stroke-width="1.5"/><text x="${x}" y="84" text-anchor="middle" font-size="11" fill="#2a1d10" font-family="Andika,sans-serif">${i}</text>`;
      if (i < 12) t += `<line x1="${x + c / 2}" y1="52" x2="${x + c / 2}" y2="58" stroke="#2a1d10" stroke-width="1"/>`; }
    return `<svg viewBox="0 0 ${W} 92" width="${W}" height="92" role="img" aria-label="Lineal mit einem Strich"><line x1="10" y1="30" x2="${10 + len * c}" y2="30" stroke="${RED}" stroke-width="7" stroke-linecap="butt"/><rect x="2" y="48" width="${W - 4}" height="42" rx="4" fill="#f3e6c6" stroke="${LINE}" stroke-width="2"/>${t}</svg>`;
  }
  const deTime = (h, m) => { const n = h % 12 + 1; return m === 0 ? `${h} Uhr` : m === 30 ? `halb ${n}` : m === 15 ? `Viertel nach ${h}` : m === 45 ? `Viertel vor ${n}` : m < 30 ? `${m} nach ${h}` : `${60 - m} vor ${n}`; };
  const cmpTip = 'Das Krokodil frisst immer die größere Zahl: Das offene Maul zeigt zur größeren Zahl.';

  /* ---------- Klasse 1 ---------- */
  function k1zaehlen() {
    return ten((i) => {
      const k = i % 5;
      if (k <= 1) { const n = ri(3, 20); return num({ prompt: 'Wie viele Punkte sind es?', svg: dotField(n), tip: n > 10 ? `Eine volle Reihe sind 10, dazu ${n - 10}: ${n}` : n > 5 ? `5 und noch ${n - 5}: ${n}` : `Es sind ${n} Punkte.` }, n); }
      if (k === 2) { const s = ri(1, 16), miss = ri(1, 2); const seq = [s, s + 1, s + 2, s + 3]; const a = seq[miss]; seq[miss] = '___';
        return num({ prompt: 'Welche Zahl fehlt?', big: seq.join(', '), tip: `${s}, ${s + 1}, ${s + 2}, ${s + 3}` }, a); }
      if (k === 3) { const n = ri(2, 19), after = rnd(2) === 0;
        return num({ prompt: after ? 'Welche Zahl kommt danach?' : 'Welche Zahl kommt davor?', big: String(n), tip: after ? `Der Nachbar rechts: ${n} + 1 = ${n + 1}` : `Der Nachbar links: ${n} − 1 = ${n - 1}` }, after ? n + 1 : n - 1); }
      const n = ri(0, 20); return choice({ prompt: 'Welche Zahl ist das?', big: wordDe(n), long: true, tip: `${wordDe(n)} = ${n}` }, String(n), uniq([n + 1, n - 1, n + 10, n - 10, n + 2].filter((x) => x >= 0 && x <= 20 && x !== n)).map(String));
    });
  }
  function k1vergleich() {
    return ten((i) => {
      if (i % 3 === 2) { const xs = uniq([ri(0, 20), ri(0, 20), ri(0, 20), ri(0, 20)]); if (xs.length < 3) xs.push(xs[0] + 1 > 20 ? xs[0] - 1 : xs[0] + 1);
        const big = rnd(2) === 0, c = big ? Math.max(...xs) : Math.min(...xs);
        return choice({ prompt: big ? 'Welche Zahl ist am größten?' : 'Welche Zahl ist am kleinsten?', tip: `${c} ist ${big ? 'am größten' : 'am kleinsten'}. Denk an den Zahlenstrahl.` }, String(c), xs.filter((x) => x !== c).map(String)); }
      const a = ri(0, 20), b = rnd(5) === 0 ? a : ri(0, 20);
      return choice({ prompt: 'Welches Zeichen passt?', gapText: `${a} ___ ${b}`, tip: a === b ? 'Beide Zahlen sind gleich: =' : cmpTip }, a < b ? '<' : a > b ? '>' : '=', [], ['<', '=', '>']);
    });
  }
  function k1plus10() {
    return ten((i) => {
      const k = i % 5;
      if (k === 0) { const a = ri(1, 9), b = ri(1, 10 - a); return num({ prompt: 'Rechne!', big: `${a} + ${b} =`, svg: i < 5 ? dotField(a + b, 10, a) : undefined, tip: `${a} + ${b} = ${a + b}` }, a + b); }
      if (k === 1) { const a = ri(3, 10), b = ri(1, a); return num({ prompt: 'Rechne!', big: `${a} − ${b} =`, tip: `Von ${a} nimmst du ${b} weg: ${a - b}` }, a - b); }
      if (k === 2) { const a = ri(1, 9); return num({ prompt: 'Ergänze bis 10!', big: `${a} + ___ = 10`, svg: dotField(a, 10), tip: `${a} und ${10 - a} sind zusammen 10. Zähle die leeren Kreise!` }, 10 - a); }
      if (k === 3) { const t = ri(4, 10), a = ri(1, t - 1); return num({ prompt: 'Zerlege die Zahl!', big: `${t} = ${a} + ___`, tip: `${t} = ${a} + ${t - a}` }, t - a); }
      const a = ri(1, 5), b = ri(1, 4), c = ri(0, 10 - a - b); return num({ prompt: 'Rechne!', big: `${a} + ${b} + ${c} =`, tip: `${a} + ${b} = ${a + b}, dann + ${c} = ${a + b + c}` }, a + b + c);
    });
  }
  function k1plus20() {
    return ten((i) => {
      const k = i % 5;
      if (k === 0) { const a = ri(11, 18), b = ri(1, 20 - a); return num({ prompt: 'Rechne!', big: `${a} + ${b} =`, tip: `Nur die Einer: ${a - 10} + ${b} = ${a - 10 + b}, also ${a + b}` }, a + b); }
      if (k === 1) { const a = ri(5, 9), b = ri(11 - a, 9); return num({ prompt: 'Über die 10!', big: `${a} + ${b} =`, svg: dotField(a + b, 20, a), tip: `Erst bis 10: ${a} + ${10 - a} = 10, dann noch ${b - (10 - a)}: ${a + b}` }, a + b); }
      if (k === 2) { const a = ri(12, 19), b = ri(1, a - 10); return num({ prompt: 'Rechne!', big: `${a} − ${b} =`, tip: `Nur die Einer: ${a - 10} − ${b} = ${a - 10 - b}, also ${a - b}` }, a - b); }
      if (k === 3) { const a = ri(11, 17), b = ri(a - 9, 9); return num({ prompt: 'Über die 10 zurück!', big: `${a} − ${b} =`, tip: `Erst bis 10: ${a} − ${a - 10} = 10, dann noch − ${b - (a - 10)}: ${a - b}` }, a - b); }
      const a = ri(1, 9), s = ri(11, 20); return num({ prompt: 'Welche Zahl fehlt?', big: `${a} + ___ = ${s}`, tip: `${s} − ${a} = ${s - a}` }, s - a);
    });
  }
  function k1doppel() {
    return ten((i) => {
      if (i % 2 === 0) { const a = ri(1, 10); return num({ prompt: 'Verdopple!', big: `${a} + ${a} =`, svg: i < 4 ? dotField(2 * a, 20, a) : undefined, tip: `Das Doppelte von ${a} ist ${2 * a}.` }, 2 * a); }
      const a = ri(1, 10); return num({ prompt: 'Halbiere!', big: `Die Hälfte von ${2 * a}`, tip: `${a} + ${a} = ${2 * a}, also ist die Hälfte ${a}.` }, a);
    });
  }
  function k1formen() {
    const flat = ['Kreis', 'Dreieck', 'Quadrat', 'Rechteck'];
    return ten((i) => {
      const n = pick(flat), s = SHAPES[n];
      if (i % 3 === 2 && n !== 'Kreis') return num({ prompt: `Wie viele Ecken hat ein ${n}?`, svg: sv(s.svg), tip: `Ein ${n} hat ${s.e} Ecken.` }, s.e);
      if (i === 4) return choice({ prompt: 'Welche Form hat keine Ecken?', tip: 'Der Kreis ist rund und hat keine Ecken.' }, 'Kreis', ['Dreieck', 'Quadrat', 'Rechteck']);
      if (i === 7) return choice({ prompt: 'Welche Form hat 3 Ecken?', tip: 'Drei Ecken: Dreieck.' }, 'Dreieck', ['Kreis', 'Quadrat', 'Rechteck']);
      return choice({ prompt: 'Wie heißt diese Form?', svg: sv(s.svg), tip: n === 'Quadrat' ? 'Beim Quadrat sind alle 4 Seiten gleich lang.' : n === 'Rechteck' ? 'Beim Rechteck sind die gegenüberliegenden Seiten gleich lang.' : `Das ist ein ${n}.` }, n, flat.filter((x) => x !== n));
    });
  }
  function k1geld() {
    const G = GOLD(), unit = G ? 'gold' : 'eur', u = G ? 'Gold' : '€';
    const vals = G ? [1, 2, 5, 10] : [1, 2, 5, 10];
    return ten((i) => {
      const k = i % 4;
      if (k <= 1) { let list; do { list = Array.from({ length: ri(2, 4) }, () => pick(vals)).sort((a, b) => b - a); } while (list.reduce((a, b) => a + b, 0) > 20);
        const s = list.reduce((a, b) => a + b, 0);
        return num({ prompt: G ? 'Wie viele Goldstücke sind das zusammen?' : 'Wie viel Geld ist das?', svg: coinsSvg(list, unit), unit: u, tip: `${list.join(' + ')} = ${s} ${u}` }, s); }
      if (k === 2) { const p = ri(2, 9), m = p < 5 ? 5 : 10;
        return num({ prompt: G ? `Ein Apfelkuchen kostet ${p} Gold. Du bezahlst mit ${m} Gold. Wie viel bekommst du zurück?` : `Ein Eis kostet ${p} €. Du bezahlst mit ${m} €. Wie viel bekommst du zurück?`, big: `${m} − ${p} =`, unit: u, tip: `${m} − ${p} = ${m - p} ${u}` }, m - p); }
      const a = ri(2, 9), b = ri(1, 20 - a); return num({ prompt: G ? `Ein Seil kostet ${a} Gold, eine Laterne ${b} Gold. Wie viel kostet beides?` : `Ein Ball kostet ${a} €, ein Buch ${b} €. Wie viel kostet beides?`, big: `${a} + ${b} =`, unit: u, tip: `${a} + ${b} = ${a + b} ${u}` }, a + b);
    });
  }
  function k1uhr() {
    return ten((i) => {
      const h = ri(1, 12), half = i % 3 === 2, m = half ? 30 : 0, t = deTime(h, m);
      const wr = uniq([deTime(h % 12 + 1, m), deTime(h === 1 ? 12 : h - 1, m), deTime(h, half ? 0 : 30), deTime((h + 5) % 12 + 1, m)]).filter((x) => x !== t);
      return choice({ prompt: 'Wie spät ist es?', clock: [h, m], tip: half ? `Der große Zeiger zeigt auf die 6: halb. Der kleine steht zwischen ${h} und ${h % 12 + 1}: ${t}.` : `Der große Zeiger zeigt auf die 12: volle Stunde. Der kleine zeigt auf die ${h}: ${t}.` }, t, wr);
    });
  }
  const K1SACH = [
    () => { const a = ri(3, 9), b = ri(2, 9); return [`Im Teich schwimmen ${a} Enten. ${b} Enten kommen dazu. Wie viele Enten sind es jetzt?`, a + b, `${a} + ${b} = ${a + b}`, 'Enten']; },
    () => { const a = ri(8, 18), b = ri(2, a - 2); return [`Auf dem Baum sitzen ${a} Vögel. ${b} fliegen weg. Wie viele bleiben sitzen?`, a - b, `${a} − ${b} = ${a - b}`, 'Vögel']; },
    () => { const a = ri(4, 10); return [`Mo hat ${a} Murmeln. Lilli hat genauso viele. Wie viele haben beide zusammen?`, 2 * a, `${a} + ${a} = ${2 * a}`, 'Murmeln']; },
    () => { const a = ri(10, 20), b = ri(2, 9); return [`Borin backt ${a} Brötchen. Die Elfen kaufen ${b}. Wie viele hat Borin noch?`, a - b, `${a} − ${b} = ${a - b}`, 'Brötchen']; },
    () => { const a = ri(2, 8), b = ri(2, 8); return [`Lina pflückt ${a} rote und ${b} gelbe Blumen. Wie viele Blumen sind es?`, a + b, `${a} + ${b} = ${a + b}`, 'Blumen']; },
    () => { const a = ri(11, 19); return [`Im Bus sitzen ${a} Kinder. An der Schule steigen alle aus. Wie viele Kinder sitzen noch im Bus?`, 0, `${a} − ${a} = 0`, 'Kinder']; },
    () => { const a = ri(3, 9), s = ri(a + 3, 20); return [`Finn hat ${a} Sticker. Er möchte ${s} haben. Wie viele fehlen ihm noch?`, s - a, `${a} + ___ = ${s}, also ${s - a}`, 'Sticker']; },
    () => { const a = ri(2, 5); return [`Ein Drache hat 4 Beine. Wie viele Beine haben ${a === 2 ? 'zwei' : a === 3 ? 'drei' : a === 4 ? 'vier' : 'fünf'} Drachen zusammen?`, 4 * a, Array(a).fill(4).join(' + ') + ` = ${4 * a}`, 'Beine']; },
    () => { const a = ri(5, 10), b = ri(1, 4); return [`Pip findet ${a} Beeren. Sie frisst ${b} und findet dann noch 3. Wie viele Beeren hat sie jetzt?`, a - b + 3, `${a} − ${b} = ${a - b}, dann + 3 = ${a - b + 3}`, 'Beeren']; },
    () => { const a = ri(6, 9), b = ri(5, 9); return [`In der Klasse sind ${a} Mädchen und ${b} Jungen. Wie viele Kinder sind es?`, a + b, `${a} + ${b} = ${a + b}`, 'Kinder']; },
    () => { const a = ri(12, 20); return [`Ein Buch hat ${a} Seiten. Mia hat schon 10 Seiten gelesen. Wie viele Seiten fehlen noch?`, a - 10, `${a} − 10 = ${a - 10}`, 'Seiten']; },
  ];
  const sachOf = (list) => () => shuffle(list).slice(0, 10).map((f) => { const [t, a, tip, unit] = f(); return num({ prompt: 'Rechengeschichte', big: t, long: true, story: true, unit, tip: `Rechnung: ${tip} ${unit}` }, a); });

  /* ---------- Klasse 2 ---------- */
  function k2plusminus() {
    return ten((i) => {
      const k = i % 6;
      if (k === 0) { const a = ri(2, 8) * 10 + ri(1, 9), b = ri(1, 9); const ue = (a % 10) + b >= 10;
        return num({ prompt: 'Rechne!', big: `${a} + ${b} =`, tip: ue ? `Bis zum nächsten Zehner: ${a} + ${10 - a % 10} = ${a - a % 10 + 10}, dann + ${b - (10 - a % 10)} = ${a + b}` : `${a % 10} + ${b} = ${a % 10 + b}, also ${a + b}` }, a + b); }
      if (k === 1) { const a = ri(1, 6) * 10 + ri(0, 9), b = ri(1, 9 - Math.floor(a / 10)) * 10; return num({ prompt: 'Plus Zehner!', big: `${a} + ${b} =`, tip: `Nur die Zehner: ${Math.floor(a / 10)} Z + ${b / 10} Z. Ergebnis: ${a + b}` }, a + b); }
      if (k === 2) { const a = ri(11, 59), b = ri(11, 99 - a); return num({ prompt: 'Rechne!', big: `${a} + ${b} =`, tip: `Erst die Zehner: ${a} + ${b - b % 10} = ${a + b - b % 10}, dann die Einer: + ${b % 10} = ${a + b}` }, a + b); }
      if (k === 3) { const a = ri(3, 9) * 10 + ri(0, 9), b = ri(1, 9); const ue = a % 10 < b;
        return num({ prompt: 'Rechne!', big: `${a} − ${b} =`, tip: ue ? `Erst zum Zehner: ${a} − ${a % 10} = ${a - a % 10}, dann − ${b - a % 10} = ${a - b}` : `${a % 10} − ${b} = ${a % 10 - b}, also ${a - b}` }, a - b); }
      if (k === 4) { const a = ri(40, 99), b = ri(11, a - 10); return num({ prompt: 'Rechne!', big: `${a} − ${b} =`, tip: `Erst die Zehner: ${a} − ${b - b % 10} = ${a - b + b % 10}, dann − ${b % 10} = ${a - b}` }, a - b); }
      const a = ri(11, 89); return num({ prompt: 'Ergänze bis 100!', big: `${a} + ___ = 100`, tip: `Erst bis zum Zehner, dann bis 100: ${a} + ${100 - a} = 100` }, 100 - a);
    });
  }
  function k2einmaleins() {
    return ten((i) => {
      const k = i % 5;
      const a = i < 4 ? pick([2, 5, 10]) : ri(2, 10), b = ri(1, 10);
      if (k === 0) return num({ prompt: 'Welche Malaufgabe passt? Wie viele Punkte?', svg: arrayField(Math.min(a, b), Math.max(a, b)), big: `${Math.min(a, b)} · ${Math.max(a, b)} =`, tip: `${Math.min(a, b)} ${Math.min(a, b) === 1 ? 'Reihe' : 'Reihen'} mit je ${Math.max(a, b)} Punkten: ${a * b}` }, a * b);
      if (k === 1 || k === 4) return num({ prompt: 'Einmaleins', big: `${a} · ${b} =`, tip: `${b} · ${a} = ${a * b}. Tipp: Kernaufgaben 1·, 2·, 5· und 10· helfen dir.` }, a * b);
      if (k === 2) return num({ prompt: 'Welche Zahl fehlt?', big: `${a} · ___ = ${a * b}`, tip: `${a} · ${b} = ${a * b}` }, b);
      return num({ prompt: 'Geteilt', big: `${a * b} : ${a} =`, tip: `Umkehraufgabe: ${b} · ${a} = ${a * b}` }, b);
    });
  }
  function k2zahlen() {
    return ten((i) => {
      const n = ri(11, 99), k = i % 6;
      if (k === 0) return num({ prompt: 'Welche Zahl ist das?', svg: tensOnes(n), tip: `${Math.floor(n / 10)} Zehner und ${n % 10} Einer = ${n}` }, n);
      if (k === 1) return num({ prompt: 'Schreibe als Zahl!', big: `${Math.floor(n / 10)} Z  ${n % 10} E`, tip: `${Math.floor(n / 10)} Zehner, ${n % 10} Einer = ${n}` }, n);
      if (k === 2) { const m = ri(10, 99), sign = n < m ? '<' : n > m ? '>' : '='; return choice({ prompt: 'Welches Zeichen passt?', gapText: `${n} ___ ${m}`, tip: 'Vergleiche zuerst die Zehner, dann die Einer. ' + cmpTip }, sign, [], ['<', '=', '>']); }
      if (k === 3) { const after = rnd(2) === 0; return num({ prompt: after ? 'Welcher Zehner kommt danach? (Nachbarzehner)' : 'Welcher Zehner kommt davor? (Nachbarzehner)', big: String(n % 10 ? n : n + 3), tip: `Die Nachbarzehner von ${n % 10 ? n : n + 3} sind ${Math.floor((n % 10 ? n : n + 3) / 10) * 10} und ${Math.floor((n % 10 ? n : n + 3) / 10) * 10 + 10}.` }, after ? Math.floor((n % 10 ? n : n + 3) / 10) * 10 + 10 : Math.floor((n % 10 ? n : n + 3) / 10) * 10); }
      if (k === 4) return num({ prompt: 'Schreibe das Zahlwort als Zahl!', big: wordDe(n), long: true, tip: `${wordDe(n)}: Erst hörst du die Einer, dann die Zehner. ${n}` }, n);
      const d = String(n)[0]; return choice({ prompt: 'Welche Ziffer steht an der Zehnerstelle?', big: String(n), tip: `Links stehen die Zehner, rechts die Einer: ${n} hat ${d} Zehner.` }, d, uniq([String(n)[1], String((+d + 1) % 10), String(Math.max(1, +d - 1)), '5']).filter((x) => x !== d));
    });
  }
  function k2geld() {
    const G = GOLD(), cu = G ? 'silber' : 'ct', u = G ? 'Silber' : 'ct';
    return ten((i) => {
      const k = i % 5;
      if (k <= 1) { let list; do { list = Array.from({ length: ri(3, 5) }, () => pick([1, 2, 5, 10, 20, 50])).sort((a, b) => b - a); } while (list.reduce((a, b) => a + b, 0) > 100);
        const s = list.reduce((a, b) => a + b, 0);
        return num({ prompt: G ? 'Wie viel Silber ist das zusammen?' : 'Wie viel Cent sind das zusammen?', svg: coinsSvg(list, cu), unit: u, tip: `${list.join(' + ')} = ${s} ${u}` }, s); }
      if (k === 2) { const p = ri(11, 95); return num({ prompt: G ? `Du bezahlst ${p} Silber mit 1 Gold. Wie viel Silber bekommst du zurück?` : `Du bezahlst ${p} ct mit 1 €. Wie viel Cent bekommst du zurück?`, big: `100 − ${p} =`, unit: u, tip: G ? `1 Gold = 100 Silber. 100 − ${p} = ${100 - p}` : `1 € = 100 ct. 100 − ${p} = ${100 - p}` }, 100 - p); }
      if (k === 3) { const a = ri(1, 9); return num({ prompt: 'Rechne um!', big: G ? `${a} Gold = ___ Silber` : `${a} € = ___ ct`, unit: u, tip: G ? `1 Gold = 100 Silber, also ${a} Gold = ${a * 100} Silber` : `1 € = 100 ct, also ${a} € = ${a * 100} ct` }, a * 100); }
      const a = ri(15, 45), b = ri(10, 50); return num({ prompt: G ? `Eine Feder kostet ${a} Silber, ein Tintenfass ${b} Silber. Wie viel kostet beides?` : `Ein Radiergummi kostet ${a} ct, ein Bleistift ${b} ct. Wie viel kostet beides?`, big: `${a} + ${b} =`, unit: u, tip: `${a} + ${b} = ${a + b} ${u}` }, a + b);
    });
  }
  function k2uhr() {
    return ten((i) => {
      const h = ri(1, 12), m = pick([0, 15, 30, 45, 30, 15, 45]), t = deTime(h, m);
      if (i === 3) return num({ prompt: 'Wie viele Minuten hat eine Stunde?', big: '1 Stunde = ___ Minuten', unit: 'min', tip: '1 Stunde = 60 Minuten' }, 60);
      if (i === 7) return num({ prompt: 'Wie viele Minuten sind eine halbe Stunde?', big: '½ Stunde = ___ Minuten', unit: 'min', tip: 'Eine halbe Stunde = 30 Minuten, eine Viertelstunde = 15 Minuten.' }, 30);
      const wr = uniq([deTime(h, (m + 30) % 60), deTime(h % 12 + 1, m), deTime(h, (m + 15) % 60), deTime(h === 1 ? 12 : h - 1, m)]).filter((x) => x !== t);
      return choice({ prompt: 'Wie spät ist es?', clock: [h, m], tip: 'Großer Zeiger auf 12: volle Stunde · auf 3: Viertel nach · auf 6: halb · auf 9: Viertel vor' }, t, wr);
    });
  }
  function k2laengen() {
    return ten((i) => {
      const k = i % 4;
      if (k <= 1) { const l = ri(2, 12); return num({ prompt: 'Wie lang ist der rote Strich?', svg: rulerSvg(l), unit: 'cm', tip: `Der Strich beginnt bei 0 und endet bei ${l}: ${l} cm.` }, l); }
      if (k === 2) { const [s, c, w] = pick([['Ein Bleistift ist etwa 15', 'cm', ['m']], ['Eine Tür ist etwa 2', 'm', ['cm']], ['Ein Klassenzimmer ist etwa 8', 'm', ['cm']], ['Ein Daumen ist etwa 5', 'cm', ['m']], ['Ein Bus ist etwa 12', 'm', ['cm']], ['Ein Heft ist etwa 30', 'cm', ['m']], ['Ein Fußballtor ist etwa 7', 'm', ['cm']], ['Ein Radiergummi ist etwa 4', 'cm', ['m']]]);
        return choice({ prompt: 'Welche Einheit passt?', gapText: `${s} ___ lang.`, tip: `${s} ${c} lang. Kleine Dinge misst man in cm, große in m.` }, c, w, ['cm', 'm']); }
      const a = ri(1, 5), b = rnd(2) === 0 ? 0 : ri(1, 9) * 10;
      return num({ prompt: 'Rechne um!', big: b ? `${a} m ${b} cm = ___ cm` : `${a} m = ___ cm`, unit: 'cm', tip: `1 m = 100 cm${b ? `, also ${a} m ${b} cm = ${a * 100 + b} cm` : `, also ${a} m = ${a * 100} cm`}` }, a * 100 + b);
    });
  }
  function k2folgen() {
    return ten((i) => {
      const k = i % 4;
      let s, d;
      if (k === 0) { d = pick([2, 5, 10]); s = ri(0, 10); }
      else if (k === 1) { d = pick([3, 4, 6]); s = ri(1, 20); }
      else if (k === 2) { d = -pick([2, 5, 10]); s = ri(50, 99); }
      else { d = -pick([3, 4]); s = ri(30, 60); }
      const seq = [0, 1, 2, 3].map((j) => s + j * d);
      return num({ prompt: 'Wie geht es weiter?', big: seq.join(', ') + ', ___', tip: `Immer ${d > 0 ? '+ ' + d : '− ' + -d}: ${s + 4 * d}` }, s + 4 * d);
    });
  }
  const K2SACH = [
    () => { const a = ri(3, 9), b = pick([2, 4, 5, 10]); return [`Ein Karren hat ${b} Räder. Wie viele Räder haben ${a} Karren?`, a * b, `${a} · ${b} = ${a * b}`, 'Räder']; },
    () => { const b = pick([2, 3, 4, 5]), q = ri(3, 10); return [`${b * q} Kinder sollen sich in ${b} gleich große Gruppen aufteilen. Wie viele Kinder sind in jeder Gruppe?`, q, `${b * q} : ${b} = ${q}`, 'Kinder']; },
    () => { const a = ri(25, 60), b = ri(12, 35); return [`Lina hat ${a} Murmeln. Sie bekommt ${b} dazu. Wie viele hat sie jetzt?`, a + b, `${a} + ${b} = ${a + b}`, 'Murmeln']; },
    () => { const a = ri(50, 95), b = ri(13, 40); return [`Borin hat ${a} Brötchen gebacken. ${b} sind schon verkauft. Wie viele sind noch da?`, a - b, `${a} − ${b} = ${a - b}`, 'Brötchen']; },
    () => { const a = ri(3, 8); return [`Ein Ritter hat ${a} Pferde. Jedes Pferd bekommt 5 Möhren. Wie viele Möhren braucht er?`, 5 * a, `${a} · 5 = ${5 * a}`, 'Möhren']; },
    () => { const a = ri(30, 70); return [`Der Weg zur Burg ist 100 m lang. Finn ist schon ${a} m gelaufen. Wie viele Meter fehlen noch?`, 100 - a, `100 − ${a} = ${100 - a}`, 'm']; },
    () => { const a = ri(2, 6); return [`Eine Woche hat 7 Tage. Wie viele Tage sind ${a} Wochen?`, 7 * a, `${a} · 7 = ${7 * a}`, 'Tage']; },
    () => { const a = ri(14, 39), b = ri(14, 39); return [`In der Bibliothek stehen ${a} Bücher über Drachen und ${b} Bücher über Zwerge. Wie viele Bücher sind das?`, a + b, `${a} + ${b} = ${a + b}`, 'Bücher']; },
    () => { const q = ri(2, 10); return [`Mia verteilt ${q * 4} Kekse gerecht an 4 Freunde. Wie viele Kekse bekommt jeder?`, q, `${q * 4} : 4 = ${q}`, 'Kekse']; },
    () => { const a = ri(4, 9); return [`Eine Spinne hat 8 Beine. Wie viele Beine haben ${a} Spinnen?`, 8 * a, `${a} · 8 = ${8 * a}`, 'Beine']; },
    () => { const a = ri(20, 50); return [`Im Bus sitzen ${a} Leute. 10 steigen aus und 15 steigen ein. Wie viele sitzen jetzt im Bus?`, a + 5, `${a} − 10 + 15 = ${a + 5}`, 'Leute']; },
  ];

  /* ---------- Klasse 3 ---------- */
  function k3kopf() {
    return ten((i) => {
      const k = i % 6;
      if (k === 0) { const a = ri(1, 8) * 100 + ri(1, 9) * 10 + ri(0, 9), b = ri(1, 9) * 10; return num({ prompt: 'Rechne im Kopf!', big: `${a} + ${b} =`, tip: `Zehner dazu: ${a} + ${b} = ${a + b}` }, a + b); }
      if (k === 1) { const a = ri(2, 9) * 100 + ri(0, 99), b = ri(1, Math.floor(a / 100) - 1) * 100; return num({ prompt: 'Rechne im Kopf!', big: `${a} − ${b} =`, tip: `Nur die Hunderter ändern sich: ${a - b}` }, a - b); }
      if (k === 2) { const a = ri(120, 700), b = ri(21, 99); return num({ prompt: 'Rechne im Kopf!', big: `${a} + ${b} =`, tip: `Schrittweise: ${a} + ${b - b % 10} = ${a + b - b % 10}, dann + ${b % 10} = ${a + b}` }, a + b); }
      if (k === 3) { const a = ri(300, 999), b = ri(21, 99); return num({ prompt: 'Rechne im Kopf!', big: `${a} − ${b} =`, tip: `Schrittweise: ${a} − ${b - b % 10} = ${a - b + b % 10}, dann − ${b % 10} = ${a - b}` }, a - b); }
      if (k === 4) { const a = ri(11, 99) * 10; return num({ prompt: 'Ergänze bis 1000!', big: `${a} + ___ = 1000`, tip: `${a} + ${1000 - a} = 1000` }, 1000 - a); }
      const a = ri(11, 49) * 10 + pick([0, 0, 2, 4, 6, 8]); return i % 2 ? num({ prompt: 'Verdopple!', big: `Das Doppelte von ${a}`, tip: `${a} + ${a} = ${2 * a}` }, 2 * a) : num({ prompt: 'Halbiere!', big: `Die Hälfte von ${2 * a}`, tip: `${2 * a} : 2 = ${a}` }, a);
    });
  }
  function k3schrift() {
    return ten((i) => {
      if (i % 2 === 0) { const a = ri(120, 599), b = ri(101, 999 - a); const xs = i === 8 ? [ri(100, 300), ri(100, 300), ri(50, 300)] : [a, b]; const s = xs.reduce((p, q) => p + q, 0);
        return num({ prompt: 'Rechne schriftlich!', column: { nums: xs, op: '+' }, tip: `Einer, dann Zehner, dann Hunderter addieren. Überträge klein notieren. Ergebnis: ${s}` }, s); }
      const a = ri(300, 999), b = ri(101, a - 50); return num({ prompt: 'Rechne schriftlich!', column: { nums: [a, b], op: '−' }, tip: `Von rechts nach links. Probe: ${a - b} + ${b} = ${a}` }, a - b);
    });
  }
  function k3zahlen() {
    return ten((i) => {
      const n = ri(101, 999), k = i % 6;
      if (k === 0) { const p = ri(0, 2), d = String(n)[2 - p]; const nm = ['Einer', 'Zehner', 'Hunderter'][p];
        return choice({ prompt: `Welche Ziffer steht an der ${nm}stelle?`, big: String(n), tip: `H Z E: ${String(n).split('').join(' – ')}. An der ${nm}stelle steht ${d}.` }, d, uniq(String(n).split('').concat(['0', '5'])).filter((x) => x !== d)); }
      if (k === 1) return num({ prompt: 'Schreibe als Zahl!', big: `${String(n)[0]} H  ${String(n)[1]} Z  ${String(n)[2]} E`, tip: `Hunderter, Zehner, Einer: ${n}` }, n);
      if (k === 2) { const r = Math.round(n / 10) * 10; return num({ prompt: 'Runde auf Zehner!', big: String(n), tip: `Einerziffer ${n % 10}: ${n % 10 >= 5 ? 'ab 5 aufrunden' : '0 bis 4 abrunden'} → ${r}` }, r); }
      if (k === 3) { const r = Math.round(n / 100) * 100, z = Math.floor(n / 10) % 10; return num({ prompt: 'Runde auf Hunderter!', big: String(n), tip: `Zehnerziffer ${z}: ${z >= 5 ? 'ab 5 aufrunden' : '0 bis 4 abrunden'} → ${r}` }, r); }
      if (k === 4) { const m = Number(String(n)[0] + String(n)[2] + String(n)[1]) === n ? n + 10 : Number(String(n)[0] + String(n)[2] + String(n)[1]); const sign = n < m ? '<' : n > m ? '>' : '=';
        return choice({ prompt: 'Welches Zeichen passt?', gapText: `${n} ___ ${m}`, tip: 'Erst die Hunderter vergleichen, dann Zehner, dann Einer. ' + cmpTip }, sign, [], ['<', '=', '>']); }
      return num({ prompt: 'Schreibe das Zahlwort als Zahl!', big: wordDe(n), long: true, tip: `${wordDe(n)} = ${n}` }, n);
    });
  }
  function k3mal() {
    return ten((i) => {
      const k = i % 5;
      if (k === 0) { const a = ri(2, 9), b = ri(2, 9); return num({ prompt: 'Mal mit Zehnern', big: `${a * 10} · ${b} =`, tip: `${a} · ${b} = ${a * b}, also ${a * 10} · ${b} = ${a * b * 10}` }, a * b * 10); }
      if (k === 1) { const a = ri(12, 29), b = ri(2, 6); return num({ prompt: 'Rechne in Schritten!', big: `${a} · ${b} =`, tip: `${a - a % 10} · ${b} = ${(a - a % 10) * b}, ${a % 10} · ${b} = ${(a % 10) * b}. Zusammen: ${a * b}` }, a * b); }
      if (k === 2) { const a = ri(2, 9), b = ri(2, 9); return num({ prompt: 'Geteilt mit Zehnern', big: `${a * b * 10} : ${b} =`, tip: `${a * b} : ${b} = ${a}, also ${a * b * 10} : ${b} = ${a * 10}` }, a * 10); }
      if (k === 3) { const d = ri(3, 9), q = ri(2, 9), r = ri(1, d - 1); return num({ prompt: 'Teilen mit Rest: Wie viel bleibt übrig?', big: `${d * q + r} : ${d} = ${q} R ___`, tip: `${q} · ${d} = ${q * d}. Von ${d * q + r} bleiben ${r} übrig.` }, r); }
      const a = ri(2, 9), b = ri(2, 9); return num({ prompt: 'Welche Zahl fehlt?', big: `___ · ${b} = ${a * b}`, tip: `${a * b} : ${b} = ${a}` }, a);
    });
  }

  const RULES = [
    ['Punkt vor Strich', 'Mal und geteilt rechnest du vor plus und minus: 2 + 3 · 4 = 2 + 12 = 14. Klammern immer zuerst!'],
    ['Umkehraufgabe', 'Geteilt prüfst du mit mal: 56 : 7 = 8, denn 8 · 7 = 56. Minus prüfst du mit plus.'],
    ['Schriftlich rechnen', 'Stellen genau untereinander schreiben (E unter E, Z unter Z …). Immer von rechts nach links rechnen, Überträge klein notieren.'],
    ['Stellenwerte', 'HT ZT T H Z E: Hunderttausender, Zehntausender, Tausender, Hunderter, Zehner, Einer.'],
    ['Runden', 'Schau auf die Ziffer rechts von der Rundungsstelle: 0–4 abrunden, 5–9 aufrunden.'],
    ['Längen', '1 km = 1000 m · 1 m = 100 cm · 1 cm = 10 mm'],
    ['Gewichte & Hohlmaße', '1 t = 1000 kg · 1 kg = 1000 g · 1 l = 1000 ml'],
    ['Zeit', '1 Tag = 24 h · 1 h = 60 min · 1 min = 60 s'],
    ['Geld', ''],
    ['Umfang & Fläche', 'Umfang = alle Seiten zusammen. Fläche eines Rechtecks = Länge · Breite (in cm², m²).'],
    ['Körper', 'Würfel und Quader: 8 Ecken, 12 Kanten, 6 Flächen. Kugel, Zylinder und Kegel können rollen.'],
  ];

  const mk = (id, sec, title, flavor, icon, gen, kl) => ({ id: 'ma-' + id, realm: 'ma', sec, title, flavor, icon, gen, kl: kl || [4, 4] });
  const rules = () => RULES.map(([t, d]) => t === 'Geld' ? [t, GOLD()
    ? 'In Ascheron: 100 Silber = 1 Gold, 100 Gold = 1 Platin. 3 Gold 45 Silber sind 345 Silber. (In der Schule: 1 € = 100 ct.)'
    : '1 € = 100 ct. 3,45 € sind 345 ct. Beim Rechnen mit Komma: Komma unter Komma schreiben.'] : [t, d]);
  return {
    rules,
    TOPICS: [
      // Klasse 1 – Zahlen bis 20
      mk('k1-zaehlen', 'Zahlen bis 20', 'Zählen & Zahlen', 'Zählstube der Zwerge', 'hash', k1zaehlen, [1, 1]),
      mk('k1-vergleich', 'Zahlen bis 20', 'Größer, kleiner, gleich', 'Waage der Händler', 'scales', k1vergleich, [1, 1]),
      mk('k1-plus10', 'Rechnen', 'Plus & Minus bis 10', 'Rechenhalle des Konsortiums', 'plusminus', k1plus10, [1, 1]),
      mk('k1-plus20', 'Rechnen', 'Plus & Minus bis 20', 'Brücke über die Zehn', 'plusminus', k1plus20, [1, 1]),
      mk('k1-doppel', 'Rechnen', 'Verdoppeln & Halbieren', 'Spiegelsaal', 'copies', k1doppel, [1, 1]),
      mk('k1-sach', 'Rechnen', 'Rechengeschichten', 'Aufträge der Gilde', 'book', sachOf(K1SACH), [1, 1]),
      mk('k1-geld', 'Größen & Formen', 'Münzen & Scheine', 'Wechselstube', 'coins', k1geld, [1, 1]),
      mk('k1-uhr', 'Größen & Formen', 'Die Uhr: volle & halbe Stunden', 'Glockenturm', 'clock', k1uhr, [1, 1]),
      mk('k1-formen', 'Größen & Formen', 'Formen erkennen', 'Werkstatt der Steinmetze', 'cube', k1formen, [1, 2]),
      // Klasse 2 – Zahlen bis 100
      mk('k2-plusminus', 'Rechnen', 'Plus & Minus bis 100', 'Rechenhalle des Konsortiums', 'plusminus', k2plusminus, [2, 2]),
      mk('k2-einmaleins', 'Rechnen', 'Das kleine Einmaleins', 'Kammer der Reihen', 'times', k2einmaleins, [2, 2]),
      mk('k2-folgen', 'Rechnen', 'Zahlenmuster', 'Pfad der Muster', 'stairs', k2folgen, [2, 2]),
      mk('k2-sach', 'Rechnen', 'Sachaufgaben bis 100', 'Aufträge der Gilde', 'book', sachOf(K2SACH), [2, 2]),
      mk('k2-zahlen', 'Zahlen & Größen', 'Zahlen bis 100', 'Schatzkammer der Stellen', 'hash', k2zahlen, [2, 2]),
      mk('k2-geld', 'Zahlen & Größen', 'Euro & Cent', 'Wechselstube', 'coins', k2geld, [2, 2]),
      mk('k2-uhr', 'Zahlen & Größen', 'Uhrzeit: halb & Viertel', 'Kutschenstation', 'clock', k2uhr, [2, 2]),
      mk('k2-laengen', 'Zahlen & Größen', 'Meter & Zentimeter', 'Messstab der Baumeister', 'pencil', k2laengen, [2, 2]),
      // Klasse 3 – Zahlen bis 1000
      mk('k3-kopf', 'Rechnen', 'Plus & Minus bis 1000', 'Rechenhalle des Konsortiums', 'plusminus', k3kopf, [3, 3]),
      mk('k3-mal', 'Rechnen', 'Mal & geteilt, Teilen mit Rest', 'Zählbank der Münzmeister', 'times', k3mal, [3, 3]),
      mk('k3-schrift', 'Schriftlich', 'Schriftlich plus & minus', 'Schreibpult der Händler', 'quill', k3schrift, [3, 3]),
      mk('k3-zahlen', 'Zahlen & Größen', 'Zahlen bis 1000', 'Schatzkammer der Stellen', 'hash', k3zahlen, [3, 3]),
      // Klasse 3–4 und 4
      mk('kopf', 'Rechnen', 'Plus & Minus im Kopf', 'Rechenhalle des Konsortiums', 'plusminus', kopf),
      mk('einmaleins', 'Rechnen', 'Einmaleins & Geteilt', 'Kammer der Reihen', 'times', einmaleins, [3, 4]),
      mk('regeln', 'Rechnen', 'Punkt vor Strich', 'Gesetzbuch der Zahlen', 'scroll', regeln, [3, 4]),
      mk('folgen', 'Rechnen', 'Zahlenfolgen', 'Pfad der Muster', 'stairs', folgen, [3, 4]),
      mk('schrift-plus', 'Schriftlich', 'Schriftlich plus & minus', 'Schreibpult der Händler', 'quill', schriftPlus),
      mk('schrift-mal', 'Schriftlich', 'Schriftlich mal & geteilt', 'Zählbank der Münzmeister', 'quill', schriftMal),
      mk('zahlen', 'Zahlen & Größen', 'Zahlen bis 1 Million', 'Schatzkammer der Stellen', 'hash', zahlenraum),
      mk('geld', 'Zahlen & Größen', 'Rechnen mit Geld', 'Wechselstube', 'coins', geld, [3, 4]),
      mk('groessen', 'Zahlen & Größen', 'Längen, Gewichte, Zeit', 'Waage der Händler', 'scales', groessen, [3, 4]),
      mk('zeit', 'Zahlen & Größen', 'Uhrzeit & Zeitspannen', 'Kutschenstation', 'clock', zeit, [3, 4]),
      mk('formen', 'Geometrie', 'Formen & Körper', 'Werkstatt der Steinmetze', 'cube', formen, [3, 4]),
      mk('flaeche', 'Geometrie', 'Umfang & Fläche', 'Felder vor der Stadt', 'gridsq', flaeche),
      mk('sach', 'Sachaufgaben', 'Sachaufgaben aus Ascheron', 'Aufträge der Gilde', 'book', sach, [3, 4]),
      mk('diagramm', 'Sachaufgaben', 'Diagramme lesen', 'Turm der Chronisten', 'chart', diagramm, [2, 4]),
    ],
  };
};

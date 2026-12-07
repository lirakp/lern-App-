// Rechnet alle Mathe-Aufgaben der Klasse 10 (math4.js) unabhängig aus dem angezeigten Text nach
global.window = {}; require('../web/math4.js');
const sh = (a) => a.slice().sort(() => Math.random() - 0.5), rnd = (n) => Math.floor(Math.random() * n);
const H = { choice: (b, c, w, f) => ({ t: 'choice', ...b, c, w: f ? f.filter((x) => x !== c) : w.filter((x) => x !== c) }), shuffle: sh, pick: (a) => a[rnd(a.length)], uniq: (a) => a.filter((x, i) => a.indexOf(x) === i) };
const M = window.MATH4(H);
const N = (s) => String(s).replace(/−/g, '-').replace(/\.(?=\d{3})/g, '').replace(/(\d),(\d)/g, '$1.$2');
const n = (s) => Number(N(s));
const near = (a, b) => Math.abs(a - b) < 1e-6;
let bad = 0, checked = 0;
const seen = new Set(), unchecked = {};
const fail = (t, q, got) => { bad++; const k = t + q.prompt.slice(0, 30) + got; if (!seen.has(k) && seen.size < 30) { seen.add(k); console.log('FEHLER', t, '|', q.prompt, '|', q.big || '', '| App:', q.t === 'num' ? q.ans : q.c, '| Prüfer:', got); } };

// f(x) = a(x − d)² + e aus dem Text lesen
function vertex(s) {
  const m = N(s).match(/^f\(x\) = (-?[\d.]*)\(x ([+-]) (\d+)\)²(?: ([+-]) (\d+))?$/);
  if (!m) return null;
  const a = m[1] === '' ? 1 : m[1] === '-' ? -1 : Number(m[1]);
  const d = m[2] === '-' ? +m[3] : -m[3], e = m[4] ? (m[4] === '+' ? +m[5] : -m[5]) : 0;
  return { a, d, e, f: (x) => a * (x - d) ** 2 + e };
}
// f(x) = x² + bx + c lesen
function poly(s) {
  const m = N(s).match(/^f\(x\) = x²(?: ([+-]) (\d*)x)?(?: ([+-]) (\d+))?$/);
  if (!m) return null;
  const b = m[1] ? (m[1] === '+' ? 1 : -1) * (m[2] === '' ? 1 : +m[2]) : 0, c = m[3] ? (m[3] === '+' ? 1 : -1) * +m[4] : 0;
  return { b, c };
}
const pt = (s) => { const m = N(s).match(/^S\((-?\d+) \| (-?\d+)\)$/); return m ? [+m[1], +m[2]] : null; };

function check(q) {
  const p = q.prompt, b = q.big || '';
  let m, v;
  if (q.t === 'num') {
    if ((m = p.match(/^Berechne f\((−?\d+)\)\.$/)) && (v = vertex(b))) return v.f(n(m[1]));
    if (p.startsWith('Welchen y-Wert hat der tiefste Punkt') && (v = vertex(b))) return v.a > 0 ? v.e : 'kein Tiefpunkt';
    if ((m = p.match(/^Berechne f\((\d+)\)\.$/)) && (m = [m, b.match(/^f\(x\) = (\d+) · (\d+)ˣ$/)]) && m[1]) return +m[1][1] * (+m[1][2]) ** +m[0][1];
    if (p === 'Berechne den Logarithmus.' && (m = b.match(/^(lg|log([₂₃₅])) ([\d.]+) =$/))) { const base = m[1] === 'lg' ? 10 : { '₂': 2, '₃': 3, '₅': 5 }[m[2]]; return Math.round(Math.log(n(m[3])) / Math.log(base) * 1e9) / 1e9; }
    if (p === 'Löse die Gleichung.' && (m = b.match(/^(\d+)ˣ = ([\d.]+)$/))) return Math.round(Math.log(n(m[2])) / Math.log(+m[1]) * 1e9) / 1e9;
    if ((m = p.match(/verdoppelt sich alle (\d+) Jahre\. Nach wie vielen Jahren ist sie (\d+)-mal so groß/))) return +m[1] * Math.log2(+m[2]);
    if ((m = p.match(/^Halbwertszeit (\d+) Jahre\. Nach wie vielen Jahren sind von (\d+) g nur noch (\d+) g/))) return +m[1] * Math.log2(+m[2] / +m[3]);
    if ((m = p.match(/^Dreieck mit a = (\d+) cm, b = (\d+) cm und γ = (\d+)°\. Wie lang ist c/))) return Math.sqrt(m[1] ** 2 + m[2] ** 2 - 2 * m[1] * m[2] * Math.cos((m[3] * Math.PI) / 180));
    if ((m = p.match(/^Dreieck mit a = (\d+) cm, b = (\d+) cm und γ = (\d+)°\. Wie groß ist der Flächeninhalt/))) return 0.5 * m[1] * m[2] * Math.sin((m[3] * Math.PI) / 180);
    if ((m = p.match(/α = 30°, β = 90° und b = (\d+) cm\. Wie lang ist a/))) return (+m[1] * Math.sin(Math.PI / 6)) / Math.sin(Math.PI / 2);
    if ((m = p.match(/kostet bar (\d+) €\. Beim Ratenkauf zahlt man (\d+) € an und dann (\d+) Raten zu je (\d+) €/))) return +m[2] + m[3] * m[4] - m[1];
    if ((m = p.match(/Kredit über ([\d.]+) € kostet (\d+) % Zinsen im Jahr/))) return (n(m[1]) * m[2]) / 100;
    if ((m = p.match(/Für ([\d.]+) € Kredit zahlt man (\d+) % Zinsen pro Jahr\. Wie viele Zinsen fallen in (\d+) Monaten/))) return (n(m[1]) * m[2] / 100) * (m[3] / 12);
    if ((m = p.match(/sparst jeden Monat (\d+) €\. Wie viel hast du nach (\d+) Monaten/))) return m[1] * m[2];
    if ((m = p.match(/Kredit über ([\d.]+) € wird in (\d+) gleichen Monatsraten zu je ([\d,]+) €/))) return +m[2] * n(m[3]) - n(m[1]);
    if ((m = p.match(/kostet bar (\d+) €\. Wie viel kosten (\d+) Raten zu je (\d+) €(?: plus (\d+) € Anzahlung)?/))) return m[2] * m[3] + (m[4] ? +m[4] : 0);
    if ((m = p.match(/(\d+) m lang und (\d+) m breit\. Eine Fliese ist (\d+) cm × \d+ cm/))) return (m[1] * m[2] * 10000) / (m[3] * m[3]);
    if ((m = p.match(/Liter Farbe reicht für (\d+) m²\. Wie viele Liter braucht man für (\d+) m²/))) return m[2] / m[1];
    if ((m = p.match(/Verhältnis 1 : (\d+) gemischt.*für (\d+) Schaufeln Kies/))) return m[2] / m[1];
    if ((m = p.match(/Meter Kabel kostet ([\d,]+) €\. Was kosten (\d+) m/))) return n(m[1]) * m[2];
    if ((m = p.match(/Maßstab 1 : (\d+)\. Eine Wand ist auf dem Plan (\d+) cm lang/))) return (m[1] * m[2]) / 100;
    if ((m = p.match(/braucht eine Maschine (\d+) Minuten\. Wie viele Werkstücke schafft sie in einer Schicht von (\d+) Stunden/))) return (m[2] * 60) / m[1];
    if ((m = p.match(/Rechnung beträgt (\d+) € netto\. Dazu kommen 19 %/))) return m[1] * 1.19;
    return undefined;
  }
  // Auswahlaufgaben: geben eine Prüffunktion zurück
  if (p === 'Wo liegt der Scheitelpunkt?' && (v = vertex(b))) return (o) => { const s = pt(o); return s && s[0] === v.d && s[1] === v.e; };
  if ((m = p.match(/Normalparabel wird um (\d+) nach (rechts|links) und um (\d+) nach (oben|unten)/))) { const d = (m[2] === 'rechts' ? 1 : -1) * m[1], e = (m[4] === 'oben' ? 1 : -1) * m[3]; return (o) => { const w = vertex(o); return w && w.a === 1 && w.d === d && w.e === e; }; }
  if (p === 'Welche Nullstellen hat die Funktion?' && (v = poly(b))) return (o) => { const mm = N(o).match(/x₁ = (-?\d+), x₂ = (-?\d+)/); return mm && [+mm[1], +mm[2]].every((x) => x * x + v.b * x + v.c === 0) && mm[1] !== mm[2]; };
  if (p === 'Wie sieht die Parabel aus?' && (v = vertex(b))) return (o) => o === (v.a < 0 ? 'nach unten geöffnet, ' : 'nach oben geöffnet, ') + (Math.abs(v.a) > 1 ? 'gestreckt' : 'gestaucht');
  if (p.startsWith('Bestimme den Scheitelpunkt') && (v = poly(b))) return (o) => { const s = pt(o); return s && s[0] === -v.b / 2 && s[1] === v.c - (v.b * v.b) / 4; };
  if ((m = p.match(/^Ein Bestand von (\d+) (wächst|nimmt) jedes Jahr um (\d+) %/))) { const g = m[2] === 'wächst' ? 1 + m[3] / 100 : 1 - m[3] / 100; return (o) => { const mm = N(o).match(/^f\(x\) = (\d+) · ([\d.]+)ˣ$/); return mm && +mm[1] === +m[1] && near(+mm[2], g); }; }
  if ((m = p.match(/^Wie viel sind (\d+)° im Bogenmaß/))) { const r = (m[1] * Math.PI) / 180; return (o) => near(Function('π', 'return ' + o.replace(/^(\d*)π/, (x, k) => (k || 1) + '*π'))(Math.PI), r); }
  if ((m = p.match(/^Wie viel Grad sind (.+) \(Bogenmaß\)/))) { const r = Function('π', 'return ' + m[1].replace(/^(\d*)π/, (x, k) => (k || 1) + '*π'))(Math.PI); return (o) => near(parseFloat(o) * Math.PI / 180, r); }
  if ((m = p.match(/Barpreis (\d+) € oder (?:(\d+) € Anzahlung und )?(\d+) Raten zu je (\d+) €/))) { const tot = (+m[2] || 0) + m[3] * m[4]; return (o) => o === (tot < +m[1] ? 'Ratenkauf' : 'Barkauf'); }
  return undefined; // Regel- und Formelfragen (fest hinterlegt)
}

const runs = +(process.argv[2] || 2000);
for (const t of M.TOPICS) {
  for (let r = 0; r < runs; r++) {
    const qs = t.gen();
    if (qs.length !== 10) fail(t.id, { prompt: 'Anzahl' }, qs.length);
    for (const q of qs) {
      checked++;
      if (/undefined|NaN|Infinity|\$\{|\d\.\d/.test(JSON.stringify([q.prompt, q.big, q.c, q.w, q.tip]).replace(/\d\.\d{3}/g, ''))) { fail(t.id, q, 'kaputter Text / Punkt statt Komma'); continue; }
      const e = check(q);
      if (q.t === 'num') {
        if (!isFinite(q.ans) || (q.ans < 0 && !q.neg)) { fail(t.id, q, 'negativ/ungültig'); continue; }
        if (q.dec === true && !near(Math.round(q.ans * 100), q.ans * 100)) { fail(t.id, q, 'nicht in Cent'); continue; }
        if (!q.dec && !Number.isInteger(q.ans)) { fail(t.id, q, 'Komma fehlt'); continue; }
        if (e === undefined) { unchecked[t.id + ': ' + q.prompt.slice(0, 45)] = 1; continue; }
        if (typeof e === 'string') { fail(t.id, q, e); continue; }
        if (!near(e, q.ans)) fail(t.id, q, e);
        continue;
      }
      const opts = [q.c].concat(q.w);
      if (new Set(opts).size !== opts.length || opts.length < 2) { fail(t.id, q, 'Optionen doppelt/zu wenig: ' + opts.join(' | ')); continue; }
      if (e === undefined) { unchecked[t.id + ': ' + q.prompt.slice(0, 45)] = 1; continue; }
      if (!e(q.c)) { fail(t.id, q, 'richtige Antwort stimmt nicht'); continue; }
      const also = q.w.filter((w) => e(w));
      if (also.length) fail(t.id, q, 'falsche Option ist auch richtig: ' + also.join(' | '));
    }
  }
}
console.log(`Klasse 10 geprüft: ${checked} Aufgaben, Fehler: ${bad}`);
const u = Object.keys(unchecked);
if (u.length) console.log('Fest hinterlegte Aufgaben (nicht gerechnet): ' + u.length + '\n  ' + u.join('\n  '));
process.exit(bad ? 1 : 0);

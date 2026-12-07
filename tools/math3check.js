// Rechnet alle Schulform-Mathe-Aufgaben (math3.js) unabhängig aus dem angezeigten Text nach
global.window = {}; require('../web/math2.js'); require('../web/math3.js');
const sh = (a) => a.slice().sort(() => Math.random() - 0.5), rnd = (n) => Math.floor(Math.random() * n);
const H = { choice: (b, c, w, f) => ({ t: 'choice', ...b, c, w: f ? f.filter((x) => x !== c) : w.filter((x) => x !== c), fixed: !!f }), shuffle: sh, rnd, pick: (a) => a[rnd(a.length)], uniq: (a) => a.filter((x, i) => a.indexOf(x) === i) };
const M2 = window.MATH2(H);
const M = window.MATH3(Object.assign({ topics: () => M2.TOPICS }, H));
const N = (s) => String(s).replace(/−/g, '-').replace(/\./g, '').replace(/(\d),(\d)/g, '$1.$2');
const n = (s) => Number(N(s));
const frv = (s) => { s = N(s); if (s.includes('/')) { const [a, b] = s.split('/').map(Number); return a / b; } return Number(s); };
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
const near = (a, b) => Math.abs(a - b) < 1e-6;
let bad = 0, checked = 0;
const seen = new Set();
const fail = (t, q, got) => { bad++; const k = t + q.prompt.slice(0, 30); if (!seen.has(k) && seen.size < 30) { seen.add(k); console.log('FEHLER', t, '|', q.prompt, '|', q.big || '', '| App:', q.t === 'num' ? q.ans : q.c, '| Prüfer:', got); } };
const EXV = (s) => s.replace(/½/g, '(1/2)').replace(/⅓/g, '(1/3)').replace(/·/g, '*').replace(/√(\d)/g, 'Math.sqrt($1)');

// Wahrscheinlichkeit durch Abzählen aller Ziehungen
function urne(r, b, back, ev) {
  const balls = Array(r).fill('r').concat(Array(b).fill('b'));
  let good = 0, all = 0;
  balls.forEach((x, i) => balls.forEach((y, j) => {
    if (!back && i === j) return;
    all++;
    if ((ev === 'rr' && x + y === 'rr') || (ev === 'bb' && x + y === 'bb') || (ev === 'rb' && x + y === 'rb') || (ev === 'gleich' && x === y)) good++;
  }));
  return good / all;
}
const EVN = { 'zwei roten? Kugeln': 'rr' };

function expect(q) {
  const p = q.prompt, b = q.big || '';
  let m;
  if (q.t === 'num') {
    if ((m = b.match(/^ZA = (\d+) cm, ZA′ = (\d+) cm, ZB = (\d+) cm$/))) return (+m[3] * +m[2]) / +m[1];
    if ((m = b.match(/^ZA = (\d+) cm, ZA′ = (\d+) cm, AB = (\d+) cm$/))) return (+m[3] * +m[2]) / +m[1];
    if ((m = b.match(/^ZA = (\d+) cm, ZA′ = (\d+) cm, ZB′ = (\S+) cm$/))) return (frv(m[3]) * +m[1]) / +m[2];
    if (/α = 30°. Wie lang ist die Gegenkathete/.test(p)) return (n(b.match(/c = (\d+)/)[1]) * Math.sin(Math.PI / 6));
    if ((m = p.match(/verdoppelt sich jede Stunde\. Am Anfang sind es (\d+) Bakterien\. Wie viele sind es nach (\d+) Stunden/))) return +m[1] * 2 ** +m[2];
    if ((m = p.match(/Halbwertszeit von (\d+) Jahren\. Wie viel ist von (\d+) g nach (\d+) Jahren/))) return +m[2] * 0.5 ** (+m[3] / +m[1]);
    if ((m = p.match(/^(\d+) € werden (\d+) Jahre lang mit (\d+) % Zinseszins/))) return +m[1] * (1 + +m[3] / 100) ** +m[2];
    if ((m = p.match(/für ([\d,]+) € ein und bezahlst mit einem (\d+)-€-Schein/))) return +m[2] - frv(m[1]);
    if ((m = p.match(/kostet (\d+) €\. Im Sale gibt es (\d+) % Rabatt/))) return +m[1] * (1 - +m[2] / 100);
    if (p === 'Wie viel musst du an der Kasse bezahlen?') return b.split(', ').reduce((s, part) => { const mm = part.match(/^(\d+) .+ zu (?:je )?([\d,]+) €$/); return s + +mm[1] * frv(mm[2]); }, 0);
    if ((m = p.match(/Handyvertrag kostet ([\d,]+) € im Monat und läuft (\d+) Monate\.(?: Einmalig kommen ([\d,]+) € Anschlussgebühr dazu\.)?/))) return +m[2] * frv(m[1]) + (m[3] ? frv(m[3]) : 0);
    if ((m = p.match(/mit (\d+) g kostet ([\d,]+) €\. Wie viel kostet 1 kg/))) return (frv(m[2]) / +m[1]) * 1000;
    if ((m = p.match(/jobbst (\d+) Stunden für ([\d,]+) € pro Stunde/))) return +m[1] * frv(m[2]);
    if ((m = p.match(/Schicht geht von (\d+):(\d+) bis (\d+):(\d+) Uhr\. Davon sind (\d+) Minuten Pause/))) return (+m[3] * 60 + +m[4] - (+m[1] * 60 + +m[2]) - +m[5]) / 60;
    if ((m = p.match(/Bruttolohn beträgt (\d+) €\. Davon gehen (\d+) %/))) return +m[1] * (1 - +m[2] / 100);
    if ((m = p.match(/Ausbildungsvergütung beträgt (\d+) € im Monat/))) return 12 * +m[1];
    if ((m = p.match(/an (\d+) Tagen je ([\d,]+) Stunden/))) return +m[1] * frv(m[2]);
    if ((m = b.match(/^([\d,.]+) (\S+) = \? (\S+)$/))) {
      const F = { km: { m: 1000 }, m: { cm: 100, mm: 1000 }, cm: { mm: 10 }, t: { kg: 1000 }, kg: { g: 1000 }, h: { min: 60 }, min: { s: 60 }, l: { ml: 1000 }, 'm³': { l: 1000 } };
      const v = n(m[1]);
      if (F[m[2]] && F[m[2]][m[3]]) return v * F[m[2]][m[3]];
      if (F[m[3]] && F[m[3]][m[2]]) return v / F[m[3]][m[2]];
    }
    if ((m = p.match(/drückt mit (\d+) N auf eine Fläche von (\d+) cm²/))) return +m[1] / +m[2];
    if ((m = p.match(/Wasserdruck in (\d+) m Tiefe/))) return +m[1] / 10;
    if ((m = p.match(/verdrängt (\d+) Liter Wasser/))) return +m[1] * 10;
    if ((m = p.match(/Gerät mit (\d+) W läuft (\d+) Stunden\. Wie viele kWh/))) return (+m[1] * +m[2]) / 1000;
    if ((m = p.match(/verbraucht (\d+) kWh\. Eine kWh kostet (\d+) Cent/))) return +m[1] * +m[2];
    if ((m = p.match(/Standby (\d+) W, und das (\d+) Stunden am Tag\. Wie viele kWh sind das in (\d+) Tagen/))) return (+m[1] * +m[2] * +m[3]) / 1000;
    return undefined;
  }
  // ---------- Auswahlaufgaben: Wert der richtigen Antwort ----------
  if ((m = b.match(/^a = (\d+) cm, b = (\d+) cm, c = (\d+) cm$/)) && (m = [m, p.match(/(sin|cos|tan) (α|β)/)])) {
    const [a, bb, c] = m[0].slice(1).map(Number), [, fn, ang] = m[1];
    if (a * a + bb * bb !== c * c) return 'kein rechtwinkliges Dreieck';
    const al = Math.atan2(a, bb), w = ang === 'α' ? al : Math.PI / 2 - al;
    return { val: Math[fn](w) };
  }
  if ((m = p.match(/^Welchen exakten Wert hat (sin|cos|tan) (\d+)°/))) { if (m[1] === 'tan' && m[2] === '90') return 'tan 90° gibt es nicht'; return { val: Math[m[1]]((+m[2] * Math.PI) / 180), expr: true }; }
  if ((m = b.match(/^Urne: (\d+) rote und (\d+) blaue Kugeln\. Du ziehst zweimal (mit|ohne) Zurücklegen\.$/))) {
    const ev = /zwei roten? Kugeln|zwei rote Kugeln/.test(p) ? 'rr' : /zwei blaue/.test(p) ? 'bb' : /zuerst eine rote, dann eine blaue/.test(p) ? 'rb' : /derselben Farbe/.test(p) ? 'gleich' : null;
    return { val: urne(+m[1], +m[2], m[3] === 'mit', ev) };
  }
  if ((m = p.match(/zwei Würfel\. Wie groß ist die Wahrscheinlichkeit für die Augensumme (\d+)/))) { let c = 0; for (let x = 1; x <= 6; x++) for (let y = 1; y <= 6; y++) if (x + y === +m[1]) c++; return { val: c / 36 }; }
  if ((m = p.match(/Münze dreimal\. Wie groß ist die Wahrscheinlichkeit für (.+)\?$/))) {
    let c = 0; for (let k = 0; k < 8; k++) { const h = (k & 1) + ((k >> 1) & 1) + ((k >> 2) & 1); if ({ 'dreimal Kopf': h === 3, 'genau zweimal Kopf': h === 2, 'mindestens einmal Kopf': h >= 1, 'genau einmal Kopf': h === 1 }[m[1]]) c++; }
    return { val: c / 8 };
  }
  if ((m = p.match(/(wächst|nimmt) jedes Jahr um (\d+) %( ab)?\. Mit welchem Faktor/))) return { val: m[1] === 'wächst' ? 1 + +m[2] / 100 : 1 - +m[2] / 100 };
  if (p === 'Welche Zahlenfolge wächst exponentiell?') return { seq: true };
  if ((m = p.match(/^Überschlage: Ungefähr wie viel ist ([\d.]+) ([·:]) (\d+)\?$/))) { const x = n(m[1]), y = +m[3]; return { est: m[2] === '·' ? x * y : x / y }; }
  return undefined;
}
const valOf = (s, expr) => (expr ? Function('return ' + EXV(s))() : frv(s));
const isExp = (s) => { const a = s.split(', ').map(Number), r = a[1] / a[0]; return r !== 1 && a.every((x, i) => !i || near(x / a[i - 1], r)); };

const runs = +(process.argv[2] || 2000);
const T = M.TOPICS.concat(Object.keys(M.CALC).map((k) => ({ id: 'calc-' + k, gen: () => M.CALC[k](30) })));
const unchecked = {};
for (const t of T) {
  for (let r = 0; r < runs; r++) {
    const qs = t.gen();
    if (t.id !== 'ma-hs-k9-abschluss' && !t.id.startsWith('calc') && qs.length !== 10) fail(t.id, { prompt: 'Anzahl' }, qs.length);
    for (const q of qs) {
      if (t.id === 'ma-hs-k9-abschluss' && expect(q) === undefined) continue; // Aufgaben aus Mathe 5–9 prüft math2check
      checked++;
      if (/undefined|NaN|Infinity|\$\{/.test(JSON.stringify(q))) { fail(t.id, q, 'kaputter Text'); continue; }
      if (q.t === 'num') {
        if (!(q.ans >= 0) || !isFinite(q.ans)) { fail(t.id, q, 'negativ/ungültig'); continue; }
        if (q.dec === true && !near(Math.round(q.ans * 100), q.ans * 100)) { fail(t.id, q, 'nicht in Cent'); continue; }
        if (!q.dec && !Number.isInteger(q.ans)) { fail(t.id, q, 'Komma fehlt'); continue; }
        const e = expect(q);
        if (e === undefined) { unchecked[t.id + ': ' + q.prompt.slice(0, 40)] = 1; continue; }
        if (!near(e, q.ans)) fail(t.id, q, e);
        continue;
      }
      if (q.t !== 'choice') continue;
      const opts = [q.c].concat(q.w);
      if (new Set(opts).size !== opts.length || opts.length < 2 || q.w.includes(q.c)) { fail(t.id, q, 'Optionen doppelt/zu wenig: ' + opts.join(' | ')); continue; }
      const e = expect(q);
      if (e === undefined) { unchecked[t.id + ': ' + q.prompt.slice(0, 40)] = 1; continue; }
      if (typeof e === 'string') { fail(t.id, q, e); continue; }
      if (e.seq) { if (!isExp(q.c) || q.w.some(isExp)) fail(t.id, q, 'Folge'); continue; }
      if (e.est !== undefined) {
        const c = n(q.c);
        if (Math.abs(c - e.est) / e.est > 0.35) fail(t.id, q, 'Schätzung zu weit weg: ' + e.est);
        if (q.w.some((w) => Math.abs(n(w) - e.est) / e.est < 0.35)) fail(t.id, q, 'falsche Antwort zu nah');
        continue;
      }
      if (!near(valOf(q.c, e.expr), e.val)) { fail(t.id, q, e.val); continue; }
      if (q.w.some((w) => near(valOf(w, e.expr), e.val))) fail(t.id, q, 'falsche Option hat denselben Wert');
    }
  }
}
const u = Object.keys(unchecked);
console.log(`Geprüft: ${checked} Aufgaben, Fehler: ${bad}`);
if (u.length) console.log('Nicht automatisch geprüfte Aufgabentypen (' + u.length + '):\n  ' + u.slice(0, 20).join('\n  '));
process.exit(bad ? 1 : 0);

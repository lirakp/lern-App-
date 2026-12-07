// Rechnet alle Mathe-Aufgaben der Klassen 5–9 unabhängig aus dem angezeigten Text nach
global.window = {}; require('../web/math2.js');
const sh = (a) => a.slice().sort(() => Math.random() - 0.5), rnd = (n) => Math.floor(Math.random() * n);
const M = window.MATH2({ choice: (b, c, w, f) => ({ t: 'choice', ...b, c, w: f ? f.filter((x) => x !== c) : w.filter((x) => x !== c) }), shuffle: sh, rnd, pick: (a) => a[rnd(a.length)], uniq: (a) => a.filter((x, i) => a.indexOf(x) === i) });
const SUPS = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const N = (s) => String(s).replace(/·/g, '*').replace(/−/g, '-').replace(/ /g, '').replace(/(\d),(\d)/g, '$1.$2');
const supToPow = (s) => s.replace(/⁻?[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, (m) => '**(' + (m[0] === '⁻' ? '-' : '') + m.replace('⁻', '').split('').map((c) => SUPS.indexOf(c)).join('') + ')');
// Ausdruck mit Variablen in JS übersetzen: 3x² − 2(x + 1) → 3*x**(2)-2*(x+1)
const js = (s) => supToPow(N(s)).replace(/ /g, '').replace(/(\d|\))(?=[a-z(])/g, '$1*').replace(/([a-z])(?=[a-z(\d])/g, '$1*').replace(/\*\*\*/g, '**');
const ev = (expr, vars) => Function(...Object.keys(vars || {}), 'return ' + js(expr))(...Object.values(vars || {}));
const frv = (s) => { s = N(s); if (s.includes('/')) { const [a, b] = s.split('/').map(Number); return a / b; } return Number(s); };
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
const near = (a, b) => Math.abs(a - b) < 1e-6;
let bad = 0, checked = 0, skipped = 0;
const seen = new Set();
const fail = (t, q, got) => { bad++; if (!seen.has(t + q.prompt.slice(0, 25)) && seen.size < 25 && seen.add(t + q.prompt.slice(0, 25))) console.log('FEHLER', t, '|', q.prompt, '|', q.big || q.gapText || '', '| App:', q.t === 'num' ? q.ans : q.c, '| Prüfer:', got); };
const nums = (s) => (N(s).match(/-?\d+(\.\d+)?/g) || []).map(Number);

function expect(q) {
  const p = q.prompt, b = q.big || '';
  let m;
  // ---------- reine Zahlenaufgaben ----------
  if (q.t === 'num') {
    if ((m = p.match(/fährt (\d+) km in (\d+) Stunden/))) return m[1] / m[2];
    if ((m = p.match(/(\d+) Stunden lang mit (\d+) km\/h/))) return m[1] * m[2];
    if ((m = p.match(/für (\d+) km, wenn er (\d+) km\/h/))) return m[1] / m[2];
    if ((m = p.match(/Körper mit (\d+) kg/))) return m[1] * 9.81 > 0 ? m[1] * 10 : 0;
    if ((m = p.match(/Schokolade mit (\d+) g/))) return (m[1] / 1000) * 10;
    if ((m = p.match(/Gewichtskraft von (\d+) N\. Welche Masse/))) return m[1] / 10;
    if ((m = p.match(/^R = (\S+) Ω, I = (\S+) A/))) return frv(m[1]) * frv(m[2]);
    if ((m = p.match(/^U = (\S+) V, R = (\S+) Ω/))) return frv(m[1]) / frv(m[2]);
    if ((m = p.match(/^U = (\S+) V, I = (\S+) A/))) return frv(m[1]) / frv(m[2]);
    if ((m = p.match(/mit (\d+) V betrieben, es fließen (\S+) A/))) return frv(m[1]) * frv(m[2]);
    if ((m = p.match(/Volumen von (\d+) cm³ und eine Masse von (\S+) g/))) return frv(m[2]) / frv(m[1]);
    if ((m = p.match(/Dichte (\S+) g\/cm³\. Welche Masse haben (\d+) cm³/))) return frv(m[1]) * frv(m[2]);
    if ((m = p.match(/Gewichtskraft (\d+) N um (\d+) m hoch/))) return m[1] * m[2];
    if ((m = p.match(/mit (\d+) W leuchtet (\d+) Sekunden/))) return m[1] * m[2];
    if ((m = p.match(/in Kelvin um: (\S+) °C/))) return frv(m[1]) + 273;
    if ((m = p.match(/Maßstab 1 : (.+?) sind zwei Orte (\d+) cm/))) return (frv(m[2]) * frv(m[1])) / 100000;
    if ((m = p.match(/Wirklichkeit (\S+) km auseinander.*Maßstab 1 : (.+)\?$/))) return (frv(m[1]) * 100000) / frv(m[2]);
    if ((m = p.match(/^Runde auf (\w+)!/))) { const f = { Tausender: 1000, Zehntausender: 1e4, Hunderttausender: 1e5, Millionen: 1e6, Zehntel: 0.1, Hundertstel: 0.01, Ganze: 1 }[m[1]]; const x = Number(N(b)); return Math.round(Math.round(x / f * 1e6) / 1e6) * f; }
    if ((m = p.match(/an der (\w+)stelle/))) { const f = { Einer: 1, Zehner: 10, Hunderter: 100, Tausender: 1000, Zehntausender: 1e4, Hunderttausender: 1e5, Millionen: 1e6 }[m[1]]; return Math.floor(Number(N(b)) / f) % 10; }
    if ((m = b.match(/^ggT\((\d+), (\d+)\)/))) return gcd(+m[1], +m[2]);
    if ((m = b.match(/^kgV\((\d+), (\d+)\)/))) return (+m[1] * +m[2]) / gcd(+m[1], +m[2]);
    if (/Teiler hat/.test(p)) { const n = +b; let c = 0; for (let x = 1; x <= n; x++) if (n % x === 0) c++; return c; }
    if ((m = b.match(/^(\d+)\/(\d+) = ___\/(\d+)$/))) return (+m[1] * +m[3]) / +m[2];
    if ((m = b.match(/^(\d+)\/(\d+) von (\d+) =$/))) return (+m[1] / +m[2]) * +m[3];
    if ((m = b.match(/^(?:P = )?(\d+)\/(\d+) = ___ %$/))) return (100 * +m[1]) / +m[2];
    if ((m = b.match(/^√(\d+) =$/))) return Math.sqrt(+m[1]);
    if ((m = b.match(/^(\d+) % von (\d+) € =$/))) return (+m[1] * +m[2]) / 100;
    if ((m = b.match(/^(\d+) von (\d+) = ___ %$/))) return (+m[1] / +m[2]) * 100;
    if ((m = b.match(/^(\d+) % sind (\d+) €\. G = \?$/))) return (+m[2] / +m[1]) * 100;
    if ((m = p.match(/kostet (\d+) €\. Im Schlussverkauf gibt es (\d+) % Rabatt/))) return +m[1] * (1 - +m[2] / 100);
    if ((m = p.match(/kostet (\d+) €\. Der Preis steigt um (\d+) %/))) return +m[1] * (1 + +m[2] / 100);
    if ((m = p.match(/^(\d+) \S+ kosten ([\d,]+) €\. Was kosten (\d+)/))) return (frv(m[2]) / +m[1]) * +m[3];
    if ((m = p.match(/^(\d+) Arbeiter brauchen (\d+) Tage.*brauchen (\d+) Arbeiter/))) return (+m[1] * +m[2]) / +m[3];
    if ((m = p.match(/für (\d+) km ([\d,]+) Liter.*für (\d+) km/))) return (frv(m[2]) / +m[1]) * +m[3];
    if ((m = p.match(/sind es (−?\d+) °C\. Bis mittags wird es (\d+) Grad (wärmer|kälter)/))) return frv(m[1]) + (m[3] === 'wärmer' ? 1 : -1) * +m[2];
    if ((m = p.match(/Aquarium ist (\d+) cm lang, (\d+) cm breit und (\d+) cm hoch/))) return (+m[1] * +m[2] * +m[3]) / 1000;
    if ((m = p.match(/zwei Basiswinkel von je (\d+)°/))) return 180 - 2 * +m[1];
    if ((m = p.match(/Rechteck ist (\d+) cm lang und (\d+) cm breit\. Wie lang ist die Diagonale/))) return Math.hypot(+m[1], +m[2]);
    if ((m = p.match(/(\d+) m lange Leiter.*steht sie (\d+) m von der Wand/))) return Math.sqrt(m[1] ** 2 - m[2] ** 2);
    if (/^Werte: /.test(b)) {
      const v = b.slice(7).split('; ').map(frv), s = v.slice().sort((x, y) => x - y);
      if (/Mittelwert/.test(p)) return v.reduce((x, y) => x + y, 0) / v.length;
      if (/Median/.test(p)) return s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2;
      if (/Spannweite/.test(p)) return s[s.length - 1] - s[0];
    }
    if ((m = b.match(/^(\d+) (\S+) = ___ (\S+)$/))) { const F = { 'm²|dm²': 100, 'dm²|cm²': 100, 'cm²|mm²': 100, 'ha|a': 100, 'a|m²': 100, 'km²|ha': 100, 'ha|m²': 1e4, 'dm³|cm³': 1000, 'm³|dm³': 1000, 'l|ml': 1000, 'm³|l': 1000, 'cm³|mm³': 1000 }[m[2] + '|' + m[3]]; return F ? +m[1] * F : undefined; }
    const kv = {}; (N(b).match(/([a-zA-Z_]+)=(-?[\d.]+)/g) || []).forEach((x) => { const [k, v] = x.split('='); kv[k] = +v; });
    if (/Flächeninhalt des Rechtecks/.test(p)) return kv.a * kv.b;
    if (/Umfang des Rechtecks/.test(p)) return 2 * (kv.a + kv.b);
    if (/Quadrat hat diesen Flächeninhalt/.test(p)) return Math.sqrt(kv.A);
    if (/andere Seite b/.test(p)) return kv.A / kv.a;
    if (/Flächeninhalt des Dreiecks/.test(p)) return (kv.g * kv.h) / 2;
    if (/Volumen des Quaders/.test(p)) return kv.a * kv.b * kv.c;
    if (/Volumen des Würfels/.test(p)) return kv.a ** 3;
    if (/Oberfläche des Quaders/.test(p)) return 2 * (kv.a * kv.b + kv.a * kv.c + kv.b * kv.c);
    if (/dritten Winkel im Dreieck/.test(p)) { const [a, c] = nums(b); return 180 - a - c; }
    if (/Nebenwinkel/.test(p)) return 180 - nums(b)[0];
    if (/vierten Winkel im Viereck/.test(p)) { const [a, c, d] = nums(b); return 360 - a - c - d; }
    if (/Umfang des Kreises/.test(p)) return kv.r ? 2 * 3.14 * kv.r : 3.14 * kv.d;
    if (/Flächeninhalt des Kreises/.test(p)) return 3.14 * (kv.r || kv.d / 2) ** 2;
    if (/Wie groß ist der Radius/.test(p)) return kv.d / 2;
    if (/Volumen des Zylinders/.test(p)) return 3.14 * kv.r ** 2 * kv.h;
    if (/Volumen des Prismas/.test(p)) return ((kv.g * kv.h_g) / 2) * kv.h;
    if (/quadratischen Pyramide/.test(p)) return (kv.a ** 2 * kv.h) / 3;
    if (/Volumen des Kegels/.test(p)) return (3.14 * kv.r ** 2 * kv.h) / 3;
    if (/Oberfläche der Kugel/.test(p)) return 4 * 3.14 * kv.r ** 2;
    if (/Hypotenuse/.test(p)) return Math.hypot(kv.a, kv.b);
    if (/Kathete b/.test(p)) return Math.sqrt(kv.c ** 2 - kv.a ** 2);
    if ((m = N(b).match(/^K=([\d.]+)€,p=([\d.]+)%$/))) {
      const K = +m[1], pp = +m[2];
      if (/für ein Jahr/.test(p)) return (K * pp) / 100;
      if (/nach einem Jahr/.test(p)) return K * (1 + pp / 100);
      if ((m = p.match(/für (\d+) Monate/))) return ((K * pp) / 100) * (+m[1] / 12);
      if (/nach 2 Jahren/.test(p)) return K * (1 + pp / 100) ** 2;
    }
    if ((m = N(b).match(/^K=([\d.]+)€,Z=([\d.]+)€/))) return (+m[2] / +m[1]) * 100;
    if ((m = b.match(/^(.*)  für  x = (\S+)$/))) return ev(m[1], { x: frv(m[2]) });
    if ((m = p.match(/Funktionswert f\((\S+)\)/))) return ev(b.replace('f(x) = ', ''), { x: frv(m[1]) });
    if (/Nullstelle/.test(p)) { const f = (x) => ev(b.replace('f(x) = ', ''), { x }); const b0 = f(0), m1 = f(1) - b0; return -b0 / m1; }
    if (/y-Achse/.test(p)) return ev(b.replace('f(x) = ', ''), { x: 0 });
    if ((m = N(b).match(/^P\((-?\d+)\|(-?\d+)\)undQ\((-?\d+)\|(-?\d+)\)$/))) return (m[4] - m[2]) / (m[3] - m[1]);
    if (/Gleichungssystem/.test(p)) {
      const [e1, e2] = b.split(/\s+II: /).map((x) => x.replace('I: ', ''));
      const co = (e) => { const [l, r] = e.split(' = '); const c = ev(l, { x: 0, y: 0 }); return [ev(l, { x: 1, y: 0 }) - c, ev(l, { x: 0, y: 1 }) - c, frv(r) - c]; };
      const [a1, b1, c1] = co(e1), [a2, b2, c2] = co(e2), D = a1 * b2 - a2 * b1;
      return /x\?$/.test(p) ? (c1 * b2 - c2 * b1) / D : (a1 * c2 - a2 * c1) / D;
    }
    if (/Löse die Gleichung/.test(p)) {
      const [l, r] = b.replace(/x : (\d+)/, 'x/$1').split(' = ');
      const f = (x) => ev(l.replace(/\//g, ' / '), { x }) - ev(r, { x });
      const f0 = f(0), f1 = f(1);
      return -f0 / (f1 - f0);
    }
    if (/=$/.test(b)) return ev(b.slice(0, -1).replace(/:/g, '/'), {});
    return undefined;
  }
  // ---------- Auswahlaufgaben: gibt [Prüffunktion für eine Option] zurück ----------
  if (/^Welche Zahl ist eine Primzahl\?/.test(p)) return (o) => { const n = +o; if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
  if ((m = p.match(/^Ist (\S+) durch (\d+) teilbar/))) { const n = +N(m[1]), d = +m[2]; return (o) => (o === 'ja') === (n % d === 0); }
  if ((m = p.match(/am (größten|kleinsten)\?/)) && !q.big) return (o, all) => { const v = all.map((x) => +N(x)); return +N(o) === (m[1] === 'größten' ? Math.max(...v) : Math.min(...v)); };
  if (/Kürze vollständig/.test(p)) { const [a, c] = b.split('/').map(Number); return (o) => { const [x, y] = o.split('/').map(Number); return near(x / y, a / c) && gcd(x, y) === 1; }; }
  if (/Welche Dezimalzahl/.test(p)) { const v = b.startsWith('10') ? 10 ** -SUPS.indexOf(b.slice(-1)) * (b.length > 4 ? 0 : 1) : frv(b); const vv = b.startsWith('10') ? ev(b, {}) : v; return (o) => near(frv(o), vv); }
  if (/Welches Zeichen passt/.test(p) && q.gapText) { const [l, r] = q.gapText.split('___').map((x) => frv(x.trim())); return (o) => o === (near(l, r) ? '=' : l < r ? '<' : '>'); }
  if (/Rechne und kürze/.test(p)) { const e = b.replace(' =', '').replace(/(\d+)\/(\d+)/g, '($1/$2)').replace(/:/g, '/'); const v = ev(e, {}); return (o) => { const t = N(o); const [x, y] = t.split('/').map(Number); return near(frv(t), v) && (!y || gcd(x, y) === 1); }; }
  if (/Was für ein Winkel/.test(p)) { const w = nums(b)[0]; return (o) => o === (w < 90 ? 'spitzer Winkel' : w === 90 ? 'rechter Winkel' : w < 180 ? 'stumpfer Winkel' : w === 180 ? 'gestreckter Winkel' : 'überstumpfer Winkel'); }
  if (/Welche Zuordnung/.test(p)) return null;
  if ((m = p.match(/Würfel\. Wie groß ist die Wahrscheinlichkeit für (.*)\?$/))) {
    const T = { 'eine 6': (x) => x === 6, 'eine gerade Zahl': (x) => x % 2 === 0, 'eine Zahl größer als 4': (x) => x > 4, 'eine Primzahl': (x) => [2, 3, 5].includes(x), 'höchstens eine 2': (x) => x <= 2, 'keine 1': (x) => x !== 1, 'eine 7': (x) => x === 7, 'eine Zahl kleiner als 7': (x) => x < 7, 'eine durch 3 teilbare Zahl': (x) => x % 3 === 0 }[m[1]];
    const v = [1, 2, 3, 4, 5, 6].filter(T).length / 6; return (o) => near(frv(o), v);
  }
  if ((m = p.match(/sind (\d+) rote, (\d+) blaue(?: und (\d+) grüne)? Kugeln/))) { const v = +m[1] / (+m[1] + +m[2] + +(m[3] || 0)); return (o) => near(frv(o), v); }
  if ((m = p.match(/zwei Münzen\. Wie groß ist die Wahrscheinlichkeit für (.*)\?/))) { const O = ['KK', 'KZ', 'ZK', 'ZZ'], c = (s) => s.split('K').length - 1; const f = { 'zweimal Kopf': (s) => c(s) === 2, 'mindestens einmal Kopf': (s) => c(s) >= 1, 'genau einmal Kopf': (s) => c(s) === 1, 'keinmal Kopf': (s) => c(s) === 0 }[m[1]]; const v = O.filter(f).length / 4; return (o) => near(frv(o), v); }
  if ((m = p.match(/^Liegt der Punkt P\((\S+)\|(\S+)\) auf/))) { const x = frv(m[1]), y = frv(m[2]); return (o) => (o === 'ja') === near(ev(b.replace('f(x) = ', ''), { x }), y); }
  if ((m = p.match(/^Welcher Graph (steigt|fällt)/))) return (o) => { const f = (x) => ev(o.replace('f(x) = ', ''), { x }); const s = f(1) - f(0); return m[1] === 'steigt' ? s > 0 : s < 0; };
  const polyEq = (A, B, vars) => [[-2, 3], [1.5, -1], [4, 2], [0.5, 7]].every(([x, y]) => near(ev(A, { [vars[0]]: x, y }), ev(B, { [vars[0]]: x, y })));
  if (/Fasse zusammen|Löse die Klammer auf|Multipliziere aus|Schreibe als Quadrat/.test(p)) { const v = (b.match(/[a-z]/) || ['x'])[0]; const vars = { x: 0, y: 0, a: 0, b: 0 }; return (o) => [[-2, 3], [1.5, -1], [4, 2], [0.5, 7]].every(([s, t]) => { const env = Object.assign({}, vars, { [v]: s, y: t }); return near(ev(b, env), ev(o, env)); }); }
  if (/Vereinfache mit den Potenzgesetzen/.test(p)) { const v = b.match(/[a-z]/)[0]; return (o) => near(ev(b.replace(/ : /g, '/'), { [v]: 1.3 }), ev(o, { [v]: 1.3 })); }
  if (/wissenschaftlicher Schreibweise/.test(p)) { const n = +N(b); return (o) => { const [mm, e] = o.split(' · 10'); const v = frv(mm) * ev('10' + e, {}); return near(v, n) && frv(mm) >= 1 && frv(mm) < 10; }; }
  if (/rechtwinklig\?/.test(p)) { const [a, c, d] = nums(b); return (o) => (o === 'ja') === (a * a + c * c === d * d); }
  if (/Welche Lösungen hat die Gleichung|Löse die quadratische Gleichung/.test(p)) {
    const [l] = b.split(' = '), rhs = +N(b.split(' = ')[1]);
    const f = (x) => ev(l, { x }) - rhs;
    return (o) => { const xs = nums(o.replace(/x₁|x₂/g, '')); const sols = []; for (let x = -30; x <= 30; x++) if (near(f(x), 0)) sols.push(x); return xs.length === sols.length && xs.every((x) => sols.includes(x)); };
  }
  if (/Scheitelpunkt/.test(p)) { const f = (x) => ev(b.replace('f(x) = ', ''), { x }); let bx = 0; for (let x = -20; x <= 20; x++) if (f(x) < f(bx)) bx = x; return (o) => { const [x, y] = nums(o); return x === bx && near(y, f(bx)); }; }
  return undefined;
}

for (const t of M.TOPICS) for (let k = 0; k < 400; k++) for (const q of t.gen()) {
  const e = expect(q);
  if (e === undefined) { skipped++; if (skipped < 6) console.log('NICHT GEPRÜFT', t.id, q.prompt, q.big || ''); continue; }
  if (e === null) continue;
  checked++;
  if (q.t === 'num') { if (!near(e, q.ans)) fail(t.id, q, e); continue; }
  const all = [q.c].concat(q.w);
  if (!e(q.c, all)) fail(t.id, q, 'richtige Antwort stimmt nicht');
  q.w.forEach((w) => { if (e(w, all)) fail(t.id, q, `falsche Antwort „${w}“ ist auch richtig`); });
  if (new Set(all).size !== all.length) fail(t.id, q, 'doppelte Optionen');
}
for (const k of Object.keys(M.CALC)) for (let r = 0; r < 300; r++) for (const q of M.CALC[k](3)) { const e = expect(q); if (e === undefined) { skipped++; console.log('NICHT GEPRÜFT', k, q.prompt); continue; } checked++; if (!near(e, q.ans)) fail(k, q, e); }
console.log('Klasse 5–9 nachgerechnet:', checked, 'Fehler:', bad, 'nicht geprüft:', skipped);
process.exitCode = bad || skipped ? 1 : 0;

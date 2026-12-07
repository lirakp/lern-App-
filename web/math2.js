/* Mathe Klasse 5–9 – Münzhaus des Konsortiums, Obere Hallen.
   Alle Aufgaben werden zufällig erzeugt. tools/math2check.js rechnet jede Aufgabe unabhängig aus dem angezeigten Text nach. */
window.MATH2 = function (H) {
  'use strict';
  const { choice, shuffle, rnd, pick, uniq } = H;
  const ri = (a, b) => a + rnd(b - a + 1);
  const MI = '−', NB = ' ';
  const fmt = (n) => { const s = String(Math.abs(n)); return (n < 0 ? MI : '') + (Math.abs(n) >= 10000 ? s.replace(/\B(?=(\d{3})+(?!\d))/g, NB) : s); };
  const r3 = (x) => Math.round(x * 1000) / 1000;
  const dz = (x) => { const v = r3(x); return (v < 0 ? MI : '') + String(Math.abs(v)).replace('.', ','); };
  const P = (n) => (n < 0 ? `(${fmt(n)})` : fmt(n));
  const sg = (n) => (n < 0 ? ` ${MI} ${fmt(-n)}` : ` + ${fmt(n)}`);
  const SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', '-': '⁻' };
  const sup = (n) => String(n).split('').map((c) => SUP[c]).join('');
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
  const lcm = (a, b) => (a / gcd(a, b)) * b;
  const fr = (n, d) => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d) || 1; n /= g; d /= g; return d === 1 ? fmt(n) : `${fmt(n)}/${d}`; };
  const isInt = Number.isInteger;
  const num = (base, ans, extra) => Object.assign({ t: 'num', ans: r3(ans) }, base, isInt(r3(ans)) ? {} : { dec: 'any' }, extra || {});
  const ten = (f) => Array.from({ length: 10 }, (_, i) => f(i));
  const eur = (c) => (c / 100).toFixed(2).replace('.', ',');
  const pickN = (a, n) => shuffle(a).slice(0, n);
  // Term mit Variablen schön schreiben: [[3,'x'],[-2,'y'],[5,'']] → 3x − 2y + 5
  const term = (parts) => {
    let s = '';
    parts.filter(([c]) => c !== 0).forEach(([c, v], i) => {
      const a = Math.abs(c), body = v ? (a === 1 ? v : a + v) : String(a);
      s += i === 0 ? (c < 0 ? MI : '') + body : (c < 0 ? ` ${MI} ` : ' + ') + body;
    });
    return s || '0';
  };
  const fx = (m, b) => 'f(x) = ' + term([[m, 'x'], [b, '']]);

  /* ---------- Klasse 5 ---------- */
  const STELLEN = [['Einer', 1], ['Zehner', 10], ['Hunderter', 100], ['Tausender', 1000], ['Zehntausender', 10000], ['Hunderttausender', 100000], ['Millionen', 1000000]];
  function zahlen5() {
    return ten((i) => {
      const k = i % 5;
      if (k === 0) {
        const n = ri(1000000, 99999999), [name, f] = pick(STELLEN.slice(3));
        const r = Math.round(n / f) * f;
        return num({ prompt: `Runde auf ${name}!`, big: fmt(n), tip: `Schau auf die Ziffer rechts von der Rundungsstelle: 0–4 abrunden, 5–9 aufrunden. ${fmt(n)} ≈ ${fmt(r)}` }, r);
      }
      if (k === 1) {
        const n = ri(1000000, 9999999), [name, f] = pick(STELLEN.slice(2));
        const d = Math.floor(n / f) % 10;
        return num({ prompt: `Welche Ziffer steht an der ${name}stelle?`, big: fmt(n), tip: `Von rechts: E, Z, H, T, ZT, HT, Mio. An der ${name}stelle steht ${d}.` }, d);
      }
      if (k === 2) {
        const [b, e] = pick([[2, ri(3, 7)], [3, ri(2, 4)], [4, ri(2, 3)], [5, ri(2, 3)], [10, ri(2, 6)], [6, 2], [7, 2]]);
        return num({ prompt: 'Berechne die Potenz!', big: `${b}${sup(e)} =`, tip: `${b}${sup(e)} = ${Array(e).fill(b).join(' · ')} = ${fmt(b ** e)}` }, b ** e);
      }
      if (k === 3) { const n = ri(11, 25); return num({ prompt: 'Berechne die Quadratzahl!', big: `${n}² =`, tip: `${n}² = ${n} · ${n} = ${n * n}` }, n * n); }
      const base = ri(1, 9) * 1000000 + ri(0, 9) * 100000;
      const ns = uniq([0, 1, 2, 3, 4, 5].map(() => base + ri(0, 99) * 1000 + ri(0, 999))).slice(0, 4);
      const big = pick([true, false]), c = big ? Math.max(...ns) : Math.min(...ns);
      return choice({ prompt: `Welche Zahl ist am ${big ? 'größten' : 'kleinsten'}?`, tip: 'Vergleiche Stelle für Stelle von links: erst Millionen, dann Hunderttausender, dann Zehntausender …' }, fmt(c), ns.filter((x) => x !== c).map(fmt));
    });
  }
  function regeln5() {
    return ten((i) => {
      const k = i % 7;
      let big, ans, tip;
      if (k === 0) { const a = ri(5, 60), b = ri(2, 12), c = ri(2, 12); big = `${a} + ${b} · ${c}`; ans = a + b * c; tip = `Punkt vor Strich: ${b} · ${c} = ${b * c}, dann ${a} + ${b * c} = ${ans}`; }
      else if (k === 1) { const b = ri(2, 9), c = ri(2, 9), a = b * c + ri(1, 60); big = `${a} − ${b} · ${c}`; ans = a - b * c; tip = `Punkt vor Strich: ${b} · ${c} = ${b * c}, dann ${a} − ${b * c} = ${ans}`; }
      else if (k === 2) { const a = ri(2, 20), b = ri(2, 20), c = ri(2, 9); big = `(${a} + ${b}) · ${c}`; ans = (a + b) * c; tip = `Klammer zuerst: ${a} + ${b} = ${a + b}, dann · ${c} = ${ans}`; }
      else if (k === 3) { const d = ri(2, 9), q = ri(2, 12), a = ri(3, 12), b = ri(3, 12); big = `${a} · ${b} − ${d * q} : ${d}`; ans = a * b - q; if (ans < 0) { big = `${a} · ${b} + ${d * q} : ${d}`; ans = a * b + q; } tip = `Erst mal und geteilt: ${a} · ${b} = ${a * b} und ${d * q} : ${d} = ${q}. Dann rechnen: ${ans}`; }
      else if (k === 4) { const b = ri(20, 60), c = ri(2, b - 5), a = ri(b, 120); big = `${a} − (${b} − ${c})`; ans = a - (b - c); tip = `Klammer zuerst: ${b} − ${c} = ${b - c}, dann ${a} − ${b - c} = ${ans}`; }
      else if (k === 5) { const n = ri(3, 49); big = pick([`25 · ${n} · 4`, `4 · ${n} · 25`, `2 · ${n} · 50`]); ans = 100 * n; tip = `Geschickt rechnen (Vertauschungsgesetz): 25 · 4 = 100 bzw. 2 · 50 = 100, also 100 · ${n} = ${ans}`; }
      else { const a = ri(12, 89), f = pick([99, 101, 19, 21]); big = `${a} · ${f}`; ans = a * f; tip = `Zerlegen: ${a} · ${f} = ${a} · ${f > 50 ? 100 : 20} ${f % 10 === 9 ? '−' : '+'} ${a} = ${ans}`; }
      return num({ prompt: k >= 5 ? 'Rechne geschickt!' : 'Klammer zuerst, dann Punkt vor Strich!', big: big + ' =', tip }, ans);
    });
  }
  const PRIMES = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97];
  const FAKE = [9, 15, 21, 25, 27, 33, 35, 39, 45, 49, 51, 55, 57, 63, 65, 69, 77, 81, 85, 87, 91, 93, 95];
  const TEILREGEL = { 2: 'durch 2: letzte Ziffer gerade', 3: 'durch 3: Quersumme durch 3 teilbar', 4: 'durch 4: die letzten zwei Ziffern durch 4 teilbar', 5: 'durch 5: letzte Ziffer 0 oder 5', 9: 'durch 9: Quersumme durch 9 teilbar', 10: 'durch 10: letzte Ziffer 0' };
  const qsum = (n) => String(n).split('').reduce((s, c) => s + +c, 0);
  function teiler() {
    return ten((i) => {
      const k = i % 5;
      if (k === 0) { const g = ri(2, 15); let m, n; do { m = ri(2, 9); n = ri(2, 9); } while (m === n || gcd(m, n) !== 1); return num({ prompt: 'Bestimme den größten gemeinsamen Teiler!', big: `ggT(${g * m}, ${g * n}) =`, tip: `Teiler von ${g * m} und ${g * n} aufschreiben – der größte gemeinsame ist ${g}.` }, g); }
      if (k === 1) { let a, b; do { a = ri(2, 15); b = ri(2, 15); } while (a === b || lcm(a, b) > 180); return num({ prompt: 'Bestimme das kleinste gemeinsame Vielfache!', big: `kgV(${a}, ${b}) =`, tip: `Vielfache von ${a} aufzählen, bis eines auch durch ${b} teilbar ist: ${lcm(a, b)}` }, lcm(a, b)); }
      if (k === 2) { const p = pick(PRIMES.slice(4)); return choice({ prompt: 'Welche Zahl ist eine Primzahl?', tip: `${p} hat nur zwei Teiler: 1 und ${p}. Die anderen kann man teilen, z. B. 91 = 7 · 13.` }, String(p), pickN(FAKE, 3).map(String)); }
      if (k === 3) {
        const d = pick([2, 3, 4, 5, 9, 10]), yes = rnd(2) === 0;
        let n; do { n = ri(1000, 9999); if (yes) n -= n % d; } while (n < 1000 || (n % d === 0) !== yes);
        return choice({ prompt: `Ist ${fmt(n)} durch ${d} teilbar?`, tip: `Regel ${TEILREGEL[d]}.${d === 3 || d === 9 ? ` Quersumme von ${n}: ${qsum(n)}.` : ''} ${yes ? 'Also ja.' : 'Also nein.'}` }, yes ? 'ja' : 'nein', [], ['ja', 'nein']);
      }
      const n = pick([12, 16, 18, 20, 24, 28, 30, 32, 36, 40, 42, 45, 48, 50, 60]);
      const ds = []; for (let x = 1; x <= n; x++) if (n % x === 0) ds.push(x);
      return num({ prompt: 'Wie viele Teiler hat die Zahl?', big: String(n), tip: `T(${n}) = {${ds.join(', ')}}: ${ds.length} Teiler` }, ds.length);
    });
  }
  const FL = [['m²', 'dm²', 100], ['dm²', 'cm²', 100], ['cm²', 'mm²', 100], ['ha', 'a', 100], ['a', 'm²', 100], ['km²', 'ha', 100], ['ha', 'm²', 10000]];
  function flaeche() {
    return ten((i) => {
      const k = i % 6, u = pick(['cm', 'm']);
      if (k === 0) { const a = ri(3, 25), b = ri(2, 20); return num({ prompt: 'Wie groß ist der Flächeninhalt des Rechtecks?', big: `a = ${a} ${u}, b = ${b} ${u}`, unit: u + '²', tip: `A = a · b = ${a} · ${b} = ${a * b} ${u}²` }, a * b); }
      if (k === 1) { const a = ri(3, 40), b = ri(2, 30); return num({ prompt: 'Wie groß ist der Umfang des Rechtecks?', big: `a = ${a} ${u}, b = ${b} ${u}`, unit: u, tip: `u = 2 · a + 2 · b = ${2 * a} + ${2 * b} = ${2 * (a + b)} ${u}` }, 2 * (a + b)); }
      if (k === 2) { const s = ri(3, 15); return num({ prompt: 'Ein Quadrat hat diesen Flächeninhalt. Wie lang ist eine Seite?', big: `A = ${s * s} ${u}²`, unit: u, tip: `Welche Zahl mal sich selbst ergibt ${s * s}? ${s} · ${s} = ${s * s}` }, s); }
      if (k === 3) { const a = ri(3, 12), b = ri(3, 12); return num({ prompt: 'Wie lang ist die andere Seite b des Rechtecks?', big: `A = ${a * b} ${u}², a = ${a} ${u}`, unit: u, tip: `b = A : a = ${a * b} : ${a} = ${b} ${u}` }, b); }
      if (k === 4) { const [x, y, f] = pick(FL), a = ri(2, 9); return num({ prompt: 'Rechne um!', big: `${a} ${x} = ___ ${y}`, unit: y, tip: `1 ${x} = ${fmt(f)} ${y} (Flächeneinheiten: Umrechnungszahl 100), also ${a} ${x} = ${fmt(a * f)} ${y}` }, a * f); }
      let g, h; do { g = ri(3, 16); h = ri(2, 12); } while ((g * h) % 2);
      return num({ prompt: 'Wie groß ist der Flächeninhalt des Dreiecks?', big: `g = ${g} ${u}, h = ${h} ${u}`, unit: u + '²', tip: `A = g · h : 2 = ${g} · ${h} : 2 = ${(g * h) / 2} ${u}²` }, (g * h) / 2);
    });
  }

  /* ---------- Klasse 6 ---------- */
  const NICE = [[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 10], [3, 10], [7, 10], [9, 10], [1, 8], [3, 8], [5, 8], [1, 20], [7, 20], [1, 25], [6, 25]];
  function brueche() {
    return ten((i) => {
      const k = i % 5;
      if (k === 0) {
        let a, b; do { a = ri(1, 9); b = ri(2, 12); } while (a >= b || gcd(a, b) !== 1);
        const f = pick([2, 3, 4, 5, 6]), n = a * f, d = b * f, v = a / b;
        const wr = uniq([fr(a + 1, b), fr(a, b + 1), `${n / (f > 3 && f % 2 === 0 ? 2 : 1)}/${d / (f > 3 && f % 2 === 0 ? 2 : 1)}`, `${a}/${d}`, `${n}/${b}`]).filter((x) => { const [p, q] = x.split('/').map(Number); return Math.abs(p / (q || 1) - v) > 1e-9; });
        return choice({ prompt: 'Kürze vollständig!', big: `${n}/${d}`, tip: `Zähler und Nenner durch ${f} teilen: ${n}/${d} = ${a}/${b}` }, `${a}/${b}`, wr.slice(0, 3));
      }
      if (k === 1) { const [a, b] = pick(NICE.filter((x) => x[1] <= 10)), f = ri(2, 9); return num({ prompt: 'Erweitere den Bruch!', big: `${a}/${b} = ___/${b * f}`, tip: `Der Nenner wurde mit ${f} malgenommen, also auch der Zähler: ${a} · ${f} = ${a * f}` }, a * f); }
      if (k === 2) { let a, b; do { a = ri(1, 7); b = ri(2, 10); } while (a >= b || gcd(a, b) !== 1); const m = ri(2, 12); return num({ prompt: 'Berechne den Anteil!', big: `${a}/${b} von ${b * m} =`, tip: `Erst durch den Nenner, dann mal den Zähler: ${b * m} : ${b} = ${m}, ${m} · ${a} = ${a * m}` }, a * m); }
      if (k === 3) {
        const [a, b] = pick(NICE), v = a / b;
        const wr = uniq([`${a},${b}`, dz(a / (b + 1)), dz(v * 10 > 9 ? v / 10 : v * 10), dz(b / 100), dz(1 - v)]).filter((x) => x !== dz(v) && Math.abs(+x.replace(',', '.') - v) > 1e-9);
        return choice({ prompt: 'Welche Dezimalzahl ist das?', big: `${a}/${b}`, tip: `${a} : ${b} = ${dz(v)}` }, dz(v), wr.slice(0, 3));
      }
      let a, b, c, d; do { a = ri(1, 9); b = ri(2, 10); c = ri(1, 9); d = ri(2, 10); } while (a >= b || c >= d || (a === c && b === d));
      const s = a * d > c * b ? '>' : a * d < c * b ? '<' : '=';
      return choice({ prompt: 'Welches Zeichen passt?', gapText: `${a}/${b}  ___  ${c}/${d}`, tip: `Gleichnamig machen: ${a}/${b} = ${a * d}/${b * d} und ${c}/${d} = ${c * b}/${b * d}` }, s, [], ['<', '=', '>']);
    });
  }
  function bruchrechnen() {
    return ten((i) => {
      const op = ['+', '−', '·', ':', '+', '−', '·', ':', 'n', '+'][i];
      const D = [2, 3, 4, 5, 6, 8, 10, 12];
      let a, b, c, d; do { b = pick(D); d = pick(D); a = ri(1, b - 1); c = ri(1, d - 1); } while (op === '−' && a * d <= c * b);
      if (op === 'n') { const n = ri(2, 6), v = fr(n * a, b), wr = [fr(n * a, n * b), fr(a, n * b), fr(a + n, b), fr(n * a + 1, b)]; return choice({ prompt: 'Rechne und kürze!', big: `${n} · ${a}/${b} =`, tip: `Nur den Zähler malnehmen: ${n} · ${a}/${b} = ${n * a}/${b}${v !== `${n * a}/${b}` ? ' = ' + v : ''}` }, v, uniq(wr).filter((x) => x !== v)); }
      let n, m, tip;
      if (op === '+' || op === '−') { const L = lcm(b, d); n = op === '+' ? a * (L / b) + c * (L / d) : a * (L / b) - c * (L / d); m = L; tip = `Hauptnenner ${L}: ${a * (L / b)}/${L} ${op} ${c * (L / d)}/${L} = ${n}/${L}`; }
      else if (op === '·') { n = a * c; m = b * d; tip = `Zähler mal Zähler, Nenner mal Nenner: ${a * c}/${b * d}`; }
      else { n = a * d; m = b * c; tip = `Mit dem Kehrwert malnehmen: ${a}/${b} · ${d}/${c} = ${a * d}/${b * c}`; }
      const v = fr(n, m), val = n / m;
      const cand = [fr(op === '+' ? a + c : op === '−' ? a - c : op === '·' ? a * d : a * c, op === '+' || op === '−' ? b + d : op === '·' ? b + d : b * d), fr(n + 1, m), fr(Math.max(1, n - 1), m), fr(n, m + 1), fr(m, n), fr(n * 2, m)];
      const wr = uniq(cand).filter((x) => !x.includes(MI)).filter((x) => { const [p, q] = x.replace(MI, '-').split('/').map(Number); return Math.abs(p / (q || 1) - val) > 1e-9; });
      return choice({ prompt: 'Rechne und kürze!', big: `${a}/${b} ${op} ${c}/${d} =`, tip: tip + (v !== `${n}/${m}` ? ` = ${v}` : '') }, v, wr.slice(0, 3));
    });
  }
  function dezimal() {
    return ten((i) => {
      const k = i % 7;
      if (k === 0) { const a = ri(10, 9999), b = ri(10, 999); return num({ prompt: 'Rechne! Komma unter Komma.', big: `${dz(a / 100)} + ${dz(b / 100)} =`, tip: `${dz(a / 100)} + ${dz(b / 100)} = ${dz((a + b) / 100)}` }, (a + b) / 100); }
      if (k === 1) { const b = ri(10, 999), a = b + ri(10, 5000); return num({ prompt: 'Rechne! Komma unter Komma.', big: `${dz(a / 100)} − ${dz(b / 100)} =`, tip: `${dz(a / 100)} − ${dz(b / 100)} = ${dz((a - b) / 100)}` }, (a - b) / 100); }
      if (k === 2) { let a; do { a = ri(11, 99); } while (a % 10 === 0); const b = ri(2, 9); return num({ prompt: 'Rechne!', big: `${dz(a / 10)} · ${b} =`, tip: `Ohne Komma: ${a} · ${b} = ${a * b}. Eine Stelle nach dem Komma: ${dz((a * b) / 10)}` }, (a * b) / 10); }
      if (k === 3) { const a = ri(2, 9), b = ri(2, 9); return num({ prompt: 'Rechne!', big: `${dz(a / 10)} · ${dz(b / 10)} =`, tip: `${a} · ${b} = ${a * b}. Zusammen zwei Nachkommastellen: ${dz((a * b) / 100)}` }, (a * b) / 100); }
      if (k === 4) { let q; do { q = ri(11, 99); } while (q % 10 === 0); const d = ri(2, 9); return num({ prompt: 'Rechne!', big: `${dz((q * d) / 10)} : ${d} =`, tip: `Rechne wie ohne Komma und setze das Komma, wenn du es überschreitest: ${dz(q / 10)}` }, q / 10); }
      if (k === 5) { const a = ri(101, 9999), mul = rnd(2) === 0, f = mul ? pick([10, 100, 1000]) : pick([10, 100]), v = mul ? (a / 1000) * f : a / 10 / f; return num({ prompt: 'Verschiebe das Komma!', big: `${dz(mul ? a / 1000 : a / 10)} ${mul ? '·' : ':'} ${fmt(f)} =`, tip: `${mul ? 'Mal' : 'Geteilt durch'} ${fmt(f)}: Komma um ${String(f).length - 1} Stelle(n) nach ${mul ? 'rechts' : 'links'}.` }, v); }
      const x = ri(1001, 99999), [name, f] = pick([['Zehntel', 100], ['Hundertstel', 10], ['Ganze', 1000]]);
      return num({ prompt: `Runde auf ${name}!`, big: dz(x / 1000), tip: `Schau auf die Ziffer rechts von der Rundungsstelle: 0–4 abrunden, 5–9 aufrunden.` }, (Math.round(x / f) * f) / 1000);
    });
  }
  function volumen() {
    return ten((i) => {
      const k = i % 5;
      if (k === 0) { const a = ri(2, 15), b = ri(2, 12), c = ri(2, 10); return num({ prompt: 'Wie groß ist das Volumen des Quaders?', big: `a = ${a} cm, b = ${b} cm, c = ${c} cm`, unit: 'cm³', tip: `V = a · b · c = ${a} · ${b} · ${c} = ${a * b * c} cm³` }, a * b * c); }
      if (k === 1) { const a = ri(2, 12); return num({ prompt: 'Wie groß ist das Volumen des Würfels?', big: `a = ${a} cm`, unit: 'cm³', tip: `V = a · a · a = ${a}³ = ${a ** 3} cm³` }, a ** 3); }
      if (k === 2) { const a = ri(2, 12), b = ri(2, 10), c = ri(2, 9); return num({ prompt: 'Wie groß ist die Oberfläche des Quaders?', big: `a = ${a} cm, b = ${b} cm, c = ${c} cm`, unit: 'cm²', tip: `O = 2 · (a·b + a·c + b·c) = 2 · (${a * b} + ${a * c} + ${b * c}) = ${2 * (a * b + a * c + b * c)} cm²` }, 2 * (a * b + a * c + b * c)); }
      if (k === 3) { const [x, y, f] = pick([['dm³', 'cm³', 1000], ['m³', 'dm³', 1000], ['l', 'ml', 1000], ['m³', 'l', 1000], ['cm³', 'mm³', 1000]]), a = ri(2, 9); return num({ prompt: 'Rechne um!', big: `${a} ${x} = ___ ${y}`, unit: y, tip: `Raumeinheiten: Umrechnungszahl 1000. 1 dm³ = 1 l, 1 cm³ = 1 ml.` }, a * f); }
      const a = 10 * ri(3, 12), b = 10 * ri(2, 6), c = 10 * ri(2, 6);
      return num({ prompt: `Ein Aquarium ist ${a} cm lang, ${b} cm breit und ${c} cm hoch. Wie viele Liter Wasser passen hinein?`, unit: 'l', tip: `V = ${a} · ${b} · ${c} = ${fmt(a * b * c)} cm³ = ${(a * b * c) / 1000} dm³ = ${(a * b * c) / 1000} l` }, (a * b * c) / 1000);
    });
  }
  const WARTEN = ['spitzer Winkel', 'rechter Winkel', 'stumpfer Winkel', 'gestreckter Winkel', 'überstumpfer Winkel'];
  const wArt = (w) => (w < 90 ? 0 : w === 90 ? 1 : w < 180 ? 2 : w === 180 ? 3 : 4);
  function winkel() {
    return ten((i) => {
      const k = i % 5;
      if (k === 0) { const w = pick([ri(5, 85), 90, ri(95, 175), 180, ri(185, 355)]); return choice({ prompt: 'Was für ein Winkel ist das?', big: `${w}°`, tip: 'spitz: unter 90° · recht: genau 90° · stumpf: zwischen 90° und 180° · gestreckt: 180° · überstumpf: über 180°' }, WARTEN[wArt(w)], [], WARTEN.slice()); }
      if (k === 1) { const a = ri(20, 100), b = ri(20, 150 - a); return num({ prompt: 'Berechne den dritten Winkel im Dreieck!', big: `α = ${a}°, β = ${b}°, γ = ?`, unit: '°', tip: `Winkelsumme im Dreieck: 180°. γ = 180° − ${a}° − ${b}° = ${180 - a - b}°` }, 180 - a - b); }
      if (k === 2) { const a = ri(15, 165); return num({ prompt: 'Wie groß ist der Nebenwinkel β?', big: `α = ${a}°`, unit: '°', tip: `Nebenwinkel ergänzen sich zu 180°: β = 180° − ${a}° = ${180 - a}°` }, 180 - a); }
      if (k === 3) { const a = ri(50, 130), b = ri(50, 130), c = ri(50, Math.min(130, 300 - a - b)); return num({ prompt: 'Berechne den vierten Winkel im Viereck!', big: `α = ${a}°, β = ${b}°, γ = ${c}°, δ = ?`, unit: '°', tip: `Winkelsumme im Viereck: 360°. δ = 360° − ${a}° − ${b}° − ${c}° = ${360 - a - b - c}°` }, 360 - a - b - c); }
      const b = ri(30, 85);
      return num({ prompt: `Ein gleichschenkliges Dreieck hat zwei Basiswinkel von je ${b}°. Wie groß ist der dritte Winkel?`, unit: '°', tip: `180° − 2 · ${b}° = ${180 - 2 * b}°` }, 180 - 2 * b);
    });
  }
  function negativ() {
    return ten((i) => {
      const k = i % 6;
      if (k === 0) { const t = ri(-12, 8), d = ri(3, 15), w = rnd(2) === 0, e = w ? t + d : t - d; return num({ prompt: `Am Morgen sind es ${fmt(t)} °C. Bis mittags wird es ${d} Grad ${w ? 'wärmer' : 'kälter'}. Wie viel Grad sind es dann?`, unit: '°C', tip: `${P(t)} ${w ? '+' : '−'} ${d} = ${fmt(e)}. Am Thermometer ${w ? 'nach oben' : 'nach unten'} zählen.` }, e); }
      if (k === 1) { const a = ri(-20, 20), b = ri(-20, 20) || 7; return num({ prompt: 'Rechne mit ganzen Zahlen!', big: `${P(a)} + ${P(b)} =`, tip: `Plus eine negative Zahl ist wie minus. Ergebnis: ${fmt(a + b)}` }, a + b); }
      if (k === 2) { const a = ri(-20, 20), b = ri(-20, 20) || -6; return num({ prompt: 'Rechne mit ganzen Zahlen!', big: `${P(a)} − ${P(b)} =`, tip: `Minus eine negative Zahl ist wie plus. Ergebnis: ${fmt(a - b)}` }, a - b); }
      if (k === 3) { const a = ri(2, 12) * pick([1, -1]), b = ri(2, 12) * (a > 0 ? -1 : pick([1, -1])); return num({ prompt: 'Rechne mit ganzen Zahlen!', big: `${P(a)} · ${P(b)} =`, tip: `Gleiche Vorzeichen: plus, verschiedene Vorzeichen: minus. ${P(a)} · ${P(b)} = ${fmt(a * b)}` }, a * b); }
      if (k === 4) { const q = ri(2, 12) * pick([1, -1]), b = ri(2, 9) * pick([1, -1]); return num({ prompt: 'Rechne mit ganzen Zahlen!', big: `${P(q * b)} : ${P(b)} =`, tip: `Vorzeichenregel wie beim Malnehmen: ${fmt(q)}` }, q); }
      const ns = uniq(Array.from({ length: 6 }, () => ri(-25, 15))).slice(0, 4), small = rnd(2) === 0, c = small ? Math.min(...ns) : Math.max(...ns);
      return choice({ prompt: `Welche Zahl ist am ${small ? 'kleinsten' : 'größten'}?`, tip: 'Auf dem Zahlenstrahl liegen negative Zahlen links von 0. Je weiter links, desto kleiner: −20 < −3 < 0.' }, fmt(c), ns.filter((x) => x !== c).map(fmt));
    });
  }

  /* ---------- Klasse 7 ---------- */
  const PS = [5, 10, 15, 20, 25, 30, 40, 50, 60, 75, 80, 12, 8, 4, 2];
  function prozent() {
    return ten((i) => {
      const k = i % 6;
      let p = pick(PS), G; do { G = ri(2, 60) * 10; } while ((G * p) % 100);
      const W = (G * p) / 100;
      if (k === 0) return num({ prompt: 'Berechne den Prozentwert!', big: `${p} % von ${G} € =`, unit: '€', tip: `W = G · p : 100 = ${G} · ${p} : 100 = ${W} €` }, W);
      if (k === 1) return num({ prompt: 'Wie viel Prozent sind das?', big: `${W} von ${G} = ___ %`, unit: '%', tip: `p = W : G · 100 = ${W} : ${G} · 100 = ${p} %` }, p);
      if (k === 2) return num({ prompt: 'Berechne den Grundwert!', big: `${p} % sind ${W} €. G = ?`, unit: '€', tip: `G = W : p · 100 = ${W} : ${p} · 100 = ${G} €` }, G);
      if (k === 3) { do { p = pick([10, 20, 25, 30, 40, 50, 15]); G = ri(2, 40) * 20; } while ((G * p) % 100); return num({ prompt: `Ein Fahrrad kostet ${G} €. Im Schlussverkauf gibt es ${p} % Rabatt. Was kostet es jetzt?`, unit: '€', tip: `Rabatt: ${(G * p) / 100} €. Neuer Preis: ${G} − ${(G * p) / 100} = ${(G * (100 - p)) / 100} € (oder ${100 - p} % von ${G} €)` }, (G * (100 - p)) / 100); }
      if (k === 4) { do { p = pick([5, 10, 20, 25, 50]); G = ri(2, 40) * 20; } while ((G * p) % 100); return num({ prompt: `Eine Konsole kostet ${G} €. Der Preis steigt um ${p} %. Wie teuer ist sie jetzt?`, unit: '€', tip: `Aufschlag: ${(G * p) / 100} €. Neuer Preis: ${(G * (100 + p)) / 100} € (${100 + p} % von ${G} €)` }, (G * (100 + p)) / 100); }
      const [a, b] = pick([[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 10], [7, 10], [1, 20], [3, 20], [9, 25], [1, 50], [3, 50]]);
      return num({ prompt: 'Schreibe als Prozent!', big: `${a}/${b} = ___ %`, unit: '%', tip: `Auf Hundertstel erweitern: ${a}/${b} = ${(a * 100) / b}/100 = ${(a * 100) / b} %` }, (a * 100) / b);
    });
  }
  const ZUORD = [
    ['Anzahl der Brötchen → Preis', 'proportional'], ['Anzahl der Arbeiter → benötigte Zeit für eine Mauer', 'antiproportional'],
    ['Geschwindigkeit → Fahrzeit für eine feste Strecke', 'antiproportional'], ['Alter eines Kindes → Körpergröße', 'weder noch'],
    ['getankte Liter → Preis an der Tankstelle', 'proportional'], ['Anzahl der Gäste → Pizzastücke pro Person (24 Stücke)', 'antiproportional'],
    ['Seitenlänge eines Quadrats → Umfang', 'proportional'], ['Seitenlänge eines Quadrats → Flächeninhalt', 'weder noch'],
    ['Anzahl der Pumpen → Zeit zum Leeren eines Beckens', 'antiproportional'], ['Arbeitszeit → Lohn (fester Stundenlohn)', 'proportional'],
    ['Uhrzeit → Temperatur an einem Tag', 'weder noch'], ['Anzahl der Kinder → Anteil am Gewinn (feste Summe)', 'antiproportional'],
  ];
  const ITEMS = [['Hefte', 16, 50], ['Brötchen', 7, 16], ['Stifte', 10, 40], ['Äpfel', 6, 16], ['Kinokarten', 120, 240], ['Eiskugeln', 20, 36]];
  function dreisatz() {
    return ten((i) => {
      const k = i % 4;
      if (k === 0) { const [it, lo, hi] = pick(ITEMS), u = ri(lo, hi) * 5, n1 = ri(2, 6); let n2; do { n2 = ri(2, 12); } while (n2 === n1); return num({ prompt: `${n1} ${it} kosten ${eur(n1 * u)} €. Was kosten ${n2} ${it}?`, unit: '€', tip: `Dreisatz: 1 kostet ${eur(n1 * u)} € : ${n1} = ${eur(u)} €. ${n2} kosten ${n2} · ${eur(u)} € = ${eur(n2 * u)} €` }, (n2 * u) / 100); }
      if (k === 1) { let a, b, t; do { a = ri(2, 8); b = ri(2, 12); t = ri(2, 15); } while (a === b || (a * t) % b || (a * t) / b < 2); return num({ prompt: `${a} Arbeiter brauchen ${t} Tage für eine Mauer. Wie viele Tage brauchen ${b} Arbeiter?`, unit: 'Tage', tip: `Antiproportional: 1 Arbeiter braucht ${a} · ${t} = ${a * t} Tage, ${b} Arbeiter ${a * t} : ${b} = ${(a * t) / b} Tage.` }, (a * t) / b); }
      if (k === 2) { const l = pick([4, 5, 6, 7, 8]), s1 = pick([50, 100, 200]), s2 = pick([150, 250, 300, 350, 400, 450, 600]); return num({ prompt: `Ein Auto braucht für ${s1} km ${dz((l * s1) / 100)} Liter Benzin. Wie viele Liter braucht es für ${s2} km?`, unit: 'l', tip: `Pro 100 km: ${l} l. Für ${s2} km: ${l} · ${s2} : 100 = ${dz((l * s2) / 100)} l` }, (l * s2) / 100); }
      const [s, c] = pick(ZUORD);
      return choice({ prompt: 'Welche Zuordnung ist das?', big: s, long: true, tip: 'proportional: doppelt so viel → doppelt so viel. antiproportional: doppelt so viel → halb so viel.' }, c, [], ['proportional', 'antiproportional', 'weder noch']);
    });
  }
  function terme() {
    return ten((i) => {
      const k = i % 4;
      if (k === 0 || k === 3) {
        const x = ri(-5, 6), a = ri(2, 9) * pick([1, 1, -1]), b = ri(1, 12) * pick([1, -1]);
        const T = pick([
          [`${term([[a, 'x'], [b, '']])}`, a * x + b],
          [`${fmt(a)}(x${sg(b)})`, a * (x + b)],
          [`x²${sg(b)}`, x * x + b],
          [`${term([[a, 'x²'], [b, 'x']])}`, a * x * x + b * x],
        ]);
        return num({ prompt: 'Berechne den Wert des Terms!', big: `${T[0]}  für  x = ${fmt(x)}`, long: true, tip: `x durch ${P(x)} ersetzen und ausrechnen: ${fmt(T[1])}` }, T[1]);
      }
      if (k === 1) {
        const a = ri(1, 9), c = ri(1, 9) * pick([1, -1]), b = ri(1, 9) * pick([1, -1]), d = ri(1, 9) * pick([1, -1]);
        if (a + c === 0 || b + d === 0) return num({ prompt: 'Berechne den Wert des Terms!', big: `${term([[a, 'x'], [b, '']])}  für  x = 3`, long: true, tip: `${fmt(3 * a + b)}` }, 3 * a + b);
        const q = `${term([[a, 'x'], [b, 'y']])}${sg(c).replace(/(\d+)$/, '$1x')}${sg(d).replace(/(\d+)$/, '$1y')}`.replace(/ 1x/, ' x').replace(/ 1y/, ' y');
        const right = term([[a + c, 'x'], [b + d, 'y']]);
        const wr = uniq([term([[a - c, 'x'], [b + d, 'y']]), term([[a + c, 'x'], [b - d, 'y']]), term([[a + b + c + d, 'xy']]), term([[a + c + 1, 'x'], [b + d, 'y']])]).filter((x) => x !== right);
        return choice({ prompt: 'Fasse zusammen!', big: q, long: true, tip: `Nur gleichartige Glieder zusammenfassen: x mit x, y mit y. Ergebnis: ${right}` }, right, wr);
      }
      const a = ri(2, 9) * pick([1, -1]), b = ri(1, 9) * pick([1, -1]);
      const right = term([[a, 'x'], [a * b, '']]);
      const wr = uniq([term([[a, 'x'], [b, '']]), term([[a, 'x'], [-a * b, '']]), term([[a + b, 'x']]), term([[a, 'x'], [a + b, '']])]).filter((x) => x !== right);
      return choice({ prompt: 'Löse die Klammer auf!', big: `${a < 0 ? MI + Math.abs(a) : a}(x${sg(b)})`, tip: `Jedes Glied in der Klammer mit ${P(a)} malnehmen: ${right}` }, right, wr);
    });
  }
  function gleichungen() {
    return ten((i) => {
      const k = i % 4, x = ri(-6, 12);
      let eq;
      if (k === 0) { const a = ri(2, 9), b = ri(1, 25) * pick([1, -1]); eq = `${a}x${sg(b)} = ${fmt(a * x + b)}`; }
      else if (k === 1) { const c = ri(1, 6), a = c + ri(1, 5), b = ri(1, 20) * pick([1, -1]), d = (a - c) * x + b; eq = `${a}x${sg(b)} = ${c === 1 ? '' : c}x${sg(d)}`; }
      else if (k === 2) { const a = ri(2, 6), b = ri(1, 9) * pick([1, -1]); eq = `${a}(x${sg(-b)}) = ${fmt(a * (x - b))}`; }
      else { const a = ri(2, 6), xx = a * ri(-3, 8), b = ri(1, 15); return num({ prompt: 'Löse die Gleichung! x = ?', big: `x : ${a} + ${b} = ${fmt(xx / a + b)}`, tip: `Minus ${b} auf beiden Seiten, dann mal ${a}: x = ${fmt(xx)}` }, xx); }
      return num({ prompt: 'Löse die Gleichung! x = ?', big: eq, tip: `Umformen: x-Glieder auf eine Seite, Zahlen auf die andere, dann teilen. x = ${fmt(x)}. Probe: Einsetzen!` }, x);
    });
  }
  function statistik() {
    return ten((i) => {
      const k = i % 4;
      if (k === 0) { const n = pick([4, 5, 6]), m = ri(3, 20); let v; do { v = Array.from({ length: n - 1 }, () => m + ri(-5, 5)); v.push(n * m - v.reduce((s, x) => s + x, 0)); } while (v.some((x) => x < 0)); return num({ prompt: 'Berechne den Mittelwert (Durchschnitt)!', big: `Werte: ${shuffle(v).join('; ')}`, tip: `Alle addieren und durch die Anzahl teilen: ${n * m} : ${n} = ${m}` }, m); }
      if (k === 1) { const n = pick([5, 7]), v = Array.from({ length: n }, () => ri(1, 40)), s = v.slice().sort((a, b) => a - b); return num({ prompt: 'Bestimme den Median (Zentralwert)!', big: `Werte: ${v.join('; ')}`, tip: `Der Größe nach ordnen: ${s.join('; ')}. Der mittlere Wert ist ${s[(n - 1) / 2]}.` }, s[(n - 1) / 2]); }
      if (k === 2) { const v = Array.from({ length: 6 }, () => ri(1, 60)); return num({ prompt: 'Bestimme die Spannweite!', big: `Werte: ${v.join('; ')}`, tip: `Größter minus kleinster Wert: ${Math.max(...v)} − ${Math.min(...v)} = ${Math.max(...v) - Math.min(...v)}` }, Math.max(...v) - Math.min(...v)); }
      const v = Array.from({ length: 6 }, () => ri(1, 30)), s = v.slice().sort((a, b) => a - b), med = (s[2] + s[3]) / 2;
      return num({ prompt: 'Bestimme den Median (Zentralwert)!', big: `Werte: ${v.join('; ')}`, tip: `Geordnet: ${s.join('; ')}. Bei gerader Anzahl: Mitte der beiden mittleren Werte: (${s[2]} + ${s[3]}) : 2 = ${dz(med)}` }, med);
    });
  }
  const WUERFEL = [['eine 6', 1], ['eine gerade Zahl', 3], ['eine Zahl größer als 4', 2], ['eine Primzahl', 3], ['höchstens eine 2', 2], ['keine 1', 5], ['eine 7', 0], ['eine Zahl kleiner als 7', 6], ['eine durch 3 teilbare Zahl', 2]];
  const frs = (a, b) => (a === 0 ? '0' : a === b ? '1' : fr(a, b));
  function wahrsch() {
    return ten((i) => {
      const k = i % 4;
      const wrongs = (a, b) => uniq([frs(Math.min(a + 1, b), b), frs(Math.max(a - 1, 0), b), frs(a, b + 1 + rnd(3)), frs(b - a, b), `${a}/${b * 2}`, frs(1, b), frs(a, 10)]).filter((x) => { const [p, q] = x.split('/').map(Number); return Math.abs(p / (q || 1) - a / b) > 1e-9; });
      if (k === 0) { const [e, a] = pick(WUERFEL); return choice({ prompt: `Du würfelst einmal mit einem normalen Würfel. Wie groß ist die Wahrscheinlichkeit für ${e}?`, tip: `Günstige Ergebnisse durch alle Ergebnisse: ${a}/6${frs(a, 6) !== `${a}/6` ? ' = ' + frs(a, 6) : ''}. ${a === 0 ? 'Unmöglich!' : a === 6 ? 'Sicher!' : ''}` }, frs(a, 6), wrongs(a, 6).slice(0, 3)); }
      if (k === 1) { const r = ri(1, 8), b = ri(1, 8), g = ri(0, 5), n = r + b + g; return choice({ prompt: `In einem Beutel sind ${r} rote, ${b} blaue${g ? ` und ${g} grüne` : ''} Kugeln. Du ziehst eine Kugel. Wie groß ist die Wahrscheinlichkeit für Rot?`, tip: `${r} rote von ${n} Kugeln: ${r}/${n}${frs(r, n) !== `${r}/${n}` ? ' = ' + frs(r, n) : ''}` }, frs(r, n), wrongs(r, n).concat([frs(r, b)]).filter((x) => x !== frs(r, n)).slice(0, 3)); }
      if (k === 2) { const [e, a] = pick([['zweimal Kopf', 1], ['mindestens einmal Kopf', 3], ['genau einmal Kopf', 2], ['keinmal Kopf', 1]]); return choice({ prompt: `Du wirfst zwei Münzen. Wie groß ist die Wahrscheinlichkeit für ${e}?`, tip: `Mögliche Ergebnisse: KK, KZ, ZK, ZZ – also 4. Günstig: ${a}. P = ${frs(a, 4)}` }, frs(a, 4), uniq(['1/2', '1/4', '3/4', '1/3', '2/3']).filter((x) => x !== frs(a, 4)).slice(0, 3)); }
      const [a, b] = pick([[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [1, 10], [3, 10], [1, 20], [1, 25]]);
      return num({ prompt: 'Gib die Wahrscheinlichkeit in Prozent an!', big: `P = ${a}/${b} = ___ %`, unit: '%', tip: `${a}/${b} = ${(a * 100) / b}/100 = ${(a * 100) / b} %` }, (a * 100) / b);
    });
  }

  /* ---------- Klasse 8 ---------- */
  function funktionen() {
    return ten((i) => {
      const k = i % 6;
      const m = ri(-5, 5) || 2, b = ri(-9, 9);
      if (k === 0) { const x = ri(-4, 6); return num({ prompt: `Berechne den Funktionswert f(${fmt(x)})!`, big: fx(m, b), tip: `x durch ${P(x)} ersetzen: ${m} · ${P(x)}${sg(b)} = ${fmt(m * x + b)}` }, m * x + b); }
      if (k === 1) { const x1 = ri(-4, 3), dx = ri(1, 4), y1 = ri(-6, 6); return num({ prompt: 'Wie groß ist die Steigung m der Geraden durch die beiden Punkte?', big: `P(${fmt(x1)}|${fmt(y1)}) und Q(${fmt(x1 + dx)}|${fmt(y1 + m * dx)})`, long: true, tip: `m = (y₂ − y₁) : (x₂ − x₁) = ${fmt(m * dx)} : ${dx} = ${fmt(m)}` }, m); }
      if (k === 2) { const n = ri(-6, 6), mm = pick([1, 2, 3, -1, -2, 4]), bb = -mm * n; return num({ prompt: 'Berechne die Nullstelle! x = ?', big: fx(mm, bb), tip: `f(x) = 0 setzen: ${term([[mm, 'x'], [bb, '']])} = 0 → x = ${fmt(n)}` }, n); }
      if (k === 3) return num({ prompt: 'Wo schneidet der Graph die y-Achse? y = ?', big: fx(m, b), tip: `Der y-Achsenabschnitt ist die Zahl ohne x: b = ${fmt(b)}` }, b);
      if (k === 4) { const x = ri(-3, 5), on = rnd(2) === 0, y = m * x + b + (on ? 0 : pick([1, -1, 2])); return choice({ prompt: `Liegt der Punkt P(${fmt(x)}|${fmt(y)}) auf dem Graphen?`, big: fx(m, b), tip: `Punktprobe: f(${fmt(x)}) = ${fmt(m * x + b)}. ${on ? 'Das passt, also ja.' : `Das ist nicht ${fmt(y)}, also nein.`}` }, on ? 'ja' : 'nein', [], ['ja', 'nein']); }
      const ms = shuffle([1, 2, 3, 4, 0.5]).slice(0, 3), neg = -ri(1, 4), up = rnd(2) === 0;
      if (up) { const pos = ri(1, 5), negs = [-1, -2, -3].map((x) => fx(x, ri(-5, 5))); return choice({ prompt: 'Welcher Graph steigt?', tip: 'Positive Steigung m > 0: steigend. Negative Steigung m < 0: fallend.' }, fx(pos, ri(-5, 5)), negs); }
      return choice({ prompt: 'Welcher Graph fällt?', tip: 'Negative Steigung m < 0: fallend. Positive Steigung m > 0: steigend.' }, fx(neg, ri(-5, 5)), ms.map((x) => (x === 0.5 ? 'f(x) = 0,5x' + sg(ri(-4, 4)) : fx(x, ri(-5, 5)))));
    });
  }
  function kreis() {
    return ten((i) => {
      const k = i % 5, r = ri(1, 20);
      if (k === 0) return num({ prompt: 'Berechne den Umfang des Kreises! (π ≈ 3,14)', big: `r = ${r} cm`, unit: 'cm', tip: `u = 2 · π · r = 2 · 3,14 · ${r} = ${dz((628 * r) / 100)} cm` }, (628 * r) / 100);
      if (k === 1) return num({ prompt: 'Berechne den Flächeninhalt des Kreises! (π ≈ 3,14)', big: `r = ${r} cm`, unit: 'cm²', tip: `A = π · r² = 3,14 · ${r * r} = ${dz((314 * r * r) / 100)} cm²` }, (314 * r * r) / 100);
      if (k === 2) { const d = 2 * r; return num({ prompt: 'Berechne den Umfang des Kreises! (π ≈ 3,14)', big: `d = ${d} cm`, unit: 'cm', tip: `u = π · d = 3,14 · ${d} = ${dz((314 * d) / 100)} cm` }, (314 * d) / 100); }
      if (k === 3) { const d = 2 * r; return num({ prompt: 'Berechne den Flächeninhalt des Kreises! (π ≈ 3,14)', big: `d = ${d} cm`, unit: 'cm²', tip: `Erst den Radius: r = ${d} : 2 = ${r} cm. A = 3,14 · ${r}² = ${dz((314 * r * r) / 100)} cm²` }, (314 * r * r) / 100); }
      return num({ prompt: 'Wie groß ist der Radius?', big: `d = ${2 * r} m`, unit: 'm', tip: `Der Radius ist der halbe Durchmesser: ${2 * r} : 2 = ${r} m` }, r);
    });
  }
  const pz = (p) => dz(p) + ' %';
  function zins() {
    return ten((i) => {
      const k = i % 5, K = ri(5, 80) * 100;
      if (k === 0) { const p = pick([1, 1.5, 2, 2.5, 3, 4, 5]), Z = (K * p) / 100; return num({ prompt: 'Wie hoch sind die Zinsen für ein Jahr?', big: `K = ${fmt(K)} €, p = ${pz(p)}`, unit: '€', tip: `Z = K · p : 100 = ${fmt(K)} · ${dz(p)} : 100 = ${dz(Z)} €` }, Z); }
      if (k === 1) { const p = pick([1, 2, 3, 4, 5]), Z = (K * p) / 100; return num({ prompt: 'Wie viel Geld ist nach einem Jahr auf dem Konto?', big: `K = ${fmt(K)} €, p = ${pz(p)}`, unit: '€', tip: `Zinsen: ${dz(Z)} €. Neues Kapital: ${fmt(K)} + ${dz(Z)} = ${dz(K + Z)} €` }, K + Z); }
      if (k === 2) { const p = pick([1, 2, 3, 4, 5, 6]), Z = (K * p) / 100; return num({ prompt: 'Wie hoch ist der Zinssatz?', big: `K = ${fmt(K)} €, Z = ${dz(Z)} € pro Jahr`, unit: '%', tip: `p = Z : K · 100 = ${dz(Z)} : ${fmt(K)} · 100 = ${p} %` }, p); }
      if (k === 3) { let p, m, KK; do { p = pick([2, 3, 4, 6]); m = pick([3, 4, 6, 8, 9]); KK = ri(5, 60) * 100; } while ((KK * p * m) % 1200); const Z = (KK * p * m) / 1200; return num({ prompt: `Wie hoch sind die Zinsen für ${m} Monate?`, big: `K = ${fmt(KK)} €, p = ${pz(p)}`, unit: '€', tip: `Z = K · p : 100 · ${m} : 12 = ${dz(Z)} €` }, Z); }
      const p = pick([2, 3, 4, 5, 10]), K2 = ri(1, 50) * 100, v = (K2 / 100) * (100 + p) * (100 + p) / 100;
      return num({ prompt: 'Zinseszins: Wie viel Geld ist nach 2 Jahren auf dem Konto?', big: `K = ${fmt(K2)} €, p = ${pz(p)}`, unit: '€', tip: `K₂ = K · (1 + p/100)² = ${fmt(K2)} · ${dz(1 + p / 100)}² = ${dz(v)} €` }, v);
    });
  }
  function binomisch() {
    return ten((i) => {
      const k = i % 4, a = ri(1, 9), v = pick(['x', 'a', 'y', 'b']), c = pick([1, 1, 2, 3]), C = c === 1 ? '' : String(c);
      const sq = (n) => `${n}²`;
      if (k === 0) { const r = `${C ? (c * c) + v + '²' : sq(v)} + ${2 * c * a}${v} + ${a * a}`; return choice({ prompt: 'Multipliziere aus! (1. binomische Formel)', big: `(${C}${v} + ${a})²`, tip: `(a + b)² = a² + 2ab + b²  →  ${r}` }, r, [`${C ? (c * c) + v + '²' : sq(v)} + ${a * a}`, `${C ? (c * c) + v + '²' : sq(v)} + ${c * a}${v} + ${a * a}`, `${C ? (c * c) + v + '²' : sq(v)} + ${2 * c * a}${v} + ${2 * a}`]); }
      if (k === 1) { const r = `${C ? (c * c) + v + '²' : sq(v)} − ${2 * c * a}${v} + ${a * a}`; return choice({ prompt: 'Multipliziere aus! (2. binomische Formel)', big: `(${C}${v} − ${a})²`, tip: `(a − b)² = a² − 2ab + b²  →  ${r}` }, r, [`${C ? (c * c) + v + '²' : sq(v)} − ${a * a}`, `${C ? (c * c) + v + '²' : sq(v)} − ${2 * c * a}${v} − ${a * a}`, `${C ? (c * c) + v + '²' : sq(v)} + ${2 * c * a}${v} + ${a * a}`]); }
      if (k === 2) { const r = `${C ? (c * c) + v + '²' : sq(v)} − ${a * a}`; return choice({ prompt: 'Multipliziere aus! (3. binomische Formel)', big: `(${C}${v} + ${a})(${C}${v} − ${a})`, tip: `(a + b)(a − b) = a² − b²  →  ${r}` }, r, [`${C ? (c * c) + v + '²' : sq(v)} + ${a * a}`, `${C ? (c * c) + v + '²' : sq(v)} − ${2 * c * a}${v} − ${a * a}`, `${C ? (c * c) + v + '²' : sq(v)} − ${2 * a}`]); }
      const b = ri(2, 9), r = `(${v} + ${b})²`;
      return choice({ prompt: 'Schreibe als Quadrat (Faktorisieren)!', big: `${v}² + ${2 * b}${v} + ${b * b}`, tip: `Das ist die 1. binomische Formel rückwärts: a = ${v}, b = ${b}` }, r, [`(${v} − ${b})²`, `(${v} + ${b * b})²`, `(${v} + ${b === 2 ? 3 : 2 * b})²`]);
    });
  }
  function lgs() {
    return ten((i) => {
      let a1, b1, a2, b2, x, y;
      do { x = ri(-4, 9); y = ri(-4, 9); a1 = ri(1, 4); b1 = ri(-3, 4) || 1; a2 = ri(1, 4); b2 = ri(-3, 4) || -1; } while (a1 * b2 - a2 * b1 === 0);
      const eq = (a, b) => `${term([[a, 'x'], [b, 'y']])} = ${fmt(a * x + b * y)}`;
      const askX = i % 2 === 0;
      return num({ prompt: `Löse das Gleichungssystem! Wie groß ist ${askX ? 'x' : 'y'}?`, big: `I: ${eq(a1, b1)}   II: ${eq(a2, b2)}`, long: true, tip: `Mit Einsetzungs-, Gleichsetzungs- oder Additionsverfahren lösen: x = ${fmt(x)}, y = ${fmt(y)}` }, askX ? x : y);
    });
  }

  /* ---------- Klasse 9 ---------- */
  function potenzen() {
    return ten((i) => {
      const k = i % 6;
      if (k === 0) { const n = ri(2, 25); return num({ prompt: 'Ziehe die Wurzel!', big: `√${n * n} =`, tip: `${n} · ${n} = ${n * n}, also √${n * n} = ${n}` }, n); }
      if (k === 1) { const b = ri(2, 6), e = pick([3, 5]); return num({ prompt: 'Berechne die Potenz!', big: `(${MI}${b})${sup(e)} =`, tip: `Ungerade Hochzahl: Das Ergebnis ist negativ. ${fmt(-(b ** e))}` }, -(b ** e)); }
      if (k === 2) { const b = ri(2, 5), e = pick([2, 4]); return num({ prompt: 'Berechne die Potenz!', big: `(${MI}${b})${sup(e)} =`, tip: `Gerade Hochzahl: Das Ergebnis ist positiv. ${b ** e}` }, b ** e); }
      if (k === 3) { const e = ri(1, 4), r = '0,' + '0'.repeat(e - 1) + '1'; return choice({ prompt: 'Welche Dezimalzahl ist das?', big: `10${sup(-e)}`, tip: `10${sup(-e)} = 1 : 10${sup(e)} = ${r}` }, r, uniq(['0,' + '0'.repeat(e) + '1', e > 1 ? '0,' + '0'.repeat(e - 2) + '1' : '0,01', MI + fmt(10 ** e), '0,' + '0'.repeat(e - 1) + '2']).filter((x) => x !== r)); }
      if (k === 4) {
        const m = ri(11, 99), e = ri(4, 8), n = m * 10 ** (e - 1), ms = dz(m / 10), wr = [`${ms} · 10${sup(e - 1)}`, `${ms} · 10${sup(e + 1)}`, `${dz((m % 10) + Math.floor(m / 10) / 10)} · 10${sup(e)}`].filter((x) => !x.startsWith(ms + ' · 10' + sup(e) + '$'));
        return choice({ prompt: 'Schreibe in wissenschaftlicher Schreibweise!', big: fmt(n), tip: `Komma hinter die erste Ziffer: ${ms}, dann zählen, um wie viele Stellen es gewandert ist: ${e}. → ${ms} · 10${sup(e)}` }, `${ms} · 10${sup(e)}`, uniq(wr).filter((x) => x !== `${ms} · 10${sup(e)}`));
      }
      const v = pick(['a', 'x', 'b']), p = ri(2, 6), q = ri(2, 5), t = pick(['mal', 'hoch', 'durch']);
      if (t === 'mal') return choice({ prompt: 'Vereinfache mit den Potenzgesetzen!', big: `${v}${sup(p)} · ${v}${sup(q)}`, tip: `Gleiche Basis: Hochzahlen addieren → ${v}${sup(p + q)}` }, `${v}${sup(p + q)}`, uniq([`${v}${sup(p * q)}`, `${v}${sup(Math.abs(p - q) || 1)}`, `${2}${v}${sup(p + q)}`]).filter((x) => x !== `${v}${sup(p + q)}`));
      if (t === 'hoch') return choice({ prompt: 'Vereinfache mit den Potenzgesetzen!', big: `(${v}${sup(p)})${sup(q)}`, tip: `Potenz einer Potenz: Hochzahlen malnehmen → ${v}${sup(p * q)}` }, `${v}${sup(p * q)}`, uniq([`${v}${sup(p + q)}`, `${v}${sup(p ** q > 99 ? p * q + 1 : p ** q)}`, `${q}${v}${sup(p)}`]).filter((x) => x !== `${v}${sup(p * q)}`));
      const pp = p + q;
      return choice({ prompt: 'Vereinfache mit den Potenzgesetzen!', big: `${v}${sup(pp)} : ${v}${sup(q)}`, tip: `Gleiche Basis: Hochzahlen subtrahieren → ${v}${sup(p)}` }, `${v}${sup(p)}`, uniq([`${v}${sup(pp + q)}`, `${v}${sup(Math.max(1, Math.round(pp / q)) === p ? p + 1 : Math.max(1, Math.round(pp / q)))}`, `${v}${sup(pp * q)}`]).filter((x) => x !== `${v}${sup(p)}`));
    });
  }
  const TRIPEL = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [6, 8, 10], [9, 12, 15], [12, 16, 20], [9, 40, 41]];
  function pythagoras() {
    return ten((i) => {
      const k = i % 5, [a0, b0, c0] = pick(TRIPEL), f = c0 > 20 ? 1 : pick([1, 1, 2, 3]), a = a0 * f, b = b0 * f, c = c0 * f;
      if (k === 0) return num({ prompt: 'Das Dreieck ist rechtwinklig. Wie lang ist die Hypotenuse c?', big: `a = ${a} cm, b = ${b} cm`, unit: 'cm', tip: `c² = a² + b² = ${a * a} + ${b * b} = ${c * c}, also c = √${c * c} = ${c} cm` }, c);
      if (k === 1) return num({ prompt: 'Das Dreieck ist rechtwinklig. Wie lang ist die Kathete b?', big: `c = ${c} cm, a = ${a} cm`, unit: 'cm', tip: `b² = c² − a² = ${c * c} − ${a * a} = ${b * b}, also b = ${b} cm` }, b);
      if (k === 2) { const yes = rnd(2) === 0, cc = yes ? c : c + 1; return choice({ prompt: 'Ist ein Dreieck mit diesen Seitenlängen rechtwinklig?', big: `${a} cm, ${b} cm, ${cc} cm`, tip: `Probe: ${a}² + ${b}² = ${a * a + b * b} und ${cc}² = ${cc * cc}. ${yes ? 'Gleich, also ja.' : 'Nicht gleich, also nein.'}` }, yes ? 'ja' : 'nein', [], ['ja', 'nein']); }
      if (k === 3) return num({ prompt: `Ein Rechteck ist ${a} cm lang und ${b} cm breit. Wie lang ist die Diagonale?`, unit: 'cm', tip: `Die Diagonale ist die Hypotenuse: √(${a * a} + ${b * b}) = √${c * c} = ${c} cm` }, c);
      const [x, y, z] = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15]]);
      return num({ prompt: `Eine ${z} m lange Leiter lehnt an einer Wand. Unten steht sie ${x} m von der Wand entfernt. Wie hoch reicht sie an der Wand?`, unit: 'm', tip: `h² = ${z}² − ${x}² = ${z * z} − ${x * x} = ${y * y}, also h = ${y} m` }, y);
    });
  }
  const sol = (a, b) => (a === b ? `x = ${fmt(a)}` : `x₁ = ${fmt(Math.min(a, b))}, x₂ = ${fmt(Math.max(a, b))}`);
  function quadratisch() {
    return ten((i) => {
      const k = i % 4;
      if (k === 0) { const n = ri(2, 15), r = `x = ${n} oder x = ${MI}${n}`; return choice({ prompt: 'Welche Lösungen hat die Gleichung?', big: `x² = ${n * n}`, tip: `Sowohl ${n}² als auch (${MI}${n})² ergeben ${n * n}.` }, r, [`x = ${n}`, `x = ${n * n} oder x = ${MI}${n * n}`, `x = ${fmt(2 * n)}`]); }
      if (k === 1 || k === 3) {
        let r1, r2; do { r1 = ri(-7, 7); r2 = ri(-7, 7); } while (r1 === r2 || r1 === -r2);
        const p = -(r1 + r2), q = r1 * r2, right = sol(r1, r2);
        const wr = uniq([sol(-r1, -r2), sol(r1, -r2), sol(-r1, r2), sol(r1 + 1, r2 + 1)]).filter((x) => x !== right);
        return choice({ prompt: 'Löse die quadratische Gleichung!', big: `${term([[1, 'x²'], [p, 'x'], [q, '']])} = 0`, tip: `pq-Formel oder Satz von Vieta: x₁ + x₂ = ${fmt(-p)} und x₁ · x₂ = ${fmt(q)} → ${right}` }, right, wr.slice(0, 3));
      }
      const d = ri(-6, 6) || 3, e = ri(-6, 6);
      const f = `f(x) = (x${sg(-d)})²${e ? sg(e) : ''}`;
      return choice({ prompt: 'Wo liegt der Scheitelpunkt der Parabel?', big: f, tip: `Scheitelpunktform f(x) = (x − d)² + e hat den Scheitel S(d|e) = S(${fmt(d)}|${fmt(e)})` }, `S(${fmt(d)}|${fmt(e)})`, uniq([`S(${fmt(-d)}|${fmt(e)})`, `S(${fmt(d)}|${fmt(-e)})`, `S(${fmt(e)}|${fmt(d)})`, `S(${fmt(-d)}|${fmt(-e)})`]).filter((x) => x !== `S(${fmt(d)}|${fmt(e)})`).slice(0, 3));
    });
  }
  function koerper() {
    return ten((i) => {
      const k = i % 5;
      if (k === 0) { const r = ri(1, 10), h = ri(2, 20); return num({ prompt: 'Berechne das Volumen des Zylinders! (π ≈ 3,14)', big: `r = ${r} cm, h = ${h} cm`, unit: 'cm³', tip: `V = π · r² · h = 3,14 · ${r * r} · ${h} = ${dz((314 * r * r * h) / 100)} cm³` }, (314 * r * r * h) / 100); }
      if (k === 1) { let g, hg; do { g = ri(2, 12); hg = ri(2, 10); } while ((g * hg) % 2); const h = ri(3, 20); return num({ prompt: 'Berechne das Volumen des Prismas! Die Grundfläche ist ein Dreieck (Grundseite g, Höhe h_g), die Körperhöhe ist h.', big: `g = ${g} cm, h_g = ${hg} cm, h = ${h} cm`, long: true, unit: 'cm³', tip: `G = g · h_g : 2 = ${(g * hg) / 2} cm². V = G · h = ${(g * hg) / 2} · ${h} = ${((g * hg) / 2) * h} cm³` }, ((g * hg) / 2) * h); }
      if (k === 2) { const a = ri(2, 12), h = 3 * ri(1, 8); return num({ prompt: 'Berechne das Volumen der quadratischen Pyramide!', big: `a = ${a} cm, h = ${h} cm`, unit: 'cm³', tip: `V = ⅓ · a² · h = ${a * a} · ${h} : 3 = ${(a * a * h) / 3} cm³` }, (a * a * h) / 3); }
      if (k === 3) { const r = ri(1, 10), h = 3 * ri(1, 6); return num({ prompt: 'Berechne das Volumen des Kegels! (π ≈ 3,14)', big: `r = ${r} cm, h = ${h} cm`, unit: 'cm³', tip: `V = ⅓ · π · r² · h = 3,14 · ${r * r} · ${h} : 3 = ${dz((314 * r * r * h) / 300)} cm³` }, (314 * r * r * h) / 300); }
      const r = ri(1, 10);
      return num({ prompt: 'Berechne die Oberfläche der Kugel! (π ≈ 3,14)', big: `r = ${r} cm`, unit: 'cm²', tip: `O = 4 · π · r² = 4 · 3,14 · ${r * r} = ${dz((1256 * r * r) / 100)} cm²` }, (1256 * r * r) / 100);
    });
  }

  /* ---------- Rechenaufgaben für Naturwissenschaften & Erdkunde ---------- */
  const many = (f) => (n) => Array.from({ length: n }, (_, i) => f(i + rnd(6)));
  const CALC = {
    bewegung: many((i) => {
      const k = i % 3, v = pick([4, 5, 12, 15, 18, 20, 30, 50, 60, 80, 100, 120]), t = ri(2, 6);
      if (k === 0) return num({ prompt: `Ein Fahrzeug fährt ${v * t} km in ${t} Stunden. Wie groß ist seine Durchschnittsgeschwindigkeit?`, unit: 'km/h', tip: `v = s : t = ${v * t} km : ${t} h = ${v} km/h` }, v);
      if (k === 1) return num({ prompt: `Ein Zug fährt ${t} Stunden lang mit ${v} km/h. Wie weit kommt er?`, unit: 'km', tip: `s = v · t = ${v} km/h · ${t} h = ${v * t} km` }, v * t);
      return num({ prompt: `Wie lange braucht ein Radfahrer für ${v * t} km, wenn er ${v} km/h schnell fährt?`, unit: 'h', tip: `t = s : v = ${v * t} km : ${v} km/h = ${t} h` }, t);
    }),
    kraft: many((i) => {
      const k = i % 3;
      if (k === 0) { const m = ri(2, 80); return num({ prompt: `Welche Gewichtskraft wirkt auf der Erde auf einen Körper mit ${m} kg? (g ≈ 10 N/kg)`, unit: 'N', tip: `F = m · g = ${m} kg · 10 N/kg = ${m * 10} N` }, m * 10); }
      if (k === 1) { const g = 100 * ri(1, 9); return num({ prompt: `Welche Gewichtskraft wirkt auf eine Tafel Schokolade mit ${g} g? (g ≈ 10 N/kg)`, unit: 'N', tip: `${g} g = ${dz(g / 1000)} kg. F = ${dz(g / 1000)} · 10 = ${dz(g / 100)} N` }, g / 100); }
      const F = 10 * ri(2, 90); return num({ prompt: `Auf einen Koffer wirkt eine Gewichtskraft von ${F} N. Welche Masse hat er? (g ≈ 10 N/kg)`, unit: 'kg', tip: `m = F : g = ${F} N : 10 N/kg = ${F / 10} kg` }, F / 10);
    }),
    ohm: many((i) => {
      const k = i % 4, R = pick([5, 10, 20, 25, 50, 100]), I = pick([0.1, 0.2, 0.5, 1, 2, 3]), U = r3(R * I);
      if (k === 0) return num({ prompt: `R = ${R} Ω, I = ${dz(I)} A. Wie groß ist die Spannung U?`, unit: 'V', tip: `U = R · I = ${R} Ω · ${dz(I)} A = ${dz(U)} V` }, U);
      if (k === 1) return num({ prompt: `U = ${dz(U)} V, R = ${R} Ω. Wie groß ist die Stromstärke I?`, unit: 'A', tip: `I = U : R = ${dz(U)} V : ${R} Ω = ${dz(I)} A` }, I);
      if (k === 2) return num({ prompt: `U = ${dz(U)} V, I = ${dz(I)} A. Wie groß ist der Widerstand R?`, unit: 'Ω', tip: `R = U : I = ${dz(U)} V : ${dz(I)} A = ${R} Ω` }, R);
      const u = pick([6, 12, 230]), a = pick([0.5, 1, 2, 4]);
      return num({ prompt: `Ein Gerät wird mit ${u} V betrieben, es fließen ${dz(a)} A. Wie groß ist seine elektrische Leistung?`, unit: 'W', tip: `P = U · I = ${u} V · ${dz(a)} A = ${dz(u * a)} W` }, u * a);
    }),
    dichte: many((i) => {
      const [st, rho] = pick([['Aluminium', 2.7], ['Eisen', 7.9], ['Holz', 0.5], ['Glas', 2.5], ['Gold', 19.3], ['Kork', 0.2]]), V = 10 * ri(1, 30);
      if (i % 2 === 0) return num({ prompt: `Ein Würfel aus ${st} hat ein Volumen von ${V} cm³ und eine Masse von ${dz(rho * V)} g. Wie groß ist seine Dichte?`, unit: 'g/cm³', tip: `ρ = m : V = ${dz(rho * V)} g : ${V} cm³ = ${dz(rho)} g/cm³` }, rho);
      return num({ prompt: `${st} hat die Dichte ${dz(rho)} g/cm³. Welche Masse haben ${V} cm³ ${st}?`, unit: 'g', tip: `m = ρ · V = ${dz(rho)} · ${V} = ${dz(rho * V)} g` }, rho * V);
    }),
    energie: many((i) => {
      const k = i % 3;
      if (k === 0) { const F = 10 * ri(2, 60), h = ri(1, 10); return num({ prompt: `Du hebst eine Kiste mit der Gewichtskraft ${F} N um ${h} m hoch. Wie viel Hubarbeit verrichtest du?`, unit: 'J', tip: `W = F · s = ${F} N · ${h} m = ${F * h} J` }, F * h); }
      if (k === 1) { const P = pick([2, 5, 10, 20, 60, 100]), t = ri(2, 30); return num({ prompt: `Eine Lampe mit ${P} W leuchtet ${t} Sekunden. Wie viel Energie wandelt sie um?`, unit: 'J', tip: `E = P · t = ${P} W · ${t} s = ${P * t} J` }, P * t); }
      const c = ri(-20, 90); return num({ prompt: `Rechne die Temperatur in Kelvin um: ${fmt(c)} °C = ___ K`, unit: 'K', tip: `T in K = Temperatur in °C + 273. ${fmt(c)} + 273 = ${c + 273} K` }, c + 273);
    }),
    massstab: many((i) => {
      const M = pick([10000, 25000, 50000, 100000, 200000]), cm = ri(2, 12), km = (cm * M) / 100000;
      if (i % 2 === 0) return num({ prompt: `Auf einer Karte im Maßstab 1 : ${fmt(M)} sind zwei Orte ${cm} cm voneinander entfernt. Wie weit ist das in Wirklichkeit?`, unit: 'km', tip: `${cm} cm · ${fmt(M)} = ${fmt(cm * M)} cm = ${dz(km)} km` }, km);
      return num({ prompt: `Zwei Orte liegen in Wirklichkeit ${dz(km)} km auseinander. Wie viele Zentimeter sind das auf einer Karte im Maßstab 1 : ${fmt(M)}?`, unit: 'cm', tip: `${dz(km)} km = ${fmt(km * 100000)} cm. ${fmt(km * 100000)} : ${fmt(M)} = ${cm} cm` }, cm);
    }),
  };

  const RULES = [
    ['Teilbarkeit', 'durch 2: letzte Ziffer gerade · durch 3: Quersumme durch 3 teilbar · durch 4: letzte zwei Ziffern · durch 5: Endziffer 0 oder 5 · durch 9: Quersumme durch 9 teilbar'],
    ['Brüche', 'Kürzen: Zähler und Nenner durch dieselbe Zahl teilen. Plus/Minus: erst gleichnamig machen. Mal: Zähler mal Zähler, Nenner mal Nenner. Geteilt: mit dem Kehrwert malnehmen.'],
    ['Negative Zahlen', 'Minus mal minus = plus · plus mal minus = minus. Eine negative Zahl abziehen heißt die Gegenzahl addieren: 3 − (−5) = 3 + 5.'],
    ['Prozent', 'W = G · p : 100 · p = W : G · 100 · G = W : p · 100'],
    ['Gleichungen', 'Auf beiden Seiten immer dasselbe tun. Ziel: x allein auf einer Seite. Probe durch Einsetzen.'],
    ['Lineare Funktion', 'f(x) = m · x + b · m = Steigung (m > 0 steigend) · b = y-Achsenabschnitt · Nullstelle: f(x) = 0 setzen'],
    ['Binomische Formeln', '(a + b)² = a² + 2ab + b² · (a − b)² = a² − 2ab + b² · (a + b)(a − b) = a² − b²'],
    ['Kreis', 'u = 2 · π · r = π · d · A = π · r² · π ≈ 3,14'],
    ['Pythagoras', 'Im rechtwinkligen Dreieck: a² + b² = c² (c ist die längste Seite, die Hypotenuse)'],
    ['Körper', 'Quader V = a · b · c · Prisma & Zylinder V = G · h · Pyramide & Kegel V = ⅓ · G · h'],
  ];
  const mk = (id, sec, title, flavor, icon, gen, kl, neg) => ({ id: 'ma-' + id, realm: 'ma', sec, title, flavor, icon, kl, gen: neg ? () => gen().map((q) => (q.t === 'num' ? Object.assign(q, { neg: true }) : q)) : gen });
  return {
    RULES,
    CALC,
    TOPICS: [
      mk('k5-zahlen', 'Zahlen', 'Große Zahlen, Runden & Potenzen', 'Schatzkammer der Millionen', 'hash', zahlen5, [5, 5]),
      mk('k5-regeln', 'Rechnen', 'Rechenregeln & geschickt rechnen', 'Gesetzbuch der Zahlen', 'scroll', regeln5, [5, 5]),
      mk('k5-teiler', 'Zahlen', 'Teiler, Vielfache & Primzahlen', 'Kammer der Primzahlen', 'times', teiler, [5, 6]),
      mk('k5-flaeche', 'Geometrie', 'Fläche & Umfang', 'Felder vor der Stadt', 'gridsq', flaeche, [5, 6]),
      mk('k6-brueche', 'Brüche & Dezimalzahlen', 'Brüche verstehen', 'Backstube der Anteile', 'chart', brueche, [6, 6]),
      mk('k6-bruchrechnen', 'Brüche & Dezimalzahlen', 'Mit Brüchen rechnen', 'Backstube der Anteile', 'plusminus', bruchrechnen, [6, 7]),
      mk('k6-dezimal', 'Brüche & Dezimalzahlen', 'Dezimalzahlen', 'Waage der Händler', 'scales', dezimal, [6, 7]),
      mk('k6-negativ', 'Zahlen', 'Negative Zahlen', 'Eiskeller der Zwerge', 'snow', negativ, [6, 7], true),
      mk('k6-volumen', 'Geometrie', 'Volumen & Oberfläche', 'Lagerhaus am Kai', 'cube', volumen, [5, 7]),
      mk('k6-winkel', 'Geometrie', 'Winkel', 'Werkstatt der Steinmetze', 'stairs', winkel, [6, 7]),
      mk('k7-prozent', 'Prozent & Zuordnungen', 'Prozentrechnung', 'Kontor der Händler', 'coins', prozent, [7, 8]),
      mk('k7-dreisatz', 'Prozent & Zuordnungen', 'Zuordnungen & Dreisatz', 'Kutschenstation', 'scales', dreisatz, [7, 7]),
      mk('k7-terme', 'Algebra', 'Terme', 'Runenschmiede', 'puzzle', terme, [7, 8], true),
      mk('k7-gleichungen', 'Algebra', 'Gleichungen lösen', 'Waage der Gerechtigkeit', 'scales', gleichungen, [7, 8], true),
      mk('k7-statistik', 'Daten & Zufall', 'Mittelwert, Median & Spannweite', 'Zählstube der Chronisten', 'chart', statistik, [6, 8]),
      mk('k7-wahrsch', 'Daten & Zufall', 'Wahrscheinlichkeit', 'Würfeltisch der Taverne', 'cube', wahrsch, [7, 9]),
      mk('k8-funktionen', 'Algebra', 'Lineare Funktionen', 'Sternwarte der Gelehrten', 'chart', funktionen, [8, 9], true),
      mk('k8-binomisch', 'Algebra', 'Binomische Formeln', 'Runenschmiede', 'puzzle', binomisch, [8, 9]),
      mk('k8-lgs', 'Algebra', 'Gleichungssysteme', 'Doppelwaage der Gilde', 'scales', lgs, [8, 9], true),
      mk('k8-kreis', 'Geometrie', 'Kreis: Umfang & Fläche', 'Rad der Mühle', 'clock', kreis, [8, 9]),
      mk('k8-zins', 'Prozent & Zuordnungen', 'Zinsrechnung', 'Bank des Konsortiums', 'coins', zins, [8, 9]),
      mk('k9-potenzen', 'Algebra', 'Potenzen & Wurzeln', 'Turm der Potenzen', 'stairs', potenzen, [9, 9], true),
      mk('k9-pythagoras', 'Geometrie', 'Satz des Pythagoras', 'Baustelle des Leuchtturms', 'gridsq', pythagoras, [9, 9]),
      mk('k9-quadratisch', 'Algebra', 'Quadratische Gleichungen', 'Brücke der Parabeln', 'chart', quadratisch, [9, 9]),
      mk('k9-koerper', 'Geometrie', 'Zylinder, Pyramide & Kegel', 'Werkstatt der Steinmetze', 'cube', koerper, [9, 9]),
    ],
  };
};

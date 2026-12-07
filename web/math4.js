/* Mathe Klasse 10 (alle Aufgaben werden von tools/math4check.js aus dem Text nachgerechnet).
   sf: gy = Gymnasium · rs = Realschule/Gesamtschule · hs = Hauptschule/Mittelschule */
window.MATH4 = function (H) {
  const { choice, shuffle, pick, uniq } = H;
  const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const MI = '−';
  const f = (n) => (n < 0 ? MI + Math.abs(n) : String(n));
  const dz = (x) => f(+(+x).toFixed(6)).replace('.', ',');
  const eu = (c) => (c / 100).toFixed(2).replace('.', ',') + ' €';
  const gr = (n) => (Math.abs(n) >= 10000 ? String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.') : String(n));
  const ten = (fn) => Array.from({ length: 10 }, (_, i) => fn(i));
  const num = (b, ans, neg) => Object.assign({ t: 'num' }, b, { ans }, Number.isInteger(ans) ? {} : { dec: 'any' }, neg ? { neg: true } : {});
  const money = (b, cents) => Object.assign({ t: 'num' }, b, { ans: cents / 100, dec: true, unit: '€' });
  const nz = (a, b) => { let x; do x = ri(a, b); while (!x); return x; };
  // (x − d) schön schreiben
  const xm = (d) => (d > 0 ? `(x ${MI} ${d})` : `(x + ${-d})`);
  const pm = (e) => (e > 0 ? ` + ${e}` : e < 0 ? ` ${MI} ${-e}` : '');
  const coef = (a) => (a === 1 ? '' : a === -1 ? MI : f(a));
  const vf = (a, d, e) => `f(x) = ${coef(a)}${xm(d)}²${pm(e)}`;
  const S = (x, y) => `S(${f(x)} | ${f(y)})`;
  const SUB = { 2: '₂', 3: '₃', 5: '₅', 10: '' };

  /* ---------- Quadratische Funktionen (gy, rs) ---------- */
  function parabel() {
    return shuffle(ten((i) => {
      const k = i % 7;
      if (k === 0) {
        const a = pick([1, 2, -1, -2, 3, 0.5]), d = nz(-5, 5), e = nz(-6, 6);
        return choice({ prompt: 'Wo liegt der Scheitelpunkt?', big: vf(a, d, e).replace('0.5', '0,5'), tip: `Scheitelpunktform f(x) = a(x ${MI} d)² + e → S(d | e). Achtung beim Vorzeichen in der Klammer: ${xm(d)} → d = ${f(d)}.` },
          S(d, e), uniq([S(-d, e), S(d, -e), S(e, d), S(-d, -e)]));
      }
      if (k === 1) {
        const d = nz(-5, 5), e = nz(-6, 6);
        const lr = d > 0 ? `${d} nach rechts` : `${-d} nach links`, ou = e > 0 ? `${e} nach oben` : `${-e} nach unten`;
        return choice({ prompt: `Die Normalparabel wird um ${lr} und um ${ou} verschoben. Wie heißt die neue Funktion?`, tip: `Nach rechts um d: (x ${MI} d)². Nach oben um e: + e. Also ${vf(1, d, e)}.` },
          vf(1, d, e), uniq([vf(1, -d, e), vf(1, d, -e), vf(1, -d, -e)]));
      }
      if (k === 2) {
        let p, q; do { p = ri(-6, 6); q = ri(-6, 6); } while (p === q || p === -q || !p || !q);
        const b = -(p + q), c = p * q;
        const term = `f(x) = x²${b ? (b > 0 ? ` + ${b === 1 ? '' : b}x` : ` ${MI} ${b === -1 ? '' : -b}x`) : ''}${pm(c)}`;
        const z = (u, v) => `x₁ = ${f(Math.min(u, v))}, x₂ = ${f(Math.max(u, v))}`;
        return choice({ prompt: 'Welche Nullstellen hat die Funktion?', big: term, tip: `Mit der p-q-Formel oder durch Zerlegen: ${term.slice(7)} = ${xm(p)}${xm(q)}. Nullstellen bei ${f(p)} und ${f(q)}. Probe: ${f(p)} · ${f(q)} = ${f(c)}.` },
          z(p, q), uniq([z(-p, -q), z(p, -q), z(-p, q)]));
      }
      if (k === 3) {
        const a = pick([1, 2, -1, -2]), d = nz(-4, 4), e = ri(-6, 6), x = ri(-3, 5), y = a * (x - d) ** 2 + e;
        return num({ prompt: `Berechne f(${f(x)}).`, big: vf(a, d, e), tip: `f(${f(x)}) = ${coef(a)}(${f(x)} ${MI} ${d < 0 ? '(' + f(d) + ')' : d})²${pm(e)} = ${coef(a)}${(x - d) ** 2}${pm(e)} = ${f(y)}` }, y, true);
      }
      if (k === 4) {
        const a = pick([3, 2, 0.5, -2, -3, -0.5]), d = nz(-3, 3), e = nz(-4, 4);
        const ans = (a < 0 ? 'nach unten geöffnet, ' : 'nach oben geöffnet, ') + (Math.abs(a) > 1 ? 'gestreckt' : Math.abs(a) < 1 ? 'gestaucht' : 'wie die Normalparabel');
        const all = ['nach oben geöffnet, gestreckt', 'nach oben geöffnet, gestaucht', 'nach unten geöffnet, gestreckt', 'nach unten geöffnet, gestaucht'];
        return choice({ prompt: 'Wie sieht die Parabel aus?', big: vf(a, d, e).replace('0.5', '0,5'), tip: 'a > 0: nach oben geöffnet, a < 0: nach unten. |a| > 1: gestreckt (schmaler), |a| < 1: gestaucht (breiter).' }, ans, [], all);
      }
      if (k === 5) {
        const h = nz(-5, 5), c = ri(-8, 8), b = -2 * h, ys = c - h * h;
        const term = `f(x) = x² ${b > 0 ? '+' : MI} ${Math.abs(b)}x${pm(c)}`;
        return choice({ prompt: 'Bestimme den Scheitelpunkt (quadratische Ergänzung).', big: term, tip: `x² ${b > 0 ? '+' : MI} ${Math.abs(b)}x${pm(c)} = ${xm(h)}² ${MI} ${h * h}${pm(c)} = ${xm(h)}²${pm(ys)} → ${S(h, ys)}` },
          S(h, ys), uniq([S(-h, ys), S(h, c), S(-h, c), S(h, -ys)]));
      }
      const d = nz(-5, 5), e = nz(-9, 9);
      return num({ prompt: 'Welchen y-Wert hat der tiefste Punkt der Parabel?', big: vf(1, d, e), tip: `Der Scheitelpunkt ${S(d, e)} ist bei a > 0 der tiefste Punkt. y = ${f(e)}.` }, e, true);
    }));
  }

  /* ---------- Exponentialfunktionen & Logarithmus (gy) ---------- */
  function logarithmus() {
    return shuffle(ten((i) => {
      const k = i % 7;
      if (k === 0) { const b = pick([2, 3, 5, 10]), n = b === 2 ? ri(1, 7) : b === 10 ? ri(1, 6) : ri(1, 4); return num({ prompt: 'Berechne den Logarithmus.', big: `${b === 10 ? 'lg' : 'log' + SUB[b]} ${gr(b ** n)} =`, tip: `${b}^${n} = ${gr(b ** n)}, also ist der Logarithmus ${n}.${b === 10 ? ' lg ist der Logarithmus zur Basis 10.' : ''}` }, n); }
      if (k === 1) { const b = pick([2, 3, 5]), n = b === 2 ? ri(2, 8) : ri(2, 4); return num({ prompt: 'Löse die Gleichung.', big: `${b}ˣ = ${gr(b ** n)}`, tip: `x = log${SUB[b]} ${gr(b ** n)} = ${n}, denn ${b}^${n} = ${gr(b ** n)}.` }, n); }
      if (k === 2) { const c = pick([2, 3, 5, 10]), q = pick([2, 3]), x = ri(1, 4); return num({ prompt: `Berechne f(${x}).`, big: `f(x) = ${c} · ${q}ˣ`, tip: `f(${x}) = ${c} · ${q}^${x} = ${c} · ${q ** x} = ${c * q ** x}` }, c * q ** x); }
      if (k === 3) {
        const S0 = pick([200, 500, 800, 1000]), p = pick([10, 20, 25, 30]), up = ri(0, 1) === 1;
        const g = dz(up ? 1 + p / 100 : 1 - p / 100), w = [dz(up ? 1 - p / 100 : 1 + p / 100), dz(p / 100), String(p)].filter((x) => x !== g);
        return choice({ prompt: `Ein Bestand von ${S0} ${up ? 'wächst' : 'nimmt'} jedes Jahr um ${p} %${up ? '' : ' ab'}. Welche Funktion passt?`, tip: `Wachstumsfaktor: 1 ${up ? '+' : MI} ${dz(p / 100)} = ${g}. Also f(x) = ${S0} · ${g}ˣ.` },
          `f(x) = ${S0} · ${g}ˣ`, uniq(w.map((x) => `f(x) = ${S0} · ${x}ˣ`).concat([`f(x) = ${S0} ${up ? '+' : MI} ${p}x`])).slice(0, 3));
      }
      if (k === 4) {
        const r = pick([['log(a · b)', 'log a + log b', ['log a · log b', 'log a − log b', 'a · log b']], ['log(a : b)', 'log a − log b', ['log a : log b', 'log a + log b', 'log(a − b)']], ['log(aⁿ)', 'n · log a', ['(log a)ⁿ', 'log n · log a', 'log a + n']], ['logₐ a', '1', ['0', 'a', '10']], ['logₐ 1', '0', ['1', 'a', '−1']]]);
        return choice({ prompt: 'Welche Logarithmus-Regel stimmt?', big: `${r[0]} =`, tip: 'Logarithmusgesetze: log(a·b) = log a + log b, log(a:b) = log a − log b, log(aⁿ) = n · log a, logₐ a = 1, logₐ 1 = 0.' }, r[1], r[2]);
      }
      if (k === 5) { const d = pick([2, 3, 5, 10, 20]), m = pick([4, 8, 16, 32]), n = Math.log2(m); return num({ prompt: `Eine Größe verdoppelt sich alle ${d} Jahre. Nach wie vielen Jahren ist sie ${m}-mal so groß?`, unit: 'Jahre', tip: `${m} = 2^${n}, also ${n} Verdopplungen: ${n} · ${d} = ${n * d} Jahre.` }, n * d); }
      const h = pick([5, 8, 10, 30]), n = ri(1, 4), x = pick([5, 10, 20, 25]), m0 = x * 2 ** n;
      return num({ prompt: `Halbwertszeit ${h} Jahre. Nach wie vielen Jahren sind von ${m0} g nur noch ${x} g übrig?`, unit: 'Jahre', tip: `${m0} → ${x} ist ${n}-mal halbiert (${m0} : 2^${n} = ${x}). ${n} · ${h} = ${n * h} Jahre.` }, n * h);
    }));
  }

  /* ---------- Sinussatz, Kosinussatz, Bogenmaß (gy) ---------- */
  const T60 = [[3, 8, 7], [5, 8, 7], [5, 21, 19], [16, 21, 19], [7, 15, 13], [8, 15, 13], [6, 16, 14], [10, 16, 14]];
  const T120 = [[3, 5, 7], [7, 8, 13], [5, 16, 19], [6, 10, 14], [9, 15, 21], [11, 24, 31]];
  const BOG = [[30, 'π/6'], [45, 'π/4'], [60, 'π/3'], [90, 'π/2'], [180, 'π'], [270, '3π/2'], [360, '2π'], [120, '2π/3']];
  function kosinus() {
    return shuffle(ten((i) => {
      const k = i % 7;
      if (k === 0 || k === 1) {
        let [a, b, c] = pick(k === 0 ? T60 : T120); if (ri(0, 1)) [a, b] = [b, a];
        const g = k === 0 ? 60 : 120;
        return num({ prompt: `Dreieck mit a = ${a} cm, b = ${b} cm und γ = ${g}°. Wie lang ist c?`, unit: 'cm', tip: `Kosinussatz: c² = a² + b² ${MI} 2ab · cos γ = ${a * a} + ${b * b} ${MI} 2 · ${a} · ${b} · (${g === 60 ? '½' : MI + '½'}) = ${c * c}. c = √${c * c} = ${c} cm.` }, c);
      }
      if (k === 2) return choice({ prompt: 'Wie lautet der Kosinussatz für die Seite c?', tip: 'Für γ = 90° ist cos γ = 0, dann wird daraus der Satz des Pythagoras.' }, `c² = a² + b² ${MI} 2ab · cos γ`, [`c² = a² + b² + 2ab · cos γ`, `c² = a² + b² ${MI} 2ab · sin γ`, `c = a + b ${MI} 2ab · cos γ`]);
      if (k === 3) return choice({ prompt: 'Wie lautet der Sinussatz?', tip: 'Im Sinussatz stehen jeweils eine Seite und der gegenüberliegende Winkel zusammen.' }, 'a : sin α = b : sin β', ['a : sin β = b : sin α', 'a · sin α = b · sin β', 'a : cos α = b : cos β']);
      if (k === 4) { const b = 2 * ri(2, 20); return num({ prompt: `Im Dreieck ist α = 30°, β = 90° und b = ${b} cm. Wie lang ist a?`, unit: 'cm', tip: `Sinussatz: a = b · sin α : sin β = ${b} · ½ : 1 = ${b / 2} cm.` }, b / 2); }
      if (k === 5) {
        const [deg, rad] = pick(BOG), toRad = ri(0, 1) === 1;
        const others = shuffle(BOG.filter((x) => x[0] !== deg)).slice(0, 3);
        return toRad ? choice({ prompt: `Wie viel sind ${deg}° im Bogenmaß?`, tip: `180° = π. ${deg}° = ${deg}/180 · π = ${rad}.` }, rad, others.map((x) => x[1]))
          : choice({ prompt: `Wie viel Grad sind ${rad} (Bogenmaß)?`, tip: `π entspricht 180°. ${rad} = ${deg}°.` }, deg + '°', others.map((x) => x[0] + '°'));
      }
      const a = ri(2, 12), b = 2 * ri(2, 10), g = pick([30, 90, 150]), A = g === 90 ? (a * b) / 2 : (a * b) / 4;
      return num({ prompt: `Dreieck mit a = ${a} cm, b = ${b} cm und γ = ${g}°. Wie groß ist der Flächeninhalt?`, unit: 'cm²', tip: `A = ½ · a · b · sin γ = ½ · ${a} · ${b} · ${g === 90 ? '1' : '½'} = ${dz(A)} cm²` }, A);
    }));
  }

  /* ---------- Kredit, Raten & Sparen (rs, hs) ---------- */
  function kredit() {
    return shuffle(ten((i) => {
      const k = i % 6;
      if (k === 0) { const P = pick([400, 600, 800, 900, 1200]), A = pick([50, 100, 150]), n = pick([6, 10, 12, 24]), r = Math.ceil((P - A) / n / 5) * 5 + pick([5, 10]); return money({ prompt: `Ein Laptop kostet bar ${P} €. Beim Ratenkauf zahlt man ${A} € an und dann ${n} Raten zu je ${r} €. Wie viel zahlt man beim Ratenkauf mehr?`, tip: `Ratenkauf: ${A} € + ${n} · ${r} € = ${A + n * r} €. Mehrkosten: ${A + n * r} € ${MI} ${P} € = ${A + n * r - P} €.` }, (A + n * r - P) * 100); }
      if (k === 1) { const K = pick([1000, 2000, 2500, 4000, 5000]), p = pick([4, 5, 6, 8, 10]); return money({ prompt: `Ein Kredit über ${gr(K)} € kostet ${p} % Zinsen im Jahr. Wie viele Zinsen sind das in einem Jahr?`, tip: `Z = K · p : 100 = ${gr(K)} · ${p} : 100 = ${(K * p) / 100} €` }, K * p); }
      if (k === 2) { const K = pick([1200, 2400, 3600, 6000]), p = pick([5, 6, 8, 10]), m = pick([3, 4, 6, 8, 9]); return money({ prompt: `Für ${gr(K)} € Kredit zahlt man ${p} % Zinsen pro Jahr. Wie viele Zinsen fallen in ${m} Monaten an?`, tip: `Z = ${gr(K)} · ${p}/100 · ${m}/12 = ${eu(K * p * m / 12)}` }, (K * p * m) / 12); }
      if (k === 3) { const r = pick([25, 30, 40, 50, 75, 100]), m = pick([12, 18, 24, 36]); return money({ prompt: `Du sparst jeden Monat ${r} €. Wie viel hast du nach ${m} Monaten gespart (ohne Zinsen)?`, tip: `${m} · ${r} € = ${m * r} €` }, m * r * 100); }
      if (k === 4) { let K, n, extra; do { K = pick([1000, 1200, 1500, 1800, 2000, 2400, 3000, 3600]); n = pick([12, 24, 36]); extra = pick([60, 120, 180, 240, 360]); } while (((K + extra) * 100) % n); const r = (K + extra) / n; return money({ prompt: `Ein Kredit über ${gr(K)} € wird in ${n} gleichen Monatsraten zu je ${eu(r * 100)} zurückgezahlt. Wie hoch sind die Kreditkosten?`, tip: `${n} · ${eu(r * 100)} = ${eu((K + extra) * 100)}. Kosten: ${eu((K + extra) * 100)} ${MI} ${gr(K)} € = ${extra} €.` }, extra * 100); }
      const P = pick([500, 700, 900, 1100]), A = pick([0, 50, 100]), n = pick([10, 12, 20]), r = Math.round((P - A) / n) + pick([-10, 5, 10, 20]), tot = A + n * r;
      const best = tot < P ? 'Ratenkauf' : tot > P ? 'Barkauf' : null;
      if (!best) return money({ prompt: `Ein Fernseher kostet bar ${P} €. Wie viel kosten ${n} Raten zu je ${r} €${A ? ` plus ${A} € Anzahlung` : ''}?`, tip: `${A ? A + ' € + ' : ''}${n} · ${r} € = ${tot} €` }, tot * 100);
      return choice({ prompt: `Fernseher: Barpreis ${P} € oder ${A ? `${A} € Anzahlung und ` : ''}${n} Raten zu je ${r} €. Was ist günstiger?`, tip: `Ratenkauf: ${A ? A + ' € + ' : ''}${n} · ${r} € = ${tot} €. ${best === 'Barkauf' ? `Der Barkauf spart ${tot - P} €.` : `Der Ratenkauf ist hier ${P - tot} € billiger (ein Sonderangebot).`}` }, best, [], ['Barkauf', 'Ratenkauf']);
    }));
  }

  /* ---------- Mathe im Beruf (hs) ---------- */
  function beruf() {
    return shuffle(ten((i) => {
      const k = i % 7;
      if (k === 0) { const l = ri(2, 6), b = ri(2, 5), s = pick([50, 25]), n = (l * b * 10000) / (s * s); return num({ prompt: `Ein Raum ist ${l} m lang und ${b} m breit. Eine Fliese ist ${s} cm × ${s} cm groß. Wie viele Fliesen braucht man (ohne Verschnitt)?`, tip: `Raum: ${l} · ${b} = ${l * b} m² = ${gr(l * b * 10000)} cm². Fliese: ${s * s} cm². ${gr(l * b * 10000)} : ${s * s} = ${n}` }, n); }
      if (k === 1) { const r = pick([6, 8, 10]), a = r * ri(3, 12); return num({ prompt: `Ein Liter Farbe reicht für ${r} m². Wie viele Liter braucht man für ${a} m² Wand?`, unit: 'l', tip: `${a} : ${r} = ${a / r} Liter` }, a / r); }
      if (k === 2) { const z = pick([2, 3, 4]), s = pick([2, 3, 4, 5, 6]), m = s * z; return num({ prompt: `Beton wird im Verhältnis 1 : ${z} gemischt (Zement : Kies). Wie viele Schaufeln Zement braucht man für ${m} Schaufeln Kies?`, unit: 'Schaufeln', tip: `${m} : ${z} = ${s} Schaufeln Zement` }, s); }
      if (k === 3) { const c = pick([149, 235, 380, 499, 1250]), m = ri(3, 25); return money({ prompt: `Ein Meter Kabel kostet ${eu(c)}. Was kosten ${m} m?`, tip: `${m} · ${eu(c)} = ${eu(m * c)}` }, m * c); }
      if (k === 4) { const M = pick([50, 100]), cm = ri(2, 16); return num({ prompt: `Ein Bauplan hat den Maßstab 1 : ${M}. Eine Wand ist auf dem Plan ${cm} cm lang. Wie lang ist sie in Wirklichkeit?`, unit: 'm', tip: `${cm} cm · ${M} = ${cm * M} cm = ${dz((cm * M) / 100)} m` }, (cm * M) / 100); }
      if (k === 5) { const t = pick([2, 3, 4, 5, 6]), h = pick([6, 7, 8]); return num({ prompt: `Für ein Werkstück braucht eine Maschine ${t} Minuten. Wie viele Werkstücke schafft sie in einer Schicht von ${h} Stunden?`, unit: 'Stück', tip: `${h} h = ${h * 60} min. ${h * 60} : ${t} = ${(h * 60) / t}` }, (h * 60) / t); }
      const n = pick([100, 200, 250, 300, 400, 500, 800]); return money({ prompt: `Eine Rechnung beträgt ${n} € netto. Dazu kommen 19 % Mehrwertsteuer. Wie hoch ist der Bruttobetrag?`, tip: `19 % von ${n} € = ${eu(n * 19)}. ${n} € + ${eu(n * 19)} = ${eu(n * 119)}` }, n * 119);
    }));
  }

  const mk = (id, sec, title, flavor, icon, gen, kl, sf) => ({ id: 'ma-' + id, realm: 'ma', sec, title, flavor, icon, kl, sf, gen });
  return {
    TOPICS: [
      mk('k10-parabel', 'Funktionen', 'Quadratische Funktionen', 'Brücke der Parabeln', 'chart', parabel, [10, 10], ['gy', 'rs']),
      mk('gy-k10-log', 'Funktionen', 'Exponentialfunktion & Logarithmus', 'Turm der Potenzen', 'stairs', logarithmus, [10, 10], ['gy']),
      mk('gy-k10-kosinus', 'Geometrie', 'Sinussatz, Kosinussatz & Bogenmaß', 'Sternwarte der Landvermesser', 'chart', kosinus, [10, 10], ['gy']),
      mk('k10-kredit', 'Praxis & Alltag', 'Kredit, Raten & Sparen', 'Bank des Konsortiums', 'coins', kredit, [10, 10], ['rs', 'hs']),
      mk('hs-k10-beruf', 'Praxis & Alltag', 'Mathe im Beruf', 'Werkstatt der Zünfte', 'anvil', beruf, [10, 10], ['hs']),
    ],
  };
};

/* Mathe-Extras nach Schulform (Klasse 5–9).
   sf: gy = Gymnasium · rs = Realschule/Gesamtschule · hs = Hauptschule/Mittelschule
   Alle Aufgaben werden von tools/math3check.js aus dem angezeigten Text nachgerechnet. */
window.MATH3 = function (H) {
  const { choice, shuffle, pick, uniq } = H;
  const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const dz = (x) => String(+(+x).toFixed(6)).replace('.', ',');
  const eu = (c) => (c / 100).toFixed(2).replace('.', ',') + ' €';
  const gr = (n) => (Math.abs(n) >= 10000 ? String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.') : String(n));
  const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
  const fr = (n, d) => { const g = gcd(n, d); return d / g === 1 ? String(n / g) : `${n / g}/${d / g}`; };
  const num = (b, ans) => Object.assign({ t: 'num' }, b, { ans }, Number.isInteger(ans) ? {} : { dec: 'any' });
  const money = (b, cents) => Object.assign({ t: 'num' }, b, { ans: cents / 100, dec: true, unit: '€' });
  const ten = (f) => Array.from({ length: 10 }, (_, i) => f(i));

  /* ---------------- Gymnasium ---------------- */
  function strahlensatz() {
    return shuffle(ten((i) => {
      const [p, q] = pick([[2, 1], [3, 1], [3, 2], [5, 2], [4, 3], [5, 3]]), m = ri(1, 4);
      const za = q * m, za2 = p * m, zb = q * ri(1, 5), zb2 = (zb * p) / q, ab = q * ri(1, 5), ab2 = (ab * p) / q;
      const pr = 'AB und A′B′ sind parallel (Zentrum Z).';
      if (i === 8) return choice({ prompt: 'Welche Gleichung gilt nach dem 1. Strahlensatz?', big: 'AB ∥ A′B′, Zentrum Z', tip: 'Die Abschnitte auf dem einen Strahl stehen im selben Verhältnis wie die auf dem anderen: ZA : ZA′ = ZB : ZB′.' },
        'ZA : ZA′ = ZB : ZB′', ['ZA : ZA′ = ZB′ : ZB', 'ZA : AB = ZB′ : ZA′', 'ZA + ZA′ = ZB + ZB′']);
      if (i === 9) return choice({ prompt: 'Welche Gleichung gilt nach dem 2. Strahlensatz?', big: 'AB ∥ A′B′, Zentrum Z', tip: 'Die parallelen Strecken stehen im selben Verhältnis wie die Abschnitte vom Zentrum aus: AB : A′B′ = ZA : ZA′.' },
        'AB : A′B′ = ZA : ZA′', ['AB : A′B′ = ZA : AA′', 'AB : ZA = ZA′ : A′B′', 'AB + A′B′ = ZA + ZA′']);
      const k = i % 3;
      if (k === 0) return num({ prompt: pr + ' Wie lang ist ZB′?', big: `ZA = ${za} cm, ZA′ = ${za2} cm, ZB = ${zb} cm`, long: true, unit: 'cm', tip: `1. Strahlensatz: ZB′ : ZB = ZA′ : ZA. ZB′ = ${zb} · ${za2} : ${za} = ${dz(zb2)} cm` }, zb2);
      if (k === 1) return num({ prompt: pr + ' Wie lang ist A′B′?', big: `ZA = ${za} cm, ZA′ = ${za2} cm, AB = ${ab} cm`, long: true, unit: 'cm', tip: `2. Strahlensatz: A′B′ : AB = ZA′ : ZA. A′B′ = ${ab} · ${za2} : ${za} = ${dz(ab2)} cm` }, ab2);
      return num({ prompt: pr + ' Wie lang ist ZB?', big: `ZA = ${za} cm, ZA′ = ${za2} cm, ZB′ = ${dz(zb2)} cm`, long: true, unit: 'cm', tip: `ZB = ZB′ · ZA : ZA′ = ${dz(zb2)} · ${za} : ${za2} = ${zb} cm` }, zb);
    }));
  }

  const TRI = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [7, 24, 25], [20, 21, 29]];
  const TNAME = { sin: 'Gegenkathete : Hypotenuse', cos: 'Ankathete : Hypotenuse', tan: 'Gegenkathete : Ankathete' };
  const EXACT = { sin: ['0', '½', '½·√2', '½·√3', '1'], cos: ['1', '½·√3', '½·√2', '½', '0'], tan: ['0', '⅓·√3', '1', '√3'] };
  function trigo() {
    return shuffle(ten((i) => {
      if (i < 6) {
        let [a, b, c] = pick(TRI);
        if (ri(0, 1)) [a, b] = [b, a];
        const ang = pick(['α', 'β']), fn = pick(['sin', 'cos', 'tan']);
        const R = { sin: ang === 'α' ? [a, c] : [b, c], cos: ang === 'α' ? [b, c] : [a, c], tan: ang === 'α' ? [a, b] : [b, a] }[fn];
        const ans = fr(R[0], R[1]);
        return choice({ prompt: `Rechtwinkliges Dreieck mit γ = 90°. Wie groß ist ${fn} ${ang}?`, big: `a = ${a} cm, b = ${b} cm, c = ${c} cm`, long: true,
          tip: `${fn} ${ang} = ${TNAME[fn]} = ${R[0]} : ${R[1]} = ${ans}. (a liegt gegenüber von α, b gegenüber von β, c ist die Hypotenuse.)` }, ans, uniq([fr(a, c), fr(b, c), fr(a, b), fr(b, a)]));
      }
      if (i < 8) {
        const fn = pick(['sin', 'cos', 'tan']), list = EXACT[fn], k = ri(0, list.length - 1), deg = [0, 30, 45, 60, 90][k];
        return choice({ prompt: `Welchen exakten Wert hat ${fn} ${deg}°?`, big: `${fn} ${deg}°`, tip: `${fn} ${deg}° = ${list[k]}. Merke: sin 0°, 30°, 45°, 60°, 90° = ½·√0, ½·√1, ½·√2, ½·√3, ½·√4.` }, list[k], list.filter((x) => x !== list[k]));
      }
      if (i === 8) {
        const fn = pick(['sin', 'cos', 'tan']), nm = { sin: 'Sinus', cos: 'Kosinus', tan: 'Tangens' }[fn];
        return choice({ prompt: `Wie ist der ${nm} eines Winkels im rechtwinkligen Dreieck definiert?`, tip: `${fn} = ${TNAME[fn]}. Merkspruch: GAGA HummelHummel AG – sin = G/H, cos = A/H, tan = G/A.` },
          TNAME[fn], ['Gegenkathete : Hypotenuse', 'Ankathete : Hypotenuse', 'Gegenkathete : Ankathete', 'Hypotenuse : Ankathete']);
      }
      const c = 2 * ri(2, 15);
      return num({ prompt: 'Im rechtwinkligen Dreieck (γ = 90°) ist α = 30°. Wie lang ist die Gegenkathete a?', big: `c = ${c} cm`, unit: 'cm', tip: `sin 30° = ½, also a = c · sin 30° = ${c} · ½ = ${c / 2} cm.` }, c / 2);
    }));
  }

  const EV = { rr: 'zwei rote Kugeln', bb: 'zwei blaue Kugeln', rb: 'zuerst eine rote, dann eine blaue Kugel', gleich: 'zwei Kugeln derselben Farbe' };
  function urne(r, bl, back, ev) {
    const n = r + bl, d = back ? n * n : n * (n - 1);
    const s = (x, y) => (back ? x * y : x * (y - (x === y ? 1 : 0)));
    const rr = back ? r * r : r * (r - 1), bb = back ? bl * bl : bl * (bl - 1), rb = r * bl;
    return [{ rr, bb, rb, gleich: rr + bb }[ev], d, s];
  }
  function baum() {
    return shuffle(ten((i) => {
      const k = i % 5;
      if (k < 3) {
        const r = ri(2, 6), bl = ri(2, 6), back = ri(0, 1) === 1, ev = pick(['rr', 'bb', 'rb', 'gleich']), n = r + bl;
        const [z, d] = urne(r, bl, back, ev), [z2, d2] = urne(r, bl, !back, ev);
        const ans = fr(z, d);
        const wr = uniq([fr(z2, d2), fr(d - z, d), fr(ev === 'bb' ? bl : r, n)]).filter((x) => x !== ans);
        return choice({ prompt: `Wie groß ist die Wahrscheinlichkeit für ${EV[ev]}?`, big: `Urne: ${r} rote und ${bl} blaue Kugeln. Du ziehst zweimal ${back ? 'mit' : 'ohne'} Zurücklegen.`, long: true,
          tip: `Pfadregel: Wahrscheinlichkeiten entlang eines Pfades multiplizieren${ev === 'gleich' ? ', Summenregel: rot-rot und blau-blau addieren' : ''}. ${back ? 'Mit Zurücklegen bleibt der Nenner ' + n + '.' : 'Ohne Zurücklegen ist beim 2. Zug eine Kugel weniger drin (' + (n - 1) + ').'} Ergebnis: ${ans}` }, ans, wr);
      }
      if (k === 3) {
        const s = ri(2, 12), cnt = 6 - Math.abs(7 - s), ans = fr(cnt, 36);
        const wr = uniq([fr(cnt + 1, 36), fr(Math.max(1, cnt - 1), 36), '1/11', '1/6']).filter((x) => x !== ans);
        return choice({ prompt: `Du wirfst zwei Würfel. Wie groß ist die Wahrscheinlichkeit für die Augensumme ${s}?`, big: '🎲 🎲', tip: `Es gibt 36 gleich wahrscheinliche Ergebnisse. Die Summe ${s} kommt ${cnt}-mal vor: ${cnt}/36 = ${ans}.` }, ans, wr.slice(0, 3));
      }
      const e = pick([['dreimal Kopf', 1], ['genau zweimal Kopf', 3], ['mindestens einmal Kopf', 7], ['genau einmal Kopf', 3]]), ans = fr(e[1], 8);
      return choice({ prompt: `Du wirfst eine Münze dreimal. Wie groß ist die Wahrscheinlichkeit für ${e[0]}?`, big: '🪙 🪙 🪙', tip: `Es gibt 2 · 2 · 2 = 8 gleich wahrscheinliche Ergebnisse. Günstig sind ${e[1]}: ${ans}.` },
        ans, ['1/8', '3/8', '7/8', '1/2', '1/3'].filter((x) => x !== ans).slice(0, 3));
    }));
  }

  const ZZ = [[1000, 10, 2], [1000, 10, 3], [2000, 10, 2], [5000, 10, 2], [1000, 20, 2], [1000, 20, 3], [1000, 5, 2], [2000, 5, 2], [4000, 5, 2], [500, 10, 2]];
  function wachstum() {
    return shuffle(ten((i) => {
      const k = i % 5;
      if (k === 0) { const N = pick([50, 100, 200, 300, 500]), t = ri(2, 6); return num({ prompt: `Eine Bakterienkultur verdoppelt sich jede Stunde. Am Anfang sind es ${N} Bakterien. Wie viele sind es nach ${t} Stunden?`, tip: `${N} · 2^${t} = ${N} · ${2 ** t} = ${gr(N * 2 ** t)}` }, N * 2 ** t); }
      if (k === 1) { const n = ri(1, 4), x = pick([5, 10, 25, 50]), h = pick([5, 8, 10, 30]), m = x * 2 ** n; return num({ prompt: `Ein radioaktiver Stoff hat eine Halbwertszeit von ${h} Jahren. Wie viel ist von ${m} g nach ${h * n} Jahren noch übrig?`, unit: 'g', tip: `${h * n} Jahre sind ${n} Halbwertszeiten: ${m} g · (½)^${n} = ${x} g` }, x); }
      if (k === 2) { const [K, p, n] = pick(ZZ), c = (K * 100 * (100 + p) ** n) / 100 ** n; return money({ prompt: `${K} € werden ${n} Jahre lang mit ${p} % Zinseszins angelegt. Wie hoch ist das Guthaben danach?`, tip: `K = ${K} € · ${dz(1 + p / 100)}^${n} = ${eu(c)}` }, c); }
      if (k === 3) {
        const p = pick([3, 5, 8, 12, 20, 25, 40]), up = ri(0, 1) === 1;
        const ans = dz(up ? 1 + p / 100 : 1 - p / 100);
        const wr = (up ? [dz(p / 100), dz(1 + p / 10), String(p)] : [dz(1 + p / 100), dz(p / 100), dz((100 - p) / 10)]).filter((x) => x !== ans);
        return choice({ prompt: `Eine Größe ${up ? 'wächst' : 'nimmt'} jedes Jahr um ${p} %${up ? '' : ' ab'}. Mit welchem Faktor rechnet man pro Jahr?`, tip: `${up ? 'Zunahme' : 'Abnahme'} um ${p} %: Faktor 1 ${up ? '+' : '−'} ${dz(p / 100)} = ${ans}` }, ans, uniq(wr));
      }
      const s = ri(1, 5), q = pick([2, 3]), d = s + ri(1, 3);
      const ex = [0, 1, 2, 3, 4].map((j) => s * q ** j).join(', ');
      return choice({ prompt: 'Welche Zahlenfolge wächst exponentiell?', tip: `Exponentiell: Man multipliziert immer mit demselben Faktor (hier ${q}). Linear: Man addiert immer dieselbe Zahl.` }, ex,
        [[0, 1, 2, 3, 4].map((j) => s + d * j).join(', '), [0, 1, 2, 3, 4].map((j) => s * (j + 1)).join(', '), [1, 2, 3, 4, 5].map((j) => j * j + s).join(', ')]);
    }));
  }

  /* ---------------- Hauptschule ---------------- */
  const WAREN = [['Brötchen', 45], ['Liter Milch', 119], ['Brot', 289], ['Butter', 229], ['Joghurt', 59], ['Apfel', 35], ['Packung Nudeln', 99], ['Flasche Wasser', 69], ['Tafel Schokolade', 129]];
  function alltag() {
    return shuffle(ten((i) => {
      const k = i % 5;
      if (k === 0) { const c = 5 * ri(10, 399), pay = [500, 1000, 2000, 5000].find((x) => x > c); return money({ prompt: `Du kaufst für ${eu(c)} ein und bezahlst mit einem ${pay / 100}-€-Schein. Wie viel Wechselgeld bekommst du?`, tip: `${pay / 100},00 € − ${eu(c)} = ${eu(pay - c)}` }, pay - c); }
      if (k === 1) { const P = pick([20, 30, 40, 50, 60, 80, 90, 100, 120, 150]), r = pick([10, 20, 25, 30, 50]), w = pick(['Eine Jacke', 'Ein Paar Schuhe', 'Ein Rucksack', 'Ein Kopfhörer']); return money({ prompt: `${w} kostet ${P} €. Im Sale gibt es ${r} % Rabatt. Wie hoch ist der neue Preis?`, tip: `${r} % von ${P} € = ${eu(P * r)}. ${P} € − ${eu(P * r)} = ${eu(P * (100 - r))}` }, P * (100 - r)); }
      if (k === 2) {
        const it = shuffle(WAREN).slice(0, ri(2, 3)).map(([nm, c]) => [ri(1, 4), nm, c]);
        const sum = it.reduce((s, [q, , c]) => s + q * c, 0);
        const txt = it.map(([q, nm, c]) => `${q} ${nm} zu ${q > 1 ? 'je ' : ''}${eu(c)}`).join(', ');
        return money({ prompt: 'Wie viel musst du an der Kasse bezahlen?', big: txt, long: true, tip: it.map(([q, , c]) => `${q} · ${eu(c)}`).join(' + ') + ` = ${eu(sum)}` }, sum);
      }
      if (k === 3) { const m = pick([999, 1299, 1499, 1999, 2499]), fee = pick([0, 2999, 3999, 4999]); return money({ prompt: `Ein Handyvertrag kostet ${eu(m)} im Monat und läuft 24 Monate.${fee ? ` Einmalig kommen ${eu(fee)} Anschlussgebühr dazu.` : ''} Wie viel kostet der Vertrag insgesamt?`, tip: `24 · ${eu(m)} = ${eu(24 * m)}${fee ? ` + ${eu(fee)} = ${eu(24 * m + fee)}` : ''}` }, 24 * m + fee); }
      const kg = 4 * ri(50, 300), g = pick([250, 500, 750]), price = (kg * g) / 1000, w = pick(['Kaffee', 'Käse', 'Wurst', 'Nüsse']);
      return money({ prompt: `Eine Packung ${w} mit ${g} g kostet ${eu(price)}. Wie viel kostet 1 kg?`, tip: `${eu(price)} : ${g} g · 1000 g = ${eu(kg)} pro kg` }, kg);
    }));
  }
  const hm = (m) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;
  function lohn() {
    return shuffle(ten((i) => {
      const k = i % 5;
      if (k === 0) { const l = pick([1250, 1300, 1350, 1400, 1500, 1600]), h = ri(3, 20); return money({ prompt: `Du jobbst ${h} Stunden für ${eu(l)} pro Stunde. Wie viel verdienst du?`, tip: `${h} · ${eu(l)} = ${eu(h * l)}` }, h * l); }
      if (k === 1) { const s = 60 * ri(6, 9) + pick([0, 30]), w = pick([6, 6.5, 7, 7.5, 8, 8.5]), p = pick([30, 60]), e = s + w * 60 + p; return num({ prompt: `Deine Schicht geht von ${hm(s)} bis ${hm(e)} Uhr. Davon sind ${p} Minuten Pause. Wie viele Stunden arbeitest du?`, unit: 'h', tip: `Von ${hm(s)} bis ${hm(e)} sind ${dz((e - s) / 60)} Stunden. Minus ${p} Minuten Pause = ${dz(w)} Stunden.` }, w); }
      if (k === 2) { const b = pick([1500, 1800, 2000, 2400, 2500, 3000]), a = pick([20, 25, 30]); return money({ prompt: `Dein Bruttolohn beträgt ${b} €. Davon gehen ${a} % für Steuern und Sozialversicherung ab. Wie hoch ist dein Nettolohn?`, tip: `${a} % von ${b} € = ${(b * a) / 100} €. ${b} € − ${(b * a) / 100} € = ${(b * (100 - a)) / 100} € netto.` }, b * (100 - a)); }
      if (k === 3) { const v = pick([850, 900, 950, 1000, 1050, 1100, 1150]); return money({ prompt: `Deine Ausbildungsvergütung beträgt ${v} € im Monat. Wie viel ist das in einem Jahr (12 Monate)?`, tip: `12 · ${v} € = ${gr(12 * v)} €` }, 12 * v * 100); }
      const d = ri(3, 6), x = pick([6.5, 7, 7.5, 8]); return num({ prompt: `Du arbeitest an ${d} Tagen je ${dz(x)} Stunden. Wie viele Stunden sind das in dieser Woche?`, unit: 'h', tip: `${d} · ${dz(x)} h = ${dz(d * x)} h` }, d * x);
    }));
  }
  const UN = [['km', 'm', 1000], ['m', 'cm', 100], ['cm', 'mm', 10], ['m', 'mm', 1000], ['t', 'kg', 1000], ['kg', 'g', 1000], ['h', 'min', 60], ['min', 's', 60], ['l', 'ml', 1000], ['m³', 'l', 1000]];
  function einheiten() {
    return ten((i) => {
      const [big, small, f] = pick(UN), down = i % 2 === 0, time = f === 60;
      const tenths = time ? 5 * ri(1, 40) : ri(1, 99) * (ri(0, 2) ? 10 : 1); // Wert in Zehnteln
      const v = tenths / 10;
      if (down) return num({ prompt: 'Rechne um!', big: `${dz(v)} ${big} = ? ${small}`, unit: small, tip: `1 ${big} = ${f} ${small}. ${dz(v)} · ${f} = ${dz((tenths * f) / 10)} ${small}` }, (tenths * f) / 10);
      const w = (tenths * f) / 10;
      return num({ prompt: 'Rechne um!', big: `${dz(w)} ${small} = ? ${big}`, unit: big, tip: `${f} ${small} = 1 ${big}. ${dz(w)} : ${f} = ${dz(v)} ${big}` }, v);
    });
  }
  function schaetzen() {
    return ten((i) => {
      if (i % 3 === 2) {
        const e = ri(2, 9) * 10, b0 = ri(2, 9) * 10, n = e * b0 + ri(-9, 9), b = b0 + ri(-1, 1);
        return choice({ prompt: `Überschlage: Ungefähr wie viel ist ${gr(n)} : ${b}?`, tip: `Runde: ${gr(e * b0)} : ${b0} = ${e}. Genau sind es etwa ${dz(Math.round((n / b) * 10) / 10)}.` },
          gr(e), [gr(e * 10), gr(e / 10), gr(e * 2)]);
      }
      const a0 = ri(2, 9) * 10 ** ri(1, 2), b0 = ri(2, 9) * 10, a = a0 + (a0 < 100 ? ri(-1, 1) : ri(-4, 4)), b = b0 + ri(-1, 1), e = a0 * b0;
      return choice({ prompt: `Überschlage: Ungefähr wie viel ist ${gr(a)} · ${b}?`, tip: `Runde: ${gr(a0)} · ${b0} = ${gr(e)}. Genau: ${gr(a * b)}.` }, gr(e), [gr(e * 10), gr(e / 10), gr(e * 2)]);
    });
  }
  function abschluss() {
    const ids = ['ma-k7-prozent', 'ma-k7-dreisatz', 'ma-k5-flaeche', 'ma-k6-volumen', 'ma-k7-gleichungen', 'ma-k7-statistik', 'ma-k9-pythagoras'];
    const T = H.topics();
    const qs = ids.map((id) => shuffle(T.find((t) => t.id === id).gen().filter((q) => q.t !== 'match'))[0]);
    return shuffle(qs.concat(shuffle(alltag()).slice(0, 1), shuffle(lohn()).slice(0, 1), shuffle(einheiten()).slice(0, 1)));
  }

  /* ---------------- Rechnen für Naturwissenschaften ---------------- */
  const many = (f) => (n) => Array.from({ length: n }, (_, i) => f(i + ri(0, 5)));
  const CALC = {
    druck: many((i) => {
      const k = i % 3;
      if (k === 0) { const p = ri(2, 50), A = ri(2, 20); return num({ prompt: `Eine Kiste drückt mit ${p * A} N auf eine Fläche von ${A} cm². Wie groß ist der Druck?`, unit: 'N/cm²', tip: `p = F : A = ${p * A} N : ${A} cm² = ${p} N/cm²` }, p); }
      if (k === 1) { const d = 10 * ri(1, 10); return num({ prompt: `Unter Wasser steigt der Druck alle 10 m um etwa 1 bar. Wie groß ist der zusätzliche Wasserdruck in ${d} m Tiefe?`, unit: 'bar', tip: `${d} m : 10 m = ${d / 10} bar (dazu kommt noch etwa 1 bar Luftdruck).` }, d / 10); }
      const V = ri(1, 20); return num({ prompt: `Ein Körper verdrängt ${V} Liter Wasser. Wie groß ist die Auftriebskraft? (1 Liter Wasser hat eine Gewichtskraft von etwa 10 N)`, unit: 'N', tip: `Archimedes: Auftrieb = Gewichtskraft des verdrängten Wassers = ${V} · 10 N = ${10 * V} N` }, 10 * V);
    }),
    strom: many((i) => {
      const k = i % 3;
      if (k === 0) { const P = pick([50, 100, 200, 500, 1000, 2000]), t = ri(2, 10); return num({ prompt: `Ein Gerät mit ${P} W läuft ${t} Stunden. Wie viele kWh verbraucht es?`, unit: 'kWh', tip: `${P} W · ${t} h = ${P * t} Wh = ${dz((P * t) / 1000)} kWh` }, (P * t) / 1000); }
      if (k === 1) { const E = ri(1, 20), c = pick([30, 35, 40]); return num({ prompt: `Ein Gerät verbraucht ${E} kWh. Eine kWh kostet ${c} Cent. Wie viel kostet das?`, unit: 'ct', tip: `${E} · ${c} ct = ${E * c} ct = ${eu(E * c)}` }, E * c); }
      const w = pick([1, 2, 5, 10]); return num({ prompt: `Ein Fernseher braucht im Standby ${w} W, und das 20 Stunden am Tag. Wie viele kWh sind das in 30 Tagen?`, unit: 'kWh', tip: `${w} W · 20 h · 30 = ${w * 600} Wh = ${dz((w * 600) / 1000)} kWh` }, (w * 600) / 1000);
    }),
  };

  const mk = (id, sec, title, flavor, icon, gen, kl, sf) => ({ id: 'ma-' + id, realm: 'ma', sec, title, flavor, icon, kl, sf, gen });
  return {
    CALC,
    TOPICS: [
      mk('gy-k8-baum', 'Daten & Zufall', 'Mehrstufige Zufallsversuche', 'Würfelturm der Gelehrten', 'cube', baum, [8, 9], ['gy', 'rs']),
      mk('gy-k9-strahlensatz', 'Geometrie', 'Strahlensätze & Ähnlichkeit', 'Vermessungsturm', 'stairs', strahlensatz, [9, 9], ['gy', 'rs']),
      mk('gy-k9-trigo', 'Geometrie', 'Sinus, Kosinus & Tangens', 'Sternwarte der Landvermesser', 'chart', trigo, [9, 9], ['gy']),
      mk('gy-k9-wachstum', 'Algebra', 'Exponentielles Wachstum', 'Alchemistenlabor', 'chart', wachstum, [9, 9], ['gy']),
      mk('hs-k5-einheiten', 'Praxis & Alltag', 'Einheiten umrechnen', 'Waage des Krämers', 'scales', einheiten, [5, 7], ['hs']),
      mk('hs-k5-schaetzen', 'Praxis & Alltag', 'Überschlagen & Schätzen', 'Marktstand', 'hash', schaetzen, [5, 7], ['hs']),
      mk('hs-k7-alltag', 'Praxis & Alltag', 'Geld im Alltag', 'Marktplatz von Ascheron', 'coins', alltag, [6, 9], ['hs', 'rs']),
      mk('hs-k8-lohn', 'Praxis & Alltag', 'Lohn & Arbeitszeit', 'Kontor der Zunft', 'clock', lohn, [8, 9], ['hs']),
      mk('hs-k9-abschluss', 'Praxis & Alltag', 'Prüfungstraining Abschluss', 'Prüfungshalle der Gilde', 'trophy', abschluss, [9, 9], ['hs']),
    ],
  };
};

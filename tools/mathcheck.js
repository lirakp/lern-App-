// Rechnet alle Mathe-Aufgaben unabhängig nach
global.window = {}; require('../web/math.js');
const sh = (a) => a.slice().sort(() => Math.random() - 0.5), rnd = (n) => Math.floor(Math.random() * n);
let bad = 0, checked = 0;
for (const cur of ["eur", "gold"]) {
const M = window.MATH({ cur: () => cur, choice: (b, c, w, f) => ({ t: 'choice', ...b, c, w, f }), shuffle: sh, rnd, pick: (a) => a[rnd(a.length)], uniq: (a) => a.filter((x, i) => a.indexOf(x) === i) });
const ex = (s) => s.replace(/ /g, '').replace(/·/g, '*').replace(/:/g, '/').replace(/−/g, '-').replace(/(\d),(\d)/g, '$1.$2').replace(/ €/g, '');

for (const t of M.TOPICS) for (let k = 0; k < 300; k++) for (const q of t.gen()) {
  if (q.t !== 'num') continue;
  let v = null;
  const b = q.big || '';
  if (q.column) { const c = q.column; v = c.op === '·' ? c.nums[0] * c.by : c.op === '+' ? c.nums.reduce((x, y) => x + y, 0) : c.nums[0] - c.nums[1]; }
  else if (/^[\d  ,€()+−·:]+=$/.test(b)) v = eval(ex(b.slice(0, -1)));
  else if (/^(\d+) \+ ___ = (\d+)$/.test(b)) { const m = b.match(/^(\d+) \+ ___ = (\d+)$/); v = m[2] - m[1]; }
  else if (/^(\d+) · ___ = (\d+)$/.test(b)) { const m = b.match(/^(\d+) · ___ = (\d+)$/); v = m[2] / m[1]; }
  else if (/^___ · (\d+) = (\d+)$/.test(b)) { const m = b.match(/^___ · (\d+) = (\d+)$/); v = m[2] / m[1]; }
  else if (/^(\d+) = (\d+) \+ ___$/.test(b)) { const m = b.match(/^(\d+) = (\d+) \+ ___$/); v = m[1] - m[2]; }
  else if (/^(\d+) : (\d+) = (\d+) R ___$/.test(b)) { const m = b.match(/^(\d+) : (\d+) = (\d+) R ___$/).map(Number); v = m[1] - m[2] * m[3]; }
  else if (/^(\d) Z  (\d) E$/.test(b)) { const m = b.match(/^(\d) Z  (\d) E$/).map(Number); v = 10 * m[1] + m[2]; }
  else if (/^(\d) H  (\d) Z  (\d) E$/.test(b)) { const m = b.match(/^(\d) H  (\d) Z  (\d) E$/).map(Number); v = 100 * m[1] + 10 * m[2] + m[3]; }
  else if (/^(\d+) (€|Gold) = ___ (ct|Silber)$/.test(b)) v = 100 * parseInt(b, 10);
  else if (/^(\d+) m (\d+) cm = ___ cm$/.test(b)) { const m = b.match(/^(\d+) m (\d+) cm/).map(Number); v = 100 * m[1] + m[2]; }
  else if (/^(\d+) m = ___ cm$/.test(b)) v = 100 * parseInt(b, 10);
  else if (q.svg && /aria-label="(\d+) Punkte"/.test(q.svg) && /Punkte sind es/.test(q.prompt)) v = +q.svg.match(/aria-label="(\d+) Punkte"/)[1];
  else if (q.svg && /aria-label="(\d+) Zehner und (\d+) Einer"/.test(q.svg)) { const m = q.svg.match(/aria-label="(\d+) Zehner und (\d+) Einer"/).map(Number); v = 10 * m[1] + m[2]; }
  else if (q.svg && /aria-label="Geld: ([\d, ]+)"/.test(q.svg) && /zusammen|Geld ist das/.test(q.prompt)) v = q.svg.match(/aria-label="Geld: ([\d, ]+)"/)[1].split(', ').reduce((x, y) => x + +y, 0);
  if (v === null) continue;
  checked++;
  if (Math.abs(v - q.ans) > 1e-6) { bad++; if (bad < 8) console.log('MISMATCH', t.id, b || JSON.stringify(q.column), q.ans, v); }
}
}
console.log('nachgerechnet:', checked, 'Fehler:', bad);

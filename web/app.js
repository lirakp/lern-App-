/* Lernabenteuer Ascheron – App-Logik */
(function () {
  'use strict';
  const DE = window.DE, EN = window.EN, SK = window.SK, LOW = window.LOW;

  /* ---------- Hilfen ---------- */
  const rnd = (n) => Math.floor(Math.random() * n);
  const ri = (a, b) => a + rnd(b - a + 1);
  const pick = (a) => a[rnd(a.length)];
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const uniq = (a) => a.filter((x, i) => a.indexOf(x) === i);
  const today = () => { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
  const yesterday = () => { const d = new Date(Date.now() - 864e5); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
  const circ = (cx, cy, r) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;

  /* ---------- Icons (Linien) ---------- */
  const IC = {
    home: 'M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10',
    book: 'M4 19V5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0 0 4h14M8 7h8',
    chest: 'M3 11h18v9H3zM3 11a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5M10 14h4v3h-4z',
    shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z',
    speaker: 'M4 9h4l5-4v14l-5-4H4zM16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12',
    x: 'M6 6l12 12M18 6L6 18',
    check: 'M5 12.5l4.5 4.5L19 7',
    back: 'M15 5l-7 7 7 7',
    chev: 'M9 5l7 7-7 7',
    flame: 'M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z',
    star: 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z',
    tower: 'M6 21V9h12v12M6 9V4h2.5v2h2V4h3v2h2V4H18v5M10 21v-4a2 2 0 0 1 4 0v4M4 21h16',
    ship: 'M3 16h18l-2.5 4h-13zM12 3v13M12 4l6 9h-6M11 6l-5 7h5',
    rune: 'M8 3v18M8 8l8-5M8 13l8 5',
    gate: 'M4 21V9a8 8 0 0 1 16 0v12M8 21v-9M12 21v-9M16 21v-9M2 21h20',
    copies: 'M8 8h12v12H8zM4 16V4h12',
    hourglass: 'M7 3h10M7 21h10M8 3c0 5 8 6 8 9s-8 4-8 9M16 3c0 5-8 6-8 9s8 4 8 9',
    quill: 'M20 4c-8 0-13 6-14 14l-2 2M6 18c5-1 9-4 10-9M10 14h5',
    scales: 'M12 4v16M5 7h14M5 7l-3 6a3 3 0 0 0 6 0zM19 7l-3 6a3 3 0 0 0 6 0zM8 20h8',
    aa: 'M3 19l4.5-13L12 19M4.6 15h5.8M15 19v-5.5M15 16a3 3 0 1 0 6 0 3 3 0 0 0-6 0',
    puzzle: 'M4 8h4a2 2 0 1 1 4 0h4v4a2 2 0 1 1 0 4v4H4z',
    stairs: 'M3 20h5v-5h5v-5h5V5h3',
    tree: 'M12 21v-9M12 12L6 7M12 12l6-5M12 12V3M4 21h16',
    abc: 'M3 17l3-10 3 10M4 14h4M12 7h3.5a2.5 2.5 0 0 1 0 5H12zM12 12h4a2.5 2.5 0 0 1 0 5h-4zM21 9a3 3 0 1 0 0 6',
    eye: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z' + circ(12, 12, 3),
    palette: 'M12 3a9 9 0 1 0 0 18c1.5 0 2-1 2-2s-1-1.5-1-2.5S14 15 15 15h2a4 4 0 0 0 4-4c0-4.5-4-8-9-8z' + circ(8, 10, 1) + circ(12, 7, 1) + circ(16, 10, 1),
    hash: 'M5 9h14M5 15h14M10 4L8 20M16 4l-2 16',
    paw: 'M12 13c-3 0-5 3-5 5 0 1.5 1.5 2 2.5 2s1.5-.5 2.5-.5 1.5.5 2.5.5 2.5-.5 2.5-2c0-2-2-5-5-5z' + circ(5.5, 10, 1.7) + circ(9.5, 6, 1.7) + circ(14.5, 6, 1.7) + circ(18.5, 10, 1.7),
    people: circ(9, 7, 3) + 'M3 20c0-4 3-6 6-6s6 2 6 6' + circ(17, 8, 2.5) + 'M16 14c3 0 5 2 5 5',
    body: circ(12, 4.5, 2.5) + 'M12 8v7M12 15l-4 6M12 15l4 6M5 11h14',
    apple: 'M12 7c-2-2-7-1.5-7 4 0 4 3 9 5 9 1 0 1.5-.5 2-.5s1 .5 2 .5c2 0 5-5 5-9 0-5.5-5-6-7-4zM12 7c0-2 1-3.5 3-4',
    pencil: 'M4 20l1-5L16 4l4 4L9 19zM14 6l4 4',
    shirt: 'M8 3L3 6l2 5 3-1v11h8V10l3 1 2-5-5-3c0 2-2 3-4 3S8 5 8 3z',
    calendar: 'M4 6h16v14H4zM4 10h16M8 3v5M16 3v5',
    cloud: 'M7 18h10a4 4 0 0 0 .5-8 6 6 0 0 0-11.5 1.5A3.5 3.5 0 0 0 7 18z',
    chat: 'M4 5h16v11H9l-5 4z',
    clock: circ(12, 12, 9) + 'M12 7v5l3 2',
    chart: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
    jester: 'M5 18c0-5-1-8-1-12 3 1 6 4 8 7 2-3 5-6 8-7 0 4-1 7-1 12zM4 18h16' + circ(4, 4.5, 1.5) + circ(20, 4.5, 1.5),
    redo: 'M20 12a8 8 0 1 1-2.3-5.6M20 4v5h-5',
    lock: 'M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3',
    anvil: 'M3 8h13a5 5 0 0 0 5-3v6H17l-2 4h2v3H7v-3h2l-2-4H3z',
    sparkle: 'M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6',
    trophy: 'M8 4h8v5a4 4 0 0 1-8 0zM8 6H4a4 4 0 0 0 4 4M16 6h4a4 4 0 0 1-4 4M12 13v4M8 21h8M9 17h6',
    plusminus: 'M7 4v8M3 8h8M14 17h7M5 20L19 4',
    scroll: 'M6 4h11a2 2 0 0 1 2 2v12a2 2 0 0 0 2 2H8a2 2 0 0 1-2-2zM6 4a2 2 0 0 0-2 2v2h2M10 9h6M10 13h6',
    times: 'M6 6l12 12M18 6L6 18',
    coins: circ(9, 9, 6) + circ(15, 15, 6) + 'M9 7v4',
    cube: 'M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 12l8-4.5M12 12v9M12 12L4 7.5',
    gridsq: 'M4 4h16v16H4zM4 9.3h16M4 14.6h16M9.3 4v16M14.6 4v16',
    backspace: 'M9 5h11v14H9l-6-7zM12 9l5 6M17 9l-5 6',
    leaf: 'M5 19C5 10 10 4 20 4c0 10-6 15-15 15zM5 19l9-9',
    snow: 'M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5',
    bug: 'M8 8a4 4 0 0 1 8 0zM7 9h10v5a5 5 0 0 1-10 0zM12 9v10M3 11h4M17 11h4M3 17l4-2M21 17l-4-2M9 4L7.5 2M15 4l1.5-2',
    magnet: 'M5 3h4v9a3 3 0 0 0 6 0V3h4v9a7 7 0 0 1-14 0zM5 7h4M15 7h4',
    drop: 'M12 3c3 4.5 6 8 6 11.5a6 6 0 0 1-12 0C6 11 9 7.5 12 3z',
    sun: circ(12, 12, 4) + 'M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8',
    bolt: 'M13 2L4 14h7l-2 8 9-12h-7z',
    wind: 'M3 8h11a3 3 0 1 0-3-3M3 12h16a3 3 0 1 1-3 3M3 16h7',
    moon: 'M15 3a9 9 0 1 0 6.5 14.5A7.5 7.5 0 0 1 15 3z',
    flask: 'M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3M7 15h10',
    school: 'M3 10l9-6 9 6-9 6zM7 12.5V17c3 2 7 2 10 0v-4.5M21 10v6',
    globe: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M3 12h18M12 3c-3 3-3 15 0 18M12 3c3 3 3 15 0 18',
    map: 'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15',
    column: 'M3 21h18M5 18h14M6 18V8M10 18V8M14 18V8M18 18V8M3 8h18L12 3z',
  };
  const icon = (n, cls) => `<svg ${cls ? `class="${cls}"` : ''} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${IC[n]}"/></svg>`;
  const starIcon = (on, cls) => `<svg class="${on ? 'on' : 'off'} ${cls || ''}" viewBox="0 0 24 24" aria-hidden="true"><path d="${IC.star}" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>`;

  /* ---------- Wappen ---------- */
  const EMBLEMS = {
    stern: { name: 'Stern', price: 0, d: IC.star },
    mond: { name: 'Mond', price: 200, d: 'M15 3a9 9 0 1 0 6.5 14.5A7.5 7.5 0 0 1 15 3z' },
    eule: { name: 'Eule', price: 150, d: 'M5 4l3.5 3h7L19 4v10a7 7 0 0 1-14 0z', d2: circ(9.3, 11, 2) + circ(14.7, 11, 2) + 'M11 14.5l1 2 1-2z' },
    baum: { name: 'Baum', price: 250, d: 'M12 2l6 8h-3l5 6h-7v5h-2v-5H4l5-6H6z' },
    krone: { name: 'Krone', price: 300, d: 'M3 17l1-10 5 5 3-7 3 7 5-5 1 10zM3 19h18v2H3z' },
    buch: { name: 'Zauberbuch', price: 350, d: 'M2 5c3-1 7-1 10 1 3-2 7-2 10-1v14c-3-1-7-1-10 1-3-2-7-2-10-1z', d2: 'M11.4 6.5h1.2v13h-1.2z' },
    feder: { name: 'Feder', price: 400, d: 'M20 3c-7 0-13 5-14 13l-3 5h1.6l2.4-4c7-1 12-6 13-14z' },
    schluessel: { name: 'Schlüssel', price: 500, d: circ(7, 9, 5) + 'M11 8h10v3h-2v3h-2v-3h-2v2h-2v-2h-2z', d2: circ(7, 9, 2) },
    flamme: { name: 'Flamme', price: 700, d: 'M12 2c1.5 4 7 6.5 7 12.5a7 7 0 0 1-14 0c0-3 1.5-5 3-6.5 0 2.5 1.5 4 3 4 0-4-1.5-6.5 1-10z' },
    fluegel: { name: 'Drachenflügel', price: 1000, d: 'M3 21C4 12 9 5 19 3c-2 3-2 5-1 6 1-1 3-1 4-1-1 2-2 4-4 5 1 0 2 1 2 2-2 0-4 1-5 2-1-1-2-1-3 0 0 2-1 3-2 4z' },
    blatt: { name: 'Blatt', price: 150, d: 'M4 20C4 9 10 3 21 3c0 11-6 17-17 17z', d2: 'M5 18.3L16 7.3l.7.7-11 11z' },
    pilz: { name: 'Pilz', price: 200, d: 'M2 12a10 8 0 0 1 20 0zM9 12h6l1 9H8z', d2: circ(7.5, 8.5, 1.4) + circ(13, 6, 1.3) + circ(17, 9.5, 1.1) },
    fisch: { name: 'Fisch', price: 350, d: 'M2 12c3-5 8-7 13-5l7-4-2 9 2 9-7-4c-5 2-10 0-13-5z', d2: circ(7, 11, 1.3) },
    pfote: { name: 'Pfote', price: 400, d: circ(12, 16, 4.5) + circ(4.8, 10.5, 2.2) + circ(9.3, 5.8, 2.2) + circ(14.7, 5.8, 2.2) + circ(19.2, 10.5, 2.2) },
    turm: { name: 'Turm', price: 450, d: 'M6 22V9H5V3h2.5v2h2V3h5v2h2V3H19v6h-1v13h-4v-4a2 2 0 0 0-4 0v4z' },
    blitz: { name: 'Blitz', price: 550, d: 'M13 2L4 14h7l-2 8 9-12h-7z' },
    schiff: { name: 'Schiff', price: 600, d: 'M3 15h18l-3 6H6zM11 2v12H5zM13 4l6 10h-6z' },
    note: { name: 'Bardenlied', price: 650, d: circ(6, 18, 3.2) + circ(17, 15.5, 3.2) + 'M8 4.5l12-3.5v14.5h-2V4.1L10 6.6V18H8z' },
    sanduhr: { name: 'Sanduhr', price: 800, d: 'M5 2h14v2h-1c0 4-3 6-4.5 8 1.5 2 4.5 4 4.5 8h1v2H5v-2h1c0-4 3-6 4.5-8C9 10 6 8 6 4H5z' },
    // Trophäen: nur durch Leistung
    narrenkappe: { name: 'Narrenkappe', award: true, d: 'M3 18c1-5 0-9-1-13 4 1 7 4 10 8 3-4 6-7 10-8-1 4-2 8-1 13zM3 19h18v2.5H3z' + circ(2.5, 3.8, 2) + circ(21.5, 3.8, 2) },
    schmetterling: { name: 'Schmetterling', award: true, d: 'M12 8c-1-3-4-6-7-6-2 0-3 2-3 4 0 3 2 6 6 6-3 1-5 3-5 5s2 3 3 3c3 0 5-3 6-6 1 3 3 6 6 6 1 0 3-1 3-3s-2-4-5-5c4 0 6-3 6-6 0-2-1-4-3-4-3 0-6 3-7 6z', d2: 'M11.4 7h1.2v12h-1.2z' },
    eichel: { name: 'Eichel', award: true, d: 'M5 9a7 5 0 0 1 14 0zM6 10.5h12c0 6-3 10.5-6 11.5-3-1-6-5.5-6-11.5zM11.2 1h1.6v4h-1.6z' },
    anker: { name: 'Anker', award: true, d: circ(12, 4.5, 2.5) + 'M11 7h2v12c2.7-.4 4.8-2 5.6-4.4l-2.1.5 3-4.1 1.9 4.6-1.6-.6C18.6 18.6 15.6 21.5 12 21.5S5.4 18.6 4.2 15l-1.6.6 1.9-4.6 3 4.1-2.1-.5c.8 2.4 2.9 4 5.6 4.4zM8 9h8v2H8z', d2: circ(12, 4.5, 1) },
    zahnrad: { name: 'Zahnrad', award: true, d: circ(12, 12, 7) + 'M10.5 1h3v4h-3zM10.5 19h3v4h-3zM1 10.5h4v3H1zM19 10.5h4v3h-4zM3.5 5.6l2.1-2.1 2.8 2.8-2.1 2.1zM15.6 17.7l2.1-2.1 2.8 2.8-2.1 2.1zM18.4 3.5l2.1 2.1-2.8 2.8-2.1-2.1zM5.6 20.5l-2.1-2.1 2.8-2.8 2.1 2.1z', d2: circ(12, 12, 3) },
    kompass: { name: 'Kompass', award: true, d: circ(12, 12, 10.5), d2: circ(12, 12, 8.5), d3: 'M12 4.5l2.5 7.5h-5zM12 19.5L9.5 12h5z' },
    herz: { name: 'Herz', award: true, d: 'M12 21C5 15.5 2 12 2 8a5 5 0 0 1 10-1 5 5 0 0 1 10 1c0 4-3 7.5-10 13z' },
    sonne: { name: 'Sonne', award: true, d: circ(12, 12, 4.8) + 'M12 .5l1.6 4h-3.2zM12 23.5l-1.6-4h3.2zM.5 12l4-1.6v3.2zM23.5 12l-4 1.6v-3.2zM3.9 3.9l4 1.8-2.2 2.2zM20.1 20.1l-4-1.8 2.2-2.2zM20.1 3.9l-1.8 4-2.2-2.2zM3.9 20.1l1.8-4 2.2 2.2z' },
    kristall: { name: 'Kristall', award: true, d: 'M7 3h10l4.5 6L12 22 2.5 9z', d2: 'M3.5 8.6h17v1.2h-17zM11.4 9.8h1.2l-.6 10z' },
    lupe: { name: 'Lupe', award: true, d: circ(10, 10, 7.5) + 'M15 13.5l7 7-2.2 2.2-7-7z', d2: circ(10, 10, 5) },
    siegel: { name: 'Siegel', award: true, d: circ(12, 10, 8) + 'M8 16.5l-2.5 6.5 3-1.5 2 2.5 1-6zM16 16.5l2.5 6.5-3-1.5-2 2.5-1-6z', d2: circ(12, 10, 5.6), d3: 'M12 6.2l1.2 2.5 2.7.4-2 1.9.5 2.7-2.4-1.3-2.4 1.3.5-2.7-2-1.9 2.7-.4z' },
    banner: { name: 'Banner', award: true, d: 'M4 1.5h2.2v21H4zM6.2 2.5H20l-3.5 5 3.5 5H6.2z', d2: circ(12.5, 7.5, 2) },
    globus: { name: 'Globus', award: true, d: circ(12, 10, 7.5) + 'M11.2 17.5h1.6v3h-1.6zM7 21h10v1.8H7z', d2: 'M5 9.4h14v1.2H5zM11.4 2.5h1.2v15h-1.2z', d3: 'M8 6c2 1 3 3 2 5s-2 3-1 5M15 4c-1 2 1 3 2 5' },
    gelehrtenhut: { name: 'Gelehrtenhut', award: true, d: 'M12 3l11 5-11 5L1 8zM5.5 10.5v5c3 3 10 3 13 0v-5L12 13.5zM21 9v7h-1.4V9.6z' + circ(20.3, 17, 1.4) },
    zeugnis: { name: 'Zeugnisrolle', award: true, d: 'M3 1.5h18v3.2H3zM3 16.8h18v3.2H3zM5 4.7h14v12.1H5zM14.4 20h1.5l-.9 3.5-1.5-1zM16.6 20h1.5l1 2.6-1.5.9z', d2: 'M8 7.2h8v1.3H8zM8 9.9h8v1.3H8zM8 12.6h4.4v1.3H8z' + circ(16, 15.6, 3), d3: circ(16, 15.6, 1.9) },
    drachenei: { name: 'Drachenei', award: true, d: 'M12 1.5c4 0 7.5 7.5 7.5 13a7.5 7.5 0 0 1-15 0c0-5.5 3.5-13 7.5-13z', d2: 'M7 12l2.5-2 2.5 2 2.5-2 2.5 2v1.4l-2.5-2-2.5 2-2.5-2L7 13.4z' + circ(9, 17, 1.2) + circ(15, 17.5, 1) },
  };
  const COLORS = {
    burgund: { name: 'Burgund', price: 0, c: '#6e1f24' },
    smaragd: { name: 'Smaragd', price: 0, c: '#1f5a3a' },
    saphir: { name: 'Saphir', price: 0, c: '#1e3f73' },
    nacht: { name: 'Nachtblau', price: 150, c: '#1b1b38' },
    purpur: { name: 'Purpur', price: 250, c: '#4b1f5e' },
    tuerkis: { name: 'Türkis', price: 300, c: '#1d5c63' },
    rose: { name: 'Rosenrot', price: 350, c: '#7d2e4e' },
    kupfer: { name: 'Kupfer', price: 450, c: '#7a3f1d' },
    gold: { name: 'Gold', price: 800, c: '#b38a32' },
  };
  function crest(emb, col, cls) {
    const e = EMBLEMS[emb] || EMBLEMS.stern, c = COLORS[col] || COLORS.burgund;
    const fg = col === 'gold' ? '#2a1d10' : '#e3c47e', inner = col === 'gold' ? '#e8cf8d' : c.c;
    return `<svg class="${cls || 'crest'}" viewBox="0 0 100 116" aria-hidden="true">
      <path d="M50 3 L94 17 V57 C94 88 73 106 50 114 C27 106 6 88 6 57 V17 Z" fill="#1a130d" stroke="#c9a55c" stroke-width="3"/>
      <path d="M50 11 L86 23 V57 C86 83 69 98 50 105 C31 98 14 83 14 57 V23 Z" fill="${inner}" stroke="#7a6234" stroke-width="1.5"/>
      <g transform="translate(26 30) scale(2)"><path d="${e.d}" fill="${fg}"/>${e.d2 ? `<path d="${e.d2}" fill="${inner}"/>` : ''}${e.d3 ? `<path d="${e.d3}" fill="${fg}"/>` : ''}</g>
    </svg>`;
  }

  /* ---------- Spielstand ---------- */
  const KEY = 'ascheron-lernabenteuer-v1';
  const RANKS = [
    { r: 'D', t: 'Frischling', xp: 0 }, { r: 'C', t: 'Lehrling', xp: 300 }, { r: 'B', t: 'Wegfinder', xp: 900 },
    { r: 'A', t: 'Runenmeister', xp: 2000 }, { r: 'S', t: 'Held von Ascheron', xp: 3500 }, { r: 'SS', t: 'Legende', xp: 6000 },
  ];
  const fresh = () => ({
    v: 1, name: '', emblem: 'stern', color: 'burgund', owned: ['stern', 'burgund', 'smaragd', 'saphir'],
    xp: 0, silver: 0, stars: {}, plays: {}, tstats: {}, correct: 0, wrong: 0, mistakes: [], words: {},
    daily: '', streak: { last: '', n: 0 }, best: 0, fixed: 0, cur: 'eur', kl: 4, sf: 'rs', sound: true, voice: true, boss: {}, exams: {},
  });
  // Bis zu 4 Abenteurer, jeder mit eigenem Spielstand unter KEY-<id>
  const PKEY = 'ascheron-abenteurer-v1', MAXP = 4;
  const ls = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* voll */ } },
    del(k) { try { localStorage.removeItem(k); } catch (e) { /* */ } },
  };
  let P = null;
  try { P = JSON.parse(ls.get(PKEY) || 'null'); } catch (e) { P = null; }
  if (!P || !Array.isArray(P.ids)) {
    P = { active: null, ids: [] };
    const old = ls.get(KEY); // Spielstand aus Version 1.0/1.1 übernehmen
    try { const o = JSON.parse(old || 'null'); if (o && o.name) { P.ids = ['p1']; P.active = 'p1'; ls.set(KEY + '-p1', old); } } catch (e) { /* */ }
    ls.set(PKEY, JSON.stringify(P));
  }
  const loadProfile = (id) => { try { return Object.assign(fresh(), JSON.parse(ls.get(KEY + '-' + id) || '{}')); } catch (e) { return fresh(); } };
  let S = P.active && P.ids.includes(P.active) ? loadProfile(P.active) : fresh();
  const save = () => { if (P.active) ls.set(KEY + '-' + P.active, JSON.stringify(S)); };
  const saveP = () => ls.set(PKEY, JSON.stringify(P));
  const rankOf = (xp) => { let i = 0; RANKS.forEach((r, k) => { if (xp >= r.xp) i = k; }); return i; };
  const full = (realm) => Object.keys(S.stars).filter((id) => id.startsWith(realm + '-') && S.stars[id] >= 3).length;
  const AWARDS = {
    narrenkappe: { need: '3 Tage in Folge die Tagesquest schaffen', prog: () => [S.best || 0, 3] },
    schmetterling: { need: '7 Tage in Folge die Tagesquest schaffen', prog: () => [S.best || 0, 7] },
    eichel: { need: '5 Deutsch-Themen mit 3 Sternen', prog: () => [full('de'), 5] },
    anker: { need: '5 Englisch-Themen mit 3 Sternen', prog: () => [full('en'), 5] },
    zahnrad: { need: '5 Mathe-Themen mit 3 Sternen', prog: () => [full('ma'), 5] },
    lupe: { need: '5 Sachkunde-Themen mit 3 Sternen', prog: () => [full('sk'), 5] },
    globus: { need: '5 Erdkunde-&-Geschichte-Themen mit 3 Sternen', prog: () => [full('gw'), 5] },
    zeugnis: { need: 'Eine Abschlussprüfung bestehen (Deutsch, Mathe und Englisch, Durchschnitt 4,0 oder besser)', prog: () => [EXAMS.LIST.some((e) => examPassed(e.id)) ? 1 : 0, 1] },
    gelehrtenhut: { need: '15 Themen aus Klasse 5–10 mit 3 Sternen', prog: () => [TOPICS.filter((t) => t.kl[0] >= 5 && (S.stars[t.id] || 0) >= 3).length, 15] },
    kompass: { need: 'Alle 8 englischen Geschichten lesen (je 1 Stern)', prog: () => [Object.keys(S.stars).filter((id) => id.startsWith('en-read-') && S.stars[id] >= 1).length, 8] },
    herz: { need: '10 Aufgaben in der Fehler-Schmiede reparieren', prog: () => [S.fixed || 0, 10] },
    sonne: { need: '300 richtige Antworten', prog: () => [S.correct, 300] },
    kristall: { need: 'Rang B erreichen (900 EP)', prog: () => [S.xp, 900] },
    drachenei: { need: 'Rang A erreichen (2000 EP)', prog: () => [S.xp, 2000] },
    siegel: { need: 'Eine Bossprüfung aus einem Lernpaket bestehen', prog: () => [Object.keys(S.boss || {}).length, 1] },
    banner: { need: '5 Bossprüfungen aus Lernpaketen bestehen', prog: () => [Object.keys(S.boss || {}).length, 5] },
  };
  function checkAwards() {
    const got = [];
    Object.keys(AWARDS).forEach((k) => { const [c, m] = AWARDS[k].prog(); if (c >= m && !S.owned.includes(k)) { S.owned.push(k); got.push(k); } });
    if (got.length) save();
    return got;
  }
  const money = (s) => { const g = Math.floor(s / 100), r = s % 100; return { g, s: r }; };
  const priceHtml = (p) => { if (!p) return '<span>gratis</span>'; const m = money(p); return (m.g ? `<span class="coin g"></span>${m.g}` : '') + (m.s ? ` <span class="coin s"></span>${m.s}` : ''); };

  /* ---------- Ton & Stimme ---------- */
  let AC = null;
  function tone(seq) {
    if (!S.sound) return;
    try {
      AC = AC || new (window.AudioContext || window.webkitAudioContext)();
      let t = AC.currentTime;
      seq.forEach(([f, d, type]) => {
        const o = AC.createOscillator(), g = AC.createGain();
        o.type = type || 'triangle'; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.18, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
        o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + d + 0.02); t += d * 0.8;
      });
    } catch (e) { /* kein Ton */ }
  }
  const sfx = {
    ok: () => tone([[660, 0.12], [880, 0.18]]),
    bad: () => tone([[220, 0.2, 'sawtooth'], [180, 0.25, 'sawtooth']]),
    tap: () => tone([[520, 0.05]]),
    win: () => tone([[523, 0.14], [659, 0.14], [784, 0.14], [1047, 0.35]]),
    coin: () => tone([[988, 0.08], [1319, 0.2]]),
  };
  const buzz = (ms) => { try { if (S.sound && navigator.vibrate) navigator.vibrate(ms); } catch (e) { /* */ } };
  function speak(text, lang) {
    if (!S.voice || !text) return;
    lang = lang || 'en-GB';
    try {
      if (window.AndroidTTS && window.AndroidTTS.speak) { window.AndroidTTS.speak(text, lang); return; }
      if (window.speechSynthesis) {
        speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text); u.lang = lang; u.rate = 0.85;
        const vs = speechSynthesis.getVoices().filter((v) => v.lang && v.lang.replace('_', '-').toLowerCase().startsWith(lang.slice(0, 2)));
        const best = vs.find((v) => v.lang.replace('_', '-') === lang) || vs[0];
        if (best) u.voice = best;
        speechSynthesis.speak(u);
      }
    } catch (e) { /* keine Stimme */ }
  }

  /* ---------- Fragen bauen ---------- */
  function choice(base, correct, wrongs, fixed) {
    const all = fixed ? fixed.slice() : shuffle(uniq([correct].concat(wrongs.filter((w) => w !== correct))).slice(0, 4));
    const opts = all.map((l) => (typeof l === 'object' ? l : { l }));
    const a = opts.findIndex((o) => (o.key || o.l) === (typeof correct === 'object' ? (correct.key || correct.l) : correct));
    return Object.assign({ t: 'choice' }, base, { opts, a });
  }
  const others = (list, item, k, f) => shuffle(list.filter((x) => x !== item)).slice(0, k).map(f);

  // Englisch-Wortschatz
  function vocab(name) {
    const list = EN.V[name];
    const items = shuffle(list);
    const plan = shuffle(['en2de', 'en2de', 'en2de', 'de2en', 'de2en', 'listen', 'listen', 'tiles', 'tiles']);
    const qs = items.slice(0, 9).map((it, i) => vocabQ(list, it, plan[i], name));
    const mi = shuffle(items.slice(9).length >= 4 ? items.slice(9) : items).slice(0, 4);
    qs.splice(4, 0, { t: 'match', prompt: 'Finde die Paare!', pairs: mi.map((x) => [x[0], x[1]]), learn: mi.map((x) => x[0]), tip: mi.map((x) => `${x[0]} = ${x[1]}`).join(' · ') });
    return qs;
  }
  function vocabQ(list, it, type, name) {
    const [en, de, hex] = it;
    const tip = `${en} = ${de}`;
    const learn = en;
    if (name === 'colours') {
      if (type === 'en2de' || type === 'de2en') return choice({ prompt: 'Welche Farbe ist das? Auf Englisch!', swatch: hex, say: en, tip, learn }, en, others(list, it, 3, (x) => x[0]));
      if (type === 'listen') {
        const ws = others(list, it, 3, (x) => x);
        const opts = shuffle([it].concat(ws)).map((x) => ({ l: x[1], s: x[2], key: x[0] }));
        return choice({ prompt: 'Hör zu! Tippe auf die Farbe.', listen: true, say: en, tip, learn }, { key: en }, [], opts);
      }
    }
    if (type === 'tiles' && /^[A-Za-z]{2,9}$/.test(en)) return { t: 'tiles', prompt: 'Schreibe das Wort auf Englisch!', big: de, target: en, say: en, tip, learn };
    if (type === 'de2en') return choice({ prompt: 'Wie heißt das auf Englisch?', big: de, tip, learn, sayAfter: en }, en, others(list, it, 3, (x) => x[0]));
    if (type === 'listen') return choice({ prompt: 'Hör genau hin! Welches Wort hörst du?', listen: true, say: en, tip, learn }, en, others(list, it, 3, (x) => x[0]));
    return choice({ prompt: 'Was heißt das auf Deutsch?', big: en, say: en, auto: true, tip, learn }, de, others(list, it, 3, (x) => x[1]));
  }
  function numbers() {
    const qs = [];
    const used = new Set();
    const near = (n) => uniq([n + 1, n - 1, n + 10, n - 10, Number(String(n).split('').reverse().join('')), n + 2]).filter((x) => x >= 0 && x <= 100 && x !== n);
    for (let i = 0; i < 10; i++) {
      let n; do { n = i < 3 ? rnd(21) : rnd(101); } while (used.has(n)); used.add(n);
      const w = EN.numWord(n), wr = shuffle(near(n)).slice(0, 3);
      const tip = `${n} = ${w}`;
      const type = ['d2w', 'w2d', 'listen', 'd2w', 'listen', 'w2d', 'tiles', 'd2w', 'listen', 'w2d'][i];
      if (type === 'tiles' && /^[a-z]+$/.test(w)) qs.push({ t: 'tiles', prompt: 'Schreibe die Zahl auf Englisch!', big: String(n), target: w, say: w, tip });
      else if (type === 'd2w' || type === 'tiles') qs.push(choice({ prompt: 'Wie heißt die Zahl auf Englisch?', big: String(n), sayAfter: w, tip }, w, wr.map(EN.numWord)));
      else if (type === 'w2d') qs.push(choice({ prompt: 'Welche Zahl ist das?', big: w, say: w, tip }, String(n), wr.map(String)));
      else qs.push(choice({ prompt: 'Hör zu! Welche Zahl hörst du?', listen: true, say: w, tip }, String(n), wr.map(String)));
    }
    return qs;
  }
  function timeWords() {
    const days = EN.V.time.slice(0, 7), months = EN.V.time.slice(7, 19);
    const qs = vocab('time').slice(0, 7);
    for (let i = 0; i < 3; i++) {
      const useDays = i !== 1, arr = useDays ? days : months, k = rnd(arr.length);
      const after = rnd(2) === 0;
      const target = arr[(k + (after ? 1 : arr.length - 1)) % arr.length];
      qs.push(choice({ prompt: after ? `Was kommt nach „${arr[k][0]}“?` : `Was kommt vor „${arr[k][0]}“?`, big: arr[k][0], say: arr[k][0], tip: `${arr[k][0]} → ${target[0]} (${target[1]})`, learn: target[0] },
        target[0], shuffle(arr.filter((x) => x !== target && x !== arr[k])).slice(0, 3).map((x) => x[0])));
    }
    return shuffle(qs);
  }
  function clocks() {
    const qs = [];
    for (let i = 0; i < 10; i++) {
      const h = 1 + rnd(12), m = pick([0, 0, 30, 30, 15, 45]);
      const txt = EN.clockText(h, m);
      const wr = uniq([EN.clockText(h, m === 0 ? 30 : 0), EN.clockText(h % 12 + 1, m), EN.clockText(h, m === 15 ? 45 : 15), EN.clockText(h === 1 ? 12 : h - 1, m)]).filter((x) => x !== txt);
      const tip = "o'clock = volle Stunde · half past = halb (nach) · quarter past = Viertel nach · quarter to = Viertel vor";
      if (i % 3 === 2) {
        const alts = uniq([[h % 12 + 1, m], [h, m === 0 ? 30 : 0], [h, m === 15 ? 45 : 15]].map((x) => x.join(':'))).filter((x) => x !== h + ':' + m).slice(0, 3).map((x) => x.split(':').map(Number));
        const opts = shuffle([[h, m]].concat(alts)).map((c) => ({ c, key: c.join(':'), l: EN.clockText(c[0], c[1]) }));
        qs.push(choice({ prompt: 'Hör zu! Welche Uhr passt?', listen: true, say: txt, tip }, { key: h + ':' + m }, [], opts));
      } else {
        qs.push(choice({ prompt: 'Wie spät ist es? (What time is it?)', clock: [h, m], sayAfter: txt, tip }, txt, wr));
      }
    }
    return qs;
  }
  function phrases() {
    const items = shuffle(EN.PHRASES).slice(0, 10);
    return items.map((it, i) => {
      const tip = `${it[0]} = ${it[1]}`;
      const wrongDe = others(EN.PHRASES, it, 3, (x) => x[1]), wrongEn = others(EN.PHRASES, it, 3, (x) => x[0]);
      if (i % 3 === 0) return choice({ prompt: 'Was bedeutet dieser Satz?', big: it[0], long: true, say: it[0], auto: true, tip, left: true }, it[1], wrongDe);
      if (i % 3 === 1) return choice({ prompt: 'Wie sagt man das auf Englisch?', big: it[1], long: true, sayAfter: it[0], tip, left: true }, it[0], wrongEn);
      return choice({ prompt: 'Hör zu! Welchen Satz hörst du?', listen: true, say: it[0], tip, left: true }, it[0], wrongEn);
    });
  }
  function grammar() {
    return shuffle(EN.GRAMMAR).slice(0, 10).map(([s, c, w, tip]) => choice({ prompt: 'Welches Wort passt in die Lücke?', gapText: s, sayAfter: s.replace('___', c).replace(' .', '.'), tip }, c, w));
  }
  function plural() {
    return shuffle(EN.PLURAL).slice(0, 10).map(([one, many, w, tip], i) =>
      (i === 3 || i === 7) && /^[a-z]+$/.test(many)
        ? { t: 'tiles', prompt: `Schreibe die Mehrzahl: one ${one} – two …`, big: 'two …', target: many, say: 'two ' + many, tip }
        : choice({ prompt: 'Wie heißt die Mehrzahl?', gapText: `one ${one} – two ___`, sayAfter: `one ${one}, two ${many}`, tip }, many, w));
  }
  function reading(story, lang) {
    const tip = lang === 'en' ? 'Lies noch einmal genau im Text nach. Die Wörterhilfe unter dem Text hilft dir.' : 'Die Antwort steht im Text. Lies noch einmal nach!';
    return story.qs.map(([q, c, w], i) => (c === 'stimmt' || c === 'stimmt nicht')
      ? choice({ prompt: 'Stimmt das?', statement: q, passage: story, lang, n: i, tip }, c, [], ['stimmt', 'stimmt nicht'])
      : (c === 'right' || c === 'wrong')
      ? choice({ prompt: 'Right or wrong?', statement: q, passage: story, lang, n: i, tip }, c, [], ['right', 'wrong'])
      : choice({ prompt: q, passage: story, lang, n: i, left: true, tip }, c, w));
  }

  // Deutsch
  const WA = ['Nomen', 'Verb', 'Adjektiv'];
  const WA_TIP = {
    Nomen: 'Nomen (Namenwörter) benennen Lebewesen, Dinge und Gefühle. Man schreibt sie groß und kann der, die, das davorsetzen.',
    Verb: 'Verben (Tunwörter) sagen, was jemand tut oder was geschieht.',
    Adjektiv: 'Adjektive (Wiewörter) sagen, wie etwas ist.',
  };
  function wortarten() {
    const qs = [];
    const pool = shuffle([].concat(DE.NOMEN.map((w) => [w, 'Nomen']), DE.VERBEN.map((w) => [w, 'Verb']), DE.ADJEKTIVE.map((w) => [w, 'Adjektiv']))).slice(0, 6);
    pool.forEach(([w, a]) => qs.push(choice({ prompt: 'Welche Wortart ist das?', big: w, tip: WA_TIP[a] }, a, [], WA)));
    shuffle(DE.SAETZE).slice(0, 4).forEach((s) => {
      const k = pick(['n', 'v', 'a']), name = { n: 'Nomen', v: 'Verb', a: 'Adjektiv' }[k];
      const ok = s.tag.split('').map((c, i) => (c === k ? i : -1)).filter((i) => i >= 0);
      qs.push({ t: 'tap', prompt: ok.length > 1 ? `Tippe auf ein ${name}!` : `Tippe auf das ${name}!`, words: s.w, ok, tip: WA_TIP[name] + (ok.length > 1 ? ` Hier gibt es ${ok.length}: ` + ok.map((i) => s.w[i].replace(/[.,!?]$/, '')).join(', ') + '.' : '') });
    });
    return shuffle(qs);
  }
  function artikel() {
    const qs = shuffle(DE.ARTIKEL).slice(0, 8).map(([a, n]) => choice({ prompt: 'Welcher Artikel passt?', big: n, tip: `Es heißt: ${a} ${n}.` }, a, [], ['der', 'die', 'das']));
    shuffle(DE.KOMPOSITA).slice(0, 2).forEach(([w1, w2, res]) => {
      const [a, word] = res.split(' ');
      qs.splice(rnd(qs.length), 0, choice({ prompt: 'Welcher Artikel passt zum neuen Wort?', big: `${w1} + ${w2}`, sub: `= ___ ${word}`, tip: 'Bei zusammengesetzten Nomen bestimmt das letzte Wort den Artikel.' }, a, [], ['der', 'die', 'das']));
    });
    return qs;
  }
  function mehrzahl() {
    return shuffle(DE.MEHRZAHL).slice(0, 10).map(([e, m, w]) => choice({ prompt: 'Wie heißt die Mehrzahl?', big: e, sub: 'Einzahl → Mehrzahl', tip: `${e} → ${m}. Tipp: Oft wird aus a, o, u ein ä, ö, ü.` }, m, w));
  }
  function zeiten() {
    const qs = shuffle(DE.PRAETERITUM).slice(0, 6).map(([inf, pres, past, w]) => choice({ prompt: 'Gestern … Wie heißt die Vergangenheit?', big: pres, sub: `(${inf})`, tip: `Heute: ${pres} – gestern: ${past}.` }, past, w));
    shuffle(DE.ZEITFORM).slice(0, 4).forEach(([s, z]) => qs.push(choice({ prompt: 'In welcher Zeitform steht der Satz?', big: s, long: true, tip: DE.ZEIT_TIPP[z] }, z, [], ['Präsens', 'Präteritum', 'Perfekt', 'Futur'])));
    return shuffle(qs);
  }
  function schreibung() {
    return shuffle(DE.SCHREIBUNG).slice(0, 10).map(([r, w, tip]) => choice({ prompt: 'Welches Wort ist richtig geschrieben?', tip }, r, w));
  }
  function dass() {
    return shuffle(DE.DASS).slice(0, 10).map(([s, c]) => {
      const cap = c[0] === 'D';
      return choice({ prompt: 'das oder dass?', gapText: s, tip: 'Kannst du „dieses“ oder „welches“ einsetzen? Dann „das“. Sonst schreibst du „dass“.' }, c, [], cap ? ['Das', 'Dass'] : ['das', 'dass']);
    });
  }
  function grossklein() {
    return shuffle(DE.GROSSKLEIN).slice(0, 10).map(([pre, o, post, c, tip]) => choice({ prompt: 'Groß oder klein? Welches Wort passt?', gapText: `${pre} ___ ${post}`.replace(' .', '.'), tip }, o[c], [], o.slice()));
  }
  function satz() {
    const qs = shuffle(DE.SATZGLIEDER).slice(0, 6).map(([s, f, c, w, tip]) => choice({ prompt: `Was ist das ${f}?`, big: s, long: true, tip }, c, w));
    shuffle(DE.SATZZEICHEN).slice(0, 4).forEach(([s, c, tip]) => qs.push(choice({ prompt: 'Welches Satzzeichen fehlt?', gapText: s + ' ___', tip }, c, [], ['.', '?', '!'])));
    return shuffle(qs);
  }
  function steigerung() {
    return shuffle(DE.STEIGERUNG).slice(0, 10).map(([g, k, sup, w], i) => {
      if (i % 2 === 0) return choice({ prompt: '1. Steigerung (Komparativ)', big: g, sub: `${g} → ___`, tip: `${g} – ${k} – ${sup}` }, k, w.concat([sup]));
      return choice({ prompt: '2. Steigerung (Superlativ)', big: g, sub: `${g} → ${k} → ___`, tip: `${g} – ${k} – ${sup}` }, sup, uniq(['am ' + k + 'sten', 'am ' + g + 'sten', k, 'am ' + w[0]]).filter((x) => x !== sup));
    });
  }
  function familie() {
    const qs = shuffle(DE.WORTFAMILIE).slice(0, 5).map(([st, ok, out]) => choice({ prompt: `Welches Wort gehört NICHT zur Wortfamilie „${st}“?`, tip: `Zur Wortfamilie gehören Wörter mit dem gleichen Wortstamm. „${out}“ klingt nur ähnlich.` }, out, ok));
    shuffle(DE.WORTFELD).slice(0, 3).forEach(([f, ok, out]) => qs.push(choice({ prompt: `Welches Wort passt NICHT zum Wortfeld „${f}“?`, tip: `Ein Wortfeld sind Wörter mit ähnlicher Bedeutung. „${out}“ bedeutet etwas anderes.` }, out, ok)));
    shuffle(DE.KOMPOSITA).slice(0, 2).forEach(([w1, w2, res]) => {
      const word = res.split(' ')[1], arts = ['der', 'die', 'das'];
      qs.push(choice({ prompt: 'Welches neue Wort entsteht?', big: `${w1} + ${w2}`, tip: 'Das letzte Wort bestimmt den Artikel.' }, res, arts.filter((a) => a !== res.split(' ')[0]).map((a) => a + ' ' + word)));
    });
    return shuffle(qs);
  }
  function abc() {
    const pool = uniq([].concat(DE.NOMEN, DE.ARTIKEL.map((x) => x[1])));
    const byL = {};
    pool.forEach((w) => { const l = w[0]; (byL[l] = byL[l] || []).push(w); });
    const rich = Object.keys(byL).filter((l) => byL[l].length >= 4);
    const qs = [];
    for (let i = 0; i < 10; i++) {
      const words = i % 2 === 0 && rich.length ? shuffle(byL[pick(rich)]).slice(0, 4) : shuffle(pool).slice(0, 4);
      if (uniq(words).length < 4) { i--; continue; }
      const first = words.slice().sort((a, b) => a.localeCompare(b, 'de'))[0];
      const same = words.every((w) => w[0] === words[0][0]);
      qs.push(choice({ prompt: 'Welches Wort steht im Wörterbuch zuerst?', tip: same ? 'Gleicher Anfangsbuchstabe? Dann entscheidet der zweite (oder dritte) Buchstabe.' : 'Schau auf den ersten Buchstaben: Welcher kommt im ABC zuerst?' }, first, words.filter((w) => w !== first)));
    }
    return qs;
  }

  /* ---------- Klasse 1–2: Deutsch ---------- */
  const SAY_DE = 'de-DE';
  const indef = (a) => (a === 'die' ? 'eine' : 'ein');
  const BILD = LOW.BILD.map(([e, a, w]) => ({ e, a, w: w.replace(/-/g, ''), sy: w, syl: w.split('-').length }));
  const anlautOf = (w) => { const m = w.match(/^(Sch|Ei|Eu|Au|Pf)/); return m ? m[1] : w[0]; };
  function anlaut() {
    const pool = shuffle(BILD.filter((b) => !/^(St|Sp|Ch|Qu)/.test(b.w)));
    const all = uniq(BILD.map((b) => anlautOf(b.w)));
    return pool.slice(0, 10).map((b) => { const c = anlautOf(b.w);
      return choice({ prompt: 'Hör genau hin! Mit welchem Laut beginnt das Wort?', em: b.e, say: b.w, sl: SAY_DE, auto: true, noread: true, tip: `${b.a} ${b.w}: Das Wort beginnt mit ${c}.` }, c, shuffle(all.filter((x) => x !== c && x[0] !== c[0])).slice(0, 3)); });
  }
  function silben() {
    return shuffle(BILD.filter((b) => b.syl <= 4)).slice(0, 10).map((b) => choice({ prompt: 'Klatsche mit! Wie viele Silben hat das Wort?', em: b.e, big: b.w, say: b.w, sl: SAY_DE, noread: true, tip: `${b.sy.replace(/-/g, ' – ')}: ${b.syl} ${b.syl === 1 ? 'Silbe' : 'Silben'}` }, String(b.syl), [], ['1', '2', '3', '4']));
  }
  function wortbild() {
    return shuffle(BILD).slice(0, 10).map((b) => {
      const opts = shuffle([b].concat(shuffle(BILD.filter((x) => x.e !== b.e)).slice(0, 3))).map((x) => ({ l: x.e, key: x.w, em: true, name: `${x.a} ${x.w}` }));
      return choice({ prompt: 'Lies das Wort. Welches Bild passt?', big: `${b.a} ${b.w}`, noread: true, tip: `${b.a} ${b.w} ${b.e}` }, { key: b.w }, [], opts);
    });
  }
  function stimmtDas() {
    return shuffle(BILD).slice(0, 10).map((b, i) => {
      const t = i % 2 === 0 ? b : pick(BILD.filter((x) => x.e !== b.e && x.w !== b.w));
      const ok = t === b;
      return choice({ prompt: 'Lies den Satz. Stimmt das?', em: b.e, statement: `Das ist ${indef(t.a)} ${t.w}.`, noread: true, tip: ok ? `Richtig: Das ist ${indef(b.a)} ${b.w}.` : `Auf dem Bild ist ${indef(b.a)} ${b.w}.` }, ok ? 'stimmt' : 'stimmt nicht', [], ['stimmt', 'stimmt nicht']);
    });
  }
  function luecke() {
    const V = 'aeiouäöü', qs = [];
    for (const b of shuffle(BILD)) {
      const w = b.w, cand = [];
      for (let i = 0; i < w.length; i++) {
        const c = w[i].toLowerCase();
        if (V.includes(c) && c !== 'y' && !V.includes((w[i - 1] || '').toLowerCase()) && !V.includes((w[i + 1] || '').toLowerCase())) cand.push(i);
      }
      if (!cand.length) continue;
      const i = pick(cand), c = w[i], up = c !== c.toLowerCase();
      const pool = (up ? 'AEIOU' : 'aeiou').split('').filter((x) => x !== c);
      qs.push(choice({ prompt: 'Welcher Buchstabe fehlt?', em: b.e, gapText: w.slice(0, i) + '___' + w.slice(i + 1), say: w, sl: SAY_DE, noread: true, tip: `${b.a} ${w}` }, c, shuffle(pool).slice(0, 3)));
      if (qs.length === 10) break;
    }
    return qs;
  }
  function buchstaben() {
    const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
    const conf = { b: 'dpq', d: 'bpq', p: 'qbd', q: 'pdg', m: 'nw', n: 'mu', u: 'nv', i: 'jl', l: 'it', f: 'tl', t: 'fl', g: 'qj', e: 'ac', a: 'oe', h: 'nk' };
    const qs = [];
    for (let i = 0; i < 10; i++) {
      const k = i % 4;
      if (k === 0) { const L = pick(A), low = L.toLowerCase(); const wr = uniq((conf[low] || '').split('').concat(shuffle(A).map((x) => x.toLowerCase()))).filter((x) => x !== low).slice(0, 3);
        qs.push(choice({ prompt: `Welcher kleine Buchstabe gehört zu ${L}?`, big: L, say: L, sl: SAY_DE, tip: `${L} und ${low} gehören zusammen.` }, low, wr)); }
      else if (k === 1) { const i0 = rnd(A.length - 3), seq = A.slice(i0, i0 + 4), miss = 1 + rnd(2), c = seq[miss]; seq[miss] = '___';
        qs.push(choice({ prompt: 'Welcher Buchstabe fehlt im ABC?', gapText: seq.join('  '), tip: A.slice(i0, i0 + 4).join(' ') }, c, uniq([A[i0 + miss + 2], A[Math.max(0, i0 - 1)], pick(A)]).filter((x) => x && x !== c && !seq.includes(x)).concat(shuffle(A).filter((x) => x !== c && !seq.includes(x))).slice(0, 3))); }
      else if (k === 2) { const j = rnd(A.length - 2), L = A[j], nx = A[j + 1];
        qs.push(choice({ prompt: `Welcher Buchstabe kommt im ABC nach ${L}?`, big: L, tip: `… ${L}, ${nx}, ${A[j + 2]} …` }, nx, uniq([A[j - 1], A[j + 2], pick(A)]).filter((x) => x && x !== nx && x !== L).concat(['Z', 'A', 'M'].filter((x) => x !== nx && x !== L)).slice(0, 3))); }
      else { const b = pick(BILD.filter((x) => x.w.length <= 6)); qs.push({ t: 'num', prompt: 'Wie viele Buchstaben hat das Wort?', em: b.e, big: b.w, noread: true, ans: b.w.length, tip: `${b.w.split('').join(' – ')}: ${b.w.length} Buchstaben` }); }
    }
    return qs;
  }
  function reime() {
    const G = LOW.REIME;
    return shuffle(G).slice(0, 10).map((g) => {
      const [w, c] = shuffle(g);
      return choice({ prompt: `Was reimt sich auf „${w}“?`, big: w, say: w, sl: SAY_DE, tip: `${w} – ${c}: Die Wörter klingen am Ende gleich.` }, c, shuffle(G.filter((x) => x !== g)).slice(0, 3).map((x) => pick(x)));
    });
  }
  const WA2L = { Nomen: 'Namenwort (Nomen)', Verb: 'Tunwort (Verb)', Adjektiv: 'Wiewort (Adjektiv)' };
  const WA2T = { Nomen: 'Namenwörter benennen Menschen, Tiere, Pflanzen und Dinge. Man schreibt sie groß: der Hund.', Verb: 'Tunwörter sagen, was jemand tut: laufen, malen.', Adjektiv: 'Wiewörter sagen, wie etwas ist: groß, rot, lustig.' };
  function wortarten2() {
    const W = LOW.WA2, qs = [];
    const all = [].concat(...Object.keys(W).map((k) => W[k].map((w) => [w, k])));
    shuffle(all).slice(0, 6).forEach(([w, k]) => qs.push(choice({ prompt: 'Ist das ein Namenwort, Tunwort oder Wiewort?', big: w.toUpperCase(), noread: true, tip: `${w}: ${WA2T[k]}` }, WA2L[k], [], [WA2L.Nomen, WA2L.Verb, WA2L.Adjektiv])));
    shuffle(W.Nomen).slice(0, 4).forEach((n) => qs.push(choice({ prompt: 'Welches Wort schreibt man groß?', tip: `${n} ist ein Namenwort. Namenwörter schreibt man groß.` }, n.toLowerCase(), shuffle(W.Verb.concat(W.Adjektiv)).slice(0, 3))));
    return shuffle(qs);
  }
  function schreiben2() {
    return shuffle(LOW.SCHREIB2).slice(0, 10).map(([g, c, w, full, tip]) => choice({ prompt: c.length > 1 ? 'Welche Buchstaben fehlen?' : 'Welcher Buchstabe fehlt?', gapText: g, say: full, sl: SAY_DE, tip: `${full}: ${tip}` }, c, w));
  }
  function satz2() {
    const ST = (c) => (c === '?' ? 'Eine Frage endet mit Fragezeichen.' : c === '!' ? 'Ein Ausruf oder eine Aufforderung endet mit Ausrufezeichen.' : 'Ein Aussagesatz endet mit Punkt.');
    const qs = shuffle(LOW.SZ2.concat(DE.SATZZEICHEN.map((x) => [x[0], x[1]]))).slice(0, 5).map(([s0, c]) => choice({ prompt: 'Welches Satzzeichen fehlt?', gapText: s0 + ' ___', tip: ST(c) }, c, [], ['.', '?', '!']));
    shuffle(LOW.SAETZE2).slice(0, 5).forEach((t) => {
      const ws = t.split(' ');
      const ni = ws.map((w, i) => (i > 0 && /^[A-ZÄÖÜ]/.test(w) ? i : -1)).filter((i) => i > 0);
      const v1 = [ws[0].toLowerCase()].concat(ws.slice(1)).join(' ');
      const v2 = ni.length ? ws.map((w, i) => (i === ni[0] ? w.toLowerCase() : w)).join(' ') : v1.replace(/\.$/, '');
      qs.push(choice({ prompt: 'Welcher Satz ist richtig geschrieben?', left: true, noread: true, tip: `Richtig: ${t} Am Satzanfang schreibt man groß, Namenwörter auch. Am Ende steht ein Punkt.` }, t, uniq([v1, v2, t.replace(/\.$/, '')]).filter((x) => x !== t)));
    });
    return shuffle(qs);
  }

  /* ---------- Klasse 1–2: Englisch mit Bildern ---------- */
  const picList = (name) => EN.V[name].filter(([en]) => LOW.EM[en] && !LOW.BAD.includes(en));
  function picQ(list, it, type) {
    const [en, de] = it, e = LOW.EM[en], tip = `${en} = ${de}`;
    const picOpts = () => shuffle([it].concat(others(list, it, 3, (x) => x))).map((x) => ({ l: LOW.EM[x[0]], key: x[0], em: true, name: x[0] }));
    if (type === 'hear') return choice({ prompt: 'Hör zu! Tippe auf das richtige Bild.', listen: true, say: en, tip, learn: en }, { key: en }, [], picOpts());
    if (type === 'read') return choice({ prompt: 'Lies das englische Wort. Welches Bild passt?', big: en, say: en, noread: true, tip, learn: en }, { key: en }, [], picOpts());
    if (type === 'de') return choice({ prompt: 'Was heißt das auf Deutsch?', em: e, big: en, say: en, auto: true, noread: true, tip, learn: en }, de, others(list, it, 3, (x) => x[1]));
    return choice({ prompt: 'Wie heißt das auf Englisch?', em: e, sayAfter: en, tip, learn: en }, en, others(list, it, 3, (x) => x[0]));
  }
  function vocabPic(name) {
    if (name === 'colours') {
      const list = EN.V.colours, items = shuffle(list);
      const qs = items.slice(0, 9).map((it, i) => vocabQ(list, it, i % 2 ? 'en2de' : 'listen', 'colours'));
      const mi = shuffle(list).slice(0, 4);
      qs.splice(4, 0, { t: 'match', prompt: 'Finde die Paare!', pairs: mi.map((x) => [x[0], x[1]]), learn: mi.map((x) => x[0]), tip: mi.map((x) => `${x[0]} = ${x[1]}`).join(' · ') });
      return qs;
    }
    const list = picList(name), items = shuffle(list);
    const types = shuffle(['hear', 'hear', 'hear', 'see', 'see', 'read', 'read', 'de', 'de']);
    const qs = items.slice(0, 9).map((it, i) => picQ(list, it, types[i]));
    const mi = shuffle(list).slice(0, 4);
    qs.splice(4, 0, { t: 'match', prompt: 'Finde die Paare!', hint: 'Tippe links ein englisches Wort (du hörst es), dann rechts das passende Bild.', emR: true,
      pairs: mi.map((x) => [x[0], LOW.EM[x[0]]]), learn: mi.map((x) => x[0]), tip: mi.map((x) => `${x[0]} ${LOW.EM[x[0]]} = ${x[1]}`).join(' · ') });
    return qs;
  }
  const COUNT_EM = ['🍎', '⭐', '🐟', '🎈', '🐞', '🌸'];
  function numbersLow() {
    const max = S.kl <= 1 ? 10 : 20, qs = [], used = new Set();
    for (let i = 0; i < 10; i++) {
      let n; do { n = 1 + rnd(max); } while (used.has(n)); used.add(n);
      const w = EN.numWord(n), wr = shuffle(uniq([n + 1, n - 1, n + 2, n - 2, n + 3, n - 3].filter((x) => x >= 1 && x <= max && x !== n))).slice(0, 3);
      const tip = `${n} = ${w}`, k = i % 3;
      if (k === 0) qs.push(choice({ prompt: 'Hör zu! Welche Zahl hörst du?', listen: true, say: w, tip }, String(n), wr.map(String)));
      else if (k === 1) qs.push(choice({ prompt: 'How many? Wie viele sind es auf Englisch?', em: pick(COUNT_EM).repeat(n), sayAfter: w, tip }, w, wr.map(EN.numWord)));
      else qs.push(choice({ prompt: 'Welche Zahl ist das?', big: w, say: w, noread: true, tip }, String(n), wr.map(String)));
    }
    return qs;
  }
  function hello() {
    const H = LOW.HELLO, qs = [];
    shuffle(H).slice(0, 5).forEach((it, i) => {
      const [en, de] = it;
      qs.push(i % 2 ? choice({ prompt: 'Hör zu! Was bedeutet das?', listen: true, say: en, tip: `${en} = ${de}` }, de, others(H, it, 3, (x) => x[1]))
        : choice({ prompt: 'Was heißt das auf Englisch?', big: de, sayAfter: en, tip: `${de} = ${en}` }, en, others(H, it, 3, (x) => x[0])));
    });
    shuffle(LOW.SITU).slice(0, 5).forEach(([sit, en, ex]) => qs.push(choice({ prompt: 'Was sagst du auf Englisch?', big: sit, long: true, sayAfter: en, tip: `${sit} → ${en}` }, en, shuffle(uniq(LOW.SITU.map((x) => x[1])).filter((x) => x !== en && !(ex || []).includes(x))).slice(0, 3))));
    return shuffle(qs);
  }

  /* ---------- Sachkunde ---------- */
  function thermoSvg(t) {
    const top = 14, bot = 214, max = 40, y = (v) => bot - (v / max) * (bot - top);
    let ticks = '';
    for (let v = 0; v <= max; v += 1) ticks += `<line x1="${v % 5 ? 64 : 58}" x2="74" y1="${y(v)}" y2="${y(v)}" stroke="#2a1d10" stroke-width="${v % 10 ? 1 : 2}"/>` + (v % 10 ? '' : `<text x="52" y="${y(v) + 4}" text-anchor="end" font-size="12" font-weight="700" fill="#2a1d10" font-family="Andika,sans-serif">${v}</text>`);
    return `<svg viewBox="0 0 150 250" width="150" height="250" role="img" aria-label="Thermometer"><rect x="6" y="2" width="138" height="246" rx="14" fill="#f3e6c6" stroke="#7a6234" stroke-width="2"/>${ticks}
      <rect x="80" y="${top - 4}" width="16" height="${bot - top + 14}" rx="8" fill="#fff" stroke="#7a6234" stroke-width="2"/><rect x="84" y="${y(t)}" width="8" height="${bot - y(t) + 8}" fill="#c8372d"/>
      <circle cx="88" cy="228" r="13" fill="#c8372d" stroke="#7a6234" stroke-width="2"/><text x="112" y="40" font-size="13" font-weight="700" fill="#2a1d10" font-family="Andika,sans-serif">°C</text></svg>`;
  }
  function fillPool(all, kl, n) {
    const pool = shuffle(all.filter((x) => x[0] <= kl));
    if (pool.length < n) pool.push(...shuffle(all.filter((x) => x[0] > kl)).sort((a, b) => a[0] - b[0]).slice(0, n - pool.length));
    return pool;
  }
  function skGen(tp) {
    const kl = S.kl, pool = fillPool(tp.qs, kl, 10);
    const n = (tp.thermo ? 7 : tp.pairs ? 9 : 10) - (tp.calc ? 3 : 0) - (tp.list ? 4 : 0);
    const qs = pool.slice(0, n).map(([k, e, q, a, w, tip]) => {
      const em = e || undefined;
      if (a === true || a === false) return choice({ prompt: 'Stimmt das?', em, statement: q, tip }, a ? 'stimmt' : 'stimmt nicht', [], ['stimmt', 'stimmt nicht']);
      if (w.includes(a)) return choice({ prompt: q, em, tip }, a, [], w.slice());
      return choice({ prompt: q, em, tip, left: [a].concat(w).some((x) => String(x).length > 24) }, a, w);
    });
    if (tp.thermo) for (let i = 0; i < 3; i++) { const t = kl <= 1 ? 5 * ri(1, 7) : ri(2, 38); qs.push({ t: 'num', prompt: 'Wie warm ist es? Lies das Thermometer ab.', svg: thermoSvg(t), unit: '°C', ans: t, tip: `Die rote Säule endet bei ${t}. Es sind ${t} Grad Celsius.` }); }
    if (tp.calc) (MA3.CALC[tp.calc] || MA2.CALC[tp.calc])(3).forEach((q) => qs.push(q));
    if (tp.list) listQs(tp, 4).forEach((q) => qs.push(q));
    const out = shuffle(qs);
    if (tp.pairs) { const ps = shuffle(tp.pairs).slice(0, 4); out.splice(4, 0, { t: 'match', prompt: 'Finde die Paare!', hint: 'Tippe links ein Tier, dann rechts sein Kind.', sl: SAY_DE, pairs: ps, tip: ps.map((x) => `${x[0]} – ${x[1]}`).join(' · ') }); }
    return out;
  }

  // Zuordnungsfragen (Hauptstädte, Elemente …)
  function listQs(tp, n) {
    return shuffle(tp.list).slice(0, n).map((pr, i) => {
      const [a, b] = pr, oth = shuffle(tp.list.filter((x) => x !== pr)).slice(0, 3);
      const tip = tp.lt.replace('{a}', a).replace('{b}', b);
      return i % 2 ? choice({ prompt: tp.lb.replace('{b}', b), tip }, a, oth.map((x) => x[0])) : choice({ prompt: tp.la.replace('{a}', a), tip }, b, oth.map((x) => x[1]));
    });
  }
  // Deutsch & Englisch Klasse 5–9 (data-sek.js)
  function dataQ(tp, e, realm) {
    const ans = e[2], wr = e[3], tip = e[4], w = e[5], pr = e[6];
    let text = e[1], prompt = String(pr != null ? pr : tp.ask || '').replace('{w}', w || '');
    if (!prompt.trim()) { prompt = text || ''; text = null; }
    const base = { prompt, tip };
    if (realm === 'en') base.sl = 'en-GB';
    if (ans === true || ans === false) return choice(Object.assign(base, { prompt: 'Stimmt das?', statement: text || prompt }), ans ? 'stimmt' : 'stimmt nicht', [], ['stimmt', 'stimmt nicht']);
    if (text) {
      if (text.includes('___')) base.gapText = text;
      else if (/[„→]/.test(text)) { base.big = text; base.long = true; }
      else { base.statement = text; if (w) base.mark = w; if (realm === 'en') base.say = text; }
    }
    if (wr && wr.includes(ans)) return choice(base, ans, [], wr.slice());
    if (!wr && tp.fixed) return choice(base, ans, [], tp.fixed.slice());
    const opts = wr || shuffle(tp.pool.filter((x) => x !== ans)).slice(0, 3);
    base.left = [ans].concat(opts).some((x) => String(x).length > 24);
    return choice(base, ans, opts);
  }
  const dataGen = (tp, realm) => fillPool(tp.qs, S.kl, 10).slice(0, 10).map((e) => dataQ(tp, e, realm));
  // Unregelmäßige Verben
  function verbsGen() {
    const V = window.SEK.VERBS, qs = [];
    const reg = (b) => (b.endsWith('e') ? b + 'd' : /[^aeiou]y$/.test(b) ? b.slice(0, -1) + 'ied' : b + 'ed');
    const plan = shuffle(['past', 'past', 'past', 'pp', 'pp', 'pp', 'de', 'de', 'tiles', 'tiles']);
    shuffle(V).slice(0, 10).forEach((v, i) => {
      const [b, p, pp, de] = v, tip = `${b} – ${p} – ${pp} (${de})`, ty = plan[i];
      if (ty === 'de') { qs.push(choice({ prompt: `Was heißt „to ${b}“ auf Deutsch?`, big: 'to ' + b, say: 'to ' + b, sl: 'en-GB', tip, learn: b }, de, shuffle(V.filter((x) => x !== v)).slice(0, 3).map((x) => x[3]))); return; }
      if (ty === 'tiles' && /^[a-z]{2,9}$/.test(p)) { qs.push({ t: 'tiles', prompt: 'Schreibe die simple-past-Form!', big: b, target: p, say: p, sl: 'en-GB', tip }); return; }
      const tgt = ty === 'pp' ? pp : p;
      const wr = uniq([b === 'pay' ? '' : reg(b), ty === 'pp' ? p : pp, b].filter((x) => x && x !== tgt));
      qs.push(choice({ prompt: ty === 'pp' ? `Wie heißt das past participle (3. Form) von „${b}“?` : `Wie heißt die simple-past-Form von „${b}“?`, big: b, say: b, sl: 'en-GB', tip }, tgt, wr));
    });
    return qs;
  }

  /* ---------- Themen ---------- */
  const TOPICS = [
    { id: 'de-k1-anlaut', realm: 'de', sec: 'Lesen lernen', title: 'Anlaute: Wie fängt es an?', flavor: 'Halle der ersten Runen', icon: 'aa', gen: anlaut, kl: [1, 1] },
    { id: 'de-k1-buchstaben', realm: 'de', sec: 'Lesen lernen', title: 'Buchstaben & ABC', flavor: 'Archiv der Bibliothek', icon: 'abc', gen: buchstaben, kl: [1, 1] },
    { id: 'de-k1-silben', realm: 'de', sec: 'Lesen lernen', title: 'Silben klatschen', flavor: 'Trommelsaal', icon: 'chat', gen: silben, kl: [1, 2] },
    { id: 'de-k1-reime', realm: 'de', sec: 'Lesen lernen', title: 'Reime finden', flavor: 'Bardenstube', icon: 'copies', gen: reime, kl: [1, 2] },
    { id: 'de-k1-wortbild', realm: 'de', sec: 'Lesen lernen', title: 'Wörter lesen', flavor: 'Bildersaal', icon: 'eye', gen: wortbild, kl: [1, 1] },
    { id: 'de-k1-stimmt', realm: 'de', sec: 'Lesen lernen', title: 'Lesen: Stimmt das?', flavor: 'Spiegel der Wahrheit', icon: 'eye', gen: stimmtDas, kl: [1, 2] },
    { id: 'de-k1-luecke', realm: 'de', sec: 'Rechtschreibung', title: 'Welcher Buchstabe fehlt?', flavor: 'Schreibstube', icon: 'quill', gen: luecke, kl: [1, 2] },
    { id: 'de-k2-wortarten', realm: 'de', sec: 'Grammatik', title: 'Namenwort, Tunwort, Wiewort', flavor: 'Halle der drei Runen', icon: 'rune', gen: wortarten2, kl: [2, 2] },
    { id: 'de-k2-satz', realm: 'de', sec: 'Grammatik', title: 'Satzanfang & Satzende', flavor: 'Werkstatt der Sätze', icon: 'puzzle', gen: satz2, kl: [2, 2] },
    { id: 'de-k2-schreiben', realm: 'de', sec: 'Rechtschreibung', title: 'ie, ei, ck, tz & Co.', flavor: 'Schreibstube', icon: 'quill', gen: schreiben2, kl: [2, 3] },
    { id: 'de-wortarten', realm: 'de', sec: 'Grammatik', title: 'Wortarten', flavor: 'Halle der drei Runen', icon: 'rune', gen: wortarten },
    { id: 'de-artikel', realm: 'de', sec: 'Grammatik', title: 'der, die, das', flavor: 'Tor der Artikel', icon: 'gate', gen: artikel },
    { id: 'de-mehrzahl', realm: 'de', sec: 'Grammatik', title: 'Einzahl & Mehrzahl', flavor: 'Spiegelsaal', icon: 'copies', gen: mehrzahl },
    { id: 'de-zeiten', realm: 'de', sec: 'Grammatik', title: 'Zeitformen', flavor: 'Uhrturm der Zeiten', icon: 'hourglass', gen: zeiten },
    { id: 'de-steigerung', realm: 'de', sec: 'Grammatik', title: 'Adjektive steigern', flavor: 'Treppe der Stärke', icon: 'stairs', gen: steigerung },
    { id: 'de-satz', realm: 'de', sec: 'Grammatik', title: 'Satzglieder & Satzzeichen', flavor: 'Werkstatt der Sätze', icon: 'puzzle', gen: satz },
    { id: 'de-schreibung', realm: 'de', sec: 'Rechtschreibung', title: 'Richtig schreiben', flavor: 'Schreibstube', icon: 'quill', gen: schreibung },
    { id: 'de-dass', realm: 'de', sec: 'Rechtschreibung', title: 'das oder dass', flavor: 'Brücke der zwei S', icon: 'scales', gen: dass },
    { id: 'de-gross', realm: 'de', sec: 'Rechtschreibung', title: 'Groß oder klein?', flavor: 'Turm der Großbuchstaben', icon: 'aa', gen: grossklein },
    { id: 'de-familie', realm: 'de', sec: 'Wortschatz', title: 'Wortfamilien & Wortfelder', flavor: 'Stammbaum der Wörter', icon: 'tree', gen: familie },
    { id: 'de-abc', realm: 'de', sec: 'Wortschatz', title: 'ABC & Wörterbuch', flavor: 'Archiv der Bibliothek', icon: 'abc', gen: abc },
  ].concat(LOW.LESEN1.map((s) => ({ id: 'de-lesen-' + s.id, realm: 'de', sec: 'Lesen', title: s.title, flavor: 'Kleine Geschichte', icon: 'book', gen: () => reading(s, 'de'), reading: true, kl: [1, 2] })))
    .concat(DE.LESEN.map((s) => ({ id: 'de-lesen-' + s.id, realm: 'de', sec: 'Lesen', title: s.title, flavor: 'Geschichte aus Ascheron', icon: 'eye', gen: () => reading(s, 'de'), reading: true })))
    .concat([
      { id: 'en-k1-hello', realm: 'en', sec: 'Hören & Sprechen', title: 'Hello & Goodbye', de: 'Begrüßen & Danke sagen', flavor: 'Kai der Ankömmlinge', icon: 'chat', gen: hello, kl: [1, 2] },
      { id: 'en-k1-numbers', realm: 'en', sec: 'Hören & Sprechen', title: 'Numbers', de: 'Zahlen bis 10 / 20', flavor: 'Münzhaus des Konsortiums', icon: 'hash', gen: numbersLow, kl: [1, 2] },
      { id: 'en-k1-colours', realm: 'en', sec: 'Wörter mit Bildern', title: 'Colours', de: 'Farben', flavor: 'Farbmarkt am Hafen', icon: 'palette', gen: () => vocabPic('colours'), kl: [1, 2] },
      { id: 'en-k1-animals', realm: 'en', sec: 'Wörter mit Bildern', title: 'Animals', de: 'Tiere', flavor: 'Menagerie von Velmora', icon: 'paw', gen: () => vocabPic('animals'), kl: [1, 2] },
      { id: 'en-k1-family', realm: 'en', sec: 'Wörter mit Bildern', title: 'My Family', de: 'Familie', flavor: 'Haus der Sippen', icon: 'people', gen: () => vocabPic('family'), kl: [1, 2] },
      { id: 'en-k1-body', realm: 'en', sec: 'Wörter mit Bildern', title: 'My Body', de: 'Körper', flavor: 'Halle der Heiler', icon: 'body', gen: () => vocabPic('body'), kl: [1, 2] },
      { id: 'en-k1-food', realm: 'en', sec: 'Wörter mit Bildern', title: 'Food', de: 'Essen', flavor: 'Taverne zum Goldenen Kessel', icon: 'apple', gen: () => vocabPic('food'), kl: [1, 2] },
      { id: 'en-k1-clothes', realm: 'en', sec: 'Wörter mit Bildern', title: 'Clothes', de: 'Kleidung', flavor: 'Schneiderei am Kai', icon: 'shirt', gen: () => vocabPic('clothes'), kl: [1, 2] },
      { id: 'en-k1-school', realm: 'en', sec: 'Wörter mit Bildern', title: 'School Things', de: 'Schulsachen', flavor: 'Akademie der Neun', icon: 'pencil', gen: () => vocabPic('school'), kl: [1, 2] },
      { id: 'en-k1-weather', realm: 'en', sec: 'Wörter mit Bildern', title: 'Weather & Nature', de: 'Wetter & Natur', flavor: 'Leuchtturm der Winde', icon: 'cloud', gen: () => vocabPic('weather'), kl: [1, 2] },
      { id: 'en-colours', realm: 'en', sec: 'Wörter', title: 'Colours', de: 'Farben', flavor: 'Farbmarkt am Hafen', icon: 'palette', gen: () => vocab('colours'), book: 'colours' },
      { id: 'en-numbers', realm: 'en', sec: 'Wörter', title: 'Numbers', de: 'Zahlen bis 100', flavor: 'Münzhaus des Konsortiums', icon: 'hash', gen: numbers },
      { id: 'en-animals', realm: 'en', sec: 'Wörter', title: 'Animals', de: 'Tiere', flavor: 'Menagerie von Velmora', icon: 'paw', gen: () => vocab('animals'), book: 'animals' },
      { id: 'en-family', realm: 'en', sec: 'Wörter', title: 'Family & People', de: 'Familie & Menschen', flavor: 'Haus der Sippen', icon: 'people', gen: () => vocab('family'), book: 'family' },
      { id: 'en-body', realm: 'en', sec: 'Wörter', title: 'My Body', de: 'Körper', flavor: 'Halle der Heiler', icon: 'body', gen: () => vocab('body'), book: 'body' },
      { id: 'en-food', realm: 'en', sec: 'Wörter', title: 'Food & Drinks', de: 'Essen & Trinken', flavor: 'Taverne zum Goldenen Kessel', icon: 'apple', gen: () => vocab('food'), book: 'food' },
      { id: 'en-school', realm: 'en', sec: 'Wörter', title: 'School Things', de: 'Schulsachen', flavor: 'Akademie der Neun', icon: 'pencil', gen: () => vocab('school'), book: 'school' },
      { id: 'en-clothes', realm: 'en', sec: 'Wörter', title: 'Clothes', de: 'Kleidung', flavor: 'Schneiderei am Kai', icon: 'shirt', gen: () => vocab('clothes'), book: 'clothes' },
      { id: 'en-time', realm: 'en', sec: 'Wörter', title: 'Days & Months', de: 'Tage, Monate, Jahreszeiten', flavor: 'Kalenderturm', icon: 'calendar', gen: timeWords, book: 'time' },
      { id: 'en-weather', realm: 'en', sec: 'Wörter', title: 'Weather & Nature', de: 'Wetter & Natur', flavor: 'Leuchtturm der Winde', icon: 'cloud', gen: () => vocab('weather'), book: 'weather' },
      { id: 'en-phrases', realm: 'en', sec: 'Sätze', title: 'Talking', de: 'Sätze & Fragen', flavor: 'Marktplatz der Stimmen', icon: 'chat', gen: phrases },
      { id: 'en-clock', realm: 'en', sec: 'Sätze', title: 'What time is it?', de: 'Uhrzeit', flavor: 'Glockenturm', icon: 'clock', gen: clocks },
      { id: 'en-grammar', realm: 'en', sec: 'Sätze', title: 'am · is · are & Co.', de: 'Kleine Grammatik', flavor: 'Werkstatt der Wörter', icon: 'puzzle', gen: grammar },
      { id: 'en-plural', realm: 'en', sec: 'Sätze', title: 'One cat – two cats', de: 'Mehrzahl', flavor: 'Spiegelsaal', icon: 'copies', gen: plural },
    ])
    .concat(EN.READING.map((s) => ({ id: 'en-read-' + s.id, realm: 'en', sec: 'Lesen', title: s.title, de: 'Englische Geschichte', flavor: 'Lesen & Hören', icon: 'eye', gen: () => reading(s, 'en'), reading: true })));
  const MA = window.MATH({ choice, shuffle, rnd, pick, uniq, cur: () => S.cur });
  MA.TOPICS.forEach((t) => TOPICS.push(t));
  SK.TOPICS.forEach((t) => TOPICS.push({ id: 'sk-' + t.id, realm: 'sk', sec: t.sec, title: t.title, flavor: t.flavor, icon: t.icon, kl: t.kl, gen: () => skGen(t) }));
  /* ---------- Klasse 5–9 ---------- */
  const MA2 = window.MATH2({ choice, shuffle, rnd, pick, uniq });
  MA2.TOPICS.forEach((t) => TOPICS.push(t));
  const SEK = window.SEK;
  SEK.DE.forEach((t) => TOPICS.push({ id: t.id, realm: 'de', sec: t.sec, title: t.title, flavor: t.flavor, icon: t.icon, kl: t.kl, gen: () => dataGen(t, 'de') }));
  TOPICS.push({ id: 'en-k5-verbs', realm: 'en', sec: 'Grammar', title: 'Irregular verbs', de: 'Unregelmäßige Verben', flavor: 'Schmiede der starken Verben', icon: 'anvil', kl: [5, 7], gen: verbsGen });
  SEK.EN.forEach((t) => TOPICS.push({ id: t.id, realm: 'en', sec: t.sec, title: t.title, de: t.de, flavor: t.flavor, icon: t.icon, kl: t.kl, gen: () => dataGen(t, 'en') }));
  SEK.ENVT.forEach(([k, title, de, ic, kl]) => { EN.V[k] = SEK.ENV[k]; TOPICS.push({ id: 'en-k5-' + k, realm: 'en', sec: 'Words', title, de, flavor: 'Wortschatz der Seefahrer', icon: ic, kl, gen: () => vocab(k) }); });
  window.NW.TOPICS.forEach((t) => TOPICS.push({ id: 'sk-nw-' + t.id, realm: 'sk', sec: t.sec, title: t.title, flavor: t.flavor, icon: t.icon, kl: t.kl, gen: () => skGen(t) }));
  window.GW.TOPICS.forEach((t) => TOPICS.push({ id: 'gw-' + t.id, realm: 'gw', sec: t.sec, title: t.title, flavor: t.flavor, icon: t.icon, kl: t.kl, gen: () => skGen(t) }));
  /* ---------- Extra-Themen nach Schulform (gy = Gymnasium, rs = Realschule/Gesamtschule, hs = Hauptschule/Mittelschule) ---------- */
  const MA3 = window.MATH3({ choice, shuffle, pick, uniq, topics: () => TOPICS });
  MA3.TOPICS.forEach((t) => TOPICS.push(t));
  window.SF.TOPICS.forEach((t) => TOPICS.push({ id: t.id, realm: t.realm, sec: t.sec, title: t.title, de: t.de, flavor: t.flavor, icon: t.icon, kl: t.kl, sf: t.sf, gen: () => (t.fmt === 'sek' ? dataGen(t, t.realm) : skGen(t)) }));
  /* ---------- Klasse 10 ---------- */
  const MA4 = window.MATH4({ choice, shuffle, pick, uniq });
  MA4.TOPICS.forEach((t) => TOPICS.push(t));
  window.K10.TOPICS.forEach((t) => TOPICS.push({ id: t.id, realm: t.realm, sec: t.sec, title: t.title, de: t.de, flavor: t.flavor, icon: t.icon, kl: t.kl, sf: t.sf, gen: () => (t.fmt === 'sek' ? dataGen(t, t.realm) : skGen(t)) }));
  // Stoff, den es an der Hauptschule meist nicht gibt
  TOPICS.forEach((t) => { if (['ma-k8-binomisch', 'ma-k8-lgs', 'ma-k9-quadratisch'].includes(t.id)) t.sf = ['gy', 'rs']; });
  // Klassenstufen der bisherigen Themen (Stoff der 3./4. Klasse)
  const KL = { 'de-artikel': [2, 4], 'de-mehrzahl': [2, 4], 'de-abc': [2, 4], 'de-dass': [4, 6] };
  TOPICS.forEach((t) => { if (!t.kl) t.kl = KL[t.id] || [3, 4]; });
  // Klasse 10 ist das Prüfungsjahr: der Stoff bis Klasse 9 bleibt dort aktuell
  TOPICS.forEach((t) => { if (t.kl[1] === 9) t.kl = [t.kl[0], 10]; });
  const SFS = { gy: { name: 'Gymnasium', short: 'Gymnasium', info: 'mit Extra-Themen wie Trigonometrie, Literaturepochen und Radioaktivität' },
    rs: { name: 'Realschule / Gesamtschule', short: 'Realschule', info: 'mit einer Mischung aus Gymnasium- und Praxisthemen' },
    hs: { name: 'Hauptschule / Mittelschule', short: 'Hauptschule', info: 'mit Praxisthemen wie Geld im Alltag, Bewerbung und Berufsorientierung' } };
  const sfOf = () => (SFS[S.sf] ? S.sf : 'rs');
  const sfOk = (t) => !t.sf || t.sf.includes(sfOf());
  const shown = (t) => t.kl[0] <= S.kl && S.kl <= t.kl[1] && sfOk(t);
  const earlier = (t) => t.kl[1] < S.kl && sfOk(t);
  const klText = (kl, sf) => `Klasse ${kl}${kl >= 5 ? ' · ' + SFS[SFS[sf] ? sf : 'rs'].short : ''}`;
  const sfTag = (t) => (t.sf ? `<span class="sftag">${t.sf.length === 1 ? SFS[t.sf[0]].short : 'Extra'}</span>` : '');
  const sfPick = (attr, cur) => `<div class="sfbtns" role="radiogroup" aria-label="Schulform">${['gy', 'rs', 'hs'].map((k) => `<button role="radio" aria-checked="${cur === k}" class="${cur === k ? 'on' : ''}" ${attr}="${k}"><b>${SFS[k].short}</b><span>${k === 'rs' ? 'auch Gesamt-, Ober-, Sekundarschule' : k === 'hs' ? 'auch Mittel-, Werkrealschule' : 'G8 / G9'}</span></button>`).join('')}</div>`;
  const topic = (id) => TOPICS.find((t) => t.id === id);
  const REALMS = {
    de: { name: 'Deutsch', eb: 'Bibliothek der Runen', icon: 'tower', intro: 'Jeder Saal ist ein Dungeon. Schaffe 10 Aufgaben und sammle bis zu drei Sterne.' },
    en: { name: 'Englisch', eb: 'Hafen von Velmora', icon: 'ship', intro: 'Lerne die Sprache der Seefahrer. Tipp auf den Lautsprecher, um Wörter zu hören.' },
    ma: { name: 'Mathe', eb: 'Münzhaus des Konsortiums', icon: 'coins', intro: 'Die Münzmeister rechnen mit allem: Zahlen, Geld, Formen und Diagramme. Tippe deine Antwort ins Zahlenfeld.' },
    sk: { get name() { return S.kl >= 5 ? 'Naturwissenschaften' : 'Sachkunde'; }, eb: 'Turm der Naturkundler', icon: 'flask',
      get intro() { return S.kl >= 5 ? 'Biologie, Physik und Chemie: Zellen, Kräfte, Strom und Stoffe. Manche Dungeons enthalten auch Rechenaufgaben.' : 'Erforsche Tiere, Pflanzen und deinen Körper und entdecke die Geheimnisse von Wasser, Licht und Magneten.'; } },
    gw: { name: 'Erdkunde & Geschichte', eb: 'Kartenkammer der Chronisten', icon: 'globe', intro: 'Reise über Kontinente und durch die Jahrhunderte: Länder, Klima, Steinzeit, Ritter, Revolutionen und Demokratie.' },
  };
  const realmList = () => (S.kl >= 5 ? ['de', 'en', 'ma', 'sk', 'gw'] : ['de', 'en', 'ma', 'sk']);
  const klPick = (attr, cur, small) => [[1, 2, 3, 4], [5, 6, 7, 8, 9, 10]].map((g, gi) => `<div class="klgrp">${gi ? 'Weiterführende Schule' : 'Grundschule'}</div>
    <div class="klbtns ${small ? 'small' : ''} ${gi ? 'six' : ''}" role="radiogroup" aria-label="Klasse ${gi ? '5 bis 10' : '1 bis 4'}">${g.map((k) => `<button role="radio" aria-checked="${cur === k}" class="${cur === k ? 'on' : ''}" ${attr}="${k}"><b>${k}</b><span>Klasse</span></button>`).join('')}</div>`).join('');

  /* ---------- Lernpakete (Elternbereich) ---------- */
  const PK = window.PACK({ choice, shuffle, pick, uniq, rnd, BILD, EM: LOW.EM, topic, MATOPICS: MA.TOPICS.concat(MA2.TOPICS, MA3.TOPICS, MA4.TOPICS),
    ENWORDS: [].concat(...Object.keys(EN.V).filter((k) => k !== 'colours').map((k) => EN.V[k].map((x) => [x[0], x[1]]))) });
  const PACKKEY = 'ascheron-lernpakete-v1';
  let PACKS = [];
  try { PACKS = JSON.parse(ls.get(PACKKEY) || '[]'); if (!Array.isArray(PACKS)) PACKS = []; } catch (e) { PACKS = []; }
  const savePacks = () => ls.set(PACKKEY, JSON.stringify(PACKS));
  const packById = (id) => PACKS.find((p) => p.id === id);
  const forKid = (p, id) => !(p.kids || []).some((k) => P.ids.includes(k)) || p.kids.includes(id);
  const dayNum = (y, m, d) => Math.round(new Date(y, m - 1, d).getTime() / 864e5);
  const dueDays = (p) => { if (!p.due) return null; const [y, m, d] = p.due.split('-').map(Number), n = new Date(); return dayNum(y, m, d) - dayNum(n.getFullYear(), n.getMonth() + 1, n.getDate()); };
  const fmtDate = (iso) => { const [y, m, d] = String(iso).split('-').map(Number); return `${d}.${m}.${y}`; };
  function dueText(p) {
    const n = dueDays(p);
    if (n === null) return 'ohne Termin';
    if (n > 1) return `noch ${n} Tage bis zur Prüfung`;
    if (n === 1) return 'morgen ist die Prüfung!';
    if (n === 0) return 'heute ist Prüfungstag!';
    return `Prüfung war am ${fmtDate(p.due)}`;
  }
  const dueKey = (p) => { const n = dueDays(p); return n === null ? 9e5 : n < 0 ? 1e6 - n : n; };
  const myPacks = () => PACKS.filter((p) => forKid(p, P.active)).sort((a, b) => dueKey(a) - dueKey(b));
  const packTopic = (p, kind) => ({ id: `pk-${p.id}-${kind}`, realm: 'pk', pack: p.id, kind, title: PK.KIND[kind].title, gen: () => PK.gen(p, kind, S.kl) });
  function packStars(p, st) {
    st = st || S;
    const ks = PK.kinds(p).concat(['boss']);
    return { got: ks.reduce((n, k) => n + ((st.stars || {})[`pk-${p.id}-${k}`] || 0), 0), max: ks.length * 3 };
  }
  const kidName = (id) => (id === P.active ? S.name : loadProfile(id).name);
  const toggleIn = (a, v) => { const i = a.indexOf(v); if (i >= 0) a.splice(i, 1); else a.push(v); };
  let parentOk = false, GATE = 0, GATENEXT = null, DRAFT = null, MODALTXT = '', DELID = '';
  const emptyDraft = () => ({ id: '', title: '', due: '', kids: P.ids.slice(), de: '', en: '', qs: '', ma: { mal: [], pm: [], topics: [] } });
  function packSummary(p) {
    const c = PK.parts(p), ma = p.ma || {}, out = [];
    if (c.words.length) out.push(`${c.words.length} Lernwörter`);
    if (c.vocab.length) out.push(`${c.vocab.length} Vokabeln`);
    if (ma.mal && ma.mal.length) out.push('Einmaleins ' + ma.mal.slice().sort((a, b) => a - b).join(', '));
    (ma.pm || []).forEach((l) => out.push('Plus & Minus bis ' + l));
    (ma.topics || []).forEach((id) => { const t = topic(id); if (t) out.push(t.title); });
    if (c.qs.length) out.push(`${c.qs.length} ${c.qs.length === 1 ? 'Frage' : 'Fragen'}`);
    return out.join(' · ') || 'noch leer';
  }
  function fieldStatus(f) {
    const d = DRAFT;
    if (!d) return '';
    if (f === 'de') {
      const w = PK.parseWords(d.de);
      if (!w.length) return '';
      const art = w.filter((o) => o.art).length, syl = w.filter((o) => o.syl).length, pl = w.filter((o) => o.pl).length;
      return `✓ ${w.length} ${w.length === 1 ? 'Wort' : 'Wörter'} erkannt: ${w.slice(0, 8).map((o) => (o.art ? o.art + ' ' : '') + o.w).join(', ')}${w.length > 8 ? ' …' : ''}` +
        (art ? ` · ${art} mit Artikel` : '') + (pl ? ` · ${pl} mit Mehrzahl` : '') + (syl ? ` · ${syl} mit Silben` : '');
    }
    if (f === 'en' || f === 'qs') {
      const n = f === 'en' ? PK.parseVocab(d.en).length : PK.parseQuestions(d.qs).length, bad = PK.problems(f, d[f]);
      let t = n ? `✓ ${n} ${f === 'en' ? (n === 1 ? 'Vokabel' : 'Vokabeln') : n === 1 ? 'Frage' : 'Fragen'} erkannt` : '';
      if (f === 'qs' && n && !PK.kinds({ qs: d.qs, ma: {} }).includes('qs')) t += ' · ⚠ Bitte falsche Antworten mit | ergänzen oder weitere Fragen eintragen.';
      if (bad.length) t += (t ? ' · ' : '') + '⚠ ' + bad.slice(0, 2).join(' ') + (bad.length > 2 ? ` (+${bad.length - 2})` : '');
      return t;
    }
    return '';
  }
  function updStatus(f) { const el = document.getElementById('st-' + f); if (el) el.textContent = fieldStatus(f); }
  function copyText(t) {
    try { if (window.AndroidTTS && window.AndroidTTS.copy) { window.AndroidTTS.copy(t); toast('Kopiert!'); return; } } catch (e) { /* */ }
    const ta = document.getElementById('copysrc');
    if (ta) { ta.focus(); ta.select(); try { if (document.execCommand('copy')) { toast('Kopiert!'); return; } } catch (e) { /* */ } }
    if (navigator.clipboard) navigator.clipboard.writeText(t).then(() => toast('Kopiert!'), () => toast('Bitte den Text markieren und kopieren.'));
    else toast('Bitte den Text markieren und kopieren.');
  }
  const canShare = () => !!(window.AndroidTTS && window.AndroidTTS.share);
  function textModal(title, text, note) {
    MODALTXT = text;
    modal(`<h2>${esc(title)}</h2>${note ? `<p class="muted small" style="margin:0">${esc(note)}</p>` : ''}<textarea id="copysrc" class="ta" readonly rows="9">${esc(text)}</textarea>
      <div class="row"><button class="btn ghost" data-act="close">Schließen</button><button class="btn gold" data-act="copytxt">Kopieren</button></div>
      ${canShare() ? `<button class="btn ghost wide" data-act="sharetxt">${icon('chat')}Teilen …</button>` : ''}`);
  }
  function openParents(next) {
    if (parentOk) { if (next) next(); else go('parents'); return; }
    const a = ri(12, 19), b = ri(3, 9);
    GATE = a * b; GATENEXT = next || null;
    modal(`<div class="eyebrow">Nur für Eltern</div><h2>Elternbereich</h2>
      <p class="muted small" style="margin:0">Damit Kinder hier nichts verändern, lösen Sie bitte diese Aufgabe:</p>
      <div class="gatebig">${a} × ${b} = ?</div>
      <div class="field"><input id="gate" inputmode="numeric" maxlength="4" autocomplete="off" aria-label="Ergebnis"></div>
      <div class="row"><button class="btn ghost" data-act="close">Abbrechen</button><button class="btn gold" data-act="gateok">Öffnen</button></div>`);
    setTimeout(() => { const g = document.getElementById('gate'); if (g) g.focus(); }, 60);
  }
  function gateOk() {
    const g = document.getElementById('gate');
    if (g && g.value.trim() !== '' && +g.value === GATE) {
      parentOk = true; closeModal();
      const n = GATENEXT; GATENEXT = null;
      if (n) n(); else go('parents');
    } else { closeModal(); toast('Das Ergebnis stimmt leider nicht.'); }
  }
  function importText(t) {
    let p = PK.fromText(t);
    if (!PK.kinds(p).length) { // ohne Abschnitte: Zeilen mit „=“ sind Vokabeln oder Fragen, der Rest Lernwörter
      const lines = String(t).split('\n').map((x) => x.trim()).filter((x) => x && !/^lernpaket$/i.test(x) && !/^(titel|termin|klasse)\s*:/i.test(x));
      const eq = lines.filter((l) => l.includes('='));
      p = Object.assign(p, { de: lines.filter((l) => !l.includes('=')).join(', '), en: eq.filter((l) => !/\?\s*=/.test(l)).join('\n'), qs: eq.filter((l) => /\?\s*=/.test(l)).join('\n') });
    }
    if (!PK.kinds(p).length) { toast('Darin wurde nichts zum Üben gefunden.'); return false; }
    DRAFT = Object.assign(emptyDraft(), p, { id: '' });
    if (!DRAFT.title) DRAFT.title = 'Lernpaket';
    go('packedit');
    toast('Bitte kurz prüfen und speichern.');
    return true;
  }
  window.__shared = function () {
    try {
      const t = window.AndroidTTS && window.AndroidTTS.takeShared && window.AndroidTTS.takeShared();
      if (t) openParents(() => importText(t));
    } catch (e) { /* */ }
  };
  function backFromQuiz() {
    if (!Q) { go('home'); return; }
    if (Q.mode === 'preview') go('packedit');
    else if (Q.mode === 'normal' && Q.topic.pack) go(packById(Q.topic.pack) ? { name: 'pack', id: Q.topic.pack } : 'home');
    else if (Q.mode === 'normal') go({ name: 'realm', realm: Q.topic.realm });
    else if (Q.mode === 'exam') go('exams');
    else go('home');
  }
  const parentsBack = () => go(P.active ? 'pass' : P.ids.length ? 'profiles' : 'onboard');

  /* ---------- Navigation ---------- */
  let view = { name: !P.ids.length ? 'onboard' : P.ids.length > 1 ? 'profiles' : 'home' };
  let Q = null; // laufendes Quiz
  const app = document.getElementById('app');

  function go(v) { view = typeof v === 'string' ? { name: v } : v; render(); window.scrollTo(0, 0); }
  window.__back = function () {
    if (document.querySelector('.modal-bg')) { closeModal(); return true; }
    if (view.name === 'quiz') { askLeave(); return true; }
    if (view.name === 'result') { backFromQuiz(); return true; }
    if (view.name === 'examres' || view.name === 'zeugnis') { go('exams'); return true; }
    if (view.name === 'packedit') { DRAFT = null; go('parents'); return true; }
    if (view.name === 'parents') { parentsBack(); return true; }
    if (view.name === 'onboard' && P.ids.length) { go(P.active ? 'home' : 'profiles'); return true; }
    if (view.name === 'profiles') { if (P.active) { go('home'); return true; } return false; }
    if (view.name === 'home' || view.name === 'onboard') return false;
    go('home'); return true;
  };

  function render() {
    const f = SCREENS[view.name] || SCREENS.home;
    app.innerHTML = f();
    if (view.name === 'quiz') afterQuizRender();
  }

  function navBar(active) {
    const b = (id, ic, label) => `<button class="${active === id ? 'on' : ''}" data-go="${id}" aria-label="${label}">${icon(ic)}<span>${label}</span></button>`;
    return `<nav class="nav">${b('home', 'home', 'Start')}${b('book', 'book', 'Zauberbuch')}${b('shop', 'chest', 'Schatzkammer')}${b('pass', 'shield', 'Pass')}</nav>`;
  }
  const divider = '<div class="divider" aria-hidden="true"><i></i><b></b><i></i></div>';
  function walletHtml() {
    const m = money(S.silver);
    return `<span class="pill" aria-label="${m.g} Gold"><span class="coin g"></span>${m.g}</span>
      <span class="pill" aria-label="${m.s} Silber"><span class="coin s"></span>${m.s}</span>
      <span class="pill" aria-label="${S.streak.n} Tage in Folge">${icon('flame', 'flame')}${S.streak.n} ${S.streak.n === 1 ? 'Tag' : 'Tage'}</span>`;
  }
  function realmStars(realm) {
    const ts = TOPICS.filter((t) => t.realm === realm && shown(t));
    return { got: ts.reduce((s, t) => s + (S.stars[t.id] || 0), 0), max: ts.length * 3 };
  }

  /* ---------- Bildschirme ---------- */
  const SCREENS = {
    onboard() {
      const col = view.color || 'burgund';
      return `<main class="screen noNav" style="justify-content:center">
        ${P.ids.length ? `<div class="topbar"><button class="iconbtn" data-go="profiles" aria-label="Zurück">${icon('back')}</button><span class="muted small">Neuer Abenteurer ${P.ids.length + 1} von ${MAXP}</span></div>` : ''}
        <div class="hero">
          <div class="eyebrow">Ascheron · Velmora</div>
          <h1 class="title-deco" style="font-size:46px">Lern&shy;abenteuer</h1>
          ${divider}
          <div class="eyebrow" style="color:var(--gold2)">Deutsch · Englisch · Mathe · Sachkunde · Klasse 1–10</div>
          ${crest('stern', col, 'crest')}
        </div>
        <div class="frame" style="display:flex;flex-direction:column;gap:16px;align-items:center">
          <p style="margin:0;text-align:center">Willkommen, junger Abenteurer! Die Gilde von Ascheron sucht mutige Lernende. Löse Aufgaben in den Dungeons, sammle Silber und steige vom <b>Frischling</b> zur <b>Legende</b> auf.</p>
          <div class="field"><label for="nm">Wie heißt du?</label><input id="nm" maxlength="16" autocomplete="off" placeholder="Dein Name" value="${esc(view.nm || '')}"></div>
          <div class="field"><label>In welche Klasse gehst du?</label>
            ${klPick('data-okl', view.kl)}
          </div>
          ${view.kl >= 5 ? `<div class="field"><label>Auf welche Schulform gehst du?</label>${sfPick('data-osf', view.sf || 'rs')}</div>` : ''}
          <div class="field"><label>Wähle die Farbe deines Wappens</label>
            <div class="colors">${['burgund', 'smaragd', 'saphir'].map((c) => `<button class="colorbtn ${c === col ? 'on' : ''}" style="background:${COLORS[c].c}" data-col="${c}" aria-label="${COLORS[c].name}"></button>`).join('')}</div>
          </div>
          <button class="btn gold wide" data-act="start">${icon('sparkle')}Abenteuer beginnen</button>
        </div>
      </main>`;
    },

    profiles() {
      const cards = P.ids.map((id) => {
        const st = loadProfile(id), ri = rankOf(st.xp);
        const stars = Object.values(st.stars).reduce((a, b) => a + b, 0);
        return `<button class="frame card-btn prof ${id === P.active ? 'cur' : ''}" data-prof="${id}" aria-label="${esc(st.name)} – weiter spielen">
          ${crest(st.emblem, st.color, 'cr')}
          <span class="pname">${esc(st.name)}</span>
          <span class="klchip">${klText(st.kl || 4, st.sf)}</span>
          <span class="rankrow" style="justify-content:center"><span class="rank">${RANKS[ri].r}</span><span class="muted small">${RANKS[ri].t}</span></span>
          <span class="starcount">${starIcon(true)}${stars}</span>
        </button>`;
      }).join('');
      return `<main class="screen noNav">
        <div class="hero" style="gap:6px;padding-top:14px">
          <div class="eyebrow">Gilde von Ascheron</div>
          <h1 class="title-deco" style="font-size:36px">Wer lernt heute?</h1>
          ${divider}
          <p class="muted small" style="margin:0">Jeder Abenteurer hat seinen eigenen Rang, sein Silber und seine Wappen.</p>
        </div>
        <div class="profgrid">${cards}
          ${P.ids.length < MAXP ? `<button class="prof newprof" data-act="newprof"><span class="plus">+</span><span class="pname" style="font-size:17px">Neuer Abenteurer</span><span class="muted small">${P.ids.length} von ${MAXP}</span></button>` : ''}
        </div>
        <button class="btn ghost" data-act="parents" style="align-self:center">${icon('lock')}Elternbereich</button>
      </main>`;
    },

    home() {
      const ri = rankOf(S.xp), r = RANKS[ri], nx = RANKS[ri + 1];
      const pct = nx ? Math.round(((S.xp - r.xp) / (nx.xp - r.xp)) * 100) : 100;
      const doneToday = S.daily === today();
      const mp = myPacks().filter((p) => { const n = dueDays(p); return n === null || n >= -7; });
      const pkAct = mp.some((p) => { const n = dueDays(p); return n === null || n >= 0; });
      return `<main class="screen">
        <div class="hero" style="gap:4px;padding-top:2px;position:relative">
          <div class="eyebrow">Ascheron · Velmora</div>
          <h1 class="title-deco" style="font-size:30px">Lernabenteuer</h1>
          <button class="iconbtn switchbtn" data-go="profiles" aria-label="Abenteurer wechseln">${icon('people')}</button>
        </div>
        <section class="frame pass" aria-label="Abenteurer-Pass">
          ${crest(S.emblem, S.color)}
          <div>
            <div class="name">${esc(S.name)}</div>
            <div class="rankrow"><span class="rank">Rang ${r.r}</span><span class="muted small">${r.t}</span><span class="klchip">${klText(S.kl, S.sf)}</span></div>
            <div class="xpbar" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><div style="width:${pct}%"></div></div>
            <div class="xptext">${nx ? `${S.xp} / ${nx.xp} EP bis Rang ${nx.r}` : `${S.xp} EP · Höchster Rang!`}</div>
          </div>
          <div class="wallet">${walletHtml()}</div>
        </section>
        <section class="frame quest">
          <div><div class="eyebrow" style="color:var(--gold2)">Tagesquest</div>
          <div style="font-weight:700;font-size:19px;margin-top:2px">${doneToday ? 'Geschafft! Morgen wartet eine neue.' : (pkAct ? '12 Aufgaben, auch aus deinem Sonderauftrag' : '12 Aufgaben aus allen vier Fächern')}</div>
          <div class="muted small">${doneToday ? 'Deine Serie: ' + S.streak.n + ' ' + (S.streak.n === 1 ? 'Tag' : 'Tage') : 'Belohnung: 50 Silber extra'}</div></div>
          ${doneToday ? `<span class="iconbtn" style="color:#7fc46f;border-color:#7fc46f">${icon('check')}</span>` : `<button class="btn gold" data-act="daily">Los!</button>`}
        </section>
        ${S.kl >= 9 ? `<button class="frame card-btn topic examcard" data-go="exams">
          <span class="ico">${icon('scroll')}</span>
          <span><span class="eyebrow realm-eb">${S.kl >= 10 ? 'Prüfungsjahr' : 'Schon mal reinschnuppern'}</span><span class="t" style="display:block">Abschlussprüfungen</span><span class="f">${examHint()}</span></span>
          ${icon('chev', 'chev')}</button>` : ''}
        ${mp.length ? `<div class="section-label"><span class="eyebrow" style="color:var(--gold2)">Auftragstafel der Gilde</span><i></i></div>
          ${mp.map((p) => { const n = dueDays(p), st = packStars(p), done = (S.boss || {})[p.id]; return `<button class="frame card-btn topic packcard ${n !== null && n >= 0 && n <= 3 && !done ? 'soon' : ''}" data-pack="${p.id}">
            <span class="ico">${icon(done ? 'trophy' : 'scroll')}</span>
            <span><span class="eyebrow realm-eb">Sonderauftrag</span><span class="t" style="display:block">${esc(p.title)}</span><span class="f">${dueText(p)}${done ? ' · Siegel erhalten' : ''}</span></span>
            <span class="starcount">${starIcon(true)}${st.got}/${st.max}</span></button>`; }).join('')}` : ''}
        ${realmList().map((k) => { const rs = realmStars(k), rm = REALMS[k]; return `<button class="frame card-btn realm" data-realm="${k}">
          <span class="emb">${icon(rm.icon)}</span>
          <span><span class="eyebrow realm-eb">${rm.eb}</span><span class="big" style="display:block">${rm.name}</span>
          <span class="starcount">${starIcon(true)}${rs.got} / ${rs.max}</span></span>
          ${icon('chev', 'chev')}
        </button>`; }).join('')}
        ${S.mistakes.length ? `<button class="frame card-btn topic" data-act="review">
          <span class="ico">${icon('anvil')}</span>
          <span><span class="t" style="display:block">Fehler-Schmiede</span><span class="f">${S.mistakes.length} ${S.mistakes.length === 1 ? 'Aufgabe' : 'Aufgaben'} zum Üben</span></span>
          ${icon('chev', 'chev')}</button>` : ''}
        ${navBar('home')}
      </main>`;
    },

    realm() {
      const rm = REALMS[view.realm] || REALMS.de;
      const ts = TOPICS.filter((t) => t.realm === view.realm && shown(t));
      const old = TOPICS.filter((t) => t.realm === view.realm && earlier(t));
      const secs = uniq(ts.map((t) => t.sec));
      const card = (t) => `<button class="frame card-btn topic" data-topic="${t.id}">
            <span class="ico">${icon(t.icon)}</span>
            <span><span class="t" style="display:block">${esc(t.title)}${sfTag(t)}</span><span class="f">${esc(t.de ? t.de + ' · ' + t.flavor : /^ma-(k\d-)?(geld|sach)$/.test(t.id) ? t.flavor + ' · ' + (S.cur === 'gold' ? 'Gold & Silber' : 'Euro & Cent') : t.flavor)}</span></span>
            <span class="stars" aria-label="${S.stars[t.id] || 0} von 3 Sternen">${[1, 2, 3].map((i) => starIcon((S.stars[t.id] || 0) >= i)).join('')}</span>
          </button>`;
      const st = realmStars(view.realm);
      return `<main class="screen">
        <div class="topbar"><button class="iconbtn" data-go="home" aria-label="Zurück">${icon('back')}</button>
          <span class="starcount" style="font-size:17px">${starIcon(true)}${st.got} / ${st.max}</span></div>
        <div class="hero" style="gap:6px">
          <div class="eyebrow">${rm.eb} <span class="nw">·&nbsp;${klText(S.kl, S.sf).replace(/ /g, '&nbsp;')}</span></div>
          <h1 class="title-deco" style="font-size:36px">${rm.name}</h1>
          ${divider}
          <p class="muted small" style="margin:0">${rm.intro}</p>
          ${view.realm === 'ma' ? `<div class="seg"><span class="small" style="font-weight:700">Geld in den Aufgaben:</span>
            <div class="segbtns" role="radiogroup" aria-label="Währung in den Matheaufgaben">
              <button role="radio" aria-checked="${S.cur !== 'gold'}" class="${S.cur !== 'gold' ? 'on' : ''}" data-cur="eur"><b>€</b> Euro &amp; Cent</button>
              <button role="radio" aria-checked="${S.cur === 'gold'}" class="${S.cur === 'gold' ? 'on' : ''}" data-cur="gold"><span class="coin g"></span> Gold &amp; Silber</button>
            </div>
            <span class="muted" style="font-size:13.5px">${S.cur === 'gold' ? '100 Silber = 1 Gold (wie in Ascheron)' : '100 Cent = 1 Euro (wie in der Schule)'}</span></div>` : ''}
        </div>
        ${secs.map((sec) => `<div class="section-label"><span class="eyebrow" style="color:var(--gold2)">${sec}</span><i></i></div>
          ${ts.filter((t) => t.sec === sec).map(card).join('')}`).join('')}
        ${old.length ? `<details class="frame older" ${view.older ? 'open' : ''}><summary>${icon('redo')}<span>Wiederholen aus ${S.kl - 1 === 1 ? 'Klasse 1' : 'Klasse 1–' + (S.kl - 1)}<span class="muted small" style="display:block;font-weight:400">${old.length} Themen zum Auffrischen</span></span></summary>
          <div class="olderlist">${old.map(card).join('')}</div></details>` : ''}
        ${navBar('home')}
      </main>`;
    },

    quiz() {
      const q = Q.qs[Q.i];
      const pct = Math.round((Q.i / Q.qs.length) * 100);
      return `<main class="screen noNav" style="padding-bottom:220px">
        <div class="qtop">
          <button class="iconbtn" data-act="leave" aria-label="${Q.mode === 'exam' ? 'Prüfung abbrechen' : 'Dungeon verlassen'}">${icon('x')}</button>
          <div class="progress" role="progressbar" aria-label="Fortschritt" aria-valuenow="${Q.i}" aria-valuemax="${Q.qs.length}"><div style="width:${pct}%"></div></div>
          <span class="combo" aria-label="Serie ${Q.combo}">${Q.combo >= 2 && Q.mode !== 'exam' ? icon('flame') + Q.combo : ''}</span>
        </div>
        <div class="eyebrow" style="text-align:center">${Q.mode === 'exam' ? `${esc(Q.secs[q.sec || 0])} · ${q.pts || 1} ${(q.pts || 1) === 1 ? 'Punkt' : 'Punkte'} · ${Q.i + 1} / ${Q.qs.length}` : `${esc(Q.label)} · ${Q.i + 1} / ${Q.qs.length}`}</div>
        <div class="qprompt">${esc(q.prompt)}${S.kl <= 2 && S.voice ? `<button class="speak tiny" data-say="${esc(readText(q))}" data-lang="de-DE" aria-label="Frage vorlesen">${icon('speaker')}</button>` : ''}</div>
        ${questionBody(q)}
        ${Q.mode !== 'exam' && (q.t === 'choice' && q.opts.length > 2 || q.t === 'tiles' || q.t === 'num') ? `<button class="joker" data-act="joker" ${Q.jokers && !Q.answered ? '' : 'disabled'}>${icon('jester')}Tipp vom Narren (${Q.jokers})</button>` : ''}
      </main>
      <div class="sheet" id="sheet" role="status" aria-live="polite"></div>`;
    },

    result() {
      const R = view.res;
      const msg = R.stars === 3 ? 'Meisterhaft!' : R.stars === 2 ? 'Stark gemacht!' : R.stars === 1 ? 'Gut gekämpft!' : 'Nicht aufgeben!';
      return `<main class="screen noNav result">
        <div class="eyebrow">${esc(R.label)}</div>
        <h1 class="title-deco" style="font-size:38px">${msg}</h1>
        <div class="bigstars" aria-label="${R.stars} von 3 Sternen">${starIcon(R.stars >= 1)}${starIcon(R.stars >= 2, 's2').replace('class="', 'style="animation-delay:.2s" class="')}${starIcon(R.stars >= 3).replace('class="', 'style="animation-delay:.4s" class="')}</div>
        <div style="font-size:20px;font-weight:700">${R.correct} von ${R.total} richtig</div>
        ${divider}
        <div class="rewards">
          <span class="pill">${icon('sparkle')}+${R.xp} EP</span>
          <span class="pill"><span class="coin s"></span>+${R.silver} Silber</span>
          ${R.daily ? `<span class="pill">${icon('flame', 'flame')}Serie ${S.streak.n}</span>` : ''}
        </div>
        ${R.seal ? `<div class="sealwrap">${crest('siegel', S.color, 'cr')}<span>Siegel der Gilde</span></div>` : ''}
        ${R.bonus ? `<div class="muted small">${esc(R.bonus)}</div>` : ''}
        <div style="display:flex;flex-direction:column;gap:12px;width:100%;margin-top:10px">
          ${R.again ? `<button class="btn gold wide" data-act="again">${icon('redo')}Nochmal spielen</button>` : ''}
          <button class="btn ghost wide" data-act="resback">Weiter</button>
        </div>
      </main>`;
    },

    exams() {
      const mine = sfOf();
      const list = EXAMS.LIST.slice().sort((a, b) => (b.sf === mine) - (a.sf === mine));
      return `<main class="screen">
        <div class="topbar"><button class="iconbtn" data-go="home" aria-label="Zurück">${icon('back')}</button><span class="muted small">${klText(S.kl, S.sf)}</span></div>
        <div class="hero" style="gap:6px">
          <div class="eyebrow">Große Prüfungshalle von Velmora</div>
          <h1 class="title-deco" style="font-size:34px">Abschluss&shy;prüfungen</h1>
          ${divider}
          <p class="muted small" style="margin:0">Drei Prüfungen für drei Schulformen, jede mit Deutsch, Mathe und Englisch. Wie in der echten Prüfung siehst du erst am Ende, was richtig war. Dann gibt es eine Note, und du kannst jede Aufgabe nachlesen.</p>
        </div>
        ${list.map((ex) => { const r = (S.exams || {})[ex.id] || {}, ok = examPassed(ex.id); return `<section class="frame excard ${ex.sf === mine ? 'mine' : ''}">
          <div class="exhead"><span class="ico">${icon(ex.icon)}</span><div><div class="eyebrow realm-eb">${esc(ex.short)}${ex.sf === mine ? ' · Deine Schulform' : ''}</div><div class="big">${esc(ex.name)}</div></div></div>
          <p class="muted small" style="margin:0">${esc(ex.desc)}</p>
          <div class="exfach">${['de', 'ma', 'en'].map((f) => { const x = r[f]; return `<button class="exbtn ${x ? 'n' + x.best : ''}" data-exam="${ex.id}:${f}"><b>${FACH[f]}</b><span>${x ? 'Bestnote ' + x.best : 'noch offen'}</span></button>`; }).join('')}</div>
          <button class="btn ghost" data-zeug="${ex.id}">${icon(ok ? 'trophy' : 'scroll')}${ok ? 'Zeugnis: bestanden' : 'Zeugnis ansehen'}</button>
        </section>`; }).join('')}
        <p class="muted small" style="margin:0;text-align:center">Übungsprüfungen, angelehnt an die zentralen Abschlussprüfungen der Länder (z. B. ZP 10, MSA, Quali). Aufgaben, Dauer und Notenschlüssel der echten Prüfung unterscheiden sich je nach Bundesland.</p>
        ${navBar('home')}
      </main>`;
    },

    examres() {
      const R = view.res, ex = exById(R.ex);
      const wrong = R.log.filter((l) => !l.ok).length;
      const msg = R.note <= 2 ? 'Hervorragend!' : R.note <= 4 ? 'Bestanden!' : 'Noch nicht bestanden';
      return `<main class="screen noNav examres">
        <div class="hero" style="gap:8px">
          <div class="eyebrow">${esc(ex.short)} · ${FACH[R.fach]}</div>
          <h1 class="title-deco" style="font-size:34px">${msg}</h1>
          <div class="notebig n${R.note}"><b>${R.note}</b><span>${NOTWORT[R.note]}</span></div>
          <div style="font-size:19px;font-weight:700">${R.p} von ${R.max} Punkten · ${R.pct} %</div>
        </div>
        <section class="frame exsecs">${R.secs.map((s) => `<div class="secrow"><span>${esc(s.name)}</span><b>${s.got} / ${s.max}</b><i><em style="width:${s.max ? Math.round((s.got / s.max) * 100) : 0}%"></em></i></div>`).join('')}</section>
        <div class="rewards" style="justify-content:center">
          <span class="pill">${icon('sparkle')}+${R.xp} EP</span>
          <span class="pill"><span class="coin s"></span>+${R.silver} Silber</span>
        </div>
        ${R.bonus ? `<div class="muted small" style="text-align:center">${esc(R.bonus)}</div>` : ''}
        ${R.all ? `<button class="btn gold wide" data-zeug="${ex.id}">${icon(R.passed ? 'trophy' : 'scroll')}Zeugnis ansehen</button>` : ''}
        <div class="row"><button class="btn ghost" data-exam="${ex.id}:${R.fach}">${icon('redo')}Nochmal</button><button class="btn ${R.all ? 'ghost' : 'gold'}" data-go="exams">Prüfungshalle</button></div>
        <details class="frame exreview" ${wrong ? 'open' : ''}><summary>Alle Aufgaben durchsehen <span class="muted small">(${wrong} ${wrong === 1 ? 'Fehler' : 'Fehler'})</span></summary>
          ${R.log.map((l, i) => `<div class="exq ${l.ok ? 'ok' : 'bad'}"><span class="badge">${icon(l.ok ? 'check' : 'x')}</span><div>
            <div class="exqt">${i + 1}. ${esc(l.q)}</div>
            ${l.ok ? `<div class="muted small">${esc(l.sol || '')} · ${l.pts} ${l.pts === 1 ? 'Punkt' : 'Punkte'}</div>` : `<div class="small">Richtig ist: <b>${esc(l.sol || '')}</b></div>${l.tip ? `<div class="muted small">${esc(l.tip)}</div>` : ''}`}
          </div></div>`).join('')}
        </details>
      </main>`;
    },

    zeugnis() {
      const ex = exById(view.ex) || EXAMS.LIST[0], r = (S.exams || {})[ex.id] || {};
      const ns = ['de', 'ma', 'en'].map((f) => (r[f] ? r[f].best : null));
      const done = ns.every(Boolean), ok = examPassed(ex.id);
      const avg = done ? ns.reduce((a, b) => a + b, 0) / 3 : null;
      const dnum = (d) => d.split('-').reduce((a, x) => a * 100 + +x, 0);
      const last = ['de', 'ma', 'en'].map((f) => r[f] && r[f].d).filter(Boolean).sort((a, b) => dnum(a) - dnum(b)).pop();
      const dt = last ? last.split('-').reverse().join('.') : '';
      return `<main class="screen noNav">
        <div class="topbar"><button class="iconbtn" data-go="exams" aria-label="Zurück">${icon('back')}</button><span class="muted small">${esc(ex.short)}</span></div>
        <section class="zeugnis ${ok ? 'ok' : ''}">
          <div class="zk">Gilde von Ascheron · Prüfungshalle Velmora</div>
          <h1>Abschluss&shy;zeugnis</h1>
          <div class="zsub">${esc(ex.name)}</div>
          <p>${esc(S.name)} hat die Übungsprüfung abgelegt und folgende Noten erreicht:</p>
          <div class="ztab">${['de', 'ma', 'en'].map((f, i) => `<div><span>${FACH[f]}</span><b>${ns[i] ? `${ns[i]} <i>(${NOTWORT[ns[i]]})</i>` : '<i>noch offen</i>'}</b></div>`).join('')}</div>
          <div class="zavg">Durchschnitt: <b>${avg ? avg.toFixed(1).replace('.', ',') : '–'}</b></div>
          <div class="zres">${!done ? 'Noch nicht alle Fächer geschrieben' : ok ? 'Bestanden' : 'Noch nicht bestanden'}</div>
          <div class="zfoot"><span>${dt ? 'Velmora, den ' + dt : ''}</span>${ok ? crest('zeugnis', S.color, 'cr') : ''}</div>
        </section>
        <p class="muted small" style="margin:0;text-align:center">Es zählt in jedem Fach deine beste Note. Bestanden heißt hier: Durchschnitt 4,0 oder besser, keine 6 und höchstens eine 5.</p>
        <button class="btn gold wide" data-go="exams">Zur Prüfungshalle</button>
      </main>`;
    },

    book() {
      const tab = view.tab || 'colours';
      const tabs = [['colours', 'Farben'], ['animals', 'Tiere'], ['family', 'Familie'], ['body', 'Körper'], ['food', 'Essen'], ['school', 'Schule'], ['clothes', 'Kleidung'], ['time', 'Zeit'], ['weather', 'Wetter'], ['phrases', 'Sätze'], ['rules', 'Deutsch-Regeln'], ['mathrules', 'Mathe-Regeln']];
      let body;
      if (tab === 'mathrules') {
        body = MA.rules().concat(S.kl >= 5 ? MA2.RULES : []).map(([t, d]) => `<div class="rule"><b>${t}</b>${d}</div>`).join('');
      } else if (tab === 'rules') {
        const rules = [
          ['Nomen schreibt man groß', 'Lebewesen, Dinge, Gefühle: der Drache, die Burg, der Mut. Probe: Passt der, die, das davor?'],
          ['tz und ck', 'Nur nach kurzem Selbstlaut: Katze, Brücke. Nach l, n, r steht nie tz oder ck: Pilz, Bank.'],
          ['ss oder ß', 'Nach kurzem Selbstlaut ss (Fluss), nach langem Selbstlaut oder Doppellaut ß (Fuß, heißen).'],
          ['Langes i', 'Meistens schreibt man ie: Biene, Riese, spielen.'],
          ['Verlängern', 'Hund oder Hunt? Verlängere: die Hunde – jetzt hörst du das d.'],
          ['ä und äu', 'Gibt es ein verwandtes Wort mit a oder au? Dann ä/äu: Apfel → Äpfel, Baum → Bäume.'],
          ['das oder dass', 'Kannst du „dieses“ oder „welches“ einsetzen, schreibst du „das“. Sonst „dass“.'],
          ['Zeitformen', 'Präsens: er fliegt · Präteritum: er flog · Perfekt: er ist geflogen · Futur: er wird fliegen.'],
          ['Subjekt und Prädikat', 'Subjekt: Wer oder was? Prädikat: Was tut jemand? – Der Zwerg (Subjekt) backt (Prädikat).'],
          ['Steigern', 'groß – größer – am größten. Ausnahmen: gut – besser – am besten, viel – mehr – am meisten.'],
        ];
        body = rules.map(([t, d]) => `<div class="rule"><b>${t}</b>${d}</div>`).join('');
      } else {
        const list = tab === 'phrases' ? EN.PHRASES : EN.V[tab];
        body = list.map(([en, de]) => `<div class="wordrow">
          <button class="speak small" data-say="${esc(en)}" aria-label="${esc(en)} anhören">${icon('speaker')}</button>
          <div><div class="en">${esc(en)}</div><div class="de">${esc(de)}</div></div>
          ${tab === 'phrases' ? '' : icon('check', 'lrn' + (S.words[en] ? '' : ' no'))}
        </div>`).join('');
      }
      const learned = Object.keys(S.words).length;
      return `<main class="screen">
        <div class="hero" style="gap:6px">
          <div class="eyebrow">Nachschlagen &amp; Anhören</div>
          <h1 class="title-deco" style="font-size:34px">Zauberbuch</h1>
          ${divider}
          <div class="muted small">${learned} englische Wörter gelernt</div>
        </div>
        <div class="tabs" role="tablist">${tabs.map(([id, l]) => `<button class="tab ${id === tab ? 'on' : ''}" role="tab" aria-selected="${id === tab}" data-tab="${id}">${l}</button>`).join('')}</div>
        <section class="frame">${body}</section>
        ${navBar('book')}
      </main>`;
    },

    shop() {
      const item = (kind, id, o) => {
        const own = S.owned.includes(id), on = kind === 'e' ? S.emblem === id : S.color === id;
        const pic = kind === 'e' ? crest(id, S.color, 'cr') : crest(S.emblem, id, 'cr');
        if (o.award && !own) {
          const [c, m] = AWARDS[id].prog(), pct = Math.min(100, Math.round((c / m) * 100));
          return `<button class="item locked" data-buy="e:${id}" aria-label="${o.name}: ${AWARDS[id].need}, ${Math.min(c, m)} von ${m}">
            <span class="lockwrap">${pic}<span class="lockic">${icon('lock')}</span></span><span class="nm">${o.name}</span>
            <span class="need">${AWARDS[id].need}</span>
            <span class="minibar"><i style="width:${pct}%"></i></span><span class="tag">${Math.min(c, m)} / ${m}</span>
          </button>`;
        }
        return `<button class="item ${on ? 'on' : ''}" data-buy="${kind}:${id}" aria-label="${o.name}${own ? '' : ', kaufen'}">
          ${pic}<span class="nm">${o.name}</span>
          ${on ? '<span class="tag">angelegt</span>' : own ? '<span class="tag">anlegen</span>' : `<span class="pr">${priceHtml(o.price)}</span>`}
        </button>`;
      };
      const allKeys = Object.keys(EMBLEMS).concat(Object.keys(COLORS));
      const have = allKeys.filter((k) => S.owned.includes(k)).length;
      const buyE = Object.keys(EMBLEMS).filter((k) => !EMBLEMS[k].award), awE = Object.keys(EMBLEMS).filter((k) => EMBLEMS[k].award);
      return `<main class="screen">
        <div class="hero" style="gap:6px">
          <div class="eyebrow">Silber eintauschen</div>
          <h1 class="title-deco" style="font-size:32px">Schatzkammer</h1>
          ${divider}
          <div class="wallet" style="justify-content:center;display:flex;gap:8px;flex-wrap:wrap">${walletHtml()}</div>
          <div class="muted small">100 Silber = 1 Gold. Silber gibt es für jede richtige Antwort.</div>
          <div class="collect"><span>Sammlung</span><b>${have} / ${allKeys.length}</b><span class="minibar wide"><i style="width:${Math.round((have / allKeys.length) * 100)}%"></i></span></div>
        </div>
        <div class="section-label"><span class="eyebrow" style="color:var(--gold2)">Trophäen-Wappen · nur durch Leistung</span><i></i></div>
        <div class="grid3">${awE.map((k) => item('e', k, EMBLEMS[k])).join('')}</div>
        <div class="section-label"><span class="eyebrow" style="color:var(--gold2)">Wappenzeichen kaufen</span><i></i></div>
        <div class="grid3">${buyE.map((k) => item('e', k, EMBLEMS[k])).join('')}</div>
        <div class="section-label"><span class="eyebrow" style="color:var(--gold2)">Schildfarben</span><i></i></div>
        <div class="grid3">${Object.keys(COLORS).map((k) => item('c', k, COLORS[k])).join('')}</div>
        ${navBar('shop')}
      </main>`;
    },

    pack() {
      const p = packById(view.id);
      if (!p) { setTimeout(() => go('home'), 0); return '<main class="screen"></main>'; }
      const ks = PK.kinds(p), st = packStars(p), b = (S.boss || {})[p.id], n = dueDays(p);
      const card = (k) => {
        const id = `pk-${p.id}-${k}`, K = PK.KIND[k];
        return `<button class="frame card-btn topic ${k === 'boss' ? 'boss' : ''}" data-pq="${k}">
          <span class="ico">${icon(K.icon)}</span>
          <span><span class="t" style="display:block">${K.title}</span><span class="f">${k === 'boss' && b ? `Bestanden am ${fmtDate(b.d)} · ${b.c} von 15` : K.flavor}</span></span>
          <span class="stars" aria-label="${S.stars[id] || 0} von 3 Sternen">${[1, 2, 3].map((i) => starIcon((S.stars[id] || 0) >= i)).join('')}</span></button>`;
      };
      return `<main class="screen">
        <div class="topbar"><button class="iconbtn" data-go="home" aria-label="Zurück">${icon('back')}</button>
          <span class="starcount" style="font-size:17px">${starIcon(true)}${st.got} / ${st.max}</span></div>
        <div class="hero" style="gap:8px">
          <div class="eyebrow">Sonderauftrag der Gilde</div>
          <h1 class="title-deco" style="font-size:32px">${esc(p.title)}</h1>
          ${divider}
          <span class="duechip ${n !== null && n >= 0 && n <= 3 ? 'soon' : ''}">${icon('hourglass')}${dueText(p)}</span>
          <p class="muted small" style="margin:0">Diesen Auftrag hat deine Familie für dich vorbereitet. Übe in den Sälen und bestehe am Ende die Bossprüfung. Dafür verleiht dir die Gilde ihr Siegel!</p>
        </div>
        ${ks.map(card).join('')}
        <div class="section-label"><span class="eyebrow" style="color:var(--gold2)">Zum Schluss</span><i></i></div>
        ${card('boss')}
        ${navBar('home')}
      </main>`;
    },

    parents() {
      const list = PACKS.slice().sort((a, b) => (b.created || 0) - (a.created || 0));
      const prog = (p) => P.ids.filter((id) => forKid(p, id)).map((id) => {
        const st = id === P.active ? S : loadProfile(id), sc = packStars(p, st), b = (st.boss || {})[p.id];
        return `<div class="kidprog"><b>${esc(st.name)}</b><span>${starIcon(true)}${sc.got} / ${sc.max}</span><span>${b ? `${icon('check')}Prüfung bestanden (${b.c} von 15)` : 'Prüfung noch offen'}</span></div>`;
      }).join('');
      const cards = list.map((p) => `<section class="frame packadmin">
          <div class="pah"><span class="ico">${icon('scroll')}</span><div><div class="t">${esc(p.title)}</div><div class="muted small">${p.due ? `Prüfung am ${fmtDate(p.due)} · ${dueText(p)}` : 'ohne Termin'}</div></div></div>
          <div class="small">${esc(packSummary(p))}</div>
          ${prog(p) || '<div class="muted small">Noch keinem Kind zugeordnet.</div>'}
          <div class="parow"><button class="btn ghost" data-pedit="${p.id}">${icon('pencil')}Bearbeiten</button><button class="btn ghost" data-pshare="${p.id}">${icon('chat')}Teilen</button><button class="btn ghost danger" data-pdel="${p.id}" aria-label="${esc(p.title)} löschen">${icon('x')}</button></div>
        </section>`).join('');
      return `<main class="screen noNav">
        <div class="topbar"><button class="iconbtn" data-act="parentsback" aria-label="Zurück">${icon('back')}</button><span class="muted small">Nur für Eltern</span></div>
        <div class="hero" style="gap:6px">
          <div class="eyebrow">Gilde von Ascheron</div>
          <h1 class="title-deco" style="font-size:34px">Elternbereich</h1>
          ${divider}
          <p class="muted small" style="margin:0">Tragen Sie ein, was Ihr Kind gerade in der Schule lernt: Lernwörter, Vokabeln, Rechenarten oder eigene Fragen. Die App macht daraus Übungen im Stil des Spiels, einen Countdown bis zur Prüfung und am Ende eine Bossprüfung.</p>
        </div>
        <button class="btn gold wide" data-act="packnew">${icon('sparkle')}Neues Lernpaket</button>
        <button class="btn ghost wide" data-act="packpaste">${icon('copies')}Lernpaket als Text einfügen</button>
        <div class="section-label"><span class="eyebrow" style="color:var(--gold2)">Lernpakete (${PACKS.length})</span><i></i></div>
        ${cards || '<section class="frame muted small">Noch keine Lernpakete. Ein Beispiel: die Lernwörter fürs Diktat am Freitag oder die Vokabeln für den Englischtest.</section>'}
        <div class="section-label"><span class="eyebrow" style="color:var(--gold2)">Arbeitsblatt fotografieren</span><i></i></div>
        <section class="frame small" style="display:flex;flex-direction:column;gap:10px">
          <div>Mit einem KI-Assistenten (z. B. Claude) geht es noch schneller: Arbeitsblatt fotografieren, das Foto zusammen mit der Vorlage dorthin schicken und die Antwort hier über „Lernpaket als Text einfügen“ übernehmen.</div>
          <div class="muted">Tipp: Den Namen Ihres Kindes vorher abdecken. Die App selbst schickt nichts ins Internet.</div>
          <button class="btn ghost wide" data-act="kicopy">${icon('copies')}Vorlage für die KI anzeigen</button>
        </section>
      </main>`;
    },

    packedit() {
      const d = DRAFT || (DRAFT = emptyDraft());
      d.ma = Object.assign({ mal: [], pm: [], topics: [] }, d.ma);
      const ma = d.ma;
      const chip = (attr, v, on, label) => `<button class="tchip ${on ? 'on' : ''}" ${attr}="${v}" aria-pressed="${on}">${label}</button>`;
      const groups = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((k) => {
        const ts = MA.TOPICS.concat(MA2.TOPICS, MA3.TOPICS, MA4.TOPICS).filter((t) => t.kl[0] === k);
        return ts.length ? `<div class="help" style="margin-top:8px">ab Klasse ${k}</div><div class="tchips">${ts.map((t) => chip('data-mtop', t.id, ma.topics.includes(t.id), esc(t.title))).join('')}</div>` : '';
      }).join('');
      return `<main class="screen noNav packedit">
        <div class="topbar"><button class="iconbtn" data-act="editcancel" aria-label="Zurück">${icon('back')}</button><span class="muted small">${d.id ? 'Lernpaket bearbeiten' : 'Neues Lernpaket'}</span></div>
        <section class="frame" style="display:flex;flex-direction:column;gap:14px">
          <div class="field"><label for="f-title">Titel</label><input id="f-title" data-f="title" maxlength="40" placeholder="z. B. Diktat Woche 12" value="${esc(d.title)}"></div>
          <div class="field"><label for="f-due">Prüfungstermin (freiwillig)</label><input id="f-due" data-f="due" type="date" value="${esc(d.due)}"></div>
          ${P.ids.length ? `<div class="field"><label>Für wen?</label><div class="tchips">${P.ids.map((id) => chip('data-kid', id, d.kids.includes(id), esc(kidName(id)))).join('')}</div></div>` : ''}
        </section>
        <section class="frame fsec">
          <h3>${icon('quill')}Deutsch: Lernwörter</h3>
          <textarea class="ta" data-f="de" rows="4" placeholder="Fahr-rad, der Helm (die Helme), fahren, schnell">${esc(d.de)}</textarea>
          <div class="help">Mit Komma trennen. Mit Artikel (der Helm) gibt es der/die/das-Aufgaben, mit Mehrzahl in Klammern Mehrzahl-Aufgaben, mit Silbenstrichen (Fahr-rad) Silben-Aufgaben. Dazu kommen Lücken, Schreibweise, groß oder klein, ABC und ein Hördiktat.</div>
          <div class="status" id="st-de">${esc(fieldStatus('de'))}</div>
        </section>
        <section class="frame fsec">
          <h3>${icon('ship')}Englisch: Vokabeln</h3>
          <textarea class="ta" data-f="en" rows="4" placeholder="dog = Hund&#10;apple = Apfel&#10;school bag = Schultasche">${esc(d.en)}</textarea>
          <div class="help">Eine Vokabel pro Zeile: Englisch = Deutsch. Die App spricht die englischen Wörter vor.</div>
          <div class="status" id="st-en">${esc(fieldStatus('en'))}</div>
        </section>
        <section class="frame fsec">
          <h3>${icon('coins')}Mathe</h3>
          <div class="help">Einmaleins-Reihen (mit Umkehr-, Teil- und Textaufgaben):</div>
          <div class="tchips">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => chip('data-mal', n, ma.mal.includes(n), n + 'er')).join('')}</div>
          <div class="help">Plus &amp; Minus:</div>
          <div class="tchips">${[10, 20, 100, 1000].map((n) => chip('data-pm', n, ma.pm.includes(n), 'bis ' + n)).join('')}</div>
          <details class="mtops" ${d._mopen ? 'open' : ''}><summary>Weitere Themen aus der App${ma.topics.length ? ` (${ma.topics.length} gewählt)` : ''}</summary>${groups}</details>
        </section>
        <section class="frame fsec">
          <h3>${icon('flask')}Eigene Fragen</h3>
          <textarea class="ta" data-f="qs" rows="5" placeholder="Wann fallen die Blätter? = im Herbst | im Sommer | im Frühling&#10;Wie viele Beine hat eine Spinne? = 8&#10;Ist der Wal ein Fisch? = nein">${esc(d.qs)}</textarea>
          <div class="help">Eine Frage pro Zeile. Nach dem = steht die richtige Antwort, dahinter mit | falsche Antworten. Ohne falsche Antworten nimmt die App die Antworten der anderen Fragen. Bei ja/nein oder einer Zahl reicht die Antwort.</div>
          <div class="status" id="st-qs">${esc(fieldStatus('qs'))}</div>
        </section>
        <div class="editbar"><button class="btn ghost" data-act="packprev">${icon('eye')}Vorschau</button><button class="btn gold" data-act="packsave">${icon('check')}Speichern</button></div>
      </main>`;
    },

    pass() {
      const ri = rankOf(S.xp), total = S.correct + S.wrong;
      const acc = total ? Math.round((S.correct / total) * 100) : 0;
      const de = realmStars('de'), en = realmStars('en'), ma = realmStars('ma'), sk = realmStars('sk'), gw = realmStars('gw');
      return `<main class="screen">
        <div class="hero" style="gap:6px">
          ${crest(S.emblem, S.color)}
          <h1 class="title-deco" style="font-size:30px">${esc(S.name)}</h1>
          <div class="rankrow"><span class="rank">Rang ${RANKS[ri].r}</span><span class="muted small">${RANKS[ri].t}</span></div>
        </div>
        <div class="stat-grid">
          <div class="stat"><div class="v">${S.correct}</div><div class="l">richtige Antworten</div></div>
          <div class="stat"><div class="v">${acc}%</div><div class="l">Trefferquote</div></div>
          <div class="stat"><div class="v">${de.got}/${de.max}</div><div class="l">Sterne Deutsch</div></div>
          <div class="stat"><div class="v">${en.got}/${en.max}</div><div class="l">Sterne Englisch</div></div>
          <div class="stat"><div class="v">${ma.got}/${ma.max}</div><div class="l">Sterne Mathe</div></div>
          <div class="stat"><div class="v">${sk.got}/${sk.max}</div><div class="l">Sterne ${REALMS.sk.name}</div></div>
          ${S.kl >= 5 ? `<div class="stat"><div class="v">${gw.got}/${gw.max}</div><div class="l">Sterne Erdkunde &amp; Geschichte</div></div>` : ''}
          <div class="stat"><div class="v">${S.kl}</div><div class="l">Klasse</div></div>
          <div class="stat"><div class="v">${Object.keys(S.words).length}</div><div class="l">englische Wörter gelernt</div></div>
        </div>
        <div class="section-label"><span class="eyebrow" style="color:var(--gold2)">Ränge der Gilde</span><i></i></div>
        <section class="frame">${RANKS.map((r, i) => `<div class="wordrow" style="grid-template-columns:52px 1fr auto">
          <span class="rank" style="text-align:center;${i > ri ? 'opacity:.35' : ''}">${r.r}</span>
          <div><div class="en">${r.t}</div><div class="de">ab ${r.xp} EP</div></div>
          ${i <= ri ? icon('check', 'lrn') : icon('lock', 'lrn no')}</div>`).join('')}</section>
        <div class="section-label"><span class="eyebrow" style="color:var(--gold2)">Einstellungen</span><i></i></div>
        <section class="frame" style="display:flex;flex-direction:column;gap:6px">
          <div class="klrow"><span>Ich lerne gerade für</span>
            ${klPick('data-kl', S.kl, true)}</div>
          ${S.kl >= 5 ? `<div class="klrow"><span>Meine Schulform</span>${sfPick('data-sf', sfOf())}<span class="muted small" style="font-weight:400">${SFS[sfOf()].name}: ${SFS[sfOf()].info}.</span></div>` : ''}
          <button class="toggle" data-act="sound" role="switch" aria-checked="${S.sound}"><span>Töne &amp; Vibration</span><span class="switch ${S.sound ? 'on' : ''}"></span></button>
          <button class="toggle" data-act="voice" role="switch" aria-checked="${S.voice}"><span>Vorlese-Stimme</span><span class="switch ${S.voice ? 'on' : ''}"></span></button>
          <button class="toggle" data-act="testvoice"><span>Stimme testen</span>${icon('speaker', 'chev')}</button>
          <button class="toggle" data-act="rename"><span>Namen ändern</span>${icon('pencil', 'chev')}</button>
          <button class="toggle" data-act="cur"><span>Geld in Mathe-Aufgaben</span><span class="pill" style="font-size:14px">${S.cur === 'gold' ? '<span class="coin g"></span>Gold &amp; Silber' : '€ Euro &amp; Cent'}</span></button>
          <button class="toggle" data-go="profiles"><span>Abenteurer wechseln</span>${icon('people', 'chev')}</button>
          <button class="toggle" data-act="reset"><span style="color:#ffb4a2">${esc(S.name)} löschen</span>${icon('x', 'chev')}</button>
        </section>
        <section class="frame small">
          <h3 style="margin-bottom:6px">Für Eltern</h3>
          <p class="muted" style="margin:0">Die App begleitet Kinder von Klasse 1 bis 10 in Deutsch, Englisch, Mathe und Sachkunde (ab Klasse 5: Naturwissenschaften sowie Erdkunde &amp; Geschichte). Oben stellen Sie ein, für welche Klasse geübt wird, ab Klasse 5 auch die Schulform (Gymnasium, Realschule/Gesamtschule oder Hauptschule/Mittelschule). Dann erscheinen die passenden Themen, und frühere Klassen bleiben unter „Wiederholen“ erreichbar. In Klasse 1 und 2 können Fragen vorgelesen werden (Lautsprecher neben der Frage), Englisch läuft dort über Hören und Bilder. Englisch beginnt je nach Bundesland in Klasse 1 oder 3. Die Mathe-Aufgaben werden jedes Mal neu erzeugt. Sie funktioniert ohne Internet, sammelt keine Daten und enthält keine Werbung oder Käufe. Falsche Antworten landen in der „Fehler-Schmiede“ zum gezielten Wiederholen. Ab Klasse 9 gibt es drei Übungs-Abschlussprüfungen (Hauptschulabschluss, Mittlerer Schulabschluss, Zentrale Prüfung Gymnasium) in Deutsch, Mathe und Englisch, mit Noten und Zeugnis.</p>
          <p class="muted" style="margin:8px 0 0">Im Elternbereich können Sie eigene Lernpakete anlegen: Lernwörter, Vokabeln, Rechenarten und Fragen aus der Schule. Daraus werden Übungen mit Countdown bis zur Prüfung.</p>
          <button class="btn ghost wide" data-act="parents" style="margin-top:12px">${icon('lock')}Elternbereich: Lernpakete</button>
        </section>
        ${navBar('pass')}
      </main>`;
    },
  };

  /* ---------- Fragen anzeigen ---------- */
  function clockSvg(h, m, size) {
    const ma = (m / 60) * 360, ha = ((h % 12) / 12) * 360 + (m / 60) * 30;
    const hand = (a, len, w, c) => { const r = (a - 90) * Math.PI / 180; return `<line x1="50" y1="50" x2="${50 + Math.cos(r) * len}" y2="${50 + Math.sin(r) * len}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`; };
    let ticks = '';
    for (let i = 0; i < 12; i++) { const r = (i * 30 - 90) * Math.PI / 180; ticks += `<line x1="${50 + Math.cos(r) * 38}" y1="${50 + Math.sin(r) * 38}" x2="${50 + Math.cos(r) * 43}" y2="${50 + Math.sin(r) * 43}" stroke="#5a4626" stroke-width="${i % 3 ? 2 : 4}"/>`; }
    const nums = [12, 3, 6, 9].map((n, i) => { const r = (i * 90 - 90) * Math.PI / 180; return `<text x="${50 + Math.cos(r) * 30}" y="${50 + Math.sin(r) * 30 + 4.5}" text-anchor="middle" font-size="12" font-weight="700" fill="#2a1d10" font-family="Andika, sans-serif">${n}</text>`; }).join('');
    return `<svg width="${size}" height="${size}" viewBox="0 0 100 100" role="img" aria-label="Uhr"><circle cx="50" cy="50" r="47" fill="#f3e6c6" stroke="#c9a55c" stroke-width="4"/>${ticks}${nums}${hand(ha, 22, 5, '#2a1d10')}${hand(ma, 34, 3.5, '#7a2a1f')}<circle cx="50" cy="50" r="3.5" fill="#2a1d10"/></svg>`;
  }
  const fmtN = (n) => { const x = String(n); return Math.abs(n) >= 10000 ? x.replace(/\B(?=(\d{3})+(?!\d))/g, '\u202F') : x; };
  function columnHtml(c) {
    const rows = c.op === '·' ? [[String(c.nums[0]) + ' · ' + c.by]] : c.nums.map((n, i) => [String(n), i === c.nums.length - 1 ? c.op : '']);
    const w = Math.max(...rows.map((r) => r[0].length)) + 1;
    const line = (txt, op) => { const cells = (op ? op : ' ') + ' '.repeat(w - 1 - txt.length) + txt; return `<div class="crow">${cells.split('').map((ch) => `<span>${ch === ' ' ? '' : esc(ch)}</span>`).join('')}</div>`; };
    return `<div class="column" role="img" aria-label="${esc(c.op === '·' ? c.nums[0] + ' mal ' + c.by : c.nums.join(c.op === '+' ? ' plus ' : ' minus '))}">${rows.map((r) => line(r[0], r[1])).join('')}<div class="cline" style="width:${w * 30}px"></div></div>`;
  }
  const sgn = (x) => String(x).replace('-', '−');
  const ansStr = (q) => (q.dec === 'any' ? sgn(String(+q.ans.toFixed(6)).replace('.', ',')) : q.dec ? sgn(q.ans.toFixed(2).replace('.', ',')) : sgn(q.ans));
  function numText(q) { return q.ansText || (q.dec ? ansStr(q) : sgn(fmtN(q.ans))) + (q.unit && !q.ansText ? ' ' + q.unit : ''); }
  // Zielwort im Satz hervorheben (auch getrennte Teile wie „hat … verkauft“)
  function markTxt(q) {
    let h = esc(q.statement);
    if (!q.mark) return h;
    const L = /[A-Za-zÄÖÜäöüß]/;
    let from = 0;
    esc(q.mark).split(' … ').forEach((part) => {
      let i = h.indexOf(part, from);
      while (i >= 0 && ((i > 0 && L.test(h[i - 1])) || L.test(h[i + part.length] || ''))) i = h.indexOf(part, i + 1);
      if (i < 0) return;
      const tag = `<u class="mk">${part}</u>`;
      h = h.slice(0, i) + tag + h.slice(i + part.length); from = i + tag.length;
    });
    return h;
  }
  function questionBody(q) {
    let vis = '';
    if (q.passage) {
      const p = q.passage, lang = q.lang === 'en' ? 'en-GB' : 'de-DE';
      vis = `<div class="passage"><div class="passage-head"><h4>${esc(p.title)}</h4><button class="speak small" data-say="${esc(p.text)}" data-lang="${lang}" aria-label="Text vorlesen">${icon('speaker')}</button></div>${esc(p.text)}</div>
        ${p.words ? `<details class="gloss" ${Q.glossOpen ? 'open' : ''}><summary>Wörterhilfe (Englisch → Deutsch)</summary><div>${p.words.map(([e, d]) => `<span><b>${esc(e)}</b> = ${esc(d)}</span>`).join('')}</div></details>` : ''}`;
      if (q.statement) vis += `<div class="frame qvisual" style="min-height:0;padding:14px"><div class="bigword long">„${markTxt(q)}“</div><button class="speak small" data-say="${esc(q.statement)}" data-lang="${lang}" aria-label="Satz anhören">${icon('speaker')}</button></div>`;
    } else if (q.em || q.statement) {
      const many = q.em && Array.from(q.em).length > 3;
      const txt = q.statement ? `<div class="bigword long">„${markTxt(q)}“</div>`
        : q.gapText ? `<div class="bigword">${esc(q.gapText).replace('___', '<span class="gap" id="gap">&nbsp;</span>')}</div>`
        : q.big != null ? `<div class="bigword ${q.long || String(q.big).length > 14 ? 'long' : ''}">${esc(q.big)}</div>` : '';
      vis = `<div class="frame qvisual">${q.em ? `<div class="emo ${many ? 'many' : ''}" aria-hidden="true">${q.em}</div>` : ''}${txt}${q.say ? speakBtn(q.say, q.sl) : ''}</div>`;
    } else if (q.listen) {
      vis = `<div class="frame qvisual"><button class="speak pulse" data-say="${esc(q.say)}" ${q.sl ? `data-lang="${q.sl}"` : ''} aria-label="Nochmal anhören">${icon('speaker')}</button><div class="muted small">Tippe zum nochmal Hören</div></div>`;
    } else if (q.column) {
      vis = `<div class="frame qvisual">${columnHtml(q.column)}</div>`;
    } else if (q.svg) {
      vis = `<div class="frame qvisual">${q.big != null ? `<div class="bigword ${q.long || String(q.big).length > 14 ? 'long' : ''}">${esc(q.big)}</div>` : ''}${q.svg}</div>`;
    } else if (q.swatch) {
      vis = `<div class="frame qvisual"><div class="swatch" style="background:${q.swatch}" role="img" aria-label="Farbe"></div></div>`;
    } else if (q.clock) {
      vis = `<div class="frame qvisual">${clockSvg(q.clock[0], q.clock[1], 170)}</div>`;
    } else if (q.gapText) {
      vis = `<div class="frame qvisual"><div class="bigword long">${esc(q.gapText).replace('___', '<span class="gap" id="gap">&nbsp;</span>')}</div></div>`;
    } else if (q.t === 'tap') {
      vis = `<div class="frame qvisual"><div class="chips">${q.words.map((w, i) => `<button class="chip" data-tap="${i}">${esc(w)}</button>`).join('')}</div></div>`;
    } else if (q.big != null) {
      vis = `<div class="frame qvisual"><div class="bigword ${q.story ? 'story' : ''} ${q.long || String(q.big).length > 14 ? 'long' : ''}">${esc(q.big)}</div>${q.sub ? `<div class="muted" style="font-size:20px">${esc(q.sub)}</div>` : ''}${q.say ? speakBtn(q.say, q.sl) : ''}</div>`;
    }
    if (q.t === 'choice') {
      const sw = q.opts.some((o) => o.s), ck = q.opts.some((o) => o.c);
      const short = !q.left && q.opts.every((o) => String(o.l).length <= 11);
      const em = q.opts.some((o) => o.em);
      const cls = sw || ck || em ? 'two' : short ? (q.opts.length === 3 ? 'three' : 'two') : '';
      return vis + `<div class="opts ${cls}">${q.opts.map((o, i) => {
        if (o.s) return `<button class="opt sw" data-opt="${i}" aria-label="${esc(o.l)}"><span class="sq" style="background:${o.s}"></span></button>`;
        if (o.c) return `<button class="opt clk" data-opt="${i}" aria-label="${esc(o.l)}">${clockSvg(o.c[0], o.c[1], 96)}</button>`;
        if (o.em) return `<button class="opt em" data-opt="${i}" aria-label="Bild ${i + 1}">${o.l}</button>`;
        return `<button class="opt ${q.left ? 'left' : ''}" data-opt="${i}">${esc(o.l)}</button>`;
      }).join('')}</div>`;
    }
    if (q.t === 'tiles') {
      return vis + `<div class="slots" id="slots"></div><div class="tiles" id="tiles"></div>`;
    }
    if (q.t === 'num') {
      const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', q.dec ? ',' : q.neg ? '−' : '', '0', 'del'].concat(q.dec && q.neg ? ['', '−', ''] : []);
      return vis + `<div class="numdisp" id="numdisp" aria-live="polite"><span id="numval" class="ph">?</span>${q.unit ? `<span class="unit">${esc(q.unit)}</span>` : ''}</div>
        <div class="keypad">${keys.map((k) => k === '' ? '<span></span>' : `<button class="key ${k === 'del' ? 'del' : ''}" data-key="${k}" aria-label="${k === 'del' ? 'Löschen' : k === '−' ? 'Minus' : k}">${k === 'del' ? icon('backspace') : k}</button>`).join('')}</div>
        <button class="btn gold wide" data-act="check" id="checkbtn" disabled>${icon('check')}Prüfen</button>`;
    }
    if (q.t === 'match') {
      return `<div class="muted small" style="text-align:center">${esc(q.hint || 'Tippe links ein englisches Wort, dann rechts das passende deutsche.')}</div><div class="match"><div class="col">${Q.m.left.map((w, i) => `<button class="mbtn" data-ml="${i}">${esc(w)}</button>`).join('')}</div>
        <div class="col">${Q.m.right.map((w, i) => `<button class="mbtn ${q.emR ? 'em' : ''}" data-mr="${i}">${esc(w)}</button>`).join('')}</div></div>`;
    }
    return vis;
  }

  const speakBtn = (t, lang) => `<button class="speak small" data-say="${esc(t)}" ${lang ? `data-lang="${lang}"` : ''} aria-label="Anhören">${icon('speaker')}</button>`;
  // Text zum Vorlesen der Frage (Klasse 1–2): Rechenzeichen werden ausgesprochen
  function readText(q) {
    const realm = String(q.tid || (Q && Q.topic && Q.topic.id) || '').slice(0, 2);
    let t = q.prompt;
    if (!q.noread && !q.passage && realm !== 'en') {
      if (q.statement) t += ' ' + q.statement;
      else if (q.big != null && !q.gapText) t += ' ' + q.big;
      if (realm === 'sk' && q.t === 'choice' && q.opts.every((o) => !o.em && !o.s && !o.c)) t += '. ' + q.opts.map((o) => o.l).join(', oder ');
    }
    return String(t).replace(/___/g, ' Lücke ').replace(/ \+ /g, ' plus ').replace(/ − /g, ' minus ').replace(/ · /g, ' mal ').replace(/ : /g, ' geteilt durch ').replace(/ =/g, ' gleich ').replace(/°C/g, 'Grad');
  }
  function afterQuizRender() {
    const q = Q.qs[Q.i];
    if (q.t === 'tiles') drawTiles();
    if (Q.spoken) return;
    Q.spoken = true;
    if (q.listen || q.auto) setTimeout(() => speak(q.say, q.sl), 350);
    else if (S.kl === 1 && S.voice && !q.passage) setTimeout(() => speak(readText(q), 'de-DE'), 350);
  }
  function prepTiles(q) {
    const letters = q.target.split('');
    const pool = 'abcdefghiklmnoprstuw'.split('').filter((c) => !letters.includes(c));
    const extra = shuffle(pool).slice(0, letters.length > 6 ? 2 : 3);
    Q.tl = { tiles: shuffle(letters.concat(extra)).map((c, i) => ({ c, i, used: false })), placed: [], hints: 0 };
  }
  function drawTiles() {
    const q = Q.qs[Q.i], T = Q.tl;
    const slots = document.getElementById('slots'), tiles = document.getElementById('tiles');
    if (!slots) return;
    slots.innerHTML = q.target.split('').map((c, k) => {
      const p = T.placed[k];
      const st = Q.answered ? (Q.lastOk ? 'ok' : (p && p.c === c ? 'ok' : 'bad')) : '';
      return `<button class="slot ${p ? 'f' : ''} ${st}" data-slot="${k}" aria-label="Feld ${k + 1}">${p ? esc(p.c) : ''}</button>`;
    }).join('');
    tiles.innerHTML = T.tiles.map((t) => `<button class="tile ${t.used ? 'used' : ''}" data-tile="${t.i}">${esc(t.c)}</button>`).join('');
  }

  function startQuiz(tp, mode, qsOverride) {
    let qs = qsOverride || tp.gen();
    Q = { topic: tp, mode: mode || 'normal', qs, i: 0, correct: 0, mistakes: 0, combo: 0, maxCombo: 0, jokers: mode === 'exam' ? 0 : 2, answered: false, xp: 0, silver: 0, wrongs: 0, log: [], secs: tp.secs || [],
      label: mode === 'daily' ? 'Tagesquest' : mode === 'review' ? 'Fehler-Schmiede' : mode === 'preview' ? 'Vorschau' : tp.title };
    prepQuestion();
    go('quiz');
  }
  function prepQuestion() {
    const q = Q.qs[Q.i];
    Q.answered = false; Q.spoken = false; Q.qMist = 0;
    if (q.t === 'tiles') prepTiles(q);
    if (q.t === 'num') Q.nv = '';
    if (q.t === 'match') Q.m = { left: shuffle(q.pairs.map((p) => p[0])), right: shuffle(q.pairs.map((p) => p[1])), sel: null, done: 0 };
  }

  function answer(ok, solutionText) {
    if (Q.answered) return;
    Q.answered = true; Q.lastOk = ok;
    const q = Q.qs[Q.i], tp = Q.topic;
    const tid = q.tid || (tp && tp.id) || 'mix', pv = Q.mode === 'preview', ex = Q.mode === 'exam';
    if (!pv) S.tstats[tid] = S.tstats[tid] || { c: 0, w: 0 };
    if (ok) {
      Q.correct++; Q.combo++; Q.maxCombo = Math.max(Q.maxCombo, Q.combo);
      let sil = 5; if (!ex && Q.combo > 0 && Q.combo % 5 === 0) sil += 10;
      Q.xp += 10; Q.silver += sil;
      if (!pv) { S.correct++; S.tstats[tid].c++; [].concat(q.learn || []).forEach((w) => { S.words[w] = 1; }); }
      if (Q.mode === 'review') { S.mistakes = S.mistakes.filter((m) => m.id !== q.id); S.fixed = (S.fixed || 0) + 1; }
      if (ex) sfx.tap(); else { sfx.ok(); buzz(30); }
    } else {
      Q.mistakes++; Q.combo = 0;
      if (!pv) { S.wrong++; S.tstats[tid].w++; }
      if (Q.mode !== 'review' && q.t !== 'match' && !pv) {
        const copy = JSON.parse(JSON.stringify(q)); copy.id = copy.id || (Date.now() + '-' + rnd(1e6)); copy.tid = tid;
        S.mistakes = S.mistakes.filter((m) => !(m.prompt === copy.prompt && (m.big || m.gapText || m.say) === (copy.big || copy.gapText || copy.say))).concat([copy]).slice(-60);
      }
      if (ex) sfx.tap(); else { sfx.bad(); buzz([60, 40, 60]); }
    }
    if (!pv) save();
    if (ex) {
      // Prüfung: keine Rückmeldung, erst am Ende wird ausgewertet
      Q.log.push({ q: [q.prompt, q.statement, q.gapText, q.big].filter(Boolean).join(' – '), sol: solutionText, ok, tip: q.tip, pts: q.pts || 1, sec: q.sec || 0 });
      const ref = Q, i = Q.i;
      setTimeout(() => { if (Q === ref && Q.i === i && view.name === 'quiz') nextQ(); }, 650);
      return;
    }
    if (q.sayAfter) setTimeout(() => speak(q.sayAfter, q.sl), 250);
    showSheet(ok, solutionText, q.tip);
    const jk = document.querySelector('.joker'); if (jk) jk.disabled = true;
  }
  const PRAISE = ['Richtig!', 'Stark!', 'Super gemacht!', 'Wie ein echter Held!', 'Genau!', 'Klasse!', 'Meisterhaft!'];
  function showSheet(ok, sol, tip) {
    const el = document.getElementById('sheet');
    const last = Q.i === Q.qs.length - 1;
    el.className = 'sheet ' + (ok ? 'ok' : 'bad');
    el.innerHTML = `<div class="head"><span class="badge">${icon(ok ? 'check' : 'x')}</span>${ok ? pick(PRAISE) : 'Nicht ganz!'}</div>
      ${!ok && sol ? `<div class="sol">Richtig ist: <b>${esc(sol)}</b></div>` : ''}
      ${tip && (!ok || Q.qs[Q.i].t === 'match') ? `<div class="tip">${icon('jester')}<span>${esc(tip)}</span></div>` : ''}
      <button class="btn gold" data-act="next">${last ? 'Ergebnis ansehen' : 'Weiter'}</button>`;
    requestAnimationFrame(() => el.classList.add('show'));
    setTimeout(() => { const b = el.querySelector('button'); if (b) b.focus({ preventScroll: true }); }, 300);
  }
  function nextQ() {
    if (Q.i < Q.qs.length - 1) { Q.i++; prepQuestion(); render(); window.scrollTo(0, 0); return; }
    finishQuiz();
  }
  function finishQuiz() {
    if (Q.mode === 'preview') { sfx.win(); go('packedit'); toast(`Vorschau: ${Q.correct} von ${Q.qs.length} richtig`); return; }
    if (Q.mode === 'exam') { finishExam(); return; }
    const total = Q.qs.length, wrong = total - Q.correct;
    let seal = false;
    const stars = wrong === 0 ? 3 : wrong <= 2 ? 2 : Q.correct >= total / 2 ? 1 : 0;
    let bonus = '';
    const before = rankOf(S.xp);
    if (Q.mode === 'normal') {
      const old = S.stars[Q.topic.id] || 0;
      if (stars > old) { const b = (stars - old) * 20; Q.silver += b; S.stars[Q.topic.id] = stars; bonus = `Neuer Sternen-Rekord: +${b} Silber Bonus!`; }
      S.plays[Q.topic.id] = (S.plays[Q.topic.id] || 0) + 1;
    }
    if (Q.mode === 'normal' && Q.topic.kind === 'boss') {
      S.boss = S.boss || {};
      const pid = Q.topic.pack, was = S.boss[pid];
      if (Q.correct >= 12) {
        seal = true;
        if (!was) { Q.silver += 100; bonus = (bonus ? bonus + ' ' : '') + 'Bossprüfung bestanden! Das Siegel der Gilde gehört dir: +100 Silber.'; }
        else bonus = (bonus ? bonus + ' ' : '') + 'Bossprüfung wieder bestanden. Stark!';
        if (!was || Q.correct > was.c) S.boss[pid] = { d: today(), c: Q.correct };
      } else bonus = (bonus ? bonus + ' ' : '') + `Für das Siegel brauchst du 12 richtige, du hattest ${Q.correct}. Übe noch etwas und versuch es nochmal!`;
    }
    if (Q.mode === 'daily' && S.daily !== today()) {
      S.streak.n = S.streak.last === yesterday() ? S.streak.n + 1 : (S.streak.last === today() ? S.streak.n : 1);
      S.streak.last = today(); S.daily = today(); S.best = Math.max(S.best || 0, S.streak.n); Q.silver += 50; bonus = 'Tagesquest erfüllt: +50 Silber!';
    }
    if (Q.mode === 'review') bonus = S.mistakes.length ? `Noch ${S.mistakes.length} in der Fehler-Schmiede.` : 'Die Fehler-Schmiede ist leer. Großartig!';
    S.xp += Q.xp; S.silver += Q.silver; save();
    const after = rankOf(S.xp);
    go({ name: 'result', res: { label: Q.label, stars, correct: Q.correct, total, xp: Q.xp, silver: Q.silver, bonus, seal, daily: Q.mode === 'daily', again: Q.mode === 'normal' } });
    if (stars >= 2) sfx.win(); else sfx.coin();
    const aw = checkAwards();
    if (after > before || aw.length) setTimeout(() => celebrate(after > before ? after : -1, aw), 900);
  }
  function celebrate(rankIdx, aw) {
    sfx.win();
    const r = rankIdx >= 0 ? RANKS[rankIdx] : null;
    modal(`<div class="eyebrow">Die Gilde verkündet</div>
      ${r ? `${crest(S.emblem, S.color)}<h2 class="title-deco" style="font-size:32px">Rang ${r.r}!</h2><div style="font-size:20px;font-weight:700">Du bist jetzt: ${r.t}</div>` : ''}
      ${aw.length ? `${r ? divider : ''}<div style="font-size:19px;font-weight:700">${aw.length === 1 ? 'Neues Trophäen-Wappen verdient!' : aw.length + ' neue Trophäen-Wappen verdient!'}</div>
        <div class="awardrow">${aw.map((k) => `<div>${crest(k, S.color, 'cr')}<span>${EMBLEMS[k].name}</span></div>`).join('')}</div>
        <div class="muted small">Du kannst ${aw.length === 1 ? 'es' : 'sie'} in der Schatzkammer anlegen.</div>` : ''}
      <button class="btn gold wide" data-act="close">Hurra!</button>`);
  }
  /* ---------- Abschlussprüfungen Klasse 10 (exams.js) ---------- */
  const EXAMS = window.EXAMS;
  const FACH = { de: 'Deutsch', ma: 'Mathe', en: 'Englisch' };
  const exById = (id) => EXAMS.LIST.find((e) => e.id === id);
  const noteOf = (pct) => EXAMS.NOTEN.find((n) => pct >= n[0]);
  const NOTWORT = { 1: 'sehr gut', 2: 'gut', 3: 'befriedigend', 4: 'ausreichend', 5: 'mangelhaft', 6: 'ungenügend' };
  let EXSEL = '';
  function examPassed(id) {
    const r = (S.exams || {})[id];
    if (!r) return false;
    const ns = ['de', 'ma', 'en'].map((f) => r[f] && r[f].best);
    if (ns.some((n) => !n)) return false;
    return ns.reduce((a, b) => a + b, 0) / 3 <= 4 && !ns.includes(6) && ns.filter((n) => n === 5).length <= 1;
  }
  function examHint() {
    const done = EXAMS.LIST.filter((e) => examPassed(e.id)).map((e) => e.short);
    if (done.length) return 'Bestanden: ' + done.join(', ');
    const mine = EXAMS.LIST.find((e) => e.sf === sfOf());
    return `${mine.short} für deine Schulform · Deutsch, Mathe, Englisch`;
  }
  const qKey = (x) => [x.prompt, x.statement, x.gapText, x.big, x.ans, x.opts ? x.opts[x.a].l : ''].join('|');
  function examQs(ex, fach) {
    const part = ex.parts[fach], qs = [], kl = S.kl, seen = new Set();
    S.kl = 10; // Prüfungsniveau Klasse 10
    try {
      part.sections.forEach((sec, si) => {
        let got = [];
        if (sec.read) {
          const all = reading(pick(sec.read), fach === 'en' ? 'en' : 'de');
          got = shuffle(all.map((q, i) => i)).slice(0, sec.n).sort((a, b) => a - b).map((i) => all[i]);
        } else {
          let src = [];
          for (let k = 0; got.length < sec.n && k < sec.n * 8; k++) {
            if (!src.length) src = shuffle(sec.src.slice());
            const id = src.pop();
            let q = null;
            if (id === 'pool') {
              const free = (sec.pool || []).filter((p) => !seen.has(p[0]));
              if (free.length) { const [pr, c, w, tip] = pick(free); q = choice({ prompt: pr, tip }, c, w); q.tid = `exam-${ex.id}-${fach}`; }
            } else {
              const tp = topic(id);
              if (tp) {
                q = shuffle(tp.gen().filter((x) => (x.t === 'choice' || x.t === 'num') && !x.passage && !x.listen && !seen.has(qKey(x))))[0] || null;
                if (q) q.tid = id;
              }
            }
            if (!q) continue;
            seen.add(id === 'pool' ? q.prompt : qKey(q)); seen.add(qKey(q));
            got.push(q);
          }
        }
        got.forEach((q) => { q.sec = si; q.pts = sec.pts; qs.push(q); });
      });
    } finally { S.kl = kl; }
    return qs;
  }
  function examIntro(id, fach) {
    const ex = exById(id), part = ex && ex.parts[fach];
    if (!part) return;
    const n = part.sections.reduce((a, s) => a + s.n, 0), pts = part.sections.reduce((a, s) => a + s.n * s.pts, 0);
    EXSEL = id + ':' + fach;
    modal(`<div class="eyebrow">${esc(ex.short)} · Prüfungsfach</div><h2 class="title-deco" style="font-size:30px">${FACH[fach]}</h2>
      <div class="exparts">${part.sections.map((s) => `<div><span>${esc(s.name)}</span><b>${s.n} × ${s.pts} P.</b></div>`).join('')}</div>
      <div style="font-weight:700">${n} Aufgaben · ${pts} Punkte · etwa ${part.min} Minuten</div>
      <p class="muted small" style="margin:0">Wie in der echten Prüfung: kein Narr, keine Tipps, und erst am Ende erfährst du, was richtig war. Ab 50 % der Punkte hast du bestanden (Note 4).</p>
      <div class="row"><button class="btn ghost" data-act="close">Später</button><button class="btn gold" data-act="exgo">Prüfung starten</button></div>`);
  }
  function startExam(id, fach) {
    const ex = exById(id);
    if (!ex || !ex.parts[fach]) return;
    const qs = examQs(ex, fach);
    startQuiz({ id: `exam-${id}-${fach}`, title: `${ex.short} · ${FACH[fach]}`, realm: fach, exam: { id, fach }, secs: ex.parts[fach].sections.map((s) => s.name) }, 'exam', qs);
  }
  function finishExam() {
    const ex = exById(Q.topic.exam.id), fach = Q.topic.exam.fach, part = ex.parts[fach];
    const secs = part.sections.map((s) => ({ name: s.name, got: 0, max: 0 }));
    Q.log.forEach((l) => { secs[l.sec].max += l.pts; if (l.ok) secs[l.sec].got += l.pts; });
    const p = secs.reduce((a, s) => a + s.got, 0), max = secs.reduce((a, s) => a + s.max, 0);
    const pct = max ? Math.round((p / max) * 100) : 0;
    const note = noteOf(pct)[1];
    S.exams = S.exams || {};
    const R0 = S.exams[ex.id] = S.exams[ex.id] || {};
    const old = R0[fach], wasPassed = examPassed(ex.id);
    const better = !old || note < old.best;
    R0[fach] = { p, max, note, best: old ? Math.min(old.best, note) : note, d: today(), n: ((old && old.n) || 0) + 1 };
    let bonus = '';
    const bs = [0, 120, 90, 60, 40, 0, 0][note];
    if (better && bs) { Q.silver += bs; bonus = `${old ? 'Neue Bestnote' : 'Erste Prüfung geschrieben'}: +${bs} Silber!`; }
    else if (note >= 5) bonus = 'Schau dir unten an, was noch nicht geklappt hat. Die falschen Aufgaben liegen jetzt in der Fehler-Schmiede.';
    const nowPassed = examPassed(ex.id);
    if (nowPassed && !wasPassed) { Q.silver += 150; bonus = (bonus ? bonus + ' ' : '') + 'Alle drei Fächer bestanden – dein Abschlusszeugnis ist fertig: +150 Silber!'; }
    const before = rankOf(S.xp);
    S.xp += Q.xp; S.silver += Q.silver; save();
    const after = rankOf(S.xp);
    go({ name: 'examres', res: { ex: ex.id, fach, secs, p, max, pct, note, log: Q.log, xp: Q.xp, silver: Q.silver, bonus, passed: nowPassed, all: ['de', 'ma', 'en'].every((f) => R0[f]) } });
    if (note <= 4) sfx.win(); else sfx.coin();
    const aw = checkAwards();
    if (after > before || aw.length) setTimeout(() => celebrate(after > before ? after : -1, aw), 900);
  }
  function setKl(n) {
    if (!(n >= 1 && n <= 10) || n === S.kl) return;
    const up = n > S.kl; S.kl = n; save(); render();
    if (up) {
      sfx.win();
      const neu = TOPICS.filter((t) => t.kl[0] === n && sfOk(t)).length;
      modal(`<div class="eyebrow">Die Gilde verkündet</div>${crest(S.emblem, S.color)}<h2 class="title-deco" style="font-size:30px">Willkommen in Klasse ${n}!</h2>
        <div style="font-size:18px;font-weight:700">${neu} neue Themen warten auf dich.</div><div class="muted small">Die Themen aus früheren Klassen findest du in jedem Fach unter „Wiederholen“.${n === 10 ? ' Neu: In der Prüfungshalle warten drei Abschlussprüfungen!' : ''}</div>
        <button class="btn gold wide" data-act="close">Los geht's!</button>`);
    } else { sfx.tap(); toast(`Jetzt wird für Klasse ${n} geübt.`); }
  }
  function setSf(k) {
    if (!SFS[k] || k === sfOf()) return;
    S.sf = k; save(); sfx.tap(); render();
    toast(`Schulform: ${SFS[k].name}. Die Themen wurden angepasst.`);
  }
  function switchProfile(id) {
    if (!P.ids.includes(id)) return;
    P.active = id; saveP(); S = loadProfile(id); Q = null; sfx.tap();
    go('home');
    const aw = checkAwards(); if (aw.length) setTimeout(() => celebrate(-1, aw), 400);
  }

  function rankUp(i) {
    const r = RANKS[i];
    sfx.win();
    modal(`<div class="eyebrow">Die Gilde verkündet</div>
      ${crest(S.emblem, S.color)}
      <h2 class="title-deco" style="font-size:32px">Rang ${r.r}!</h2>
      <div style="font-size:20px;font-weight:700">Du bist jetzt: ${r.t}</div>
      ${divider}
      <button class="btn gold wide" data-act="close">Hurra!</button>`);
  }
  function modal(html) {
    closeModal();
    const d = document.createElement('div'); d.className = 'modal-bg';
    d.innerHTML = `<div class="frame modal" role="dialog" aria-modal="true">${html}</div>`;
    document.body.appendChild(d);
  }
  function closeModal() { document.querySelectorAll('.modal-bg').forEach((m) => m.remove()); }
  function toast(t) { const d = document.createElement('div'); d.className = 'toast'; d.textContent = t; document.body.appendChild(d); setTimeout(() => d.remove(), 1800); }
  function askLeave() {
    if (Q && Q.mode === 'exam') {
      modal(`<h2>Prüfung abbrechen?</h2><p style="margin:0" class="muted">Die Prüfung wird nicht gewertet. Du kannst sie jederzeit neu beginnen.</p>
      <div class="row"><button class="btn ghost" data-act="close">Weiterschreiben</button><button class="btn gold" data-act="leaveyes">Abbrechen</button></div>`);
      return;
    }
    modal(`<h2>Dungeon verlassen?</h2><p style="margin:0" class="muted">Dein Fortschritt in diesem Dungeon geht verloren.</p>
      <div class="row"><button class="btn ghost" data-act="close">Bleiben</button><button class="btn gold" data-act="leaveyes">Verlassen</button></div>`);
  }

  function daily() {
    const pickT = (r) => shuffle(TOPICS.filter((t) => t.realm === r && !t.reading && shown(t))).slice(0, 3);
    let qs = shuffle([].concat(...realmList().map((r) => pickT(r)))).slice(0, 12).map((t) => { const q = shuffle(t.gen().filter((x) => x.t !== 'match'))[0]; q.tid = t.id; return q; });
    const act = myPacks().filter((p) => { const n = dueDays(p); return n === null || n >= 0; });
    if (act.length) {
      const pq = shuffle([].concat(...act.map((p) => PK.gen(p, 'mix', S.kl, 4).filter((q) => q.t !== 'match').map((q) => { q.tid = `pk-${p.id}-mix`; return q; })))).slice(0, 4);
      qs = shuffle(qs.slice(0, 12 - pq.length).concat(pq));
    }
    startQuiz({ id: 'daily', title: 'Tagesquest', realm: 'de' }, 'daily', qs);
  }
  function review() {
    const qs = shuffle(S.mistakes).slice(0, 10).map((m) => {
      const q = JSON.parse(JSON.stringify(m));
      if (q.t === 'choice') {
        const fixedOrder = ['der', 'die', 'das', 'Nomen', 'Verb', 'Präsens', '.', 'Das', 'stimmt', 'right', 'schwimmt', 'ja', 'leitet Strom', 'Namenwort (Nomen)', '<', '1', 'cm', 'richtig', 'wahr'].includes(q.opts[0].l) || (q.opts.length === 2 && q.opts[0].l.toLowerCase() === q.opts[1].l.toLowerCase());
        if (!fixedOrder) { const c = q.opts[q.a]; q.opts = shuffle(q.opts); q.a = q.opts.indexOf(c); }
      }
      return q;
    });
    startQuiz({ id: 'review', title: 'Fehler-Schmiede', realm: 'de' }, 'review', qs);
  }

  /* ---------- Eingaben ---------- */
  document.addEventListener('click', (ev) => {
    const b = ev.target.closest('button');
    if (!b) return;
    const d = b.dataset;
    if (d.say) { speak(d.say, d.lang); return; }
    if (b.closest('.gloss') && Q) { /* handled by toggle */ }
    if (d.go) { sfx.tap(); go(d.go); return; }
    if (d.realm) { sfx.tap(); go({ name: 'realm', realm: d.realm }); return; }
    if (d.topic) { sfx.tap(); startQuiz(topic(d.topic)); return; }
    if (d.pack) { sfx.tap(); go({ name: 'pack', id: d.pack }); return; }
    if (d.pq) { const pk = packById(view.id); if (pk) { sfx.tap(); startQuiz(packTopic(pk, d.pq)); } return; }
    if (d.kid && DRAFT) { const k = DRAFT.kids; DRAFT.kids = k.includes(d.kid) ? k.filter((x) => x !== d.kid) : k.concat([d.kid]); render(); return; }
    if (d.mal && DRAFT) { toggleIn(DRAFT.ma.mal, +d.mal); render(); return; }
    if (d.pm && DRAFT) { toggleIn(DRAFT.ma.pm, +d.pm); render(); return; }
    if (d.mtop && DRAFT) { toggleIn(DRAFT.ma.topics, d.mtop); render(); return; }
    if (d.pedit) { const pk = packById(d.pedit); if (pk) { DRAFT = JSON.parse(JSON.stringify(Object.assign(emptyDraft(), pk))); go('packedit'); } return; }
    if (d.pshare) { const pk = packById(d.pshare); if (pk) textModal('Lernpaket teilen', PK.toText(pk), 'Diesen Text können Sie per WhatsApp oder E-Mail an andere Eltern schicken. Dort in der App unter „Lernpaket als Text einfügen“ übernehmen.'); return; }
    if (d.pdel) {
      const pk = packById(d.pdel);
      if (pk) { DELID = pk.id; modal(`<h2>Lernpaket löschen?</h2><p class="muted" style="margin:0">„${esc(pk.title)}“ verschwindet für alle Kinder. Sterne und Silber, die schon verdient wurden, bleiben.</p>
        <div class="row"><button class="btn ghost" data-act="close">Nein</button><button class="btn gold" data-act="pdelyes">Ja, löschen</button></div>`); }
      return;
    }
    if (d.tab) { go({ name: 'book', tab: d.tab }); return; }
    if (d.col) { const nm = document.getElementById('nm'); view.nm = nm ? nm.value : ''; view.color = d.col; render(); return; }
    if (d.buy) { buy(d.buy); return; }
    if (d.prof) { switchProfile(d.prof); return; }
    if (d.okl) { const nm = document.getElementById('nm'); view.nm = nm ? nm.value : ''; view.kl = +d.okl; sfx.tap(); render(); return; }
    if (d.kl) { setKl(+d.kl); return; }
    if (d.osf) { const nm = document.getElementById('nm'); view.nm = nm ? nm.value : ''; view.sf = d.osf; sfx.tap(); render(); return; }
    if (d.sf) { setSf(d.sf); return; }
    if (d.exam) { sfx.tap(); examIntro(...d.exam.split(':')); return; }
    if (d.zeug) { sfx.tap(); go({ name: 'zeugnis', ex: d.zeug }); return; }
    if (d.cur) { S.cur = d.cur; save(); sfx.tap(); render(); toast(d.cur === 'gold' ? 'Mathe rechnet jetzt mit Gold & Silber' : 'Mathe rechnet jetzt mit Euro & Cent'); return; }
    if (d.opt != null && view.name === 'quiz') { pickOpt(+d.opt, b); return; }
    if (d.tap != null && view.name === 'quiz') { tapWord(+d.tap, b); return; }
    if (d.tile != null && view.name === 'quiz') { placeTile(+d.tile); return; }
    if (d.slot != null && view.name === 'quiz') { removeTile(+d.slot); return; }
    if (d.ml != null || d.mr != null) { matchTap(b, d); return; }
    if (d.key != null && view.name === 'quiz') { numKey(d.key); return; }
    const act = d.act;
    if (!act) return;
    const A = {
      start() {
        const nm = (document.getElementById('nm').value || '').trim();
        if (!nm) { toast('Bitte gib deinen Namen ein.'); document.getElementById('nm').focus(); return; }
        if (P.ids.length >= MAXP) { toast('Es gibt schon 4 Abenteurer.'); return; }
        if (!view.kl) { toast('Bitte wähle deine Klasse.'); return; }
        const id = 'p' + Date.now().toString(36);
        S = fresh(); S.name = nm.slice(0, 16); S.color = view.color || 'burgund'; S.kl = view.kl; S.sf = view.kl >= 5 ? view.sf || 'rs' : 'rs';
        P.ids.push(id); P.active = id; saveP(); save(); Q = null; sfx.win(); go('home');
      },
      daily, review,
      exgo() { closeModal(); const [id, f] = (EXSEL || '').split(':'); startExam(id, f); },
      next: nextQ,
      check: checkNum,
      joker,
      leave: askLeave,
      leaveyes() { closeModal(); backFromQuiz(); },
      close: closeModal,
      again() { startQuiz(Q.topic); },
      resback: backFromQuiz,
      parents() { openParents(); },
      gateok: gateOk,
      parentsback: parentsBack,
      packnew() { DRAFT = emptyDraft(); go('packedit'); },
      packpaste() {
        modal(`<h2>Lernpaket einfügen</h2><p class="muted small" style="margin:0">Fügen Sie hier einen Lernpaket-Text ein, zum Beispiel aus WhatsApp oder von einem KI-Assistenten. Eine einfache Wortliste geht auch.</p>
          <textarea id="pastetxt" class="ta" rows="9" placeholder="LERNPAKET&#10;Titel: Diktat Woche 12&#10;&#10;[Lernwörter]&#10;Fahr-rad, der Helm, fahren"></textarea>
          <div class="row"><button class="btn ghost" data-act="close">Abbrechen</button><button class="btn gold" data-act="pasteok">Übernehmen</button></div>`);
      },
      pasteok() {
        const t = (document.getElementById('pastetxt') || {}).value || '';
        if (!t.trim()) { toast('Das Feld ist noch leer.'); return; }
        if (importText(t)) closeModal();
      },
      editcancel() { DRAFT = null; go('parents'); },
      packsave() {
        const d = DRAFT;
        if (!d) return;
        if (!PK.kinds(d).length) { toast('Bitte Lernwörter, Vokabeln, Mathe oder Fragen eintragen.'); return; }
        const kids = d.kids.filter((k) => P.ids.includes(k));
        if (P.ids.length && !kids.length) { toast('Bitte mindestens ein Kind auswählen.'); return; }
        const old = packById(d.id);
        const pk = { id: d.id || 'k' + Date.now().toString(36), title: String(d.title || '').trim().slice(0, 40) || 'Lernpaket', due: d.due || '', kids, de: d.de || '', en: d.en || '', qs: d.qs || '', ma: d.ma, created: old ? old.created : Date.now() };
        if (old) PACKS[PACKS.indexOf(old)] = pk; else PACKS.push(pk);
        savePacks(); DRAFT = null; sfx.win(); go('parents');
        toast('Gespeichert! Es erscheint als Sonderauftrag auf der Startseite.');
      },
      packprev() {
        if (!DRAFT || !PK.kinds(DRAFT).length) { toast('Noch nichts zum Üben eingetragen.'); return; }
        const qs = PK.gen(DRAFT, 'mix', S.kl, 10);
        if (!qs.length) { toast('Daraus konnten keine Aufgaben gebaut werden.'); return; }
        startQuiz({ id: 'preview', title: 'Vorschau', realm: 'pk' }, 'preview', qs);
      },
      kicopy() { textModal('Vorlage für die KI', PK.KI, 'Kopieren und zusammen mit dem Foto an den KI-Assistenten schicken. Die Antwort dann hier einfügen.'); },
      copytxt() { copyText(MODALTXT); },
      sharetxt() { try { window.AndroidTTS.share(MODALTXT); } catch (e) { copyText(MODALTXT); } },
      pdelyes() { PACKS = PACKS.filter((x) => x.id !== DELID); savePacks(); closeModal(); render(); toast('Lernpaket gelöscht.'); },
      sound() { S.sound = !S.sound; save(); render(); },
      voice() { S.voice = !S.voice; save(); render(); },
      testvoice() { speak('Hello! Welcome to Velmora, brave adventurer!'); },
      rename() {
        modal(`<h2>Namen ändern</h2><div class="field"><label for="nm2">Neuer Name</label><input id="nm2" maxlength="16" value="${esc(S.name)}"></div>
          <div class="row"><button class="btn ghost" data-act="close">Abbrechen</button><button class="btn gold" data-act="saveName">Speichern</button></div>`);
      },
      saveName() { const v = (document.getElementById('nm2').value || '').trim(); if (v) { S.name = v.slice(0, 16); save(); } closeModal(); render(); },
      reset() {
        modal(`<h2>${esc(S.name)} löschen?</h2><p class="muted" style="margin:0">Rang, Silber, Sterne und Wappen von ${esc(S.name)} gehen verloren. Die anderen Abenteurer bleiben, wie sie sind.</p>
          <div class="row"><button class="btn ghost" data-act="close">Nein</button><button class="btn gold" data-act="resetyes">Ja, löschen</button></div>`);
      },
      resetyes() {
        ls.del(KEY + '-' + P.active);
        P.ids = P.ids.filter((x) => x !== P.active); P.active = null; saveP();
        S = fresh(); Q = null; closeModal();
        go(P.ids.length ? 'profiles' : 'onboard');
      },
      newprof() { if (P.ids.length >= MAXP) { toast('Es gibt schon 4 Abenteurer.'); return; } go({ name: 'onboard', fromProfiles: true }); },
      cur() { S.cur = S.cur === 'gold' ? 'eur' : 'gold'; save(); render(); },
    };
    if (A[act]) A[act]();
  });
  document.addEventListener('input', (e) => {
    const f = e.target.dataset && e.target.dataset.f;
    if (!f || view.name !== 'packedit' || !DRAFT) return;
    DRAFT[f] = e.target.value;
    if (f === 'de' || f === 'en' || f === 'qs') updStatus(f);
  });
  document.addEventListener('toggle', (e) => { const c = e.target.classList; if (!c) return; if (c.contains('mtops') && DRAFT) DRAFT._mopen = e.target.open; if (c.contains('gloss') && Q) Q.glossOpen = e.target.open; if (c.contains('older')) view.older = e.target.open; }, true);
  document.addEventListener('keydown', (e) => {
    if (view.name !== 'quiz' || !Q || e.target.tagName === 'INPUT') return;
    const q = Q.qs[Q.i];
    if (Q.answered) { if (e.key === 'Enter') { const n = document.querySelector('[data-act="next"]'); if (n) { e.preventDefault(); n.click(); } } return; }
    if (q.t !== 'num') return;
    if (/^[0-9]$/.test(e.key)) numKey(e.key);
    else if (e.key === ',' || e.key === '.') numKey(',');
    else if (e.key === '-') numKey('−');
    else if (e.key === 'Backspace') numKey('del');
    else if (e.key === 'Enter') { e.preventDefault(); checkNum(); }
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.id === 'gate') { e.preventDefault(); gateOk(); } });
  document.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.id === 'nm') { const b = document.querySelector('[data-act="start"]'); if (b) b.click(); } });

  function pickOpt(i, btn) {
    if (Q.answered) return;
    const q = Q.qs[Q.i];
    const ok = i === q.a;
    const all = document.querySelectorAll('.opt');
    const co = q.opts[q.a], sol = co.s ? `${co.key} (${co.l})` : co.em ? `${co.l} ${co.name || co.key}` : co.l;
    if (Q.mode === 'exam') {
      all.forEach((el, k) => el.classList.add(k === i ? 'picked' : 'dim'));
      const g = document.getElementById('gap'); if (g) g.textContent = q.opts[i].l;
      answer(ok, sol); return;
    }
    all.forEach((el, k) => {
      if (k === q.a) { el.classList.add('ok'); el.insertAdjacentHTML('beforeend', `<span class="mark">${icon('check')}</span>`); }
      else if (k === i) { el.classList.add('bad'); el.insertAdjacentHTML('beforeend', `<span class="mark">${icon('x')}</span>`); }
      else el.classList.add('dim');
    });
    const gap = document.getElementById('gap'); if (gap) gap.textContent = q.opts[q.a].l;
    answer(ok, sol);
  }
  function tapWord(i, btn) {
    if (Q.answered) return;
    const q = Q.qs[Q.i];
    const chips = document.querySelectorAll('.chip');
    const hit = q.ok.includes(i);
    q.ok.forEach((k) => chips[k].classList.add('ok'));
    if (!hit) btn.classList.add('bad');
    answer(hit, q.ok.map((k) => q.words[k].replace(/[.,!?]$/, '')).join(', '));
  }
  function placeTile(idx) {
    if (Q.answered) return;
    const T = Q.tl, t = T.tiles.find((x) => x.i === idx);
    const q = Q.qs[Q.i];
    if (!t || t.used || T.placed.length >= q.target.length) return;
    t.used = true; T.placed.push(t); sfx.tap(); drawTiles();
    if (T.placed.length === q.target.length) {
      const word = T.placed.map((x) => x.c).join('');
      setTimeout(() => { answer(word === q.target, q.target); drawTiles(); if (word === q.target) speak(q.say, q.sl); }, 200);
    }
  }
  function removeTile(k) {
    if (Q.answered) return;
    const T = Q.tl;
    if (k < T.hints) return;
    const removed = T.placed.splice(k);
    removed.forEach((t) => { t.used = false; });
    drawTiles();
  }
  function drawNum() {
    const v = document.getElementById('numval'), c = document.getElementById('checkbtn');
    if (!v) return;
    v.textContent = Q.nv || '?'; v.className = Q.nv ? '' : 'ph';
    if (c) c.disabled = !/[0-9]/.test(Q.nv) || Q.answered;
  }
  function numKey(k) {
    if (Q.answered) return;
    const q = Q.qs[Q.i];
    if (k === 'del') Q.nv = Q.nv.slice(0, -1);
    else if (k === ',') { if (q.dec && !Q.nv.includes(',')) Q.nv = (/[0-9]$/.test(Q.nv) ? Q.nv : Q.nv + '0') + ','; }
    else if (k === '−') { if (q.neg) Q.nv = Q.nv[0] === '−' ? Q.nv.slice(1) : '−' + Q.nv; }
    else if (Q.nv.length < 9) { if (Q.nv === '0') Q.nv = k; else if (Q.nv === '−0') Q.nv = '−' + k; else Q.nv += k; }
    sfx.tap(); drawNum();
  }
  function checkNum() {
    if (Q.answered || !/[0-9]/.test(Q.nv)) return;
    const q = Q.qs[Q.i];
    const val = Number(Q.nv.replace('−', '-').replace(',', '.'));
    const ok = Math.abs(val - q.ans) < 1e-9;
    const box = document.getElementById('numdisp');
    if (box) box.classList.add(Q.mode === 'exam' ? 'picked' : ok ? 'ok' : 'bad');
    document.querySelectorAll('.key').forEach((k) => { k.disabled = true; });
    const c = document.getElementById('checkbtn'); if (c) c.style.display = 'none';
    answer(ok, numText(q));
  }
  function joker() {
    if (!Q.jokers || Q.answered) return;
    const q = Q.qs[Q.i];
    if (q.t === 'choice') {
      const wrong = shuffle(q.opts.map((o, i) => i).filter((i) => i !== q.a)).slice(0, q.opts.length >= 4 ? 2 : 1);
      const els = document.querySelectorAll('.opt');
      wrong.forEach((i) => els[i].classList.add('gone'));
    } else if (q.t === 'tiles') {
      const T = Q.tl;
      // Falsch gelegte Buchstaben zurücklegen, dann nächsten richtigen setzen
      let k = 0; while (k < T.placed.length && T.placed[k].c === q.target[k]) k++;
      T.placed.splice(k).forEach((t) => { t.used = false; });
      if (k < q.target.length) {
        const t = T.tiles.find((x) => !x.used && x.c === q.target[k]);
        if (t) { t.used = true; T.placed.push(t); T.hints = k + 1; }
      }
      drawTiles();
      if (T.placed.length === q.target.length) setTimeout(() => { answer(true, q.target); drawTiles(); }, 200);
    } else if (q.t === 'num') {
      const t = ansStr(q);
      if (t.length === 1) { toast(`Tipp: Die Lösung liegt zwischen ${q.neg ? sgn(q.ans - 2) : Math.max(0, q.ans - 2)} und ${q.ans + 2}.`); }
      else {
        let k = 0; while (k < Q.nv.length && Q.nv[k] === t[k]) k++;
        Q.nv = t.slice(0, Math.min(k + 1, t.length - 1));
        drawNum();
        toast('Der Narr verrät dir den Anfang!');
      }
    } else return;
    Q.jokers--; sfx.coin();
    const jk = document.querySelector('.joker');
    if (jk) { jk.innerHTML = `${icon('jester')}Tipp vom Narren (${Q.jokers})`; jk.disabled = !Q.jokers; }
  }
  function matchTap(b, d) {
    if (Q.answered) return;
    const M = Q.m, q = Q.qs[Q.i];
    if (d.ml != null) {
      document.querySelectorAll('[data-ml]').forEach((x) => x.classList.remove('sel'));
      b.classList.add('sel'); M.sel = +d.ml; speak(M.left[M.sel], q.sl); return;
    }
    if (M.sel == null) { toast('Tippe zuerst links ein Wort.'); return; }
    const en = M.left[M.sel], de = M.right[+d.mr];
    const ok = q.pairs.some((p) => p[0] === en && p[1] === de);
    const lb = document.querySelector(`[data-ml="${M.sel}"]`);
    if (ok) {
      lb.classList.remove('sel'); lb.classList.add('done'); b.classList.add('done'); M.sel = null; M.done++; sfx.ok();
      if (M.done === q.pairs.length) answer(Q.qMist === 0, null);
    } else {
      Q.qMist++; b.classList.add('bad'); sfx.bad(); buzz(60); setTimeout(() => b.classList.remove('bad'), 400);
    }
  }
  function buy(key) {
    const [kind, id] = key.split(':');
    const o = kind === 'e' ? EMBLEMS[id] : COLORS[id];
    if (o.award && !S.owned.includes(id)) { const [c, m] = AWARDS[id].prog(); toast(`${AWARDS[id].need} (${Math.min(c, m)} / ${m})`); return; }
    if (S.owned.includes(id)) {
      if (kind === 'e') S.emblem = id; else S.color = id;
      save(); sfx.tap(); render(); return;
    }
    if (S.silver < o.price) {
      const m = money(o.price - S.silver);
      toast(`Dir fehlen noch ${m.g ? m.g + ' Gold ' : ''}${m.s ? m.s + ' Silber' : ''}`.trim());
      return;
    }
    modal(`<h2>${o.name} kaufen?</h2>${kind === 'e' ? crest(id, S.color) : crest(S.emblem, id)}
      <div class="pill" style="font-size:18px">${priceHtml(o.price)}</div>
      <div class="row"><button class="btn ghost" data-act="close">Nein</button><button class="btn gold" id="buyyes">Kaufen</button></div>`);
    document.getElementById('buyyes').onclick = () => {
      S.silver -= o.price; S.owned.push(id);
      if (kind === 'e') S.emblem = id; else S.color = id;
      save(); closeModal(); sfx.coin(); toast(`${o.name} gehört jetzt dir!`); render();
    };
  }

  if (P.active && view.name === 'home') { const aw0 = checkAwards(); if (aw0.length) setTimeout(() => celebrate(-1, aw0), 500); }
  // Stimmen vorladen (Browser)
  try { if (window.speechSynthesis) speechSynthesis.getVoices(); } catch (e) { /* */ }
  render();
  setTimeout(() => window.__shared(), 300);
  window.__TOPICS = TOPICS; // für Tests
  window.__PK = PK;
  window.__Q = () => Q;
  window.__setKl = (k) => { S.kl = k; };
  window.__setSf = (k) => { S.sf = k; };
  window.__examQs = (id, f) => examQs(exById(id), f);
})();

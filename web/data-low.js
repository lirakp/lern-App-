/* Inhalte für Klasse 1 und 2: Deutsch (Anlaute, Silben, Reime, Lesen) und Englisch mit Bildern */
window.LOW = (function () {
  // [Bild, Artikel, Wort mit Silbenstrichen]
  const BILD = [
    ['🍎', 'der', 'Ap-fel'], ['🐟', 'der', 'Fisch'], ['🐶', 'der', 'Hund'], ['🐱', 'die', 'Kat-ze'], ['🐭', 'die', 'Maus'],
    ['🏠', 'das', 'Haus'], ['🌳', 'der', 'Baum'], ['☀️', 'die', 'Son-ne'], ['🌙', 'der', 'Mond'], ['🚗', 'das', 'Au-to'],
    ['🚲', 'das', 'Fahr-rad'], ['🍌', 'die', 'Ba-na-ne'], ['🥕', 'die', 'Möh-re'], ['🐸', 'der', 'Frosch'], ['🦁', 'der', 'Lö-we'],
    ['🐘', 'der', 'E-le-fant'], ['🐒', 'der', 'Af-fe'], ['🦊', 'der', 'Fuchs'], ['🐻', 'der', 'Bär'], ['🐝', 'die', 'Bie-ne'],
    ['🌹', 'die', 'Ro-se'], ['🍓', 'die', 'Erd-bee-re'], ['🎈', 'der', 'Bal-lon'], ['⚽', 'der', 'Ball'], ['🍦', 'das', 'Eis'],
    ['🥚', 'das', 'Ei'], ['👑', 'die', 'Kro-ne'], ['🔑', 'der', 'Schlüs-sel'], ['🎁', 'das', 'Ge-schenk'], ['🐢', 'die', 'Schild-krö-te'],
    ['🦉', 'die', 'Eu-le'], ['🍋', 'die', 'Zi-tro-ne'], ['🧀', 'der', 'Kä-se'], ['🍐', 'die', 'Bir-ne'], ['🌷', 'die', 'Tul-pe'],
    ['👻', 'das', 'Ge-spenst'], ['🐍', 'die', 'Schlan-ge'], ['🦋', 'der', 'Schmet-ter-ling'], ['🐌', 'die', 'Schne-cke'], ['🍕', 'die', 'Piz-za'],
    ['🚀', 'die', 'Ra-ke-te'], ['📕', 'das', 'Buch'], ['🎒', 'der', 'Ran-zen'], ['🐑', 'das', 'Schaf'], ['🐄', 'die', 'Kuh'],
    ['🐷', 'das', 'Schwein'], ['🐔', 'das', 'Huhn'], ['🦆', 'die', 'En-te'], ['🍄', 'der', 'Pilz'], ['🔥', 'das', 'Feu-er'],
    ['🥛', 'die', 'Milch'], ['🍞', 'das', 'Brot'], ['🦷', 'der', 'Zahn'], ['👂', 'das', 'Ohr'], ['👃', 'die', 'Na-se'],
    ['✋', 'die', 'Hand'], ['🐴', 'das', 'Pferd'], ['🐋', 'der', 'Wal'], ['🌻', 'die', 'Son-nen-blu-me'], ['🧸', 'der', 'Ted-dy'],
    ['🎸', 'die', 'Gi-tar-re'], ['🥁', 'die', 'Trom-mel'], ['🌈', 'der', 'Re-gen-bo-gen'], ['☂️', 'der', 'Schirm'], ['🧦', 'die', 'So-cke'],
    ['👟', 'der', 'Schuh'], ['⛄', 'der', 'Schnee-mann'], ['🍉', 'die', 'Me-lo-ne'], ['🍇', 'die', 'Trau-be'], ['🥔', 'die', 'Kar-tof-fel'],
    ['🐞', 'der', 'Ma-ri-en-kä-fer'], ['🦔', 'der', 'I-gel'], ['🦒', 'die', 'Gi-raf-fe'], ['🐧', 'der', 'Pin-gu-in'], ['🦓', 'das', 'Ze-bra'],
    ['🐫', 'das', 'Ka-mel'], ['🍒', 'die', 'Kir-sche'], ['🌽', 'der', 'Mais'], ['🧁', 'der', 'Muf-fin'], ['🕯️', 'die', 'Ker-ze'],
    ['🛏️', 'das', 'Bett'], ['⏰', 'der', 'We-cker'], ['📱', 'das', 'Han-dy'], ['✂️', 'die', 'Sche-re'], ['🖍️', 'der', 'Stift'],
  ];

  // Reimgruppen
  const REIME = [
    ['Haus', 'Maus', 'Laus'], ['Hand', 'Sand', 'Band', 'Wand'], ['Baum', 'Traum', 'Schaum'], ['Hose', 'Rose', 'Dose'],
    ['Katze', 'Tatze', 'Glatze'], ['Tisch', 'Fisch'], ['Hund', 'Mund', 'rund'], ['Kopf', 'Topf', 'Zopf', 'Knopf'],
    ['Bein', 'Stein', 'Schwein', 'klein'], ['Nase', 'Hase', 'Vase'], ['Ball', 'Stall', 'Knall'], ['Tanne', 'Kanne', 'Pfanne', 'Wanne'],
    ['Socke', 'Glocke', 'Locke', 'Flocke'], ['Eis', 'Reis', 'Kreis'], ['Schnecke', 'Decke', 'Ecke'], ['Hut', 'Mut', 'gut'],
    ['Kuh', 'Schuh'], ['Fliege', 'Ziege', 'Wiege'], ['Igel', 'Spiegel'], ['Bauch', 'Strauch', 'Rauch'], ['Nest', 'Fest'],
    ['Turm', 'Wurm', 'Sturm'], ['Rad', 'Bad'], ['Sonne', 'Tonne'], ['Herz', 'Scherz'],
  ];

  // Namenwort / Tunwort / Wiewort (Klasse 2)
  const WA2 = {
    Nomen: ['Hund', 'Katze', 'Ball', 'Schule', 'Mama', 'Baum', 'Haus', 'Auto', 'Apfel', 'Buch', 'Blume', 'Kind', 'Tisch', 'Sonne', 'Brot', 'Fenster', 'Pferd', 'Garten'],
    Verb: ['laufen', 'spielen', 'lachen', 'essen', 'schlafen', 'malen', 'singen', 'springen', 'lesen', 'trinken', 'schwimmen', 'rennen', 'bauen', 'tanzen', 'schreiben', 'turnen'],
    Adjektiv: ['groß', 'klein', 'rot', 'schnell', 'laut', 'leise', 'warm', 'kalt', 'lustig', 'müde', 'nett', 'nass', 'süß', 'dick', 'alt', 'neu', 'schön'],
  };

  // [Lückenwort, richtig, falsch, ganzes Wort, Regel]
  const IE = 'Langes i schreibt man meistens ie.', EI = 'Hörst du „ai“, schreibst du meistens ei.';
  const DOP = 'Nach einem kurzen Selbstlaut hörst du nur einen Mitlaut, schreibst aber oft zwei: Bal-le, Son-ne.';
  const CK = 'Nach einem kurzen Selbstlaut schreibt man ck statt kk. Nach au, ei, eu oder einem Mitlaut nur k.';
  const TZ = 'Nach einem kurzen Selbstlaut schreibt man tz statt zz. Nach au, ei, eu oder einem Mitlaut nur z.';
  const VERL = (w) => `Verlängere das Wort: ${w}. Dann hörst du den Laut deutlich.`;
  const SCHREIB2 = [
    ['Kn___', 'ie', ['ei', 'i'], 'Knie', IE], ['Br___f', 'ie', ['ei', 'i'], 'Brief', IE], ['Sp___l', 'ie', ['ei', 'i'], 'Spiel', IE],
    ['T___r', 'ie', ['ei', 'i'], 'Tier', IE], ['S___b', 'ie', ['ei', 'i'], 'Sieb', IE], ['Pap___r', 'ie', ['ei', 'i'], 'Papier', IE],
    ['Fl___ge', 'ie', ['ei', 'i'], 'Fliege', IE], ['B___n', 'ei', ['ie', 'i'], 'Bein', EI], ['St___n', 'ei', ['ie', 'i'], 'Stein', EI],
    ['Schw___n', 'ei', ['ie', 'i'], 'Schwein', EI], ['Kl___d', 'ei', ['ie', 'i'], 'Kleid', EI], ['Z___t', 'ei', ['ie', 'i'], 'Zeit', EI],
    ['Ba___', 'll', ['l'], 'Ball', DOP], ['So___e', 'nn', ['n'], 'Sonne', DOP], ['Mu___er', 'tt', ['t'], 'Mutter', DOP],
    ['Ta___e', 'ss', ['s'], 'Tasse', DOP], ['Su___e', 'pp', ['p'], 'Suppe', DOP], ['Ki___en', 'ss', ['s'], 'Kissen', DOP],
    ['Schli___en', 'tt', ['t'], 'Schlitten', DOP], ['Ka___e', 'nn', ['n'], 'Kanne', DOP], ['Te___ich', 'pp', ['p'], 'Teppich', DOP],
    ['Glo___e', 'ck', ['k', 'kk'], 'Glocke', CK], ['Ja___e', 'ck', ['k', 'kk'], 'Jacke', CK], ['Zu___er', 'ck', ['k', 'kk'], 'Zucker', CK],
    ['Schne___e', 'ck', ['k', 'kk'], 'Schnecke', CK], ['Brü___e', 'ck', ['k', 'kk'], 'Brücke', CK], ['Pau___e', 'k', ['ck', 'kk'], 'Pauke', CK],
    ['Ke___s', 'k', ['ck', 'kk'], 'Keks', CK], ['So___e', 'ck', ['k', 'kk'], 'Socke', CK],
    ['Ka___e', 'tz', ['z', 'zz'], 'Katze', TZ], ['Mü___e', 'tz', ['z', 'zz'], 'Mütze', TZ], ['Spi___e', 'tz', ['z', 'zz'], 'Spitze', TZ],
    ['Pil___', 'z', ['tz', 'zz'], 'Pilz', TZ], ['Her___', 'z', ['tz', 'zz'], 'Herz', TZ], ['Wei___en', 'z', ['tz', 'zz'], 'Weizen', TZ],
    ['Hun___', 'd', ['t'], 'Hund', VERL('die Hunde')], ['Wal___', 'd', ['t'], 'Wald', VERL('die Wälder')], ['Ber___', 'g', ['k'], 'Berg', VERL('die Berge')],
    ['Zwer___', 'g', ['k'], 'Zwerg', VERL('die Zwerge')], ['Kor___', 'b', ['p'], 'Korb', VERL('die Körbe')], ['Bil___', 'd', ['t'], 'Bild', VERL('die Bilder')],
    ['Ta___', 'g', ['k'], 'Tag', VERL('die Tage')], ['Kin___', 'd', ['t'], 'Kind', VERL('die Kinder')], ['Zel___', 't', ['d'], 'Zelt', VERL('die Zelte')],
    ['Bro___', 't', ['d'], 'Brot', VERL('die Brote')], ['Die___', 'b', ['p'], 'Dieb', VERL('die Diebe')],
  ];

  // Einfache Sätze (Satzanfang & Namenwörter groß)
  const SAETZE2 = ['Der Hund bellt laut.', 'Die Katze trinkt Milch.', 'Mama backt einen Kuchen.', 'Wir spielen im Garten.',
    'Das Auto ist rot.', 'Tim liest ein Buch.', 'Die Sonne scheint hell.', 'Ich esse einen Apfel.', 'Der Vogel singt im Baum.',
    'Lisa malt ein Bild.', 'Opa fährt mit dem Rad.', 'Die Ente schwimmt im See.', 'Der Zwerg backt Brot.', 'Mia hat eine Eule.'];
  const SZ2 = [
    ['Kommst du mit', '?'], ['Ich habe einen Hund', '.'], ['Hilfe', '!'], ['Wie alt bist du', '?'], ['Morgen ist Montag', '.'],
    ['Vorsicht, heiß', '!'], ['Was machst du', '?'], ['Wir gehen in den Zoo', '.'], ['Wo ist mein Ball', '?'], ['Hurra, Ferien', '!'],
  ];

  // Leichte Lesegeschichten
  const LESEN1 = [
    { id: 'mo', title: 'Mo, der kleine Drache',
      text: 'Mo ist ein kleiner Drache. Er ist grün und hat rote Flügel. Mo kann noch nicht gut fliegen. Jeden Tag übt er auf der Wiese. Seine Freundin ist die Maus Lilli. Lilli ruft: „Du schaffst das, Mo!“ Am Freitag fliegt Mo bis zum Turm. Lilli klatscht. Mo ist sehr stolz.',
      qs: [['Was für ein Tier ist Mo?', 'ein Drache', ['eine Maus', 'ein Vogel', 'ein Hund']], ['Welche Farbe haben Mos Flügel?', 'rot', ['grün', 'blau', 'gelb']],
        ['Wo übt Mo?', 'auf der Wiese', ['im Wald', 'im Turm', 'am See']], ['Lilli ist eine Katze.', 'stimmt nicht'], ['Wohin fliegt Mo am Freitag?', 'bis zum Turm', ['bis zum Meer', 'zum Mond', 'nach Hause']]] },
    { id: 'pip1', title: 'Pip sucht ihr Nest',
      text: 'Pip ist eine kleine Eule. Am Abend wacht sie auf. Aber wo ist ihr Nest? Pip fliegt zum großen Baum. Dort sitzt ein Eichhörnchen. „Dein Nest ist im alten Turm“, sagt es. Pip fliegt zum Turm. Da ist ihr Nest! Pip ist froh und sagt: „Danke!“',
      qs: [['Was ist Pip?', 'eine Eule', ['ein Eichhörnchen', 'eine Maus', 'ein Drache']], ['Wann wacht Pip auf?', 'am Abend', ['am Morgen', 'am Mittag', 'gar nicht']],
        ['Wer sitzt im großen Baum?', 'ein Eichhörnchen', ['ein Fuchs', 'ein Zwerg', 'eine Katze']], ['Wo ist Pips Nest?', 'im alten Turm', ['im großen Baum', 'auf dem Dach', 'im Wald']], ['Pip ist am Ende traurig.', 'stimmt nicht']] },
    { id: 'markt1', title: 'Auf dem Markt',
      text: 'Lina geht mit Opa auf den Markt. Dort gibt es Äpfel, Käse und Blumen. Lina möchte gelbe Blumen für Oma. Opa kauft noch drei rote Äpfel. Am Käsestand bellt ein Hund. Lina lacht. Zu Hause freut sich Oma über die Blumen.',
      qs: [['Mit wem geht Lina auf den Markt?', 'mit Opa', ['mit Mama', 'mit Oma', 'allein']], ['Welche Farbe haben die Blumen?', 'gelb', ['rot', 'blau', 'weiß']],
        ['Wie viele Äpfel kauft Opa?', 'drei', ['zwei', 'vier', 'zehn']], ['Am Käsestand bellt ein Hund.', 'stimmt'], ['Für wen sind die Blumen?', 'für Oma', ['für Opa', 'für Lina', 'für den Hund']]] },
    { id: 'borin1', title: 'Borins Brötchen',
      text: 'Borin der Zwerg backt Brötchen. Er nimmt Mehl, Wasser und Salz. Dann knetet er den Teig. Der Ofen ist heiß. Bald riecht es lecker. Die Elfen kommen und kaufen zehn Brötchen. Borin bekommt dafür ein Glas Honig.',
      qs: [['Was backt Borin?', 'Brötchen', ['Kuchen', 'Kekse', 'Pizza']], ['Was nimmt Borin nicht für den Teig?', 'Zucker', ['Mehl', 'Wasser', 'Salz']],
        ['Der Ofen ist kalt.', 'stimmt nicht'], ['Wie viele Brötchen kaufen die Elfen?', 'zehn', ['drei', 'zwei', 'zwanzig']], ['Was bekommt Borin dafür?', 'ein Glas Honig', ['Gold', 'eine Blume', 'ein Buch']]] },
    { id: 'schnee1', title: 'Der erste Schnee',
      text: 'Heute ist es sehr kalt. Ben schaut aus dem Fenster. Alles ist weiß! Es hat geschneit. Ben zieht seine Mütze und seine Handschuhe an. Mit seiner Schwester Ella baut er einen Schneemann. Der Schneemann bekommt eine Möhre als Nase. Danach trinken die Kinder warmen Kakao.',
      qs: [['Wie ist das Wetter?', 'kalt und es hat geschneit', ['heiß und sonnig', 'es regnet', 'es ist windig und warm']], ['Wer ist Ella?', 'Bens Schwester', ['Bens Mama', 'Bens Freundin', 'Bens Katze']],
        ['Was bauen die Kinder?', 'einen Schneemann', ['eine Burg', 'ein Iglu', 'eine Rutsche']], ['Der Schneemann bekommt eine Möhre als Nase.', 'stimmt'], ['Was trinken die Kinder danach?', 'Kakao', ['Saft', 'Wasser', 'Tee']]] },
  ];

  /* ---------- Englisch mit Bildern ---------- */
  const EM = {
    dog: '🐶', cat: '🐱', horse: '🐴', cow: '🐄', pig: '🐷', sheep: '🐑', bird: '🐦', fish: '🐟', mouse: '🐭', rabbit: '🐰',
    duck: '🦆', chicken: '🐔', frog: '🐸', bear: '🐻', lion: '🦁', elephant: '🐘', monkey: '🐒', snake: '🐍', tiger: '🐯',
    owl: '🦉', wolf: '🐺', spider: '🕷️', bee: '🐝', butterfly: '🦋', tortoise: '🐢', hamster: '🐹', dragon: '🐉',
    mother: '👩', father: '👨', baby: '👶', grandma: '👵', grandpa: '👴', boy: '👦', girl: '👧', king: '🤴', queen: '👸',
    eye: '👁️', ear: '👂', nose: '👃', mouth: '👄', tooth: '🦷', arm: '💪', hand: '✋', leg: '🦵', foot: '🦶',
    apple: '🍎', banana: '🍌', bread: '🍞', milk: '🥛', cheese: '🧀', egg: '🥚', cake: '🎂', carrot: '🥕', potato: '🥔',
    tomato: '🍅', 'ice cream': '🍦', chocolate: '🍫', soup: '🍲', strawberry: '🍓', pear: '🍐', grapes: '🍇', honey: '🍯',
    sausage: '🌭', lemon: '🍋', chips: '🍟',
    'T-shirt': '👕', trousers: '👖', dress: '👗', shoes: '👟', socks: '🧦', cap: '🧢', hat: '🎩', scarf: '🧣', gloves: '🧤',
    jacket: '🧥', coat: '🧥', boots: '👢', shorts: '🩳',
    pencil: '✏️', book: '📕', 'school bag': '🎒', scissors: '✂️', ruler: '📏', crayon: '🖍️', clock: '⏰', chair: '🪑', map: '🗺️',
    sun: '☀️', rain: '🌧️', snow: '❄️', tree: '🌳', flower: '🌸', moon: '🌙', star: '⭐', mountain: '⛰️', sea: '🌊', castle: '🏰',
  };
  const BAD = ['coat']; // gleiches Bild wie jacket
  const HELLO = [
    ['Hello!', 'Hallo!'], ['Goodbye!', 'Auf Wiedersehen!'], ['Good morning!', 'Guten Morgen!'], ['Good night!', 'Gute Nacht!'],
    ['Thank you!', 'Danke!'], ['Please.', 'Bitte.'], ['Yes.', 'Ja.'], ['No.', 'Nein.'], ['How are you?', 'Wie geht es dir?'],
    ["I'm fine.", 'Mir geht es gut.'], ["What's your name?", 'Wie heißt du?'], ['My name is Tom.', 'Ich heiße Tom.'],
    ['Sorry!', 'Entschuldigung!'], ['Happy birthday!', 'Alles Gute zum Geburtstag!'], ['Stand up, please.', 'Steht bitte auf.'],
    ['Sit down, please.', 'Setzt euch bitte.'], ['Listen!', 'Hört zu!'], ['Look!', 'Schaut!'],
  ];
  const SITU = [
    ['Du kommst morgens in die Klasse.', 'Good morning!', ['Hello!']], ['Du gehst ins Bett.', 'Good night!', ['Goodbye!']], ['Du bekommst ein Geschenk.', 'Thank you!'],
    ['Du gehst nach Hause.', 'Goodbye!', ['Good night!']], ['Du hast jemanden aus Versehen angerempelt.', 'Sorry!'], ['Dein Freund hat Geburtstag.', 'Happy birthday!'],
    ['Du triffst am Nachmittag einen Freund.', 'Hello!', ['Good morning!', 'Good night!']], ['Jemand fragt dich: How are you?', "I'm fine."], ['Jemand fragt dich: What\'s your name?', 'My name is Tom.'],
    ['Du möchtest wissen, wie jemand heißt.', "What's your name?"],
  ];
  return { BILD, REIME: REIME.filter((g) => g.length >= 2), WA2, SCHREIB2, SAETZE2, SZ2, LESEN1, EM, BAD, HELLO, SITU };
})();

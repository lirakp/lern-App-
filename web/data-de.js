/* Deutsch – Bibliothek der Runen. Inhalte nach Lehrplan Klasse 4. */
window.DE = (function () {
  const NOMEN = ['Baum', 'Hund', 'Schule', 'Burg', 'Drache', 'Brot', 'Mut', 'Fenster', 'Lehrerin', 'Abenteuer',
    'Ritter', 'Wald', 'Freude', 'Stadt', 'Insel', 'Karte', 'Krone', 'Zwerg', 'Fluss', 'Münze', 'Freundschaft',
    'Hexe', 'Turm', 'Schatz', 'Elfe', 'Wind', 'Angst', 'Gold', 'Brücke', 'Zauberer'];
  const VERBEN = ['laufen', 'schreiben', 'lachen', 'springen', 'denken', 'fliegen', 'singen', 'lesen',
    'schwimmen', 'baut', 'rennt', 'malt', 'spielt', 'kocht', 'zaubert', 'träumt', 'flüstert', 'klettern',
    'schläft', 'findet', 'ruft', 'tanzen', 'reitet', 'erzählt', 'wandern'];
  const ADJEKTIVE = ['groß', 'klein', 'mutig', 'schnell', 'leise', 'hell', 'dunkel', 'freundlich', 'golden',
    'alt', 'lustig', 'schwer', 'weich', 'kalt', 'stark', 'müde', 'laut', 'klug', 'bunt', 'tief', 'faul', 'neugierig'];

  // Sätze: Wort-Liste + Index des gesuchten Wortes je Wortart
  const SAETZE = [
    { w: ['Der', 'mutige', 'Ritter', 'reitet', 'durch', 'den', 'Wald.'], tag: 'xanvxxn' },
    { w: ['Die', 'kleine', 'Elfe', 'singt', 'ein', 'Lied.'], tag: 'xanvxn' },
    { w: ['Der', 'faule', 'Zwerg', 'backt', 'leckeres', 'Brot.'], tag: 'xanvan' },
    { w: ['Ein', 'alter', 'Drache', 'schläft', 'in', 'der', 'Höhle.'], tag: 'xanvxxn' },
    { w: ['Mia', 'findet', 'eine', 'goldene', 'Münze.'], tag: 'nvxan' },
    { w: ['Der', 'Narr', 'verschenkt', 'seinen', 'bunten', 'Hut.'], tag: 'xnvxan' },
    { w: ['Die', 'Hexe', 'kocht', 'eine', 'grüne', 'Suppe.'], tag: 'xnvxan' },
    { w: ['Das', 'schnelle', 'Pferd', 'springt', 'über', 'den', 'Bach.'], tag: 'xanvxxn' },
    { w: ['Finn', 'liest', 'ein', 'spannendes', 'Buch.'], tag: 'nvxan' },
    { w: ['Der', 'Wind', 'pfeift', 'laut', 'um', 'den', 'Turm.'], tag: 'xnvaxxn' },
    { w: ['Die', 'Königin', 'lacht', 'fröhlich.'], tag: 'xnva' },
    { w: ['Morgen', 'baut', 'Opa', 'ein', 'hohes', 'Zelt.'], tag: 'xvnxan' },
  ];

  // [Artikel, Nomen]
  const ARTIKEL = [
    ['der', 'Tisch'], ['die', 'Lampe'], ['das', 'Buch'], ['der', 'Mond'], ['die', 'Sonne'], ['das', 'Haus'],
    ['der', 'Baum'], ['die', 'Blume'], ['das', 'Schwert'], ['der', 'Drache'], ['die', 'Burg'], ['das', 'Pferd'],
    ['der', 'Apfel'], ['die', 'Banane'], ['das', 'Fenster'], ['der', 'Schlüssel'], ['die', 'Krone'],
    ['das', 'Mädchen'], ['der', 'Löffel'], ['die', 'Gabel'], ['das', 'Messer'], ['der', 'Stuhl'], ['die', 'Tür'],
    ['das', 'Bett'], ['der', 'Käse'], ['die', 'Maus'], ['das', 'Schiff'], ['der', 'Wald'], ['die', 'Insel'],
    ['das', 'Meer'], ['der', 'Fluss'], ['die', 'Brücke'], ['das', 'Dorf'], ['der', 'Turm'], ['die', 'Karte'],
    ['das', 'Gold'], ['der', 'Schatz'], ['die', 'Hexe'], ['das', 'Zelt'], ['der', 'Zwerg'], ['die', 'Eule'],
    ['das', 'Ei'], ['der', 'Hut'], ['die', 'Münze'], ['das', 'Brot'], ['der', 'Berg'], ['die', 'Schule'],
  ];

  // Zusammengesetzte Nomen: [Wort1, Wort2, Ergebnis mit Artikel]
  const KOMPOSITA = [
    ['das Haus', 'die Tür', 'die Haustür'], ['der Apfel', 'der Baum', 'der Apfelbaum'],
    ['die Schule', 'die Tasche', 'die Schultasche'], ['der Zauber', 'das Buch', 'das Zauberbuch'],
    ['die Sonne', 'der Schein', 'der Sonnenschein'], ['das Gold', 'die Münze', 'die Goldmünze'],
    ['der Schnee', 'der Mann', 'der Schneemann'], ['die Hand', 'der Schuh', 'der Handschuh'],
    ['der Fuß', 'der Ball', 'der Fußball'], ['das Wasser', 'die Flasche', 'die Wasserflasche'],
    ['der Drache', 'das Ei', 'das Drachenei'], ['die Burg', 'der Turm', 'der Burgturm'],
    ['der Geburtstag', 'der Kuchen', 'der Geburtstagskuchen'], ['die Nacht', 'der Himmel', 'der Nachthimmel'],
  ];

  // Mehrzahl: [Einzahl, Mehrzahl, [falsch...]]
  const MEHRZAHL = [
    ['das Haus', 'die Häuser', ['die Hause', 'die Hausen']], ['der Baum', 'die Bäume', ['die Baume', 'die Baumen']],
    ['das Kind', 'die Kinder', ['die Kinde', 'die Kinds']], ['die Maus', 'die Mäuse', ['die Mausen', 'die Mäusen']],
    ['das Buch', 'die Bücher', ['die Buche', 'die Buchs']], ['der Apfel', 'die Äpfel', ['die Apfeln', 'die Äpfels']],
    ['die Burg', 'die Burgen', ['die Bürge', 'die Burge']], ['der Drache', 'die Drachen', ['die Drachs', 'die Drächen']],
    ['die Hand', 'die Hände', ['die Handen', 'die Hands']], ['der Fuß', 'die Füße', ['die Fuße', 'die Füßen']],
    ['die Stadt', 'die Städte', ['die Stadten', 'die Stadts']], ['der Ritter', 'die Ritter', ['die Rittern', 'die Ritters']],
    ['das Auto', 'die Autos', ['die Auten', 'die Autoe']], ['der Zahn', 'die Zähne', ['die Zahne', 'die Zahnen']],
    ['der Vogel', 'die Vögel', ['die Vogeln', 'die Vögeln']], ['das Schiff', 'die Schiffe', ['die Schiffen', 'die Schiffs']],
    ['die Tür', 'die Türen', ['die Türe', 'die Türs']], ['der Fluss', 'die Flüsse', ['die Flusse', 'die Flüssen']],
    ['der Schatz', 'die Schätze', ['die Schatze', 'die Schätzen']], ['die Krone', 'die Kronen', ['die Krönen', 'die Krones']],
    ['der Zwerg', 'die Zwerge', ['die Zwergen', 'die Zwergs']], ['die Nacht', 'die Nächte', ['die Nachten', 'die Nachte']],
  ];

  // Präteritum: [Grundform, ich-Präsens, ich-Präteritum, [falsch...]]
  const PRAETERITUM = [
    ['gehen', 'ich gehe', 'ich ging', ['ich gehte', 'ich gang']],
    ['laufen', 'ich laufe', 'ich lief', ['ich laufte', 'ich lauf']],
    ['sehen', 'ich sehe', 'ich sah', ['ich sehte', 'ich sieh']],
    ['essen', 'ich esse', 'ich aß', ['ich esste', 'ich iss']],
    ['schreiben', 'ich schreibe', 'ich schrieb', ['ich schreibte', 'ich schrub']],
    ['lesen', 'ich lese', 'ich las', ['ich leste', 'ich lies']],
    ['singen', 'ich singe', 'ich sang', ['ich singte', 'ich sung']],
    ['springen', 'ich springe', 'ich sprang', ['ich springte', 'ich sprung']],
    ['finden', 'ich finde', 'ich fand', ['ich findete', 'ich fund']],
    ['kommen', 'ich komme', 'ich kam', ['ich kommte', 'ich kom']],
    ['sein', 'ich bin', 'ich war', ['ich seite', 'ich bist']],
    ['haben', 'ich habe', 'ich hatte', ['ich habte', 'ich hab']],
    ['fliegen', 'ich fliege', 'ich flog', ['ich fliegte', 'ich flug']],
    ['schwimmen', 'ich schwimme', 'ich schwamm', ['ich schwimmte', 'ich schwumm']],
    ['trinken', 'ich trinke', 'ich trank', ['ich trinkte', 'ich trunk']],
    ['spielen', 'ich spiele', 'ich spielte', ['ich spial', 'ich spielt']],
    ['lachen', 'ich lache', 'ich lachte', ['ich luch', 'ich lacht']],
    ['bauen', 'ich baue', 'ich baute', ['ich bau', 'ich bieb']],
    ['fahren', 'ich fahre', 'ich fuhr', ['ich fahrte', 'ich fohr']],
    ['schlafen', 'ich schlafe', 'ich schlief', ['ich schlafte', 'ich schluf']],
    ['helfen', 'ich helfe', 'ich half', ['ich helfte', 'ich hilf']],
    ['denken', 'ich denke', 'ich dachte', ['ich denkte', 'ich dank']],
    ['bringen', 'ich bringe', 'ich brachte', ['ich bringte', 'ich brang']],
    ['wissen', 'ich weiß', 'ich wusste', ['ich wisste', 'ich weißte']],
    ['stehen', 'ich stehe', 'ich stand', ['ich stehte', 'ich stehtete']],
    ['rufen', 'ich rufe', 'ich rief', ['ich rufte', 'ich ruf']],
  ];

  // Zeitform erkennen: [Satz, Zeitform]
  const ZEITFORM = [
    ['Der Drache fliegt über den Berg.', 'Präsens'], ['Der Drache flog über den Berg.', 'Präteritum'],
    ['Der Drache ist über den Berg geflogen.', 'Perfekt'], ['Der Drache wird über den Berg fliegen.', 'Futur'],
    ['Mia liest ein Buch.', 'Präsens'], ['Mia las ein Buch.', 'Präteritum'],
    ['Mia hat ein Buch gelesen.', 'Perfekt'], ['Mia wird ein Buch lesen.', 'Futur'],
    ['Wir spielen im Hof.', 'Präsens'], ['Wir spielten im Hof.', 'Präteritum'],
    ['Wir haben im Hof gespielt.', 'Perfekt'], ['Wir werden im Hof spielen.', 'Futur'],
    ['Der Zwerg backt Brot.', 'Präsens'], ['Der Zwerg backte Brot.', 'Präteritum'],
    ['Der Zwerg hat Brot gebacken.', 'Perfekt'], ['Der Zwerg wird Brot backen.', 'Futur'],
    ['Ich laufe zur Schule.', 'Präsens'], ['Ich lief zur Schule.', 'Präteritum'],
    ['Ich bin zur Schule gelaufen.', 'Perfekt'], ['Ich werde zur Schule laufen.', 'Futur'],
  ];
  const ZEIT_TIPP = {
    'Präsens': 'Präsens = jetzt (Gegenwart): er fliegt.',
    'Präteritum': 'Präteritum = Vergangenheit in einem Wort, typisch für Geschichten: er flog.',
    'Perfekt': 'Perfekt = Vergangenheit mit „haben“ oder „sein“: er ist geflogen.',
    'Futur': 'Futur = Zukunft mit „werden“: er wird fliegen.',
  };

  // Rechtschreibung: [richtig, [falsch...], Tipp]
  const SCHREIBUNG = [
    ['Katze', ['Kaze', 'Katse'], 'Nach kurzem Selbstlaut schreibt man tz: Katze.'],
    ['Pilz', ['Piltz', 'Pils'], 'Nach l, n, r steht nie tz! Also: Pilz.'],
    ['Herz', ['Hertz', 'Hers'], 'Nach l, n, r steht nie tz! Also: Herz.'],
    ['Platz', ['Plaz', 'Plats'], 'Nach kurzem Selbstlaut schreibt man tz: Platz.'],
    ['Zucker', ['Zuker', 'Zukker'], 'Nach kurzem Selbstlaut schreibt man ck: Zucker.'],
    ['Brücke', ['Brüke', 'Brükke'], 'Nach kurzem Selbstlaut schreibt man ck: Brücke.'],
    ['Glück', ['Glük', 'Glüg'], 'Nach kurzem Selbstlaut schreibt man ck: Glück.'],
    ['Bank', ['Banck', 'Bangk'], 'Nach l, n, r steht nie ck! Also: Bank.'],
    ['Biene', ['Bine', 'Bihne'], 'Ein lang gesprochenes i schreibt man meist ie.'],
    ['Riese', ['Rise', 'Rihse'], 'Ein lang gesprochenes i schreibt man meist ie.'],
    ['Spiegel', ['Spigel', 'Spihgel'], 'Ein lang gesprochenes i schreibt man meist ie.'],
    ['Fluss', ['Fluß', 'Flus'], 'Nach kurzem Selbstlaut: ss. Fluss.'],
    ['Fuß', ['Fuss', 'Fus'], 'Nach langem Selbstlaut: ß. Fuß.'],
    ['Straße', ['Strasse', 'Strase'], 'Nach langem Selbstlaut: ß. Straße.'],
    ['Wasser', ['Waser', 'Waßer'], 'Nach kurzem Selbstlaut: ss. Wasser.'],
    ['Schloss', ['Schloß', 'Schlos'], 'Nach kurzem Selbstlaut: ss. Schloss.'],
    ['groß', ['gross', 'gros'], 'Nach langem Selbstlaut: ß. groß.'],
    ['Uhr', ['Ur', 'Uhrr'], 'Hier hört man das u lang, es steht ein Dehnungs-h: Uhr.'],
    ['fahren', ['faren', 'fahrren'], 'Dehnungs-h: fahren (verwandt mit Fahrt).'],
    ['Stuhl', ['Stul', 'Stuhll'], 'Dehnungs-h: Stuhl.'],
    ['Äpfel', ['Epfel', 'Äpfell'], 'Äpfel kommt von Apfel, darum ä.'],
    ['Bäume', ['Beume', 'Bäumme'], 'Bäume kommt von Baum, darum äu.'],
    ['Hände', ['Hende', 'Händde'], 'Hände kommt von Hand, darum ä.'],
    ['Fahrrad', ['Farrad', 'Fahrad'], 'Fahr + Rad = Fahrrad, mit zwei r.'],
    ['Hund', ['Hunt', 'Hundt'], 'Verlängere: Hunde – man hört d.'],
    ['Wald', ['Walt', 'Waldt'], 'Verlängere: Wälder – man hört d.'],
    ['Zwerg', ['Zwerk', 'Zwergk'], 'Verlängere: Zwerge – man hört g.'],
    ['Vogel', ['Fogel', 'Vohgel'], 'Vogel ist ein Merkwort mit V.'],
    ['Vater', ['Fater', 'Vahter'], 'Vater ist ein Merkwort mit V.'],
    ['Hexe', ['Hekse', 'Hechse'], 'Hexe ist ein Merkwort mit x.'],
  ];

  // das oder dass: [Satz, Antwort]
  const DASS = [
    ['Ich glaube, ___ es heute regnet.', 'dass'], ['___ Buch ist sehr spannend.', 'Das'],
    ['Das Pferd, ___ dort steht, ist braun.', 'das'], ['Er sagt, ___ er müde ist.', 'dass'],
    ['Ich weiß, ___ du mutig bist.', 'dass'], ['___ ist mein Lieblingsbuch.', 'Das'],
    ['Wir hoffen, ___ der Drache freundlich ist.', 'dass'], ['Siehst du ___ Schiff dort?', 'das'],
    ['Mia freut sich, ___ Finn kommt.', 'dass'], ['Das Schwert, ___ im Turm liegt, ist alt.', 'das'],
    ['Es ist schön, ___ du da bist.', 'dass'], ['Ich finde, ___ Eis lecker ist.', 'dass'],
    ['___ Mädchen lacht laut.', 'Das'], ['Der Zwerg merkt, ___ das Brot verbrannt ist.', 'dass'],
  ];

  // Groß oder klein: [Satzteil vorher, [groß, klein], Satzteil danach, richtig, Tipp]
  const GROSSKLEIN = [
    ['Wir gehen in den', ['Wald', 'wald'], '.', 0, 'Nomen schreibt man groß. Vor „Wald“ steht ein Artikel.'],
    ['Die Elfe ist sehr', ['Mutig', 'mutig'], '.', 1, 'Adjektive schreibt man klein.'],
    ['Das', ['Lesen', 'lesen'], 'macht mir Spaß.', 0, 'Mit „das“ davor wird ein Verb zum Nomen: das Lesen.'],
    ['Der Zwerg will Brot', ['Backen', 'backen'], '.', 1, 'Verben schreibt man klein.'],
    ['Am', ['Morgen', 'morgen'], 'scheint die Sonne.', 0, '„am Morgen“: Mit Artikel davor ist es ein Nomen.'],
    ['Ich besuche dich', ['Morgen', 'morgen'], '.', 1, '„morgen“ als Zeitangabe ohne Artikel schreibt man klein.'],
    ['Beim', ['Schwimmen', 'schwimmen'], 'friert Finn.', 0, '„beim“ = bei dem. Mit Artikel wird das Verb zum Nomen.'],
    ['Die', ['Freundschaft', 'freundschaft'], 'ist wichtig.', 0, 'Wörter mit -schaft sind Nomen: groß!'],
    ['Der Drache ist', ['Freundlich', 'freundlich'], '.', 1, 'Adjektive schreibt man klein.'],
    ['Wir haben viel', ['Spaß', 'spaß'], '.', 0, 'Spaß ist ein Nomen (der Spaß).'],
    ['Die', ['Dunkelheit', 'dunkelheit'], 'kommt.', 0, 'Wörter mit -heit oder -keit sind Nomen: groß!'],
    ['Mia kann gut', ['Malen', 'malen'], '.', 1, 'Verben schreibt man klein.'],
  ];

  // Satzglieder: [Satz, Frage, richtig, [falsch...], Tipp]
  const SATZGLIEDER = [
    ['Der Zwerg schmiedet eine Axt.', 'Subjekt', 'Der Zwerg', ['schmiedet', 'eine Axt'], 'Subjekt: Wer oder was schmiedet? – Der Zwerg.'],
    ['Der Zwerg schmiedet eine Axt.', 'Prädikat', 'schmiedet', ['Der Zwerg', 'eine Axt'], 'Prädikat: Was tut der Zwerg? – schmiedet.'],
    ['Die Eule fliegt über den Turm.', 'Subjekt', 'Die Eule', ['fliegt', 'über den Turm'], 'Subjekt: Wer oder was fliegt? – Die Eule.'],
    ['Die Eule fliegt über den Turm.', 'Prädikat', 'fliegt', ['Die Eule', 'über den Turm'], 'Prädikat: Was tut die Eule? – fliegt.'],
    ['Am Abend erzählt Opa eine Geschichte.', 'Subjekt', 'Opa', ['Am Abend', 'erzählt'], 'Subjekt: Wer oder was erzählt? – Opa.'],
    ['Am Abend erzählt Opa eine Geschichte.', 'Prädikat', 'erzählt', ['Opa', 'eine Geschichte'], 'Prädikat: Was tut Opa? – erzählt.'],
    ['Mia und Finn bauen eine Burg.', 'Subjekt', 'Mia und Finn', ['bauen', 'eine Burg'], 'Subjekt: Wer oder was baut? – Mia und Finn.'],
    ['Der Narr verschenkt sein Boot.', 'Prädikat', 'verschenkt', ['Der Narr', 'sein Boot'], 'Prädikat: Was tut der Narr? – verschenkt.'],
    ['Im Wald wohnt ein alter Bär.', 'Subjekt', 'ein alter Bär', ['Im Wald', 'wohnt'], 'Subjekt: Wer oder was wohnt? – ein alter Bär.'],
    ['Morgen besucht uns die Königin.', 'Subjekt', 'die Königin', ['Morgen', 'besucht'], 'Subjekt: Wer oder was besucht uns? – die Königin.'],
  ];

  // Satzzeichen: [Satz ohne Zeichen, richtig, Tipp]
  const SATZZEICHEN = [
    ['Wie heißt du', '?', 'Eine Frage endet mit Fragezeichen.'],
    ['Pass auf, ein Drache', '!', 'Ein Ausruf oder eine Warnung endet mit Ausrufezeichen.'],
    ['Der Zwerg backt Brot', '.', 'Ein Aussagesatz endet mit Punkt.'],
    ['Wo wohnt die Elfe', '?', 'Eine Frage endet mit Fragezeichen.'],
    ['Komm sofort her', '!', 'Eine Aufforderung endet mit Ausrufezeichen.'],
    ['Heute scheint die Sonne', '.', 'Ein Aussagesatz endet mit Punkt.'],
    ['Hast du die Karte', '?', 'Eine Frage endet mit Fragezeichen.'],
    ['Hurra, wir haben gewonnen', '!', 'Ein Ausruf endet mit Ausrufezeichen.'],
  ];

  // Steigerung: [Grundform, Komparativ, Superlativ, [falsche Komparative]]
  const STEIGERUNG = [
    ['groß', 'größer', 'am größten', ['großer', 'größter']], ['gut', 'besser', 'am besten', ['guter', 'güter']],
    ['viel', 'mehr', 'am meisten', ['vieler', 'mehrer']], ['hoch', 'höher', 'am höchsten', ['hocher', 'hochiger']],
    ['alt', 'älter', 'am ältesten', ['alter', 'ältester']], ['stark', 'stärker', 'am stärksten', ['starker', 'stärkiger']],
    ['schnell', 'schneller', 'am schnellsten', ['schnellerer', 'schnellst']], ['klein', 'kleiner', 'am kleinsten', ['kleinerer', 'kleinst']],
    ['warm', 'wärmer', 'am wärmsten', ['warmer', 'wärmerer']], ['lang', 'länger', 'am längsten', ['langer', 'längerer']],
    ['jung', 'jünger', 'am jüngsten', ['junger', 'jüngerer']], ['kurz', 'kürzer', 'am kürzesten', ['kurzer', 'kürzerer']],
    ['dunkel', 'dunkler', 'am dunkelsten', ['dunkeller', 'dünkler']], ['klug', 'klüger', 'am klügsten', ['kluger', 'klügerer']],
    ['nah', 'näher', 'am nächsten', ['naher', 'nächer']],
  ];

  // Wortfamilien: [Stamm, [passend...], Ausreißer]
  const WORTFAMILIE = [
    ['fahren', ['Fahrrad', 'Fahrer', 'Abfahrt'], 'Farbe'],
    ['spielen', ['Spielplatz', 'Spieler', 'verspielt'], 'Spiegel'],
    ['Zauber', ['zaubern', 'Zauberer', 'zauberhaft'], 'Zaun'],
    ['backen', ['Bäcker', 'Backofen', 'Gebäck'], 'Backe'],
    ['schreiben', ['Schreibtisch', 'Schrift', 'Schreiber'], 'Schrei'],
    ['Wald', ['Waldweg', 'Wälder', 'Waldbrand'], 'Wal'],
    ['König', ['Königin', 'Königreich', 'königlich'], 'Kino'],
    ['lesen', ['Leser', 'Lesebuch', 'lesbar'], 'Löwe'],
    ['Freund', ['freundlich', 'Freundschaft', 'befreundet'], 'Freitag'],
    ['Schnee', ['Schneemann', 'schneien', 'verschneit'], 'Schnecke'],
  ];

  // Wortfelder: [Oberbegriff, [passend...], unpassend]
  const WORTFELD = [
    ['sagen', ['flüstern', 'rufen', 'murmeln'], 'rennen'],
    ['gehen', ['schlendern', 'rennen', 'wandern'], 'kichern'],
    ['sehen', ['schauen', 'beobachten', 'gucken'], 'hören'],
    ['lachen', ['kichern', 'grinsen', 'prusten'], 'weinen'],
  ];

  // Lesetexte (kindgerechte Geschichten aus Ascheron)
  const LESEN = [
    {
      id: 'borin', title: 'Der Zwerg, der keine Lust auf Magie hatte',
      text: 'Borin ist ein Zwerg aus den Bergen von Ascheron. Alle Zwerge haben viel Zauberkraft, Borin sogar besonders viel. Seine Lehrerin sagt: „Du könntest der größte Zauberer der Welt werden!“ Aber Borin gähnt nur. „Zaubern ist mir zu anstrengend“, sagt er. Viel lieber backt er Brot. Jeden Morgen um sechs Uhr knetet er den Teig. Sein Brot ist so lecker, dass sogar die Elfen aus dem Wald zu ihm kommen. Eines Tages zaubert er doch einmal, aber nur, damit der Ofen schneller warm wird.',
      qs: [
        ['Wo wohnt Borin?', 'in den Bergen von Ascheron', ['im Wald der Elfen', 'am Meer', 'in einer Burg']],
        ['Was macht Borin am liebsten?', 'Brot backen', ['zaubern', 'schlafen', 'kämpfen']],
        ['Um wie viel Uhr knetet Borin den Teig?', 'um sechs Uhr', ['um acht Uhr', 'um zwölf Uhr', 'am Abend']],
        ['Wer kommt wegen des Brotes zu Borin?', 'die Elfen', ['die Drachen', 'der König', 'seine Lehrerin']],
        ['Warum zaubert Borin am Ende doch?', 'Damit der Ofen schneller warm wird.', ['Weil die Lehrerin es will.', 'Um ein Brot herbeizuzaubern.', 'Weil ein Drache kommt.']],
      ],
    },
    {
      id: 'chaos', title: 'Der Chaos-Club und seine 400 Regeln',
      text: 'In der Stadt Velmora gibt es einen sehr seltsamen Club: den Chaos-Club. Die Mitglieder wollen, dass alles durcheinander ist. Darum haben sie Regeln aufgeschrieben. Regel Nummer 1 lautet: „Es gibt keine Regeln!“ Regel Nummer 2 lautet: „Socken müssen immer verschiedene Farben haben.“ Inzwischen haben sie 400 Regeln. Das Regelbuch ist so dick, dass niemand es tragen kann. Beim letzten Treffen kam keiner pünktlich, denn Regel 87 sagt: „Wer pünktlich ist, muss den Boden putzen.“',
      qs: [
        ['In welcher Stadt ist der Chaos-Club?', 'in Velmora', ['in Ascheron', 'im Wald', 'auf der Insel']],
        ['Wie lautet Regel Nummer 1?', 'Es gibt keine Regeln!', ['Socken müssen bunt sein.', 'Seid immer pünktlich!', 'Putzt den Boden!']],
        ['Wie viele Regeln hat der Club inzwischen?', '400', ['40', '87', '4']],
        ['Warum kam niemand pünktlich?', 'Wer pünktlich ist, muss putzen.', ['Alle haben verschlafen.', 'Es hat geregnet.', 'Das Regelbuch war zu schwer.']],
        ['Was ist an dem Club lustig?', 'Ein Chaos-Club mit sehr vielen Regeln.', ['Dass er in Velmora ist.', 'Dass alle Socken tragen.', 'Dass er sehr klein ist.']],
      ],
    },
    {
      id: 'narr', title: 'Der Narr des Flusses',
      text: 'Am großen Fluss wohnte ein Narr mit einem bunten Hut. Er besaß ein kleines Boot, eine Flöte und einen Beutel voller Silbermünzen. Eines Morgens traf er ein frierendes Kind. Er schenkte ihm seinen warmen Mantel. Am Mittag schenkte er einem Fischer sein Boot. Am Abend verteilte er alle Münzen auf dem Markt. Am Ende hatte er nur noch seine Flöte. Er setzte sich ans Ufer und spielte ein fröhliches Lied. „Bist du nicht traurig?“, fragte ein Mädchen. Der Narr lachte: „Nein! Jetzt habe ich überall Freunde.“',
      qs: [
        ['Wo wohnte der Narr?', 'am großen Fluss', ['in einer Burg', 'im Gebirge', 'auf dem Markt']],
        ['Was schenkte er dem frierenden Kind?', 'seinen Mantel', ['sein Boot', 'seine Flöte', 'seinen Hut']],
        ['Wem schenkte er sein Boot?', 'einem Fischer', ['einem Kind', 'einem Mädchen', 'dem König']],
        ['Was behielt der Narr am Ende?', 'seine Flöte', ['seine Münzen', 'sein Boot', 'seinen Mantel']],
        ['Warum ist der Narr nicht traurig?', 'Weil er jetzt überall Freunde hat.', ['Weil er reich ist.', 'Weil er ein neues Boot hat.', 'Weil er schlafen will.']],
      ],
    },
    {
      id: 'muenzen', title: 'Linas Sparbeutel',
      text: 'Lina wohnt auf der Insel Ascheron. Sie möchte eine Landkarte kaufen. Die Karte kostet 1 Goldmünze. In Ascheron gilt: 100 Silbermünzen sind 1 Goldmünze. Lina hat schon 60 Silbermünzen gespart. Jeden Samstag hilft sie im Stall und bekommt dafür 10 Silbermünzen. Ihr Bruder Tim fragt: „Wie lange musst du noch helfen?“ Lina rechnet und lacht: „Nur noch vier Samstage!“',
      qs: [
        ['Was möchte Lina kaufen?', 'eine Landkarte', ['ein Pferd', 'ein Buch', 'einen Beutel']],
        ['Wie viele Silbermünzen sind eine Goldmünze?', '100', ['10', '60', '1000']],
        ['Wie viel Silber hat Lina schon?', '60 Silbermünzen', ['10 Silbermünzen', '100 Silbermünzen', '1 Goldmünze']],
        ['Wo hilft Lina am Samstag?', 'im Stall', ['in der Schule', 'auf dem Markt', 'beim Bäcker']],
        ['Wie viele Samstage muss sie noch helfen?', 'vier', ['zwei', 'sechs', 'zehn']],
      ],
    },
  ];

  return { NOMEN, VERBEN, ADJEKTIVE, SAETZE, ARTIKEL, KOMPOSITA, MEHRZAHL, PRAETERITUM, ZEITFORM, ZEIT_TIPP,
    SCHREIBUNG, DASS, GROSSKLEIN, SATZGLIEDER, SATZZEICHEN, STEIGERUNG, WORTFAMILIE, WORTFELD, LESEN };
})();

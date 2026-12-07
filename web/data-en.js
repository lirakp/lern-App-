/* Englisch – Hafen von Velmora. Wortschatz & Themen nach Lehrplan Klasse 3/4. */
window.EN = (function () {
  // [englisch, deutsch]
  const V = {
    colours: [
      ['red', 'rot', '#c8372d'], ['blue', 'blau', '#2f6fd6'], ['green', 'grün', '#3c9a4a'],
      ['yellow', 'gelb', '#f2cf2e'], ['orange', 'orange', '#ee8a1f'], ['purple', 'lila', '#8a46b8'],
      ['pink', 'rosa', '#f08fc0'], ['brown', 'braun', '#7a4a24'], ['black', 'schwarz', '#111111'],
      ['white', 'weiß', '#fbfbf7'], ['grey', 'grau', '#8d8d8d'], ['gold', 'golden', '#d4af37'],
    ],
    animals: [
      ['dog', 'Hund'], ['cat', 'Katze'], ['horse', 'Pferd'], ['cow', 'Kuh'], ['pig', 'Schwein'],
      ['sheep', 'Schaf'], ['bird', 'Vogel'], ['fish', 'Fisch'], ['mouse', 'Maus'], ['rabbit', 'Kaninchen'],
      ['duck', 'Ente'], ['chicken', 'Huhn'], ['frog', 'Frosch'], ['bear', 'Bär'], ['lion', 'Löwe'],
      ['elephant', 'Elefant'], ['monkey', 'Affe'], ['snake', 'Schlange'], ['tiger', 'Tiger'],
      ['owl', 'Eule'], ['wolf', 'Wolf'], ['dragon', 'Drache'], ['spider', 'Spinne'], ['bee', 'Biene'],
      ['butterfly', 'Schmetterling'], ['tortoise', 'Schildkröte'], ['hamster', 'Hamster'],
    ],
    family: [
      ['mother', 'Mutter'], ['father', 'Vater'], ['sister', 'Schwester'], ['brother', 'Bruder'],
      ['grandma', 'Oma'], ['grandpa', 'Opa'], ['baby', 'Baby'], ['aunt', 'Tante'], ['uncle', 'Onkel'],
      ['friend', 'Freund'], ['parents', 'Eltern'], ['family', 'Familie'], ['boy', 'Junge'],
      ['girl', 'Mädchen'], ['teacher', 'Lehrer'], ['cousin', 'Cousin'], ['king', 'König'], ['queen', 'Königin'],
    ],
    body: [
      ['head', 'Kopf'], ['hair', 'Haare'], ['eye', 'Auge'], ['ear', 'Ohr'], ['nose', 'Nase'],
      ['mouth', 'Mund'], ['tooth', 'Zahn'], ['arm', 'Arm'], ['hand', 'Hand'], ['finger', 'Finger'],
      ['leg', 'Bein'], ['foot', 'Fuß'], ['knee', 'Knie'], ['back', 'Rücken'], ['tummy', 'Bauch'],
      ['neck', 'Hals'], ['shoulder', 'Schulter'], ['face', 'Gesicht'], ['toe', 'Zeh'],
    ],
    food: [
      ['apple', 'Apfel'], ['banana', 'Banane'], ['bread', 'Brot'], ['milk', 'Milch'], ['water', 'Wasser'],
      ['cheese', 'Käse'], ['egg', 'Ei'], ['cake', 'Kuchen'], ['carrot', 'Karotte'], ['potato', 'Kartoffel'],
      ['tomato', 'Tomate'], ['ice cream', 'Eis'], ['chocolate', 'Schokolade'], ['soup', 'Suppe'],
      ['tea', 'Tee'], ['strawberry', 'Erdbeere'], ['pear', 'Birne'], ['grapes', 'Weintrauben'],
      ['honey', 'Honig'], ['juice', 'Saft'], ['sausage', 'Würstchen'], ['butter', 'Butter'],
      ['chips', 'Pommes'], ['lemon', 'Zitrone'],
    ],
    school: [
      ['pencil', 'Bleistift'], ['pen', 'Füller'], ['rubber', 'Radiergummi'], ['ruler', 'Lineal'],
      ['book', 'Buch'], ['school bag', 'Schultasche'], ['pencil case', 'Federmäppchen'],
      ['scissors', 'Schere'], ['glue', 'Kleber'], ['desk', 'Schreibtisch'], ['chair', 'Stuhl'],
      ['board', 'Tafel'], ['crayon', 'Wachsmalstift'], ['sharpener', 'Anspitzer'],
      ['exercise book', 'Heft'], ['classroom', 'Klassenzimmer'], ['map', 'Landkarte'], ['clock', 'Uhr'],
    ],
    clothes: [
      ['T-shirt', 'T-Shirt'], ['jumper', 'Pullover'], ['trousers', 'Hose'], ['skirt', 'Rock'],
      ['dress', 'Kleid'], ['shoes', 'Schuhe'], ['socks', 'Socken'], ['cap', 'Kappe'], ['hat', 'Hut'],
      ['jacket', 'Jacke'], ['scarf', 'Schal'], ['gloves', 'Handschuhe'], ['boots', 'Stiefel'],
      ['shorts', 'kurze Hose'], ['coat', 'Mantel'], ['pyjamas', 'Schlafanzug'], ['cloak', 'Umhang'],
    ],
    time: [
      ['Monday', 'Montag'], ['Tuesday', 'Dienstag'], ['Wednesday', 'Mittwoch'], ['Thursday', 'Donnerstag'],
      ['Friday', 'Freitag'], ['Saturday', 'Samstag'], ['Sunday', 'Sonntag'],
      ['January', 'Januar'], ['February', 'Februar'], ['March', 'März'], ['April', 'April'],
      ['May', 'Mai'], ['June', 'Juni'], ['July', 'Juli'], ['August', 'August'],
      ['September', 'September'], ['October', 'Oktober'], ['November', 'November'], ['December', 'Dezember'],
      ['spring', 'Frühling'], ['summer', 'Sommer'], ['autumn', 'Herbst'], ['winter', 'Winter'],
      ['today', 'heute'], ['tomorrow', 'morgen'], ['week', 'Woche'], ['birthday', 'Geburtstag'],
    ],
    weather: [
      ['sunny', 'sonnig'], ['rainy', 'regnerisch'], ['windy', 'windig'], ['cloudy', 'bewölkt'],
      ['snowy', 'verschneit'], ['hot', 'heiß'], ['cold', 'kalt'], ['sun', 'Sonne'], ['rain', 'Regen'],
      ['snow', 'Schnee'], ['tree', 'Baum'], ['flower', 'Blume'], ['sky', 'Himmel'], ['moon', 'Mond'],
      ['star', 'Stern'], ['river', 'Fluss'], ['mountain', 'Berg'], ['sea', 'Meer'], ['island', 'Insel'],
      ['forest', 'Wald'], ['castle', 'Burg'],
    ],
  };

  const NUM = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten',
    'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  function numWord(n) {
    if (n < 20) return NUM[n];
    if (n === 100) return 'one hundred';
    const t = Math.floor(n / 10), o = n % 10;
    return TENS[t] + (o ? '-' + NUM[o] : '');
  }

  // Sätze & Fragen: [englisch, deutsch]
  const PHRASES = [
    ["What's your name?", 'Wie heißt du?'],
    ['My name is Mia.', 'Ich heiße Mia.'],
    ['How are you?', 'Wie geht es dir?'],
    ["I'm fine, thank you.", 'Mir geht es gut, danke.'],
    ['How old are you?', 'Wie alt bist du?'],
    ["I'm ten years old.", 'Ich bin zehn Jahre alt.'],
    ['Where do you live?', 'Wo wohnst du?'],
    ['I live in Velmora.', 'Ich wohne in Velmora.'],
    ['I like apples.', 'Ich mag Äpfel.'],
    ["I don't like snakes.", 'Ich mag keine Schlangen.'],
    ['Can I have a pencil, please?', 'Kann ich bitte einen Bleistift haben?'],
    ['Good morning!', 'Guten Morgen!'],
    ['Good night!', 'Gute Nacht!'],
    ['See you tomorrow!', 'Bis morgen!'],
    ['Thank you!', 'Danke!'],
    ["You're welcome.", 'Gern geschehen.'],
    ['Excuse me.', 'Entschuldigung.'],
    ['What time is it?', 'Wie spät ist es?'],
    ["I've got a dog.", 'Ich habe einen Hund.'],
    ['Have you got a pet?', 'Hast du ein Haustier?'],
    ["What's the weather like?", 'Wie ist das Wetter?'],
    ["It's sunny today.", 'Heute ist es sonnig.'],
    ['What colour is it?', 'Welche Farbe hat es?'],
    ['Can you swim?', 'Kannst du schwimmen?'],
    ['Yes, I can.', 'Ja, kann ich.'],
    ["No, I can't.", 'Nein, kann ich nicht.'],
    ["Let's play!", 'Lass uns spielen!'],
    ['Open your books, please.', 'Öffnet bitte eure Bücher.'],
    ['Stand up, please.', 'Steht bitte auf.'],
    ["I don't understand.", 'Ich verstehe das nicht.'],
    ['Can you help me?', 'Kannst du mir helfen?'],
    ['Happy birthday!', 'Alles Gute zum Geburtstag!'],
    ["What's your favourite colour?", 'Was ist deine Lieblingsfarbe?'],
    ['My favourite animal is the owl.', 'Mein Lieblingstier ist die Eule.'],
  ];

  // Grammatik-Lücken: [Satz mit ___, richtig, [falsch...], Tipp]
  const GRAMMAR = [
    ['I ___ happy.', 'am', ['is', 'are'], 'Bei „I“ steht immer „am“: I am.'],
    ['She ___ my sister.', 'is', ['am', 'are'], 'Bei he, she, it steht „is“.'],
    ['We ___ friends.', 'are', ['is', 'am'], 'Bei we, you, they steht „are“.'],
    ['They ___ in the garden.', 'are', ['is', 'am'], 'Bei we, you, they steht „are“.'],
    ['It ___ a big dragon.', 'is', ['are', 'am'], 'Bei he, she, it steht „is“.'],
    ['You ___ very brave.', 'are', ['is', 'am'], 'Bei „you“ steht immer „are“.'],
    ['He ___ ten years old.', 'is', ['are', 'am'], 'Bei he, she, it steht „is“.'],
    ['My cat ___ black.', 'is', ['are', 'am'], 'Eine Katze = „it“, also „is“.'],
    ['I ___ got a bike.', 'have', ['has', 'is'], 'I, you, we, they: have got.'],
    ['She ___ got a hamster.', 'has', ['have', 'are'], 'He, she, it: has got.'],
    ['We ___ got two cats.', 'have', ['has', 'am'], 'I, you, we, they: have got.'],
    ['Tom ___ got blue eyes.', 'has', ['have', 'am'], 'Tom = he, also „has got“.'],
    ['I want ___ apple.', 'an', ['a'], 'Vor a, e, i, o, u (Selbstlaut) steht „an“.'],
    ['This is ___ dog.', 'a', ['an'], 'Vor einem Mitlaut steht „a“.'],
    ['I can see ___ owl.', 'an', ['a'], '„owl“ beginnt mit o, also „an“.'],
    ['She has got ___ umbrella.', 'an', ['a'], '„umbrella“ beginnt mit u, also „an“.'],
    ['He eats ___ banana.', 'a', ['an'], '„banana“ beginnt mit b, also „a“.'],
    ['There is ___ elephant!', 'an', ['a'], '„elephant“ beginnt mit e, also „an“.'],
    ['I would like ___ ice cream.', 'an', ['a'], '„ice cream“ beginnt mit i, also „an“.'],
    ['Look, ___ castle!', 'a', ['an'], '„castle“ beginnt mit c, also „a“.'],
    ['Birds ___ fly.', 'can', ["can't"], 'Vögel können fliegen: can.'],
    ['Fish ___ walk.', "can't", ['can'], 'Fische können nicht laufen: can\'t.'],
    ['___ you like pizza? – Yes, I do.', 'Do', ['Does', 'Are'], 'Fragen mit „you“ beginnen mit „Do“.'],
    ['___ she like milk? – Yes, she does.', 'Does', ['Do', 'Is'], 'Bei he, she, it fragt man mit „Does“.'],
    ['He ___ football every day.', 'plays', ['play', 'playing'], 'Bei he, she, it kommt ein -s ans Verb.'],
    ['I ___ football every day.', 'play', ['plays', 'playing'], 'Bei „I“ bleibt das Verb ohne -s.'],
    ['Look! The baby ___ .', 'is sleeping', ['sleep', 'sleeps'], 'Was gerade passiert: is + -ing.'],
    ['___ is your name? – Mia.', 'What', ['Where', 'Who'], 'Nach dem Namen fragt man mit „What“.'],
    ['___ do you live? – In Velmora.', 'Where', ['What', 'When'], 'Wo? = Where?'],
    ['___ is your birthday? – In May.', 'When', ['Where', 'Who'], 'Wann? = When?'],
    ['___ old are you?', 'How', ['What', 'Who'], 'Wie alt? = How old?'],
  ];

  // Mehrzahl: [Einzahl, Mehrzahl, [falsch...], Tipp]
  const PLURAL = [
    ['cat', 'cats', ['cates', 'cat'], 'Meistens hängt man einfach -s an.'],
    ['dog', 'dogs', ['doges', 'doggs'], 'Meistens hängt man einfach -s an.'],
    ['box', 'boxes', ['boxs', 'boxen'], 'Nach x, s, sh, ch kommt -es.'],
    ['bus', 'buses', ['buss', 'bus'], 'Nach x, s, sh, ch kommt -es.'],
    ['mouse', 'mice', ['mouses', 'mices'], 'Ausnahme: one mouse – two mice.'],
    ['child', 'children', ['childs', 'childes'], 'Ausnahme: one child – two children.'],
    ['foot', 'feet', ['foots', 'feets'], 'Ausnahme: one foot – two feet.'],
    ['tooth', 'teeth', ['tooths', 'teeths'], 'Ausnahme: one tooth – two teeth.'],
    ['man', 'men', ['mans', 'mens'], 'Ausnahme: one man – two men.'],
    ['woman', 'women', ['womans', 'womens'], 'Ausnahme: one woman – two women.'],
    ['sheep', 'sheep', ['sheeps', 'shoop'], 'Ausnahme: Schafe bleiben „sheep“.'],
    ['fish', 'fish', ['fishs', 'fischs'], 'Ausnahme: viele Fische = fish.'],
    ['baby', 'babies', ['babys', 'babyes'], 'Mitlaut + y wird zu -ies.'],
    ['story', 'stories', ['storys', 'storyes'], 'Mitlaut + y wird zu -ies.'],
    ['apple', 'apples', ['appels', 'applees'], 'Meistens hängt man einfach -s an.'],
    ['dragon', 'dragons', ['dragones', 'dragon'], 'Meistens hängt man einfach -s an.'],
    ['wolf', 'wolves', ['wolfs', 'wolfes'], '-f wird oft zu -ves: wolf – wolves.'],
    ['leaf', 'leaves', ['leafs', 'leafes'], '-f wird oft zu -ves: leaf – leaves.'],
    ['watch', 'watches', ['watchs', 'watchen'], 'Nach ch kommt -es.'],
  ];

  // Uhrzeiten
  const HOURS = ['twelve', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
  function clockText(h, m) {
    if (m === 0) return "It's " + HOURS[h] + " o'clock.";
    if (m === 30) return "It's half past " + HOURS[h] + '.';
    if (m === 15) return "It's quarter past " + HOURS[h] + '.';
    if (m === 45) return "It's quarter to " + HOURS[(h % 12) + 1] + '.';
    return '';
  }

  // Lesetexte (Klasse 3/4, einfache Gegenwart). Fragen: [Frage, richtig, [falsch...]]; „right/wrong“ = Richtig-Falsch-Frage.
  const READING = [
    {
      id: 'mia', title: 'Mia from Velmora',
      text: 'Hello! My name is Mia. I am nine years old and I live in Velmora, near the sea. I have got a brother. His name is Finn. He is seven. We have got a little owl. Her name is Pip. Pip is grey and white. She likes apples, but she doesn\'t like cheese! My favourite colour is blue, like the sea. On Saturday we go to the castle with grandpa.',
      words: [['near', 'nahe bei'], ['sea', 'Meer'], ['brother', 'Bruder'], ['owl', 'Eule'], ['favourite', 'Lieblings-'], ['like the sea', 'wie das Meer'], ['castle', 'Burg'], ['grandpa', 'Opa']],
      qs: [
        ['How old is Mia?', 'nine', ['seven', 'ten', 'eight']],
        ['Who is Finn?', "Mia's brother", ["Mia's dad", "Mia's friend", 'the owl']],
        ['What colour is Pip?', 'grey and white', ['blue', 'brown and black', 'gold']],
        ['Pip likes cheese.', 'wrong', ['right']],
        ['When do they go to the castle?', 'on Saturday', ['on Monday', 'today', 'in winter']],
      ],
    },
    {
      id: 'dwarf', title: 'The lazy dwarf',
      text: 'Borin is a dwarf. He is short, but he is very strong. Borin can do magic, but he doesn\'t want to. "Magic is boring!" he says. Borin likes cooking. Every morning he makes bread and soup. His friends come to his house at twelve o\'clock. They eat and they laugh. One day a dragon comes to the village. Everybody is scared. But Borin gives the dragon a big bowl of soup. Now the dragon is his friend, too!',
      words: [['dwarf', 'Zwerg'], ['short', 'klein'], ['strong', 'stark'], ['magic', 'Zauberei'], ['boring', 'langweilig'], ['cooking', 'Kochen'], ['village', 'Dorf'], ['scared', 'ängstlich'], ['bowl', 'Schüssel']],
      qs: [
        ['What is Borin?', 'a dwarf', ['a dragon', 'a king', 'an elf']],
        ['What does Borin like?', 'cooking', ['magic', 'swimming', 'dragons']],
        ['When do his friends come?', "at twelve o'clock", ["at nine o'clock", 'at night', 'on Sunday']],
        ['Borin gives the dragon bread.', 'wrong', ['right']],
        ['How does the story end?', 'The dragon is his friend.', ['The dragon is angry.', 'Borin runs away.', 'Borin does magic.']],
      ],
    },
    {
      id: 'pip', title: 'Pip the owl',
      text: 'Pip is a little owl. She is grey and white and she has got big yellow eyes. Pip lives in a tree near the castle. In the day she sleeps. At night she flies over the forest. Pip\'s best friend is a black cat called Shadow. Shadow can\'t fly, but he can climb trees. Every evening Shadow climbs up the tree and they watch the stars together. "Look, the moon!" says Pip. "It looks like a big piece of cheese," says Shadow.',
      words: [['owl', 'Eule'], ['eyes', 'Augen'], ['tree', 'Baum'], ['sleeps', 'schläft'], ['flies', 'fliegt'], ['forest', 'Wald'], ['climb', 'klettern'], ['watch', 'anschauen'], ['stars', 'Sterne'], ['piece', 'Stück']],
      qs: [
        ["What colour are Pip's eyes?", 'yellow', ['green', 'blue', 'brown']],
        ['Where does Pip live?', 'in a tree near the castle', ['in a house', 'in the sea', 'in a cave']],
        ['What does Pip do in the day?', 'She sleeps.', ['She flies.', 'She eats.', 'She swims.']],
        ['Shadow can fly.', 'wrong', ['right']],
        ['What do Pip and Shadow watch together?', 'the stars', ['the sea', 'the sun', 'the birds']],
      ],
    },
    {
      id: 'market', title: 'At the market',
      text: 'It\'s Saturday. Finn and his mum go to the big market in Velmora. There are a lot of stalls. A woman sells apples, pears and grapes. A man sells fish from the sea. Finn wants a red apple and a big pear. "That\'s two silver coins, please," says the woman. Mum buys bread, cheese and six eggs. Then Finn sees a stall with hats. There is a green hat with a feather. "Can I have it, Mum?" he asks. "No, Finn. You\'ve got three hats at home!" Finn laughs. "But not a green one!"',
      words: [['market', 'Markt'], ['stalls', 'Stände'], ['sells', 'verkauft'], ['wants', 'möchte'], ['coins', 'Münzen'], ['buys', 'kauft'], ['eggs', 'Eier'], ['feather', 'Feder'], ['at home', 'zu Hause'], ['laughs', 'lacht']],
      qs: [
        ['What day is it?', 'Saturday', ['Sunday', 'Monday', 'Friday']],
        ['What does Finn want?', 'a red apple and a big pear', ['grapes and fish', 'bread and cheese', 'six eggs']],
        ['How much are the apple and the pear?', 'two silver coins', ['one gold coin', 'six silver coins', 'three silver coins']],
        ['What colour is the hat?', 'green', ['red', 'blue', 'black']],
        ['Finn has got three hats at home.', 'right', ['wrong']],
      ],
    },
    {
      id: 'ember', title: "The dragon's birthday",
      text: 'Today is Ember\'s birthday. Ember is a little red dragon and she is eight years old. Her birthday is in May. All her friends come to the party: a dwarf, two elves and a very old tortoise. The dwarf brings a big chocolate cake. The elves bring flowers and balloons. "Happy birthday, Ember!" they sing. Ember is very happy. She wants to light the candles on the cake. She opens her mouth and … WHOOSH! Now the cake is black. Everybody laughs. "Never mind," says the tortoise. "Let\'s eat ice cream!"',
      words: [['birthday', 'Geburtstag'], ['party', 'Feier'], ['elves', 'Elfen'], ['tortoise', 'Schildkröte'], ['brings', 'bringt'], ['balloons', 'Luftballons'], ['light', 'anzünden'], ['candles', 'Kerzen'], ['mouth', 'Mund, Maul'], ['never mind', 'macht nichts']],
      qs: [
        ['How old is Ember?', 'eight', ['eighteen', 'seven', 'nine']],
        ["When is Ember's birthday?", 'in May', ['in March', 'in June', 'in December']],
        ['What does the dwarf bring?', 'a chocolate cake', ['flowers', 'balloons', 'ice cream']],
        ['What happens to the cake?', 'It is black.', ['It is blue.', 'It is big.', 'It is cold.']],
        ['The tortoise is very young.', 'wrong', ['right']],
      ],
    },
    {
      id: 'schoolday', title: "Finn's school day",
      text: 'Finn gets up at seven o\'clock. He has breakfast with his sister Mia: bread, honey and milk. At eight o\'clock they walk to school. Finn\'s favourite subject is maths. Mia likes English and art. In the first lesson Finn can\'t find his pencil case. "Oh no! Where is it?" His friend Ben gives him a pencil and a rubber. At half past twelve school ends. In the afternoon Finn plays football and Mia reads a book. At eight o\'clock they go to bed.',
      words: [['gets up', 'steht auf'], ['breakfast', 'Frühstück'], ['walk', 'gehen, laufen'], ['subject', 'Schulfach'], ['maths', 'Mathe'], ['art', 'Kunst'], ['lesson', 'Schulstunde'], ['find', 'finden'], ['ends', 'endet'], ['afternoon', 'Nachmittag']],
      qs: [
        ['When does Finn get up?', "at seven o'clock", ["at eight o'clock", 'at half past twelve', "at six o'clock"]],
        ["What is Finn's favourite subject?", 'maths', ['English', 'art', 'music']],
        ["What can't Finn find?", 'his pencil case', ['his school bag', 'his book', 'his ruler']],
        ['Ben gives Finn a pencil and a rubber.', 'right', ['wrong']],
        ['What does Mia do in the afternoon?', 'She reads a book.', ['She plays football.', 'She sleeps.', 'She paints.']],
      ],
    },
    {
      id: 'fool', title: 'The fool and the cold winter',
      text: 'It is winter in Ascheron. It is very cold and windy. The fool lives by the river. He has got a blue coat, a red scarf, a yellow hat and warm gloves. One morning he meets a little girl. She is cold. The fool gives her his scarf. Then he meets an old man without a hat. The fool gives him his yellow hat. Then a boy with cold hands comes. The fool gives him his gloves. Now the fool has only his coat. But he is not sad. He sings a song and dances in the snow. "Dancing keeps me warm!" he laughs.',
      words: [['fool', 'Narr'], ['windy', 'windig'], ['river', 'Fluss'], ['coat', 'Mantel'], ['scarf', 'Schal'], ['gloves', 'Handschuhe'], ['meets', 'trifft'], ['without', 'ohne'], ['only', 'nur'], ['keeps me warm', 'hält mich warm']],
      qs: [
        ['What is the weather like?', 'cold and windy', ['hot and sunny', 'rainy and warm', 'warm and windy']],
        ["What colour is the fool's scarf?", 'red', ['blue', 'yellow', 'green']],
        ['Who gets the yellow hat?', 'an old man', ['a little girl', 'a boy', 'the king']],
        ['What has the fool got at the end?', 'his coat', ['his gloves', 'his hat', 'his scarf']],
        ['The fool is sad.', 'wrong', ['right']],
      ],
    },
    {
      id: 'rules', title: 'The club with 400 rules',
      text: 'In Velmora there is a very funny club: the Chaos Club. The members love chaos. They don\'t like rules. But they have got 400 rules! Rule number one is: "There are no rules." Rule number two is: "Your socks must be different colours." Rule number three is: "Eat your dessert first." The rule book is very big and very heavy. Nobody can carry it. Today the members want to find rule number 87. They look and look. After three hours they find it. Rule 87 says: "Don\'t read the rule book!"',
      words: [['funny', 'lustig'], ['members', 'Mitglieder'], ['rules', 'Regeln'], ['different', 'verschieden'], ['dessert', 'Nachtisch'], ['first', 'zuerst'], ['heavy', 'schwer'], ['nobody', 'niemand'], ['carry', 'tragen'], ['hours', 'Stunden']],
      qs: [
        ['What do the members love?', 'chaos', ['rules', 'books', 'socks']],
        ['How many rules has the club got?', '400', ['87', '40', '3']],
        ['Rule number three: What do you eat first?', 'dessert', ['soup', 'bread', 'vegetables']],
        ['How long do they look for rule 87?', 'three hours', ['three days', 'one hour', 'three minutes']],
        ['The rule book is small and light.', 'wrong', ['right']],
      ],
    },
  ];

  return { V, numWord, PHRASES, GRAMMAR, PLURAL, clockText, READING };
})();

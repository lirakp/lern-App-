/* Abschlussprüfungen Klasse 10 (Übungsprüfungen, angelehnt an die zentralen Prüfungen der Länder).
   Jede Prüfung hat die Fächer Deutsch, Mathe und Englisch. Jedes Fach hat Teile (sections):
   - read: Lesetexte (einer wird ausgelost), n Fragen daraus
   - src:  Themen-IDs der App (je Aufgabe ein Thema) und/oder 'pool' (Aufgaben aus pool)
   pts = Punkte pro Aufgabe. Pool-Aufgabe: [Frage, Antwort, falsche Antworten, Erklärung] */
window.EXAMS = (function () {
  /* ================= Lesetexte ================= */
  const HS_DE = [
    { id: 'x-hs-azubi', title: 'Mein erster Monat als Azubi',
      text: 'Leonie ist 17 Jahre alt und macht seit vier Wochen eine Ausbildung zur Kauffrau im Einzelhandel. Ihr Ausbildungsbetrieb ist ein Sportgeschäft in der Innenstadt. Ihr Tag beginnt um 8.30 Uhr. Zuerst räumt sie mit einer Kollegin neue Ware in die Regale und prüft, ob alle Preisschilder stimmen. Ab 10 Uhr kommen die ersten Kunden. „Am Anfang war ich sehr aufgeregt, wenn mich jemand etwas gefragt hat“, erzählt Leonie. „Inzwischen kenne ich mich bei den Laufschuhen schon richtig gut aus.“ Zweimal in der Woche geht Leonie nicht in den Laden, sondern in die Berufsschule. Dort lernt sie zum Beispiel, wie man eine Bestellung schreibt und wie man Preise kalkuliert. Am meisten Spaß macht ihr die Beratung. Weniger gern mag sie die Inventur am Jahresende, wenn alle Artikel gezählt werden müssen. Ihr Tipp für andere Schülerinnen und Schüler: „Macht unbedingt ein Praktikum, bevor ihr euch bewerbt. Dann wisst ihr, ob der Beruf zu euch passt.“',
      qs: [
        ['Wie lange macht Leonie schon ihre Ausbildung?', 'seit vier Wochen', ['seit vier Monaten', 'seit einem Jahr', 'seit zwei Wochen']],
        ['Was macht Leonie morgens als Erstes?', 'Sie räumt neue Ware ein und prüft die Preisschilder.', ['Sie berät die ersten Kunden.', 'Sie geht in die Berufsschule.', 'Sie zählt alle Artikel.']],
        ['Wie oft geht Leonie in die Berufsschule?', 'zweimal in der Woche', ['jeden Tag', 'einmal im Monat', 'nur am Jahresende']],
        ['Was macht Leonie am meisten Spaß?', 'die Beratung der Kunden', ['die Inventur', 'das Preisschilder-Prüfen', 'die Berufsschule']],
        ['Leonie macht die Inventur am Jahresende besonders gern.', 'stimmt nicht'],
        ['Welchen Tipp gibt Leonie anderen Schülern?', 'vor der Bewerbung ein Praktikum machen', ['möglichst viele Bewerbungen schreiben', 'nur große Betriebe wählen', 'erst nach der Schule an den Beruf denken']],
        ['Was lernt Leonie in der Berufsschule?', 'Bestellungen schreiben und Preise kalkulieren', ['Laufschuhe herstellen', 'Regale bauen', 'Autos verkaufen']],
      ] },
    { id: 'x-hs-handy', title: 'Lernen mit Handy? Eine Umfrage',
      text: 'An der Gesamtschule Nordstadt hat die Schülerzeitung eine Umfrage gemacht. Sie wollte wissen, wie Schülerinnen und Schüler zu Hause lernen. 200 Jugendliche aus den Klassen 8 bis 10 haben mitgemacht. Das Ergebnis: Fast alle haben beim Lernen ihr Handy in der Nähe. Nur 30 Prozent legen es weg oder schalten es aus. Viele sagen, dass sie nur „kurz“ auf eine Nachricht antworten wollen. Doch daraus wird oft eine halbe Stunde. Eine Lehrerin erklärt: „Das Gehirn braucht nach jeder Unterbrechung einige Minuten, bis es wieder ganz konzentriert ist.“ Die Schülerzeitung hat deshalb drei Tipps gesammelt: Erstens das Handy in einen anderen Raum legen. Zweitens feste Lernzeiten von 25 Minuten einplanen und danach fünf Minuten Pause machen. Drittens Nachrichten erst in der Pause lesen. Die Redaktion hat die Tipps selbst zwei Wochen lang ausprobiert. Ihr Fazit: „Wir waren schneller fertig und hatten danach mehr Freizeit.“',
      qs: [
        ['Wer hat die Umfrage gemacht?', 'die Schülerzeitung', ['die Schulleitung', 'die Eltern', 'eine Handyfirma']],
        ['Wie viele Jugendliche haben mitgemacht?', '200', ['30', '25', '2000']],
        ['Wie viel Prozent legen ihr Handy beim Lernen weg oder schalten es aus?', '30 Prozent', ['fast alle', '25 Prozent', '50 Prozent']],
        ['Was passiert laut der Lehrerin nach jeder Unterbrechung?', 'Das Gehirn braucht einige Minuten, um sich wieder zu konzentrieren.', ['Man vergisst alles Gelernte.', 'Man wird sofort müde.', 'Man lernt schneller.']],
        ['Wie lang soll eine Lernzeit nach dem zweiten Tipp sein?', '25 Minuten', ['5 Minuten', 'eine halbe Stunde', 'zwei Stunden']],
        ['Die Redaktion war mit den Tipps unzufrieden.', 'stimmt nicht'],
        ['Was ist das Thema des Textes?', 'wie man ohne Ablenkung durch das Handy besser lernt', ['welche Handys am besten sind', 'wie man eine Schülerzeitung gründet', 'warum Hausaufgaben abgeschafft werden sollten']],
      ] },
  ];
  const RS_DE = [
    { id: 'x-rs-schlaf', title: 'Schule um neun – eine gute Idee?',
      text: 'Der Wecker klingelt um 6.15 Uhr, draußen ist es noch dunkel. Für viele Jugendliche beginnt so ein ganz normaler Schultag. Schlafforscher kritisieren das seit Jahren. Sie erklären, dass sich in der Pubertät der Schlafrhythmus verschiebt: Der Körper schüttet das Schlafhormon Melatonin abends später aus. Jugendliche werden deshalb oft erst gegen 23 Uhr müde – auch ohne Handy. Weil sie morgens trotzdem früh aufstehen müssen, schlafen viele deutlich weniger als die empfohlenen acht bis zehn Stunden. Einige Schulen haben reagiert und lassen den Unterricht erst um 9 Uhr beginnen. Die Erfahrungen sind gemischt. Viele Schülerinnen und Schüler berichten, dass sie im Unterricht wacher sind. Lehrkräfte beobachten, dass in der ersten Stunde weniger gegähnt wird. Kritiker wenden jedoch ein, dass der Schultag dann länger dauert und weniger Zeit für Sport, Hobbys oder Nebenjobs bleibt. Außerdem müssen Eltern, die früh zur Arbeit fahren, den Morgen anders organisieren. Trotzdem überwiegen aus meiner Sicht die Vorteile: Wer ausgeschlafen ist, lernt besser. Ein späterer Schulbeginn kostet wenig – und könnte viel bewirken.',
      qs: [
        ['Warum werden Jugendliche laut Text abends später müde?', 'Ihr Körper schüttet das Schlafhormon Melatonin später aus.', ['Sie trinken zu viel Cola.', 'Sie haben zu viele Hausaufgaben.', 'Sie schlafen mittags zu lange.']],
        ['Wie viele Stunden Schlaf werden Jugendlichen empfohlen?', 'acht bis zehn Stunden', ['sechs Stunden', 'zwölf Stunden', 'fünf bis sechs Stunden']],
        ['Welches Gegenargument nennt der Text?', 'Der Schultag dauert länger, und es bleibt weniger Freizeit.', ['Jugendliche brauchen gar keinen Schlaf.', 'Lehrkräfte wollen früher anfangen.', 'Der Unterricht wird langweiliger.']],
        ['Welche Position vertritt der Verfasser am Ende?', 'Ein späterer Schulbeginn hat mehr Vor- als Nachteile.', ['Der Schulbeginn sollte noch früher sein.', 'Es ist egal, wann die Schule beginnt.', 'Die Schule sollte ganz abgeschafft werden.']],
        ['Um welche Textsorte handelt es sich am ehesten?', 'Kommentar', ['Nachricht', 'Kurzgeschichte', 'Gedicht']],
        ['„Die Erfahrungen sind gemischt.“ Was bedeutet das hier?', 'Es gibt positive und negative Erfahrungen.', ['Alle Erfahrungen sind schlecht.', 'Die Schüler wurden gemischt.', 'Niemand hat Erfahrungen gemacht.']],
        ['Laut Text werden Jugendliche nur wegen ihres Handys so spät müde.', 'stimmt nicht'],
      ] },
    { id: 'x-rs-malik', title: 'Die Entscheidung',
      text: 'Malik stand vor der Tür des Autohauses und sah auf sein Handy. 14.52 Uhr. In acht Minuten begann sein Vorstellungsgespräch. Gleichzeitig vibrierte das Telefon: Trainer Becker. „Wo bleibst du? Das Spiel um den Aufstieg beginnt um drei!“ Malik schluckte. Seit Wochen hatte er für dieses Spiel trainiert. Seine Freunde zählten auf ihn. Aber den Ausbildungsplatz als Kfz-Mechatroniker wollte er, seit er im letzten Sommer hier ein Praktikum gemacht hatte. Er dachte an seinen Vater, der jeden Abend müde von der Baustelle kam und sagte: „Mach was aus dir, Junge.“ Seine Hände waren eiskalt. Das Herz klopfte wie ein Hammer. Malik steckte das Handy in die Tasche, atmete tief durch und drückte die Klinke herunter. „Guten Tag, ich bin Malik Yıldız. Ich habe um drei einen Termin bei Frau Wagner.“',
      qs: [
        ['Aus welcher Perspektive wird erzählt?', 'von einem Er-Erzähler, der nah bei Malik ist und seine Gedanken kennt', ['von einem Ich-Erzähler', 'von Frau Wagner', 'von Trainer Becker']],
        ['In welchem Konflikt steckt Malik?', 'Er muss sich zwischen Fußballspiel und Vorstellungsgespräch entscheiden.', ['Er hat Streit mit seinem Vater.', 'Er hat sein Handy verloren.', 'Er findet das Autohaus nicht.']],
        ['Wofür entscheidet sich Malik?', 'für das Vorstellungsgespräch', ['für das Fußballspiel', 'für keins von beiden', 'für einen Anruf beim Vater']],
        ['„Das Herz klopfte wie ein Hammer.“ Welches sprachliche Mittel ist das?', 'ein Vergleich', ['eine Alliteration', 'eine rhetorische Frage', 'eine Aufzählung']],
        ['Warum ist Malik der Ausbildungsplatz so wichtig?', 'Er möchte den Beruf seit seinem Praktikum lernen.', ['Seine Freunde arbeiten dort.', 'Er bekommt dort ein Auto geschenkt.', 'Der Trainer hat es ihm geraten.']],
        ['In welcher Zeitform ist die Geschichte hauptsächlich erzählt?', 'Präteritum', ['Präsens', 'Futur I', 'Plusquamperfekt']],
        ['Welche Textsorte passt am besten?', 'Kurzgeschichte', ['Fabel', 'Ballade', 'Sachtext']],
      ] },
  ];
  const GY_DE = [
    { id: 'x-gy-mondnacht', title: 'Joseph von Eichendorff: Mondnacht (1837)',
      text: 'Es war, als hätt’ der Himmel\nDie Erde still geküsst,\nDass sie im Blütenschimmer\nVon ihm nun träumen müsst’.\n\nDie Luft ging durch die Felder,\nDie Ähren wogten sacht,\nEs rauschten leis die Wälder,\nSo sternklar war die Nacht.\n\nUnd meine Seele spannte\nWeit ihre Flügel aus,\nFlog durch die stillen Lande,\nAls flöge sie nach Haus.',
      qs: [
        ['Welches Reimschema haben die Strophen?', 'Kreuzreim (abab)', ['Paarreim (aabb)', 'umarmender Reim (abba)', 'kein Reim']],
        ['Welcher Epoche ist das Gedicht zuzuordnen?', 'Romantik', ['Barock', 'Aufklärung', 'Naturalismus']],
        ['Wie werden Himmel und Erde in der ersten Strophe dargestellt?', 'wie ein Liebespaar', ['wie zwei Feinde', 'als weit voneinander entfernt', 'wie Geschwister im Streit']],
        ['„Und meine Seele spannte / Weit ihre Flügel aus“ – welches sprachliche Mittel liegt vor?', 'Metapher', ['Alliteration', 'Anapher', 'Hyperbel']],
        ['Was drückt der Konjunktiv in „Es war, als hätt’ der Himmel …“ aus?', 'Es scheint nur so – eine Vorstellung, keine Wirklichkeit.', ['Es ist eine Zukunftsform.', 'Es ist ein Befehl.', 'Es ist eine wörtliche Rede.']],
        ['Welche Stimmung prägt das Gedicht?', 'still, friedlich und sehnsuchtsvoll', ['laut und bedrohlich', 'spöttisch und kalt', 'hektisch und ängstlich']],
        ['Wie lässt sich der letzte Vers „Als flöge sie nach Haus“ deuten?', 'als Sehnsucht nach einer Geborgenheit, etwa im Himmel oder bei Gott', ['als Heimweh nach der Großstadt', 'als Wunsch, ein Vogel zu werden', 'als Flucht vor der Familie']],
      ] },
    { id: 'x-gy-wahl16', title: 'Wählen mit 16 – auch im Bund? (Kommentar)',
      text: 'Bei der Europawahl 2024 durften in Deutschland zum ersten Mal auch 16- und 17-Jährige ihre Stimme abgeben. In mehreren Bundesländern ist das bei Landtagswahlen schon länger möglich. Bei der Bundestagswahl dagegen liegt das Wahlalter weiterhin bei 18 Jahren. Sollte sich das ändern? Gegner einer Senkung argumentieren, Jugendliche seien noch nicht reif genug und ließen sich leicht von Stimmungen in sozialen Netzwerken beeinflussen. Doch gilt das nicht ebenso für viele Erwachsene? Politische Reife hängt nicht vom Geburtstag ab. Für eine Senkung spricht vor allem, dass Entscheidungen von heute die Zukunft der Jungen am stärksten prägen – ob beim Klimaschutz, bei der Rente oder bei der Bildung. Wer die Folgen am längsten tragen muss, sollte auch mitentscheiden dürfen. Hinzu kommt: Wer schon in der Schulzeit zum ersten Mal wählt, kann dabei von Lehrkräften begleitet werden. Natürlich ist ein niedrigeres Wahlalter kein Allheilmittel gegen Politikverdrossenheit. Aber es wäre ein starkes Signal: Eure Stimme zählt. Es ist Zeit, dieses Signal auch bei der Bundestagswahl zu senden.',
      qs: [
        ['Welche Position vertritt der Verfasser?', 'Auch bei der Bundestagswahl sollte man ab 16 wählen dürfen.', ['Das Wahlalter sollte auf 21 steigen.', 'Jugendliche sollten gar nicht wählen.', 'Er hat keine eigene Meinung.']],
        ['Welches Gegenargument greift der Text auf?', 'Jugendliche seien nicht reif genug und leicht beeinflussbar.', ['Wahlen seien zu teuer.', 'Jugendliche hätten keine Zeit zum Wählen.', 'Die Europawahl sei unwichtig.']],
        ['„Doch gilt das nicht ebenso für viele Erwachsene?“ – Was ist das?', 'eine rhetorische Frage, die das Gegenargument entkräftet', ['eine echte Frage an einen Experten', 'ein Zitat aus einem Gesetz', 'eine Statistik']],
        ['Womit begründet der Verfasser sein wichtigstes Argument?', 'Junge Menschen tragen die Folgen heutiger Entscheidungen am längsten.', ['Jugendliche wissen mehr als Erwachsene.', 'Andere Länder machen es auch.', 'Wählen macht Spaß.']],
        ['Um welche Textsorte handelt es sich?', 'Kommentar', ['Bericht', 'Nachricht', 'Interview']],
        ['Warum stehen „seien“ und „ließen“ im Konjunktiv?', 'Die Meinung anderer wird in indirekter Rede wiedergegeben.', ['Es geht um die Zukunft.', 'Der Verfasser stimmt den Gegnern zu.', 'Es ist ein Fehler im Text.']],
        ['Was meint der Verfasser mit „kein Allheilmittel“?', 'keine Lösung für alle Probleme', ['ein gefährliches Medikament', 'eine sehr teure Maßnahme', 'eine schnelle Wahl']],
      ] },
  ];
  const HS_EN = [
    { id: 'x-hs-job', title: 'My summer job',
      text: "Hi, I'm Jamie and I'm sixteen. Last summer I worked in a small café near the beach in Brighton for six weeks. I started at 8 o'clock every morning. First I cleaned the tables, then I made sandwiches and served coffee. The work was hard, especially on hot days when hundreds of tourists came. My boss, Mrs Patel, was strict but very fair. She taught me how to talk to customers politely, even when they were angry. I saved most of my money for a new bike. The best part of the job was my team. We often went swimming together after work. Next summer I want to work there again, but maybe in the kitchen, because I'd like to become a chef one day.",
      qs: [
        ['Where did Jamie work last summer?', 'in a café near the beach', ['in a hotel in London', 'in a supermarket', 'in a bike shop']],
        ['How long did Jamie work there?', 'for six weeks', ['for six days', 'for six months', 'for two weeks']],
        ["What was Jamie's first job every morning?", 'cleaning the tables', ['making sandwiches', 'serving coffee', 'swimming with the team']],
        ['Mrs Patel was strict but fair.', 'right'],
        ['What did Jamie save the money for?', 'a new bike', ['a holiday', 'a new phone', 'a cooking course']],
        ["Jamie never wants to work in the café again.", 'wrong'],
        ['What would Jamie like to become one day?', 'a chef', ['a teacher', 'a lifeguard', 'a bus driver']],
      ] },
    { id: 'x-hs-olivia', title: 'An email from Olivia',
      text: "Hi Lena,\nThanks for your email! I'm really looking forward to your visit in May. You asked about my school, so here's some information. My school is in Leeds and has about 900 students. We wear a school uniform: a dark blue jumper, a white shirt and a tie. School starts at 8:45 and finishes at 3:15. At lunchtime most students eat in the canteen, but I usually bring a packed lunch from home. My favourite subject is Design and Technology because we build things. On Wednesdays I've got football practice after school. When you're here, you can come to my lessons on Monday and Tuesday. On Saturday my parents want to take us to York to see the old city walls. Please bring a warm jacket – it's often rainy here in May!\nWrite back soon,\nOlivia",
      qs: [
        ['When is Lena going to visit Olivia?', 'in May', ['in March', 'at Christmas', 'in the summer holidays']],
        ["Which of these is NOT part of Olivia's school uniform?", 'a red jumper', ['a white shirt', 'a tie', 'a dark blue jumper']],
        ['What time does school finish?', 'at 3:15', ['at 8:45', 'at 1 o’clock', 'at 5:30']],
        ['What does Olivia usually have for lunch?', 'a packed lunch from home', ['a hot meal in the canteen', 'nothing', 'pizza from a shop']],
        ['Olivia has football practice on Wednesdays.', 'right'],
        ['Why should Lena bring a warm jacket?', 'because it is often rainy in May', ['because the school is cold', 'because they are going skiing', 'because York is in the mountains']],
        ['Where do they want to go on Saturday?', 'to York', ['to London', 'to the beach', 'to a football match']],
      ] },
  ];
  const RS_EN = [
    { id: 'x-rs-volunteer', title: 'Why teenagers should try volunteering',
      text: "More and more young people in Britain spend some of their free time volunteering. They help in animal shelters, read to children in libraries, collect litter in parks or support older people with their shopping. Nobody pays them for this work – so why do they do it? Seventeen-year-old Aisha from Manchester has helped at a food bank every Saturday for a year. 'At first I only did it because it looked good on my CV,' she admits. 'But now I really enjoy it. I've met people I would never have met otherwise, and I've learned to organise things.' Experts agree that volunteering can help young people find out what they are good at. Employers are often impressed when an applicant has done voluntary work, because it shows responsibility and team spirit. However, not everyone has time. Many teenagers have part-time jobs or a lot of homework. Youth workers therefore suggest starting small, for example with one afternoon a month. 'Every hour counts,' says Aisha.",
      qs: [
        ['What is the text mainly about?', 'young people who do unpaid work to help others', ['teenagers who earn a lot of money', 'how to write a CV', 'problems at British schools']],
        ['How often does Aisha help at the food bank?', 'every Saturday', ['every day', 'once a month', 'only in the holidays']],
        ['Why did Aisha start volunteering?', 'because it would look good on her CV', ['because her parents told her to', 'because she was paid for it', 'because her school made it compulsory']],
        ['Why are employers impressed by voluntary work?', 'It shows responsibility and team spirit.', ['It shows that the applicant is rich.', 'It means the applicant has no homework.', 'It proves that the applicant can cook.']],
        ['What do youth workers suggest for busy teenagers?', 'to start with a little time, e.g. one afternoon a month', ['to stop doing homework', 'to give up their part-time job', 'to volunteer every day']],
        ['Volunteers usually get paid for their work.', 'wrong'],
        ['Aisha has learned to organise things.', 'right'],
      ] },
    { id: 'x-rs-call', title: 'The phone call',
      text: "Ben had been waiting for this call for two weeks. When his phone finally rang, he was sitting on the bus home from school. He recognised the number at once – it was the garage where he had had his job interview. 'Hello, is that Ben Carter?' a friendly voice asked. 'This is Sarah Hughes from Hughes Motors. I'm calling about the apprenticeship.' Ben's heart was racing. The bus was noisy, so he pressed the phone hard against his ear. 'We were very impressed by your interview,' Ms Hughes went on. 'Especially by what you told us about repairing your grandfather's old motorbike. We would like to offer you the place. You could start on the first of September.' For a moment Ben couldn't say a word. Then he shouted 'Yes!' so loudly that an old lady in front of him dropped her shopping bag. He apologised, picked up her apples and smiled all the way home.",
      qs: [
        ['How long had Ben been waiting for the call?', 'for two weeks', ['for two days', 'for a month', 'for a year']],
        ['Where was Ben when the phone rang?', 'on the bus home from school', ['at home in his room', 'at the garage', 'in a lesson at school']],
        ['Who was calling Ben?', 'someone from the garage where he had his interview', ['his grandfather', 'his teacher', 'an old lady on the bus']],
        ['What impressed the company most?', "his story about repairing his grandfather's motorbike", ['his good marks in English', 'his loud voice', 'his new car']],
        ['When can Ben start his apprenticeship?', 'on the first of September', ['next Monday', 'in two weeks', 'after Christmas']],
        ['Why did the old lady drop her shopping bag?', 'because Ben shouted very loudly', ['because the bus stopped suddenly', 'because her bag was too heavy', 'because Ben pushed her']],
        ['Ben was disappointed after the call.', 'wrong'],
      ] },
  ];
  const GY_EN = [
    { id: 'x-gy-ai', title: 'Should AI do your homework?',
      text: "Since chatbots became widely available, teachers around the world have been asking the same question: what happens to learning when a machine can write an essay in seconds? Some schools reacted by banning AI tools completely. Others have decided to teach students how to use them responsibly. 'Pretending that the technology doesn't exist would be naive,' says Daniel Moore, head teacher of a secondary school in Bristol. 'Our students will use AI at university and at work, so they need to understand its strengths and its weaknesses.' In Mr Moore's school, students may use chatbots to brainstorm ideas or check their grammar, but they have to explain in writing how they used them. Essays are increasingly written in class, by hand, so teachers can see students' real abilities. Critics, however, warn that students who let AI do the thinking for them will never develop their own voice. 'Writing is thinking,' argues author Clare Adams. 'If you skip the struggle, you skip the learning.' Both sides agree on one thing: chatbots sometimes invent facts that sound convincing. Checking sources has therefore become more important than ever.",
      qs: [
        ['What is the main question of the article?', 'how AI chatbots affect learning at school', ['how to build a chatbot', 'why teachers earn too little', 'which university is the best']],
        ["How has Daniel Moore's school reacted to AI?", 'It teaches students to use AI responsibly.', ['It has banned all computers.', 'It lets AI write all essays.', 'It has ignored the technology.']],
        ["What must students at Mr Moore's school do when they use a chatbot?", 'explain in writing how they used it', ['pay a fee', 'ask their parents first', 'delete their essays']],
        ["What does Clare Adams mean by 'If you skip the struggle, you skip the learning'?", 'You only learn when you work hard on your own thoughts.', ['Struggling is bad for students.', 'Writing should be avoided.', 'AI makes learning harder.']],
        ['What do both sides agree on?', 'Chatbots sometimes invent facts that sound convincing.', ['AI should be banned everywhere.', 'Essays should only be written at home.', 'Checking sources is no longer necessary.']],
        ["The word 'naive' in the text is closest in meaning to …", 'unrealistic and too trusting', ['very clever', 'old-fashioned', 'dangerous']],
        ["At Mr Moore's school essays are now always written at home on the computer.", 'wrong'],
      ] },
    { id: 'x-gy-lighthouse', title: 'The Lighthouse (extract)',
      text: "Every evening at six, old Mr Evans climbed the hundred and twelve steps of the lighthouse, although no ship had needed its light for years. The village children called him 'the ghost of the cliff', and their parents shook their heads when he passed by in his faded blue coat. Nobody remembered that it was Mr Evans who, forty winters ago, had rowed out into a storm and pulled three fishermen from the freezing sea. Nobody asked why his hands trembled when the wind turned east. Tonight, the wind was turning east again. Mr Evans lit the lamp, sat down on his wooden chair and watched the dark water. Somewhere out there, a small white sail was fighting against the waves. He smiled for the first time in weeks. 'Not tonight,' he whispered. 'Not while I'm here.'",
      qs: [
        ['What kind of narrator tells the story?', 'a third-person narrator', ['a first-person narrator (Mr Evans)', 'a narrator who speaks to the reader as "you"', 'one of the village children']],
        ["Why do the children call Mr Evans 'the ghost of the cliff'?", 'They find him strange and do not know his story.', ['He has died.', 'He wears a white sheet.', 'He frightens ships away.']],
        ['What did Mr Evans do forty years ago?', 'He saved three fishermen in a storm.', ['He built the lighthouse.', 'He lost his boat in the sea.', 'He left the village.']],
        ["Which stylistic device is 'a small white sail was fighting against the waves'?", 'a personification', ['a simile', 'an alliteration', 'a rhetorical question']],
        ["What does the repetition of 'Nobody …' emphasise?", 'that the villagers have forgotten his heroic past', ['that nobody lives in the village', 'that Mr Evans has no friends at all', 'that the storm was very loud']],
        ['What is the tone at the end of the extract?', 'hopeful and determined', ['bored and tired', 'angry and bitter', 'funny and ironic']],
        ['Mr Evans climbs the lighthouse because ships still need its light every night.', 'wrong'],
      ] },
  ];

  /* ================= Sprachmittlung (Mediation) ================= */
  const MED_HS = [
    ['Ein Tourist fragt dich: "Is there a cash machine near here?" Was möchte er wissen?', 'ob es in der Nähe einen Geldautomaten gibt', ['ob er hier mit Karte zahlen kann', 'wo man Geld wechseln kann', 'wie spät es ist'], 'cash machine = Geldautomat.'],
    ['Am Bahnhof steht: „Bitte nicht über die Gleise gehen!“ Wie erklärst du es einer Touristin?', "Please don't walk across the tracks.", ['Please walk over the tracks.', "Don't take the train.", 'Please wait on the tracks.'], 'Gleise = tracks. Verbot: Please don’t …'],
    ['Deine Freundin aus London fragt, was „Pfand“ auf der Flasche bedeutet. Was sagst du?', 'You get some money back when you return the bottle.', ['The bottle is free.', "You can't recycle this bottle.", 'The drink is very old.'], 'Pfand = deposit.'],
    ['An der Tür eines Restaurants steht: „Heute Ruhetag“. Wie erklärst du es einem Gast aus England?', 'The restaurant is closed today.', ['Today you can have a rest here.', 'Today everything is cheap.', 'The restaurant is open all day.'], 'Ruhetag = Tag, an dem das Lokal geschlossen hat.'],
    ['Ein Gast fragt: "Do I have to take off my shoes?" Deine Mutter sagt: „Nein, nicht nötig.“ Was sagst du?', "No, you don't need to.", ["No, you mustn't.", 'Yes, you must.', 'Yes, take them off.'], "don't need to = nicht müssen. mustn't = nicht dürfen!"],
    ['Auf einer Packung steht: "Keep refrigerated after opening." Was bedeutet das?', 'Nach dem Öffnen im Kühlschrank aufbewahren.', ['Vor dem Öffnen einfrieren.', 'Nach dem Öffnen sofort aufessen.', 'Nicht im Kühlschrank lagern.'], 'refrigerated = gekühlt.'],
    ['Durchsage: "The train to Manchester is delayed by twenty minutes." Was sagst du deiner Oma?', 'Der Zug nach Manchester hat 20 Minuten Verspätung.', ['Der Zug fährt 20 Minuten früher.', 'Der Zug nach Manchester fällt aus.', 'Wir müssen 20 Minuten laufen.'], 'delayed = verspätet. cancelled = fällt aus.'],
    ['Im Freibad steht: „Springen vom Beckenrand verboten“. Was sagst du einem Kind aus den USA?', "You aren't allowed to jump in from the side of the pool.", ['You must jump in from the side of the pool.', 'The pool is closed today.', 'Swimming is not allowed here.'], 'verboten = not allowed.'],
  ];
  const MED_RS = [
    ['Im Museum steht: „Der Eintritt ist für Schülerinnen und Schüler mit Ausweis frei.“ Wie erklärst du es deiner Austauschpartnerin?', 'Students can get in for free if they show their student ID.', ['Students have to pay twice.', 'Students are not allowed in.', 'Only teachers get in for free.'], 'Eintritt frei = free admission.'],
    ['Du schreibst deiner Gastfamilie, dass du später kommst, weil dein Zug ausgefallen ist. Welcher Satz passt?', "I'm sorry, I'll be late because my train was cancelled.", ['Sorry, I come later because my train fell out.', 'My train has fallen, so I am later.', "I'm late because my train was delayed of nothing."], 'ausfallen (Zug) = to be cancelled.'],
    ['Im Museum steht: "Flash photography is not permitted." Was sagst du deinem kleinen Bruder?', 'Hier darf man nicht mit Blitz fotografieren.', ['Hier darf man gar nicht fotografieren.', 'Hier gibt es kostenlose Fotos.', 'Hier muss man mit Blitz fotografieren.'], 'permitted = erlaubt.'],
    ['Dein Gast aus Irland fragt, was „Mülltrennung“ ist. Was erklärst du?', 'We sort our rubbish into different bins for recycling.', ['We throw all our rubbish into one bin.', 'We burn our rubbish in the garden.', 'We give our rubbish to the neighbours.'], 'Müll = rubbish (AE: trash).'],
    ['In einer Stellenanzeige steht: "Previous experience is an advantage but not essential." Was bedeutet das?', 'Erfahrung ist hilfreich, aber keine Bedingung.', ['Man muss viel Erfahrung haben.', 'Erfahrung ist unerwünscht.', 'Nur Anfänger werden genommen.'], 'essential = unbedingt nötig.'],
    ['Erkläre einem Gastschüler die Regel: „Handys müssen während des Unterrichts ausgeschaltet sein.“', 'Mobile phones must be switched off during lessons.', ['Mobile phones can be used in lessons.', 'Mobile phones must be switched off after school.', 'You have to bring your phone to every lesson.'], 'ausschalten = switch off.'],
    ['Auf einem Medikament steht: "Do not exceed the stated dose." Was bedeutet das?', 'Nicht mehr als die angegebene Menge einnehmen.', ['Mindestens die doppelte Menge nehmen.', 'Nur abends einnehmen.', 'Vor dem Essen einnehmen.'], 'exceed = überschreiten.'],
    ['Deine Mutter fragt, was "Sold out" auf dem Konzertplakat bedeutet.', 'Das Konzert ist ausverkauft.', ['Das Konzert fällt aus.', 'Die Karten sind im Angebot.', 'Das Konzert ist draußen.'], 'sold out = ausverkauft.'],
  ];
  const MED_GY = [
    ['Fasse für eine Freundin aus Kanada zusammen: „Die Stadt will die Innenstadt ab 2027 für Autos sperren. Anwohner dürfen weiterhin hineinfahren.“', 'The city wants to ban cars from the centre from 2027, but residents will still be allowed to drive in.', ['The city wants to ban residents from the centre from 2027.', 'From 2027 only cars will be allowed in the centre.', 'The city has already closed the centre to everybody.'], 'Achte auf alle Informationen: ab wann, wer, Ausnahme.'],
    ['Welche englische Fassung gibt „Er behauptete, er habe nichts gewusst.“ korrekt wieder?', 'He claimed that he had not known anything.', ['He claimed that he has not known nothing.', 'He claimed he knows anything.', 'He claims he had known everything.'], 'Reported speech: Rückverschiebung der Zeit (backshift). Keine doppelte Verneinung im Englischen.'],
    ['Ein Austauschschüler fragt nach dem „Abitur“. Welche Erklärung ist am besten?', 'It is the final school exam that qualifies you to go to university.', ['It is a driving test for teenagers.', 'It is an exam at the end of primary school.', 'It is a holiday job for students.'], 'Bei Sprachmittlung erklärt man Begriffe, die es im anderen Land so nicht gibt.'],
    ['Wie gibst du „Das Projekt wurde aus Kostengründen gestoppt.“ auf Englisch wieder?', 'The project was stopped for financial reasons.', ['The project stopped the costs.', 'The project was stopped because it was cheap.', 'The costs were stopped by the project.'], 'aus Kostengründen = for financial reasons / because of the costs.'],
    ['In einem Artikel steht: "The proposal sparked a heated debate." Was bedeutet das?', 'Der Vorschlag löste eine hitzige Diskussion aus.', ['Der Vorschlag wurde ohne Diskussion angenommen.', 'Der Vorschlag verursachte einen Brand.', 'Die Debatte wurde beendet.'], 'to spark = auslösen, heated = hitzig.'],
    ['Welche Übersetzung passt zu „Es lohnt sich, früh zu buchen.“?', "It's worth booking early.", ["It's worth to book early.", 'It pays booking early.', 'It lohns to book early.'], 'It is worth + -ing.'],
    ['Wie gibst du „Trotz des Regens fand das Konzert statt.“ wieder?', 'Despite the rain, the concert took place.', ['Despite of the rain, the concert took place.', 'Although the rain, the concert happened.', 'Because of the rain, the concert took place.'], 'despite + Nomen (ohne of) oder although + Satz.'],
    ['Was bedeutet "on the other hand" in einem Kommentar?', 'andererseits', ['außerdem', 'zum Beispiel', 'zusammenfassend'], 'on the one hand … on the other hand = einerseits … andererseits.'],
  ];

  /* ================= Die drei Prüfungen ================= */
  const LIST = [
    { id: 'hs', sf: 'hs', name: 'Hauptschulabschluss nach Klasse 10', short: 'HSA 10', icon: 'anvil',
      desc: 'Wie die Abschlussprüfung an Haupt- und Mittelschulen: Lesen, Rechtschreibung, Alltags- und Berufsmathe, Englisch für Alltag und Beruf.',
      parts: {
        de: { title: 'Deutsch', min: 25, sections: [
          { name: 'Teil 1 · Leseverstehen', pts: 1, read: HS_DE, n: 6 },
          { name: 'Teil 2 · Rechtschreibung & Sprache', pts: 1, src: ['de-hs-k5-fehlerwoerter', 'de-dass', 'de-k5-komma', 'de-k5-zeiten', 'de-k5-wortarten', 'de-k5-schreibung'], n: 6 },
          { name: 'Teil 3 · Schreiben & Alltag', pts: 2, src: ['de-hs-k8-bewerbung', 'de-hs-k6-alltagstexte', 'de-k10-sachtext'], n: 3 },
        ] },
        ma: { title: 'Mathe', min: 30, sections: [
          { name: 'Teil 1 · Grundwissen', pts: 1, src: ['ma-hs-k5-einheiten', 'ma-hs-k5-schaetzen', 'ma-k7-prozent', 'ma-k7-dreisatz', 'ma-k5-flaeche', 'ma-k7-statistik', 'ma-k6-negativ', 'ma-k6-brueche'], n: 8 },
          { name: 'Teil 2 · Alltag & Beruf', pts: 2, src: ['ma-hs-k7-alltag', 'ma-hs-k8-lohn', 'ma-k10-kredit', 'ma-hs-k10-beruf', 'ma-k6-volumen', 'ma-k9-pythagoras'], n: 6 },
        ] },
        en: { title: 'Englisch', min: 25, sections: [
          { name: 'Teil 1 · Reading', pts: 1, read: HS_EN, n: 6 },
          { name: 'Teil 2 · Language', pts: 1, src: ['en-hs-k6-everyday', 'en-k5-present', 'en-k6-perfect', 'en-k6-future', 'en-k5-compare', 'en-k6-questions'], n: 6 },
          { name: 'Teil 3 · Mediation', pts: 2, src: ['pool'], pool: MED_HS, n: 3 },
        ] },
      } },
    { id: 'rs', sf: 'rs', name: 'Mittlerer Schulabschluss', short: 'MSA', icon: 'scroll',
      desc: 'Wie die zentrale Prüfung zum Realschulabschluss (MSA / Fachoberschulreife): Sachtexte und Kurzgeschichten, Grammatik, Funktionen, Körper, Englisch mit Mediation.',
      parts: {
        de: { title: 'Deutsch', min: 30, sections: [
          { name: 'Teil 1 · Leseverstehen', pts: 1, read: RS_DE, n: 6 },
          { name: 'Teil 2 · Sprache', pts: 1, src: ['de-k7-konjunktiv', 'de-k6-passiv', 'de-k5-komma', 'de-gy-k7-nebensatz', 'de-k7-stilmittel', 'de-k5-schreibung'], n: 6 },
          { name: 'Teil 3 · Schreiben & Argumentieren', pts: 2, src: ['de-gy-k8-eroerterung', 'de-k10-sachtext', 'de-hs-k8-bewerbung'], n: 3 },
        ] },
        ma: { title: 'Mathe', min: 35, sections: [
          { name: 'Teil 1 · Grundwissen', pts: 1, src: ['ma-k7-prozent', 'ma-k7-gleichungen', 'ma-k7-terme', 'ma-k9-pythagoras', 'ma-k7-statistik', 'ma-k7-wahrsch', 'ma-k8-kreis', 'ma-k9-potenzen'], n: 8 },
          { name: 'Teil 2 · Komplexe Aufgaben', pts: 2, src: ['ma-k8-funktionen', 'ma-k8-zins', 'ma-k9-koerper', 'ma-k8-lgs', 'ma-k9-quadratisch', 'ma-k10-parabel', 'ma-gy-k8-baum'], n: 7 },
        ] },
        en: { title: 'Englisch', min: 30, sections: [
          { name: 'Teil 1 · Reading', pts: 1, read: RS_EN, n: 6 },
          { name: 'Teil 2 · Language', pts: 1, src: ['en-k7-if', 'en-k8-passive', 'en-k8-reported', 'en-gy-k8-gerund', 'en-k6-perfect', 'en-k7-false'], n: 6 },
          { name: 'Teil 3 · Mediation', pts: 2, src: ['pool'], pool: MED_RS, n: 3 },
        ] },
      } },
    { id: 'gy', sf: 'gy', name: 'Zentrale Prüfung Gymnasium (Klasse 10)', short: 'ZP 10 Gym', icon: 'column',
      desc: 'Wie die zentralen Prüfungen am Ende der Sekundarstufe I am Gymnasium (Übergang in die Oberstufe): Gedicht- und Kommentaranalyse, Fachwissen, anspruchsvolle Mathe, Englisch mit Textanalyse.',
      parts: {
        de: { title: 'Deutsch', min: 30, sections: [
          { name: 'Teil 1 · Textanalyse', pts: 1, read: GY_DE, n: 6 },
          { name: 'Teil 2 · Sprache', pts: 1, src: ['de-gy-k7-nebensatz', 'de-k7-konjunktiv', 'de-k7-stilmittel', 'de-k7-fremdwort', 'de-k5-komma'], n: 5 },
          { name: 'Teil 3 · Literatur & Argumentation', pts: 2, src: ['de-gy-k8-epochen', 'de-gy-k8-eroerterung', 'de-gy-k10-drama', 'de-k10-sachtext'], n: 4 },
        ] },
        ma: { title: 'Mathe', min: 40, sections: [
          { name: 'Teil 1 · Grundwissen', pts: 1, src: ['ma-k9-potenzen', 'ma-k9-pythagoras', 'ma-gy-k9-strahlensatz', 'ma-k9-quadratisch', 'ma-k8-lgs', 'ma-k8-funktionen'], n: 6 },
          { name: 'Teil 2 · Komplexe Aufgaben', pts: 2, src: ['ma-gy-k9-trigo', 'ma-gy-k9-wachstum', 'ma-gy-k8-baum', 'ma-k10-parabel', 'ma-gy-k10-log', 'ma-gy-k10-kosinus', 'ma-k9-koerper', 'ma-k8-zins'], n: 8 },
        ] },
        en: { title: 'Englisch', min: 30, sections: [
          { name: 'Teil 1 · Reading', pts: 1, read: GY_EN, n: 6 },
          { name: 'Teil 2 · Language', pts: 1, src: ['en-gy-k9-tenses', 'en-gy-k8-gerund', 'en-k8-passive', 'en-k8-reported', 'en-k7-if'], n: 5 },
          { name: 'Teil 3 · Analysis & Mediation', pts: 2, src: ['en-gy-k10-analysis', 'pool'], pool: MED_GY, n: 4 },
        ] },
      } },
  ];
  // Notenschlüssel (Prozent der Punkte → Note), wie bei vielen zentralen Prüfungen
  const NOTEN = [[92, 1, 'sehr gut'], [81, 2, 'gut'], [67, 3, 'befriedigend'], [50, 4, 'ausreichend'], [30, 5, 'mangelhaft'], [0, 6, 'ungenügend']];
  return { LIST, NOTEN };
})();

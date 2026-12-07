# Lernabenteuer · Ascheron

Offline-Lern-App für Android (und Browser) für **Klasse 1–10** im Fantasy-Stil:
Deutsch, Englisch, Mathe, Sachkunde bzw. Naturwissenschaften und ab Klasse 5 Erdkunde & Geschichte.
Ab Klasse 5 wählt man die Schulform (Gymnasium, Realschule/Gesamtschule, Hauptschule/Mittelschule) und bekommt passende Extra-Themen. In Klasse 10 gibt es drei Übungs-Abschlussprüfungen (Hauptschulabschluss, Mittlerer Schulabschluss, Zentrale Prüfung Gymnasium) in Deutsch, Mathe und Englisch, mit Noten und Zeugnis.
Bis zu 4 Kinder pro Gerät, Sterne, Ränge, Wappen zum Sammeln und ein Elternbereich mit eigenen Lernpaketen.
Die App geht nie ins Internet, sammelt keine Daten und hat keine Werbung.

## Installieren
Die fertige APK liegt unter **Releases**. Herunterladen, auf dem Handy öffnen und „Installation aus unbekannten Quellen“ erlauben.
Updates einfach über die alte Version installieren, die Spielstände bleiben erhalten.

## Selbst bauen
```
node tools/bundle.js      # web/ → dist/index.html
node tools/test.js        # prüft alle Themen für Klasse 1–10 und die Prüfungen (Playwright)
node tools/mathcheck.js   # rechnet Mathe Klasse 1–4 nach
node tools/math2check.js  # rechnet Mathe Klasse 5–9 nach
node tools/math3check.js  # rechnet die Mathe-Extras nach Schulform nach
node tools/math4check.js  # rechnet die Mathe-Themen der Klasse 10 nach
node tools/packtest.js    # testet Elternbereich und Lernpakete
node tools/audit.js       # sucht doppeldeutige Antworten und Sprachfehler
./build-apk.sh            # → dist/Lernabenteuer-Ascheron.apk
```

**Wichtig:** Der Signier-Schlüssel `android/release.keystore` ist absichtlich **nicht** im Repository.
Lege deine aufbewahrte Datei vor dem Bauen nach `android/`. Fehlt sie, erzeugt `build-apk.sh` einen neuen Schlüssel.
Eine so signierte APK lässt sich aber nicht über bereits installierte Versionen installieren.

Mehr Details und die Versionsgeschichte stehen in [ANLEITUNG.md](ANLEITUNG.md).

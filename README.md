# Deutsch Quiz – B2 & C1

Zwei interaktive Selbsttests für Deutsch als Fremdsprache: jeweils **40 Fragen** zu Grammatik, Wortschatz und Leseverstehen mit sofortigem Feedback, ausführlichen Erklärungen und Auswertung pro Bereich.

## Inhalt

```
b2-quiz/   → Niveau B2 (oberes B2, anspruchsvoll)
c1-quiz/   → Niveau C1
```

Jeder Ordner enthält ein eigenständiges Mini-Web-Projekt (HTML + CSS + JS, keine Build-Tools, keine Abhängigkeiten).

## Lokal ausführen

Einfach die `index.html` im Browser öffnen – oder einen kleinen lokalen Server starten:

```bash
cd b2-quiz
python3 -m http.server 8000
# dann http://localhost:8000 im Browser öffnen
```

## Aufbau

- **`index.html`** – Startseite, Quiz-Screen, Ergebnis-Screen, Review
- **`style.css`** – Design (B2: Safranton, C1: Bordeaux), Fraunces + Inter
- **`app.js`** – Quiz-Logik, Score-Ring, Auswertung pro Kategorie
- **`questions.js`** – Fragenkatalog (40 Objekte mit `category`, `question`, `options[4]`, `answer` (Index), `explanation`, optional `text` für Leseverstehen)

## Fragen ergänzen oder ändern

In `questions.js` ein Objekt im gleichen Format anhängen. Die Startseite und der Score-Ring passen sich automatisch an die neue Gesamtzahl an.

## Niveaus

- **B2** – fortgeschrittene Mittelstufe: Konjunktiv II, Partizipialkonstruktionen, idiomatischer Wortschatz, mittellange Texte
- **C1** – kompetente Sprachverwendung: komplexe Grammatik, gehobener Wortschatz, längere argumentative Texte

## Lizenz

MIT

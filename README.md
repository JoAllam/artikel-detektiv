# 🔍 Artikel-Detektiv

A pixel-art detective game for practising German grammar at A1 level.

In each case something has been stolen. Listen to the witness, fill in the missing words, collect clues in your notebook and pick the right suspect.

## Features

- 15 cases: 13 grammar lessons and 2 mixed reviews
- 7 questions, 5 clues and 6 suspects per case
- Arabic translations and grammar explanations
- Sound effects with a mute button
- Answers and suspects appear in a new order each time
- Confetti when you solve a case
- An explanation for right and wrong answers
- ✅ marks for solved cases, cleared when you refresh or close the tab

## Cases

| # | Case | Grammar |
|---|------|---------|
| 1 | Der Kuchen | Nominativ: der, die, das, ein, eine |
| 2 | Die Geige | Personalpronomen: er, sie, es |
| 3 | Die Uhr | Modalverben: können, müssen, wollen, dürfen, möchten |
| 4 | Das Bild | Akkusativ: den, einen, wen? |
| 5 | Der Koffer | Negation: kein, keine, keinen |
| 6 | Das Fahrrad | Possessiv: mein, dein, sein, ihr |
| 7 | Der Schlüssel | Pronomen im Akkusativ: mich, dich, ihn, wen? |
| 8 | Die Kamera | Präpositionen mit Akkusativ: für, ohne, durch, gegen, um |
| 9 | Das Handy | Dativ: dem, der, einem, einer, wem? |
| 10 | Der Hut | Pronomen im Dativ: mir, dir, ihm, wem? |
| 11 | Der Ring | Präpositionen mit Dativ: mit, bei, von, zu, aus, nach, wem? |
| 12 | Die Brille | Lokale Präpositionen: an, auf, in, über, unter, aus, nach |
| 13 | Der Pokal | Wechselpräpositionen: wo? Dativ, wohin? Akkusativ |
| 14 | Die Trompete | Mixed review: lessons 1–7 |
| 15 | Die Krone | Mixed review: lessons 8–13 |

## How to play

1. Download or clone this repository.
2. Open `index.html` in your browser.
3. Choose a case.

No installation or build step is needed. The fonts load from Google Fonts, so offline you will see a fallback font.

## Project structure

```
index.html                  Main menu
game.js                     Game logic and pixel characters
fall1.html … fall15.html    One file per case, with its questions and suspects
```

## Built with

HTML, CSS, JavaScript and Canvas.

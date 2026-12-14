# La pregunta correcta · The Right Question

Spanish-first, bilingual apologetics and evangelism tool. Each objection gets the questions worth asking back, hidden assumptions, an animated conversation map, 2–3 answer variants, the replies people usually come back with ("Si te responde…"), famous answers by other authors (Aquinas, Augustine, Lewis, Chesterton, Craig…), further reading with the exact passage, a de-escalation line on heated topics, sources and Scripture. Beyond Koukl's *Tactics*: argument maps (Craig, Plantinga, Habermas…), a thinkers library, and "witnesses" (what critics like Dawkins, Nagel or Darwin have admitted).

## App (iOS, Android, web)
`client/` is an Expo (SDK 58, Expo Router) app that is replacing `index.html`. Content still comes from `data/*.js`: run `node tools/build.mjs`, which writes `client/content/qa.json`.
```
cd client && npm install
npx expo start          # Expo Go on a phone, or press w for web
npx expo export -p web  # static site in client/dist
```
`tools/app-shot.sh` exports and screenshots routes from WSL. Plan and status: `ROADMAP.md`.

## Contributing
The app is read-only: no accounts, no analytics, nothing stored on a server. Corrections and suggestions are welcome as GitHub issues or pull requests. Read `.claude/skills/tactica-qa/SKILL.md` first; every quotation needs its source and an exact/paraphrase flag.

## Use (legacy static site)
Open `index.html` in a browser. No server, no build step, no dependencies (fonts load from Google Fonts when online; system fonts otherwise).

- **Routes**: `#/` home · `#/q/<id>` question · `#/method` (and `#/method/<move>`) · `#/args`, `#/arg/<id>` · `#/thinkers/<id>` · `#/by` and `#/by/<author>` (answers by author) · `#/witnesses/<id>` · `#/books/<id>` (library) · `#/paths`, `#/path/<id>` (reading paths) · `#/practice/cards|quiz`. `?lang=en` forces English.
- **Maps**: Play reveals the conversation step by step; hover a box to light up its path; zoom with − ◻ +, drag when zoomed.
- **Print**: a question prints as shown (map included); "Tarjeta de bolsillo" prints a small card; tick "Añadir a la lista" on several and use "Imprimir lista".
- **Find fast**: type the objection on the home page and press Enter; `/` focuses the sidebar search (Enter opens the first match); filter by move, temperature or author. Choosing an author also opens their answer on each question.
- **Copy**: every answer has a "Copiar" button (plain text with author and source, ready for WhatsApp).
- **Practice**: flashcards and a "pick the move" quiz.

## Files
```
index.html             shell (sidebar index + reading pane)
assets/style.css       design tokens, light/dark, print
assets/graph.js        SVG graph engine (layout, playback, zoom, path highlight)
assets/app.js          i18n tables (ES/EN), router, views, practice, printing
data/core.js           groups, moves, authors, Q()/X()/V() registrars
data/q-*.js            questions
data/comebacks.js      "if they reply…" for the first 48 questions
data/voices.js         answers by other authors, grouped by author
data/reading.js        further reading for the first 48 questions
data/library.js        thinkers, argument maps, witnesses
data/books.js          book library (titles in both languages)
data/traditions.js     religions/churches/worldviews: own-terms teaching per axis + evangelical pushback
data/councils.js       councils and turning points: what was decided, what is argued
tools/build.mjs        validates everything, writes PREGUNTAS.es.md + QUESTIONS.en.md
tools/e2e.mjs          browser interaction tests over the DevTools protocol
tools/shot.sh          screenshot helper (Windows Chrome from WSL)
IDEAS.md               backlog: every idea lands here first
.claude/skills/tactica-qa/SKILL.md   method, schemas, style rules
```

## Add content
Follow the skill, then `node tools/build.mjs` (fails on any ES/EN mismatch, broken cross-link, bad map grid, or a heated question without a de-escalation line).

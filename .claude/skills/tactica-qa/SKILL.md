---
name: tactica-qa
description: Write or review content for "La pregunta correcta / The Right Question", a bilingual (Spanish-first) apologetics Q&A that answers objections by asking better questions, drawing on Koukl, Craig, Lewis, Plantinga and others. Use when adding, editing, translating or auditing a question, thinker, argument map or witness quote in data/*.js, or when asked how a question should be reasoned.
---

# Reasoning a question the "right question" way

Goal: not to win an argument but to **put a stone in someone's shoe**: one good question they keep thinking about. Answers serve the conversation, not the other way round. Tone always: gentleness and respect (1 Pet 3:15-16).

## The pipeline (every entry follows it)

```
claim ─▶ [heat ≥ 2?] ─yes─▶ BRIDGE question (lower tension)
  │                                  │
  ▼                                  ▼
CLARIFY  "What do you mean by that?"   (define the key word)
  ▼
BURDEN   "How did you come to that conclusion?"
  ▼
ASSUMPTIONS  what must they believe, knowingly or not, for the claim to work?
  ▼
MOVE     pick 1-3:  suicide · roof · mirror · facts · ground
  ▼
LAND     one sentence of truth; when the door opens, point to Christ
```

### Moves (ids used in data)
| id | Name | Use when |
|---|---|---|
| `clarify` | Clarify (Columbo 1) | A key word is vague: faith, tolerance, judge, gender, marriage, God. |
| `burden` | Burden of proof (Columbo 2) | A slogan is offered as if it were an argument. |
| `suicide` | Self-refuting | The claim fails its own standard ("no truth", "only science", "don't judge"). |
| `roof` | Take the roof off | Grant the premise, follow it to its absurd end. |
| `mirror` | Mirror | Apply the same logic to a parallel case they reject (age ↔ sex; "born in Spain" ↔ their own view). |
| `facts` | Just the facts | The objection rests on a factual error. Correct gently, cite sources. |
| `ground` | Borrowed ground | They use good/evil/rights/reason that their worldview cannot ground. |
| `bridge` | Bridge | Heated topic: "Do you consider yourself a tolerant person?" Shared ground first. |

### Finding the assumptions
Ask of the claim: (1) What does a key word have to mean for this to work? (2) What must be true about the world? (3) What standard is being used, and does it pass its own test? (4) What would they say about a parallel case? Phrase each assumption neutrally, as something the person *may* be assuming ("That faith and reason are opposites."), never as an accusation.

### Picking the move
- Self-referential claim → `suicide` first.
- Claim with a principle → `mirror` (find the case where they'd reject the same principle) or `roof`.
- Moral outrage at God/Christians → `ground` (by what standard?).
- Historical/scientific claim → `facts`, with a source.
- Analogies must be *fair*: the parallel case must share the relevant feature. Prefer real cases (e.g. the 2018 Ratelband age ruling) over hypotheticals when they exist.

## Data schema (one `Q({...})` per question, in `data/q-<group>.js`)

```js
Q({ id: 'kebab-id', g: 'skeptic|culture|bible|salvation|spiritual|islam|jw|lds|catholic', heat: 1|2|3, moves: ['clarify', ...],
  en: {
    q: 'The objection, as people actually say it.',
    clarify: ['Question to ask back', ...],          // 1-3, shown as "Ask first"
    assume: ['That ...', ...],                        // 2-4
    flow: [['them'|'you'|'land', 'text'], ['fork', ['If A…', 'If B…']], ...],  // 4-7 nodes, MUST end with 'land'
    answers: [['Label', 'Text. *italic*, **bold**, \n\n for paragraphs'], ...], // 2-3 variants, first = shortest
    defuse: 'How to lower the temperature',          // REQUIRED if heat >= 2 (or include 'bridge' move)
    facts: [['Claim', 'Source: author, title (year), locator']],               // optional
    refs: ['John 3:16', "Qur'an 4:157"]               // English book names
  },
  es: { /* same keys, same array lengths, same flow node types; Spanish book names, 'Corán 4:157' */ }
});
```
Optional extras on every question (new entries should carry all three):
```js
  en: { …, comebacks: [['What they reply next', 'Your short answer'], ...] },  // 2-3, "If they reply…"; same count in es
  voices: [{ by: 'aquinas', book: 'summa', loc: 'I, q. 2, a. 3, ad 1', exact: true, en: '…', es: '…' }], // famous answers by others
  read: [['mere-christianity', [2, 3], 'EN note', 'ES note']]   // further reading: book id + passage (+ optional notes, both or neither)
```
- Own answers (`answers`) are by `q.by` or `QA.defaultBy` ('santi'). Every other author's answer is a **voice**.
- `by` = thinker id (library.js) or author id (`QA.authors` in core.js, lighter: name, years, role; `es.name` for Spanish names).
- `book` = id in `data/books.js` (`{ id, by|author, year, en, es }`; `es` = Spanish edition title only if it exists, else keep the original).
- `loc`: number = chapter ("cap. 6"); `[2, 3]` = "libro II, cap. 3"; string shown as written ("I, q. 25, a. 3", "XI, 26"); `{en, es}` when words differ.
- Voices for existing questions go in `data/voices.js` via `V(id, {...})`, grouped by author; extra comebacks/readings via `X(id, {...})` (`data/comebacks.js`, `data/reading.js`).
- **Voices are quotes of real people: `exact: true` only if you are sure of the wording in that passage.** Otherwise write it as a report ("Lewis argues that…") with `exact: false`. Never invent a page or chapter; omit `loc` when unsure.

Heat: 1 calm, 2 charged, 3 sensitive (abortion, sexuality, identity, personal grief).
New group? Add it to `QA.groups` in `data/core.js`; new file? add a `<script>` to `index.html` (the build reads the list from there).

## Writing rules
- **Succinct.** Short sentences. One idea per sentence. No filler, no sermonising. Answers ≤ ~90 words each.
- **Charitable.** State the objection as its best holders would. Concede what is true before disagreeing. Never mock; never "gotcha" tone.
- **Accurate.** Every factual claim either common knowledge or carried in `facts` with a checkable source. Quote only when sure of the wording; otherwise paraphrase and say so. No invented statistics. Note counter-evidence honestly (e.g. Christians on both sides of slavery).
- **Scripture**: cite references; quote briefly. EN wording close to ESV; ES close to RVR1960.
- **Perspective**: historic Christian orthodoxy; on Catholic questions an evangelical Protestant perspective, framed as a family conversation.
- **Always land**: the last flow node is one sentence anyone could remember.

## Library entries (data/library.js)
Cross-links are by id; `node tools/build.mjs` rejects unknown ids.
- **Thinker** `{ id, name, years, en:{role, idea, use}, es:{…}, quote?:{en, es, src}, books:[], args:[argIds], qs:[questionIds] }`. `use` = when to reach for this thinker in a conversation. Quote only what you can source verbatim.
- **Argument map** `{ id, thinker, en:{name, sum}, es:{…}, nodes:[{id, k, r, c, en, es}], edges:[[from, to, kind]], qs:[] }`. `k`: premise | conclusion | objection | reply | fact. Grid: `r` row (top→down), `c` column; main line at `c: 0`, objections and replies at `c: 1`. Objection on the same row as the premise it attacks; its reply on the next row. Edge kinds: and | therefore | so | objection | reply. One node per grid cell.
- **Witness** (what critics said or admitted) `{ id, who, exact: true|false, en:{role, text, point}, es:{…}, src, link?, qs:[] }`. `exact: true` only for verbatim quotes you are sure of, with page or date in `src`. Otherwise `exact: false` and write it as a report ("Asked by…, Dawkins said that…"). Never invent a URL; for videos, link a search (`https://www.youtube.com/results?search_query=…`) until a timestamped link is verified. Spanish `text` of an English quote is our own translation (the page says so; do not add "(traducción propia)").
- New ideas go to `IDEAS.md` first, then get built and ticked.

## Voices, context and related questions
- Voice: `{ by, book?, loc?, exact, ctx?:{en, es}, en, es }`. `ctx` is one framing line shown above the text. Use it when the author answered a **nearby** question ("On a nearby question: what was God doing before creation?"), when a quote is often misread, or when the author is not a Christian (Camus, Sartre, Einstein): say so.
- `see: [questionIds]` on a question (or `X(id, {see: [...]})`) links related questions. Links show both ways; do not add the reverse.
- An author who is not a believer may appear to state the view behind a question at its strongest. Say so in `ctx`.

## Quotations: the hard rule
Never put words in anyone's mouth. Before writing `exact: true` you must know the wording and the place. If you are not sure, write reported speech, without quote marks around words you cannot vouch for. Alluding is fine ("Camus said one must imagine Sisyphus happy, but…") when the allusion is accurate.
Known misattributions: never present these as the person's words; if useful, say they are later summaries.
- "Liar, lunatic or Lord": summary of Lewis (*Mere Christianity* II.3 says "a madman or something worse… the Son of God").
- "If God does not exist, everything is permitted": not in *The Brothers Karamazov*; the idea is.
- "God-shaped hole/vacuum": summary of Pascal, *Pensées* L148.
- "When men stop believing in God they believe anything": not found in Chesterton.
- "The Church is a hospital for sinners": not Augustine.
- "Credo quia absurdum": not Tertullian's wording.
- "Preach the gospel; use words if necessary": not attested in Francis of Assisi. (see Trent Horn, What the Saints Never Said, 2018, for 40+ such misquotes.)
- "Leap of faith": not Kierkegaard's phrase.
- "The intention of the Holy Spirit is to teach how one goes to heaven…": Galileo quoting Cardinal Baronius, not his own.
- "Fe que no duda es fe muerta": common summary of Unamuno; wording not verified.

## Reading paths (data/paths.js)
`{ id, en:{name, sum}, es:{…}, steps:[[questionId, enPrompt?, esPrompt?]] }`. 4-7 steps, ordered so each builds on the last. A prompt is a question for the group to discuss, not an answer. The build rejects unknown ids and one-language prompts. Group `doubts` is for believers: answer as a friend, not a debater.

## Spanish (castellano) rules
Most readers use the Spanish view. Write and review Spanish first; every UI string lives in the `T.es` / `T.en` tables in `assets/app.js` (no hard-coded text in templates).
- Peninsular Spanish, `tú` for the interlocutor, `vosotros` in Bible quotes.
- Opening marks `¿ ¡` always; quotes `« »` (inner `“ ”`); numbers `5.800`, `7 %`; `a. C.` / `d. C.`.
- Bible books in Spanish (Juan, Mateo, Hechos, Gálatas…), abbreviations RVR style (Mt, Mc, Lc, Jn, Hch, Rom, 1 Cor, Gál, Ef, Heb, Ap).
- Translate meaning, not words. Spanish idioms where English uses idioms ("teléfono escacharrado").
- Gender-neutral speaker label in the map: "Él / ella".

## Workflow
1. Draft EN, then ES (not machine-literal).
2. `node tools/build.mjs` → validates (EN/ES parity, node types, heat/defuse rule, ids) and regenerates `QUESTIONS.en.md` / `PREGUNTAS.es.md`. Fix every error.
3. Visual check: `bash tools/shot.sh card 1366 2200 "#/q/<id>"` then view `.shots/card.png` (Spanish is the default).
4. Interaction tests: start Chrome with `--remote-debugging-port=9333 --remote-allow-origins=*` on `index.html`, then `node tools/e2e.mjs` (Windows Node from WSL: `cmd.exe /c "node C:\\…\\tools\\e2e.mjs"`). Update the expected counts in e2e.mjs when you add questions or library items.

## Review checklist
- [ ] Objection phrased as real people say it
- [ ] Clarifying questions come before any answer
- [ ] Assumptions neutral, 2-4, actually load-bearing
- [ ] Analogy/mirror is fair (shares the relevant feature)
- [ ] Facts sourced; nothing overstated
- [ ] Heat ≥ 2 has a defuse line
- [ ] Ends with a memorable landing
- [ ] ES reads naturally to a Spaniard; marks and quotes correct
- [ ] Build passes

## Traditions and councils (data/traditions.js, data/councils.js)

Two layers, never mixed:
1. **teach** (own terms). Describe each tradition so a thoughtful member would say "yes, that's us". Use its own vocabulary (Tawhid, theosis, exaltation, moksha). One or two sentences per axis. Every cell carries a primary source the tradition itself accepts (CCC §, Qur'an sura:aya, D&C, Watchtower publication, sutta number). No evaluation words ("claims", "so-called").
2. **push** (evangelical view). Short, fair, and linked to the Q&A (`qs`). The UI labels it as this site's view.

Rules:
- Axes: `god, jesus, scripture, authority, salvation, afterlife, practice`. Omit an axis to inherit it from `parent` (shown as "shared with").
- Tags are 1-4 words; identical English tags mean "agree" in Compare, so reuse tags deliberately (`Trinity`, `God incarnate`).
- Councils: `decided` = what the council itself decided; `tension` = what is argued today, stated so each side recognises its own position. Attribute carefully: "no salvation outside the Church" is Lateran IV (1215) and Florence (Cantate Domino, 1442), not Trent; Trent's flashpoint is justification (session VI). The "Council of Jamnia" closing the Hebrew canon is a disputed theory.
- Locators: if unsure of a chapter or volume, cite the work without it. Same quotation rules as voices.
- Symbols: generic marks drawn in `client/src/components/mark.tsx`; never trademarked logos. Add `symNote` when a community rejects the symbol.
- Run `node tools/build.mjs` (validates parents, axes, cell shape, en/es parity, question links).

- Kinds: family, church, branch (Islamic or other non-church branches), religion, worldview. `origin` is English; add any new words to `client/src/content/es-names.ts`.

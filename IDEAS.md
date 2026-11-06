# Ideas backlog

Every idea goes here first. `[x]` = built, `[ ]` = later. Newest at the bottom of each section.

## Content
- [x] Open scope beyond Koukl: thinkers library (Craig, Plantinga, Lewis, Chesterton, Pascal, Augustine, Aquinas, Schaeffer, Habermas, Lennox, Keller, Turek, Wallace, Vitoria, Koukl)
- [x] Argument maps: Kalam, moral, fine-tuning, contingency, resurrection, Plantinga's EAAN; premises, objections and replies as an interactive graph
- [x] "Witnesses" library: admissions by critics (Dawkins, Nagel, Huxley, Lewontin, Darwin, Churchland, Hoyle, Nietzsche, Russell, Lüdemann…), each with source and an exact/paraphrase flag
- [x] Cross-links: a question shows its related witnesses, thinkers and arguments, and each library item links back
- [x] New questions: "If God showed Himself I'd believe" (Dawkins), religion as a crutch, pagan copycat, universe from nothing, morality is just evolution, euthanasia, meaning you give yourself
- [x] Spanish-speaking thinkers and voices: Unamuno, Teresa de Jesús, Las Casas (still to do: Julián Marías, Juan Luis Vives)
- [x] Pascal's wager map, argument from desire (Lewis), argument from reason (Lewis/Reppert)
- [x] More groups: progressive Christians, Oneness Pentecostals, Jewish friends, Bible difficulties (done: spiritual-not-religious, believers' doubts)
- [ ] Verified clip timestamps for each witness quote (video link + minute)
- [x] Book library with quotable passages per question (user's idea): `QA.books` + `read` per question (book + passage)
- [x] Answers by author (user's idea): default author Santi; famous answers (Aquinas, Lewis, Zacharias…) as `voices`, filter and page per author
- [x] "If they reply…" comebacks: the 2-3 most common counter-replies per question, each with a short answer
- [x] 30 more questions: gaps, evolution, lack-of-belief, spaghetti monster, natural evil, extraordinary claims, Inquisition, Galileo, "true for you", religion is private, just animals, sex before marriage, rules/no fun, good person → heaven, never heard, only way is arrogant, grace is unfair, Genesis, Constantine/canon, anonymous Gospels, Paul invented it, written by men, Muhammad foretold, Qur'an challenge, JW Michael, LDS archaeology, James 2, Peter the rock, spiritual-not-religious, reincarnation
- [x] New group: Salvation; new group: Spiritual, not religious
- [x] Spanish thinker: Jaime Balmes (Cartas a un escéptico, 1846)
- [x] Wave 8 (Bible group): John 1:18 variant example in "contradictions" (Greek + manuscript evidence, ESV/KJV/RV1960), Metzger voice, Ehrman witness (Misquoting Jesus, p. 252), variants answer in telephone-game, Casey fact in jesus-myth, Archer Encyclopedia of Bible Difficulties reading, Noto Serif Greek font in the app
- [x] Wave 9: prophecy-after-fact (DSS dating), skeptic deep-cuts (free will, anti-intellectual, nihilism), new groups difficulties (6 solved cases), progressive, jewish, oneness; councils audited + 10 new events (Carthage 397, 1054, 1517, Khalsa, Guru Granth, Báb, Ridván, Shankara, First Vision, Watch Tower) and accepted-list fixes so sunni/shia/Jewish denominations see their events; Adventists and Messianic Judaism traditions; wager/desire/reason argument maps; 9 new reading paths; Fuentes page (legacy + app) with the quoting rule and every verbatim quote; A4 poster printing for maps and leader-kit printing for paths; glossary +4 (hamartia, dikaiosyne, pleroo, gehenna); Spanish thinkers Marías and Vives
- [x] Wave 10 (skeptic group pass): BGV fact on who-made-god, BDAG pistis fact, Freud fact on crutch, BGV + Grand Design facts on universe-from-nothing, Ruse & Wilson fact on morality-evolution, DSS fact on old-book, Pew fact on born-christian; Haldane witness (Possible Worlds, 1927); new question bible-facts-wrong (bats, pi, mustard seed; Archer + Haley); "next in this path" strip on question pages (legacy + app); bible-path now 7 steps

## Content (next)
- [x] New question: "The Bible gets its facts wrong" (bats are birds, pi = 3) — sources: Archer, Encyclopedia of Bible Difficulties (1982); John Haley, An Examination of the Alleged Discrepancies of the Bible (1874)
- [x] Readings for gender-identity and euthanasia (Pearcey, Trueman)
- [ ] More voices with exact locators: Kreeft and Balmes passages verified against the text
- [x] Spanish voices: Julián Marías (La perspectiva cristiana), Juan Luis Vives (De veritate fidei christianae); Unamuno and Teresa of Ávila already present
- [ ] Verify Spanish edition titles in data/books.js against publishers' catalogues
- [ ] "Author" contributors beyond Santi: per-question `by`, plus a short bio page

## Interaction
- [x] Quick-find search on the home page; Enter opens the first match
- [x] Collapsible sidebar groups (78+ questions stay scannable)
- [x] Copy an answer as plain text (for WhatsApp)
- [x] Flashcards also reveal the most common comeback
- [x] Custom graph engine (no deps, offline): animated edges, step-by-step playback, hover highlights the path, zoom/pan, responsive re-layout, printable
- [x] Practice mode: flashcards (objection → your first question → landing) and "pick the move" quiz
- [x] Pocket-card print mode (question, first questions, landing) next to the full print
- [ ] Verse preview on hover (needs a licensed Bible text source or a public-domain one: RV1909 / KJV)
- [x] Share-as-image: render a question card to PNG for WhatsApp/Instagram
- [x] Role-play mode: the page plays the skeptic, branching on your choices (graph already supports forks)
- [x] Offline install (PWA manifest + service worker) once hosted
- [x] "Submit a question" form → GitHub issue or shared database when hosted (Supabase, with moderation)
- [x] Reading paths (`data/paths.js`, `#/paths`): first steps, sceptical friend, other faiths, doubts

## Design
- [x] Visual overhaul: blueprint/cyanotype argument canvas, cool paper + navy ink, highlighter for landings; Bricolage Grotesque + Literata
- [x] Sidebar index + reading pane with hash routes, so every question/argument/thinker has a link
- [x] Print stylesheet for argument maps as A4 landscape posters (legacy) + paths print as a study guide
- [x] "Next in this path" link on question pages reached from a path
- [x] More paths: one per group (skeptic, Bible, culture, salvation, spiritual, progressive, Jewish, Oneness, difficulties)
- [x] `ctx` framing line on voices (nearby question, misread quote, non-believer) and `see` related-question links
- [x] Full misquotation audit (wave 5): fixed Galileo/Baronius, Keller, Lewis progress, Churchland, Chesterton's fence, "liar lunatic Lord", Habermas +1, Unamuno downgraded
- [x] Wave 6 voices (web-verified books/claims): McLaughlin, Lennox, Ots, McDowell, Sproul, Zwingli, Feser, Craig, Plantinga, Klusendorf, Trueman, Allberry, Qureshi, Metzger, Edwards, Basil, Irenaeus, Packer, Koukl, Keller, Franz, Rhodes
- [x] Wave 7 (data/voices4.js): Trent Horn (6 books; Catholic case on saints framed in ctx), Turek (Road Runner tactic, CRIMES), NeedGod.net (good person test). Re-audit: all 21 exact quotes in voices2/3 confirmed
- [ ] Still no voice: muhammad-foretold, lds-archaeology (no verifiable source found yet; candidates: Qureshi *No God but One*, Smithsonian 1996 statement as a fact)

## Search and traditions (2026-11-06)
- [ ] Smart search: understands the words people actually use, not just our titles. "mormón" → La Iglesia de Jesucristo de los Santos de los Últimos Días; "atalaya" → Testigos de Jehová; "evangélico" → Protestantes; "Filadelfia", "culto gitano" → Pentecostales; "Calvino" → Reformadas; "chiíta" → Islam chií. Accent- and typo-tolerant ("mormon", "testijos"). Searches everything (questions, traditions, councils, glossary, resources, thinkers) with results grouped by type. Likely shape: an `aka` list per tradition/question in `data/`, plus a small fuzzy matcher; ES and EN aliases.
- [ ] Deeper tradition pages: each religion and denomination gets its story, not just its tenets. Origins and founders, key dates and splits, how it reached Spain and its presence today (with a sourced figure), what a service looks like, key texts, notable figures, common misconceptions (in their own words), and how to start a good conversation with a member. Same two-layer voice and source rules as now.


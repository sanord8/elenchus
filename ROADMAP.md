# Roadmap · La pregunta correcta (app)

Expo (SDK 58, Expo Router, TypeScript) in `client/` renders iOS, Android and web from one codebase and replaces `index.html` once it reaches parity. Curated content stays in `data/*.js`; `tools/build.mjs` validates it and emits `client/content/*.json`.

Decisions (2026-11-05): two-layer voice for other traditions (own terms first, then a labelled "where Christians push back"); Scripture links out (no bundled texts); Supabase for accounts and submissions, built last.

Ranked by dependency, then scope (S/M/L/XL). Done = `[x]`, built but not yet live = `[~]`.

## Phase 0 · Foundations
- [x] S · Local git repo, baseline commit
- [x] S · Content pipeline: `build.mjs` → per-language JSON + TS types; static site keeps working
- [x] M · Expo shell: router, tabs, theme tokens (blueprint palette, light/dark), fonts, i18n (ES default, device locale, persisted choice)

## Phase 1 · Parity with the static site
- [x] M · Home: question of the day (date-seeded, same for everyone), search, groups, reading paths
- [x] M · Questions: grouped list, filters (move, heat, author), detail (clarify, assumptions, answers, comebacks, voices, reading, facts, refs)
- [x] M · Conversation map: graph engine reused as a DOM component (`'use dom'`), native fallback = step list
- [x] S · Copy/share answer (native share sheet), deep links `trq://q/<id>` and `/q/<id>` on web
- [x] M · Method, argument maps, thinkers, witnesses, paths, practice (cards, quiz)
- [x] S · Scripture/Qur'an refs link out (BibleGateway RVR1909/KJV, Quran.com)
- [x] S · Print on web (pocket card + full); native = share PDF later
- [x] S · Retire `index.html` → `legacy/`

## Phase 2 · New reference modules
- [x] L · Traditions: religions + denominations as a tree (family → tradition → denomination), each with tenets on a shared axis set (God, Jesus, scripture, authority, salvation, afterlife, sacraments/practice), primary sources, "where Christians push back", linked questions
- [x] M · Compare: pick 2–3 traditions, side-by-side per axis, differences highlighted
- [x] L · Councils and defining events: timeline per tradition (Jerusalem 49, Nicaea … Trent, Vatican I/II; Buddhist councils; Sunni–Shia split; Jewish canon debates), each with summary, key decrees, tension points, sources
- [x] M · Resources manager: books, videos, articles, sites unified; filter by topic/tradition/language/level; bookmarks (local)
- [x] S · Symbols: own SVG icon per tradition (generic symbols, never trademarked logos such as LDS/JW marks; crescent shown with a note that many Muslims reject it as a symbol)
- [x] S · Glossary (Greek/Hebrew/Arabic terms with transliteration, linking out to lexicons)

## Phase 3 · Polish
- [x] M · Offline-first: content bundled; web is a PWA (manifest, service worker: network-first pages, cache-first assets)
- [x] S · Accessibility: link/button roles on every pressable, headers, `html lang` follows choice, muted text raised to WCAG AA (≥4.5) in both themes; no motion to reduce
- [x] S · Content versioning: content ships in the JS bundle, so `eas update` refreshes it; EAS project `@sanord8/la-pregunta-correcta`, channels development/preview/production
- [x] M · Role-play: Practice → Conversación walks each question's flow; at your turn pick the question, a premature answer, or a conversation-stopper; forks shown as two roads; comebacks to reveal; first-try score. "Ensayar" on every question
- [x] S · Share question as image (web: canvas PNG via Web Share or download; native: view-shot + share sheet)

## Phase 4 · Community (dropped)
Accounts, submissions and moderation were built on Supabase and then removed (2026-12-14): the app is read-only and collects nothing. Web is live at https://la-pregunta-correcta.expo.app (EAS Hosting). Native builds and store listings come later. Suggestions now go through GitHub issues.

## Follow-ups noted
- Custom SMTP before launch: the built-in mailer only reaches project members, 2 emails/hour, and free tier cannot edit templates (code-in-email template is ready to apply once SMTP is set)
- [x] Spanish display forms for Bible books, sources and places (`client/src/content/es-names.ts`)
- [x] Lutheran, Reformed, Anglican, Baptist, Pentecostal, Oriental Orthodox, Sunni, Shia, Sikhism, Bahá'í (children state only what differs)
- [x] Jewish movements: Orthodox, Conservative (Masortí), Reform
- [x] Adventists; Messianic Judaism (children state only what differs)
- [x] Web tab highlight follows the pathname (bare URLs like `/beliefs` resolve to the first shared group)
- [x] Bundle id / package `com.lapreguntacorrecta.app`
- [x] Real icon, adaptive icon, splash and favicon (¿? mark in Bricolage); template assets removed

## Risks to watch
- Accuracy of descriptions of other faiths: each tenet needs a primary source; a believer of that tradition should recognise it.
- Quotes: rules in `.claude/skills/tactica-qa/SKILL.md` apply to every new module.
- Store review: user-generated content requires reporting and blocking (Apple 1.2) before Phase 4 ships.

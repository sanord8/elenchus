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

## Phase 4 · Community (Supabase)
Decisions (2026-11-06): accounts 14+ only (self-declared; store a yes/no and consent timestamp, never a birth date); reading needs no account and collects nothing; Supabase EU region; email and display name only; no analytics; in-app export and delete. Contributions and original text CC BY-SA 4.0; code AGPL-3.0; quotations remain their authors'.

- [~] L · Auth: email one-time code, profiles (14+ and licence consent), roles contributor/editor. Apple/Google later
- [~] L · Submit question/answer → moderation (editor approves/rejects with note) → public list with reporting; editor ports approved items into `data/`
- [x] M · Security (live, tested by `supabase/tests/rls.sql`): RLS on every table, publishable key only on client, rate limits (5 submissions, 20 reports per day), DB-side validation, reports, audit log, self-promotion blocked (`supabase/migrations/`)
- [~] M · Legal: privacy policy in app (ES/EN), CC BY-SA consent at sign-up, in-app export and delete
- [~] M · Ship: web live at https://la-pregunta-correcta.expo.app (EAS Hosting, read-only). Native builds and store listings later
- Read-only launch (2026-11-06): community hidden (`EXPO_PUBLIC_COMMUNITY=1` re-enables UI), sign-ups disabled, client writes revoked (`20261106000200_read_only.sql` has the reverse grants), no editors

## Follow-ups noted
- Custom SMTP before launch: the built-in mailer only reaches project members, 2 emails/hour, and free tier cannot edit templates (code-in-email template is ready to apply once SMTP is set)
- [x] Spanish display forms for Bible books, sources and places (`client/src/content/es-names.ts`)
- [x] Lutheran, Reformed, Anglican, Baptist, Pentecostal, Oriental Orthodox, Sunni, Shia, Sikhism, Bahá'í (children state only what differs)
- [x] Jewish movements: Orthodox, Conservative (Masortí), Reform
- Next wave: Adventists; Messianic Judaism (under Christianity, with a note that Jewish bodies do not recognise it as Judaism)
- [x] Web tab highlight follows the pathname (bare URLs like `/beliefs` resolve to the first shared group)
- [x] Bundle id / package `com.lapreguntacorrecta.app`
- [x] Real icon, adaptive icon, splash and favicon (¿? mark in Bricolage); template assets removed

## Risks to watch
- Accuracy of descriptions of other faiths: each tenet needs a primary source; a believer of that tradition should recognise it.
- Quotes: rules in `.claude/skills/tactica-qa/SKILL.md` apply to every new module.
- Store review: user-generated content requires reporting and blocking (Apple 1.2) before Phase 4 ships.

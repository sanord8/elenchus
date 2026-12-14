// Validates data/*.js and generates indexed Markdown: QUESTIONS.en.md, PREGUNTAS.es.md
// Usage: node tools/build.mjs        (exit code 1 on validation errors)
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import vm from 'node:vm';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const files = ['core', 'q-skeptic', 'q-culture', 'q-bible', 'q-faiths', 'q-more', 'q-skeptic2', 'q-culture2', 'q-bible2', 'q-salvation', 'q-faiths2', 'q-doubts', 'q-more2', 'q-bible3', 'q-skeptic3', 'q-difficulties', 'q-progressive', 'q-jewish', 'q-oneness', 'q-islam',
  'comebacks', 'voices', 'reading', 'library', 'books', 'paths', 'voices2', 'voices3', 'voices4', 'voices5', 'voices6', 'q-wave11', 'q-wave12', 'q-wave13', 'facts', 'paths2', 'traditions', 'councils', 'resources', 'glossary', 'hardtexts'].map(f => `data/${f}.js`);
for (const f of readdirSync(join(root, 'data'))) if (f.endsWith('.js') && !files.includes(`data/${f}`)) { console.error(`data/${f} is not listed in tools/build.mjs`); process.exit(1); }
const ctx = vm.createContext({});
for (const f of files) vm.runInContext(readFileSync(join(root, f), 'utf8'), ctx, { filename: f });
const QA = vm.runInContext('QA', ctx);

/* ---------- Validate ---------- */
const errs = [];
for (const id of QA.finish()) errs.push(`X()/V() patch for unknown question ${id}`);
const authorIds = new Set([...(QA.thinkers || []), ...QA.authors].map(x => x.id));
const bookIds = new Set((QA.books || []).map(b => b.id));
const badLoc = l => !(l == null || typeof l === 'number' || typeof l === 'string' || (Array.isArray(l) && l.length === 2) || (l.en && l.es));
const groups = new Set(QA.groups.map(g => g.id));
const moves = new Set(QA.moves.map(m => m.id));
const ids = new Set();
const FLOW = new Set(['them', 'you', 'fork', 'land']);
for (const q of QA.questions) {
  const where = `[${q.id}]`;
  if (ids.has(q.id)) errs.push(`${where} duplicate id`); ids.add(q.id);
  if (!/^[a-z0-9-]+$/.test(q.id)) errs.push(`${where} id must be kebab-case`);
  if (!groups.has(q.g)) errs.push(`${where} unknown group ${q.g}`);
  if (![1, 2, 3].includes(q.heat)) errs.push(`${where} heat must be 1-3`);
  for (const m of q.moves || []) if (!moves.has(m)) errs.push(`${where} unknown move ${m}`);
  if (q.heat >= 2 && !q.en?.defuse && !q.moves.includes('bridge')) errs.push(`${where} heat>=2 needs a defuse line or bridge move`);
  for (const L of ['en', 'es']) {
    const d = q[L];
    if (!d) { errs.push(`${where} missing ${L}`); continue; }
    for (const k of ['q', 'clarify', 'assume', 'flow', 'answers']) if (!d[k] || (Array.isArray(d[k]) && !d[k].length)) errs.push(`${where}.${L} missing ${k}`);
    for (const n of d.flow || []) if (!FLOW.has(n[0])) errs.push(`${where}.${L} bad flow node ${n[0]}`);
    if (d.flow && d.flow.at(-1)[0] !== 'land') errs.push(`${where}.${L} flow must end with land`);
  }
  if (q.by && !authorIds.has(q.by)) errs.push(`${where} unknown author ${q.by}`);
  for (const v of q.voices || []) {
    if (!authorIds.has(v.by)) errs.push(`${where} voice by unknown author ${v.by}`);
    if (v.book && !bookIds.has(v.book)) errs.push(`${where} voice cites unknown book ${v.book}`);
    if (typeof v.exact !== 'boolean') errs.push(`${where} voice by ${v.by}: exact must be true/false`);
    if (!v.en || !v.es) errs.push(`${where} voice by ${v.by} needs en and es`);
    if (badLoc(v.loc)) errs.push(`${where} voice by ${v.by}: bad loc`);
    if (v.ctx && (!v.ctx.en || !v.ctx.es)) errs.push(`${where} voice by ${v.by}: ctx needs en and es`);
  }
  for (const s of q.see || []) {
    if (s === q.id) errs.push(`${where} sees itself`);
    else if (!QA.questions.some(o => o.id === s)) errs.push(`${where} sees unknown question ${s}`);
  }
  if (new Set(q.see || []).size !== (q.see || []).length) errs.push(`${where} duplicate see link`);
  for (const r of q.read || []) {
    if (!bookIds.has(r[0])) errs.push(`${where} reads unknown book ${r[0]}`);
    if (badLoc(r[1])) errs.push(`${where} read ${r[0]}: bad loc`);
    if (!!r[2] !== !!r[3]) errs.push(`${where} read ${r[0]}: note in one language only`);
  }
  for (const L of ['en', 'es']) for (const c of q[L]?.comebacks || []) if (!Array.isArray(c) || c.length !== 2 || !c[0] || !c[1]) errs.push(`${where}.${L} comeback must be [they, you]`);
  if (q.en && q.es) for (const k of ['clarify', 'assume', 'flow', 'answers', 'comebacks', 'facts', 'refs']) {
    const a = q.en[k]?.length || 0, b = q.es[k]?.length || 0;
    if (a !== b) errs.push(`${where} ${k} length en=${a} es=${b}`);
  }
  if (q.en?.flow && q.es?.flow) q.en.flow.forEach((n, i) => { if (q.es.flow[i]?.[0] !== n[0]) errs.push(`${where} flow node ${i} type differs`); });
  if (!!q.en?.defuse !== !!q.es?.defuse) errs.push(`${where} defuse present in one language only`);
}
/* library: thinkers, argument maps, witnesses */
const thinkerIds = new Set((QA.thinkers || []).map(x => x.id)), argIds = new Set((QA.args || []).map(x => x.id));
const checkQs = (where, qs) => (qs || []).forEach(q => { if (!ids.has(q)) errs.push(`${where} links unknown question ${q}`); });
for (const x of QA.thinkers || []) {
  const w = `[thinker ${x.id}]`;
  for (const L of ['en', 'es']) for (const k of ['role', 'idea', 'use']) if (!x[L]?.[k]) errs.push(`${w}.${L} missing ${k}`);
  if (!!x.en?.note !== !!x.es?.note) errs.push(`${w} note in one language only`);
  if (x.quote && !(x.quote.en && x.quote.es && x.quote.src)) errs.push(`${w} quote needs en, es, src`);
  (x.args || []).forEach(a => { if (!argIds.has(a)) errs.push(`${w} unknown argument ${a}`); });
  checkQs(w, x.qs);
}
for (const a of QA.args || []) {
  const w = `[arg ${a.id}]`, nids = new Set(a.nodes.map(n => n.id));
  if (!thinkerIds.has(a.thinker)) errs.push(`${w} unknown thinker ${a.thinker}`);
  for (const L of ['en', 'es']) if (!a[L]?.name || !a[L]?.sum) errs.push(`${w}.${L} missing name/sum`);
  for (const n of a.nodes) {
    if (!n.en || !n.es) errs.push(`${w} node ${n.id} missing en/es`);
    if (typeof n.r !== 'number' || typeof n.c !== 'number') errs.push(`${w} node ${n.id} needs numeric r and c`);
    if (!['premise', 'conclusion', 'objection', 'reply', 'fact'].includes(n.k)) errs.push(`${w} node ${n.id} bad kind ${n.k}`);
  }
  const seen = new Set(a.nodes.map(n => n.r + ':' + n.c)); if (seen.size !== a.nodes.length) errs.push(`${w} two nodes share a grid cell`);
  for (const e of a.edges) {
    if (!nids.has(e[0]) || !nids.has(e[1])) errs.push(`${w} edge ${e[0]}->${e[1]} unknown node`);
    if (!['and', 'therefore', 'so', 'objection', 'reply'].includes(e[2])) errs.push(`${w} edge kind ${e[2]}`);
  }
  checkQs(w, a.qs);
}
for (const x of QA.witnesses || []) {
  const w = `[witness ${x.id}]`;
  if (typeof x.exact !== 'boolean') errs.push(`${w} exact must be true/false`);
  if (!x.src) errs.push(`${w} missing src`);
  for (const L of ['en', 'es']) for (const k of ['role', 'text', 'point']) if (!x[L]?.[k]) errs.push(`${w}.${L} missing ${k}`);
  if (!x.qs?.length) errs.push(`${w} links no question`);
  checkQs(w, x.qs);
}
for (const b of QA.books || []) if (!b.en || !b.es || !(b.by ? authorIds.has(b.by) : b.author)) errs.push(`[book ${b.id}] needs en, es and a known by (or author)`);
if (bookIds.size !== (QA.books || []).length) errs.push('duplicate book id');
for (const p of QA.paths || []) {
  const w = `[path ${p.id}]`;
  for (const L of ['en', 'es']) for (const k of ['name', 'sum']) if (!p[L]?.[k]) errs.push(`${w}.${L} missing ${k}`);
  if (!p.steps?.length) errs.push(`${w} has no steps`);
  for (const s of p.steps || []) { checkQs(w, [s[0]]); if (!!s[1] !== !!s[2]) errs.push(`${w} step ${s[0]}: prompt needs both en and es`); }
}
if (new Set((QA.paths || []).map(p => p.id)).size !== (QA.paths || []).length) errs.push('duplicate path id');
/* traditions + councils */
const axisIds = new Set((QA.axes || []).map(a => a.id)), tradIds = new Set((QA.traditions || []).map(t => t.id));
if (tradIds.size !== (QA.traditions || []).length) errs.push('duplicate tradition id');
for (const t of QA.traditions || []) {
  const w = `[tradition ${t.id}]`;
  if (t.parent && !tradIds.has(t.parent)) errs.push(`${w} unknown parent ${t.parent}`);
  if (t.g && !groups.has(t.g)) errs.push(`${w} unknown group ${t.g}`);
  for (const L of ['en', 'es']) if (!t[L]?.name || !t[L]?.sum) errs.push(`${w}.${L} missing name/sum`);
  for (const [k, v] of Object.entries(t.teach || {})) {
    if (!axisIds.has(k)) errs.push(`${w} unknown axis ${k}`);
    if (!Array.isArray(v) || v.length !== 5 || v.slice(0, 4).some(x => !x)) errs.push(`${w}.${k} must be [tagEn, tagEs, textEn, textEs, src]`);
  }
  for (const p of t.push || []) { if (!p.en || !p.es) errs.push(`${w} push needs en and es`); checkQs(w, p.qs); }
}
if (new Set((QA.councils || []).map(c => c.id)).size !== (QA.councils || []).length) errs.push('duplicate council id');
for (const c of QA.councils || []) {
  const w = `[council ${c.id}]`;
  if (!tradIds.has(c.trad)) errs.push(`${w} unknown tradition ${c.trad}`);
  for (const a of c.accepted || []) if (!tradIds.has(a)) errs.push(`${w} accepted by unknown ${a}`);
  if (typeof c.year !== 'number' || (c.end && c.end < c.year)) errs.push(`${w} bad year`);
  for (const L of ['en', 'es']) for (const k of ['name', 'sum', 'decided', 'tension']) if (!c[L]?.[k]?.length) errs.push(`${w}.${L} missing ${k}`);
  for (const k of ['decided', 'tension']) if (c.en?.[k]?.length !== c.es?.[k]?.length) errs.push(`${w} ${k} length en/es differs`);
  checkQs(w, c.qs);
}
const topicIds = new Set([...groups, ...tradIds]);
if (new Set((QA.resources || []).map(r => r.id)).size !== (QA.resources || []).length) errs.push('duplicate resource id');
for (const r of QA.resources || []) {
  const w = `[resource ${r.id}]`;
  if (!['site', 'video', 'tool', 'source'].includes(r.type)) errs.push(`${w} bad type`);
  if (!/^https:\/\//.test(r.url)) errs.push(`${w} url must be https`);
  if (!r.lang?.length || r.lang.some(l => !['es', 'en'].includes(l))) errs.push(`${w} bad lang`);
  if (r.by && !authorIds.has(r.by)) errs.push(`${w} unknown author ${r.by}`);
  for (const t of r.topics || []) if (!topicIds.has(t)) errs.push(`${w} unknown topic ${t}`);
  if (![1, 2, 3].includes(r.level)) errs.push(`${w} level 1-3`);
  for (const L of ['en', 'es']) if (!r[L]?.title || !r[L]?.note) errs.push(`${w}.${L} missing title/note`);
}
if (new Set((QA.glossary || []).map(g => g.id)).size !== (QA.glossary || []).length) errs.push('duplicate glossary id');
for (const g of QA.glossary || []) {
  const w = `[term ${g.id}]`;
  if (!['grc', 'hbo', 'ar', 'la', 'pi', 'sa'].includes(g.lang)) errs.push(`${w} bad lang`);
  if (g.strong && !/^[GH]\d+$/.test(g.strong)) errs.push(`${w} bad strong`);
  if (!g.term || !g.tr) errs.push(`${w} needs term and tr`);
  for (const L of ['en', 'es']) if (!g[L]?.gloss || !g[L]?.note) errs.push(`${w}.${L} missing gloss/note`);
  for (const t of g.trads || []) if (!tradIds.has(t)) errs.push(`${w} unknown tradition ${t}`);
  checkQs(w, g.qs);
}
/* hard texts */
const hardIds = new Set((QA.hard || []).map(h => h.id)), hardTopics = new Set((QA.hardTopics || []).map(t => t.id));
if (hardIds.size !== (QA.hard || []).length) errs.push('duplicate hard-text id');
for (const h of QA.hard || []) {
  const w = `[hard ${h.id}]`;
  if (!hardTopics.has(h.topic)) errs.push(`${w} unknown topic ${h.topic}`);
  if (!tradIds.has(h.trad)) errs.push(`${w} unknown tradition ${h.trad}`);
  if (!/^https:\/\//.test(h.url || '')) errs.push(`${w} url must be https`);
  if (!h.ref?.en || !h.ref?.es) errs.push(`${w} ref needs en and es`);
  for (const L of ['en', 'es']) for (const k of ['title', 'sum', 'read', 'ask']) if (h[L]?.[k] == null) errs.push(`${w}.${L} missing ${k}`);
  for (const k of ['read', 'ask']) if (h.en?.[k]?.length !== h.es?.[k]?.length) errs.push(`${w} ${k} length en/es differs`);
  for (const k of ['text', 'care']) if (!!h.en?.[k] !== !!h.es?.[k]) errs.push(`${w} ${k} in one language only`);
  if (h.en?.text && !h.tr) errs.push(`${w} quoted text needs tr (translation)`);
  if (h.grade && !(h.grade.en && h.grade.es)) errs.push(`${w} grade needs en and es`);
  checkQs(w, h.qs);
  for (const x of h.see || []) if (!hardIds.has(x) || x === h.id) errs.push(`${w} bad see ${x}`);
}
if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
const nVoices = QA.questions.reduce((n, q) => n + (q.voices?.length || 0), 0), nCb = QA.questions.reduce((n, q) => n + (q.es.comebacks?.length || 0), 0);
console.log(`hard texts: ${QA.hard?.length || 0}`);
console.log(`traditions: ${QA.traditions?.length || 0}, councils: ${QA.councils?.length || 0}`);
console.log(`library OK: ${QA.thinkers?.length || 0} thinkers, ${QA.args?.length || 0} arguments, ${QA.witnesses?.length || 0} witnesses, ${QA.books.length} books, ${QA.paths?.length || 0} paths`);
console.log(`answers: ${nVoices} by other authors, ${nCb} comebacks, ${QA.questions.filter(q => !q.es.comebacks?.length).length} questions without comebacks, ${QA.questions.filter(q => !q.read?.length).length} without reading`);

/* ---------- App content ---------- */
{
  const { finish, patches, done, unknown, ...data } = QA;
  const json = JSON.stringify(data);
  // Spanish stays in qa.json; every English variant moves to qa.en.json, which the app loads only when needed (client/src/content/index.ts merges it back).
  const split = v => {
    if (Array.isArray(v)) { const r = v.map(split); return [r.map(x => x[0]), r.some(x => x[1] != null) ? r.map(x => x[1]) : null]; }
    if (v && typeof v === 'object') {
      const base = {}, tree = {}; let any = false;
      for (const [k, x] of Object.entries(v)) {
        if (k === 'en' && 'es' in v) { tree.en = x; any = true; continue; }
        const [b, t] = split(x); base[k] = b; if (t != null) { tree[k] = t; any = true; }
      }
      return [base, any ? tree : null];
    }
    return [v, null];
  };
  const [base, enTree] = split(data);
  mkdirSync(join(root, 'client/content'), { recursive: true });
  const version = createHash('sha1').update(json).digest('hex').slice(0, 10);
  const baseJson = JSON.stringify({ version, ...base }), enJson = JSON.stringify(enTree);
  writeFileSync(join(root, 'client/content/qa.json'), baseJson);
  writeFileSync(join(root, 'client/content/qa.en.json'), enJson);
  console.log(`wrote client/content/qa.json (${(baseJson.length / 1024) | 0} KB) + qa.en.json (${(enJson.length / 1024) | 0} KB)`);
}

/* ---------- Markdown ---------- */
const L10N = {
  en: { file: 'QUESTIONS.en.md', title: 'The Right Question — Index', intro: 'Generated from `data/`. Do not edit by hand; run `node tools/build.mjs`.',
    toc: 'Contents', ask: 'Ask first', assume: 'Assumptions they may be making', map: 'Conversation map', answers: 'Answers', defuse: 'Lower the temperature',
    facts: 'Facts & sources', refs: 'Scripture & references', moves: 'Moves', comebacks: 'If they reply…', read: 'Further reading', by: 'Answered by', ch: 'ch.', bk: 'Book', exact: 'exact quote', para: 'paraphrase', heat: ['', 'calm', 'charged', 'sensitive'], them: 'They', you: 'You', land: 'Landing', fork: 'If', glossary: 'Moves glossary' },
  es: { file: 'PREGUNTAS.es.md', title: 'La pregunta correcta — Índice', intro: 'Generado a partir de `data/`. No editar a mano; ejecuta `node tools/build.mjs`.',
    toc: 'Contenido', ask: 'Pregunta primero', assume: 'Supuestos que quizá está haciendo', map: 'Mapa de la conversación', answers: 'Respuestas', defuse: 'Baja la temperatura',
    facts: 'Datos y fuentes', refs: 'Escritura y referencias', moves: 'Jugadas', comebacks: 'Si te responde…', read: 'Para leer más', by: 'Responden', ch: 'cap.', bk: 'libro', exact: 'cita literal', para: 'paráfrasis', heat: ['', 'tranquila', 'tensa', 'delicada'], them: 'Él / ella', you: 'Tú', land: 'Aterrizaje', fork: 'Si', glossary: 'Glosario de jugadas' }
};
const anchor = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^\w\s-]/g, '').trim().replace(/\s+/g, '-');

for (const lang of ['en', 'es']) {
  const t = L10N[lang], out = [`# ${t.title}`, '', `> ${t.intro}`, '', `## ${t.toc}`, ''];
  const moveName = id => QA.moves.find(m => m.id === id)[lang][0];
  const authors = Object.fromEntries([...QA.thinkers, ...QA.authors].map(x => [x.id, x[lang]?.name || x.name]));
  const books = Object.fromEntries(QA.books.map(b => [b.id, b]));
  const R = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
  const loc = l => l == null || l === '' ? '' : typeof l === 'number' ? `${t.ch} ${l}` : Array.isArray(l) ? `${t.bk} ${R[l[0]]}, ${t.ch} ${l[1]}` : typeof l === 'object' ? l[lang] : l;
  const cite = (b, l) => `_${books[b][lang]}_${loc(l) ? ', ' + loc(l) : ''}`;
  let n = 0; const body = [];
  for (const g of QA.groups) {
    const qs = QA.questions.filter(q => q.g === g.id); if (!qs.length) continue;
    out.push(`- **${g[lang]}**`);
    body.push(`## ${g[lang]}`, '');
    if (g.note) body.push(`_${g.note[lang]}_`, '');
    for (const q of qs) {
      const d = q[lang], h = `${++n}. ${d.q}`;
      out.push(`  - [${h}](#${anchor(h)})`);
      body.push(`### ${h}`, '', `\`${g[lang]}\` · ${'●'.repeat(q.heat)}${'○'.repeat(3 - q.heat)} ${t.heat[q.heat]} · ${t.moves}: ${q.moves.map(moveName).join(', ')}`, '');
      body.push(`**${t.ask}**`, '', ...d.clarify.map(c => `- ${c}`), '');
      body.push(`**${t.assume}**`, '', ...d.assume.map(c => `- ${c}`), '');
      body.push(`**${t.map}**`, '', '```mermaid', 'flowchart TD');
      d.flow.forEach((f, i) => {
        const clean = s => s.replace(/"/g, "'").replace(/\*/g, '');
        if (f[0] === 'fork') { body.push(`  N${i}a["${t.fork}… ${clean(f[1][0])}"]`, `  N${i}b["${t.fork}… ${clean(f[1][1])}"]`); }
        else body.push(`  N${i}${f[0] === 'land' ? '([' : '["'}${f[0] === 'land' ? '"' : ''}${t[f[0]]}: ${clean(f[1])}"${f[0] === 'land' ? '])' : ']'}`);
      });
      const nodes = d.flow.map((f, i) => f[0] === 'fork' ? [`N${i}a`, `N${i}b`] : [`N${i}`]);
      for (let i = 1; i < nodes.length; i++) for (const a of nodes[i - 1]) for (const b of nodes[i]) body.push(`  ${a} --> ${b}`);
      body.push('```', '');
      body.push(`**${t.answers}**`, '');
      const own = authors[q.by || QA.defaultBy];
      for (const [label, text] of d.answers) body.push(`- **${label}** (${own}). ${text.replace(/\n\n/g, ' ')}`);
      for (const v of q.voices || []) body.push(`- **${authors[v.by]}**${v.book ? ', ' + cite(v.book, v.loc) : ''} (${v.exact ? t.exact : t.para}). ${v.ctx ? '_' + v.ctx[lang] + '_ ' : ''}${v.exact ? '«' + v[lang] + '»' : v[lang]}`);
      body.push('');
      if (d.comebacks?.length) body.push(`**${t.comebacks}**`, '', ...d.comebacks.map(c => `- «${c[0]}» → ${c[1]}`), '');
      if (d.defuse) body.push(`> **${t.defuse}:** ${d.defuse}`, '');
      if (d.facts?.length) body.push(`**${t.facts}**`, '', ...d.facts.map(f => `- ${f[0]} — _${f[1]}_`), '');
      if (q.read?.length) body.push(`**${t.read}**`, '', ...q.read.map(r => `- ${cite(r[0], r[1])} (${books[r[0]].by ? authors[books[r[0]].by] : books[r[0]].author})${(lang === 'es' ? r[3] : r[2]) ? ': ' + (lang === 'es' ? r[3] : r[2]) : ''}`), '');
      if (d.refs?.length) body.push(`**${t.refs}:** ${d.refs.join(' · ')}`, '');
      if (q.see?.length) body.push(`**${lang === 'es' ? 'Ver también' : 'See also'}:** ${q.see.map(s => QA.questions.find(o => o.id === s)[lang].q).join(' · ')}`, '');
      body.push('---', '');
    }
  }
  out.push(`- [${t.glossary}](#${anchor(t.glossary)})`, '', ...body, `## ${t.glossary}`, '', ...QA.moves.map(m => `- **${m[lang][0]}** — ${m[lang][1]}`), '');
  writeFileSync(join(root, t.file), out.join('\n'));
  console.log(`wrote ${t.file}`);
}
console.log(`${QA.questions.length} questions OK`);

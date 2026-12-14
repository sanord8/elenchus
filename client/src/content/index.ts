import raw from '../../content/qa.json';
import type { Cell, Lang, Loc, Person, QA, Question, Resource, Tradition } from './types';

export * from './types';
export const qa = raw as unknown as QA;

/* English text lives in qa.en.json (a separate chunk on web). It is merged into the Spanish tree the first time English is wanted. */
type Tree = { [k: string]: unknown } | unknown[];
const merge = (base: any, tree: any) => {
  if (Array.isArray(tree)) tree.forEach((t, i) => t != null && merge(base[i], t));
  else for (const k of Object.keys(tree)) (k === 'en' ? (base.en = tree.en) : merge(base[k], tree[k]));
};
let enPromise: Promise<void> | null = null;
export let enLoaded = false;
export const loadEnglish = () => (enPromise ??= import('../../content/qa.en.json').then(m => { merge(qa, (m.default ?? m) as Tree); enLoaded = true; }).catch(e => { enPromise = null; throw e; }));

const index = <T extends { id: string }>(xs: T[]) => Object.fromEntries(xs.map(x => [x.id, x])) as Record<string, T>;

export const order: Question[] = qa.groups.flatMap(g => qa.questions.filter(q => q.g === g.id));
export const qById = index(qa.questions);
export const groupById = index(qa.groups);
export const moveById = index(qa.moves);
export const argById = index(qa.args);
export const thinkerById = index(qa.thinkers);
export const witnessById = index(qa.witnesses);
export const bookById = index(qa.books);
export const pathById = index(qa.paths);
export const personById: Record<string, Person> = index([...qa.thinkers, ...qa.authors]);

const rev = <T extends { qs?: string[] }>(xs: T[]) => {
  const m: Record<string, T[]> = {};
  xs.forEach(x => x.qs?.forEach(q => (m[q] ??= []).push(x)));
  return m;
};
export const witnessesOf = rev(qa.witnesses);
export const thinkersOf = rev(qa.thinkers);
export const argsOf = rev(qa.args);

export const personName = (id: string, l: Lang) => { const p = personById[id]; return p ? p[l].name || p.name : id; };
export const bookAuthor = (id: string, l: Lang) => { const b = bookById[id]; return b?.by ? personName(b.by, l) : b?.author ?? ''; };

const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
export const locFmt = (loc: Loc, l: Lang) => {
  const ch = l === 'es' ? 'cap.' : 'ch.', bk = l === 'es' ? 'libro' : 'Book';
  if (loc == null || loc === '') return '';
  if (typeof loc === 'number') return `${ch} ${loc}`;
  if (Array.isArray(loc)) return `${bk} ${ROMAN[loc[0]]}, ${ch} ${loc[1]}`;
  return typeof loc === 'object' ? loc[l] : loc;
};

export const quote = (s: string, l: Lang) => (l === 'es' ? `«${s}»` : `“${s}”`);
export const plain = (s: string) => s.replace(/\*\*?(.+?)\*\*?/g, '$1');

export const refUrl = (ref: string, l: Lang) => {
  const m = ref.match(/^(?:Qur'an|Corán)\s+(\d+):([\d-]+)/);
  if (m) return `https://quran.com/${m[1]}/${m[2]}`;
  return `https://www.biblegateway.com/passage/?search=${encodeURIComponent(ref)}&version=${l === 'es' ? 'RVR1960' : 'ESV'}`;
};

export type Answer = { label: string; text: string; by: string; voice?: boolean; exact?: boolean; book?: string; loc?: Loc; ctx?: string };
export const answersOf = (q: Question, l: Lang): Answer[] => [
  ...q[l].answers.map(([label, text]) => ({ label, text, by: q.by || qa.defaultBy })),
  ...(q.voices ?? []).map(v => {
    // When one author has several voices on a question, number the tabs so they are not identical.
    const same = (q.voices ?? []).filter(o => o.by === v.by);
    const label = same.length > 1 ? `${personName(v.by, l)} ${same.indexOf(v) + 1}` : personName(v.by, l);
    return { label, text: v[l], by: v.by, voice: true, exact: v.exact, book: v.book, loc: v.loc, ctx: v.ctx?.[l] };
  }),
];
export const authorsOf = (q: Question) => [...new Set([q.by || qa.defaultBy, ...(q.voices ?? []).map(v => v.by)])];
export const seeAlso = (q: Question) => [...new Set([...(q.see ?? []), ...qa.questions.filter(o => o.see?.includes(q.id)).map(o => o.id)])].filter(i => i !== q.id);

export const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const hay: Record<Lang, Record<string, string>> = { es: {}, en: {} };
const haystack = (q: Question, l: Lang) =>
  (hay[l][q.id] ??= norm([
    q[l].q, q[l].clarify, q[l].assume, answersOf(q, l).map(a => `${a.text} ${personName(a.by, l)}`),
    q[l].comebacks?.flat(), q[l].defuse, q[l].refs, groupById[q.g][l],
    q.read?.map(r => `${bookById[r[0]]?.[l]} ${bookAuthor(r[0], l)}`),
  ].flat(2).filter(Boolean).join(' ')));

export type Filter = { text?: string; move?: string; heat?: number; by?: string };
export const search = ({ text = '', move, heat, by }: Filter, l: Lang) => {
  const n = norm(text.trim()), words = n.split(/\s+/).filter(Boolean);
  const r = order.filter(q =>
    (!move || q.moves.includes(move)) && (!heat || q.heat === heat) && (!by || authorsOf(q).includes(by)) &&
    words.every(w => haystack(q, l).includes(w)));
  return n ? [...r.filter(q => norm(q[l].q).includes(n)), ...r.filter(q => !norm(q[l].q).includes(n))] : r;
};

const dayIndex = (d = new Date()) => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
export const questionOfDay = (d?: Date) => {
  const n = dayIndex(d), i = ((n * 2654435761) >>> 0) % order.length;
  return order[i];
};

type Who = Record<'them' | 'you' | 'land' | 'fork', string>;
export const flowSpec = (flow: import('./types').FlowNode[], who: Who) => {
  const nodes: { id: string; k: string; head: string; text: string; r: number; c: number }[] = [], edges: { from: string; to: string; k: string }[] = [];
  let prev: string[] = [];
  flow.forEach((n, r) => {
    const cur = n[0] === 'fork'
      ? n[1].map((text, j) => (nodes.push({ id: `n${r}_${j}`, k: 'fork', head: who.fork, text, r, c: j - 0.5 }), `n${r}_${j}`))
      : (nodes.push({ id: `n${r}`, k: n[0], head: who[n[0]], text: n[1], r, c: 0 }), [`n${r}`]);
    prev.forEach(from => cur.forEach(to => edges.push({ from, to, k: 'main' })));
    prev = cur;
  });
  return { nodes, edges };
};
export const argSpec = (a: import('./types').Arg, l: Lang, kind: Record<string, string>, edge: Record<string, string>) => {
  const count: Record<string, number> = {};
  return {
    nodes: a.nodes.map(n => ({ id: n.id, k: n.k, head: kind[n.k] + (n.k === 'premise' || n.k === 'fact' ? ` ${(count[n.k] = (count[n.k] || 0) + 1)}` : ''), text: n[l], r: n.r, c: n.c })),
    edges: a.edges.map(([from, to, k]) => ({ from, to, k, label: edge[k] })),
  };
};

export const tradById = index(qa.traditions);
export const councilById = index(qa.councils);
export const byYear = <T extends { year: number }>(xs: T[]) => [...xs].sort((a, b) => a.year - b.year);
/* Eras for the timeline: upper bound (exclusive) of each. */
export const ERAS = [500, 1500, 1800, Infinity] as const;
export const eraOf = (y: number) => ERAS.findIndex(e => y < e);
export const childrenOf = (id?: string) => qa.traditions.filter(t => t.parent === id);
export const tradTree: Tradition[] = (function walk(p?: string): Tradition[] { return childrenOf(p).flatMap(t => [t, ...walk(t.id)]); })();
/* A tradition inherits axes it does not state from its parent. */
export const cellOf = (t: Tradition, axis: string): { cell?: Cell; from?: Tradition } => {
  for (let x: Tradition | undefined = t; x; x = x.parent ? tradById[x.parent] : undefined) if (x.teach[axis]) return { cell: x.teach[axis], from: x === t ? undefined : x };
  return {};
};
export const yearFmt = (y: number, end: number | undefined, l: Lang) => {
  /* Always say which era, so a bare number never reads as anything but a year. */
  if (y < 0) return `c. ${-y}${end ? `–${-end}` : ''} ${l === 'es' ? 'a. C.' : 'BC'}`;
  const span = end ? `${y}–${end}` : String(y);
  return l === 'es' ? `${span} d. C.` : `AD ${span}`;
};

export const resourceById = index(qa.resources);
export const ownSources = (trad: string) => qa.resources.filter(r => r.own && r.topics.includes(trad));
/* Books and links in one list. A book's topics come from the questions that cite it. */
export type Item = { kind: 'book' | Resource['type']; id: string; title: string; note: string; by: string; lang?: Lang[]; topics: string[]; url?: string; year?: number; level?: number };
export const allItems = (l: Lang): Item[] => {
  const bookTopics: Record<string, Set<string>> = {};
  qa.questions.forEach(q => [...(q.read ?? []).map(r => r[0]), ...(q.voices ?? []).flatMap(v => (v.book ? [v.book] : []))].forEach(b => (bookTopics[b] ??= new Set()).add(q.g)));
  return [
    ...qa.resources.map(r => ({ kind: r.type, id: r.id, title: r[l].title, note: r[l].note, by: r.by ? personName(r.by, l) : '', lang: r.lang, topics: r.topics, url: r.url, level: r.level })),
    ...qa.books.map(b => ({ kind: 'book' as const, id: b.id, title: b[l], note: '', by: bookAuthor(b.id, l), topics: [...(bookTopics[b.id] ?? [])], year: b.year })),
  ];
};

export const hardById = index(qa.hard);
export const hardOf = (qid: string) => qa.hard.filter(h => h.qs.includes(qid));
export const hardOfTrad = (tid: string) => qa.hard.filter(h => h.trad === tid);
export const termsOf = (qid: string) => qa.glossary.filter(g => g.qs.includes(qid));
export const termsOfTrad = (tid: string) => qa.glossary.filter(g => g.trads?.includes(tid));
export const lexiconUrl = (strong: string) => {
  const heb = strong[0] === 'H';
  return `https://www.blueletterbible.org/lexicon/${strong.toLowerCase()}/kjv/${heb ? 'wlc' : 'tr'}/0-1/`;
};
export { place, tr } from './es-names';

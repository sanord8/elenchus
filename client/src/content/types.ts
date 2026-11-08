export type Lang = 'es' | 'en';
export type Bi<T> = { en: T; es: T };
export type Loc = number | string | [number, number] | Bi<string> | null | undefined;
export type FlowNode = ['them' | 'you' | 'land', string] | ['fork', [string, string]];

export type QText = {
  q: string;
  clarify: string[];
  assume: string[];
  flow: FlowNode[];
  answers: [string, string][];
  comebacks?: [string, string][];
  defuse?: string;
  facts?: [string, string][];
  refs?: string[];
};

export type Voice = { by: string; book?: string; loc?: Loc; exact: boolean; en: string; es: string; ctx?: Bi<string> };

export type Question = Bi<QText> & {
  id: string;
  g: string;
  heat: 1 | 2 | 3;
  moves: string[];
  by?: string;
  voices?: Voice[];
  read?: [string, Loc, string?, string?][];
  see?: string[];
};

export type Group = Bi<string> & { id: string; note?: Bi<string> };
export type Move = { id: string; en: [string, string]; es: [string, string] };
export type Person = { id: string; name: string; years?: string; en: { role: string; name?: string; idea?: string; use?: string; note?: string }; es: { role: string; name?: string; idea?: string; use?: string; note?: string }; quote?: { en: string; es: string; src: string }; args?: string[]; qs?: string[] };
export type ArgNode = Bi<string> & { id: string; k: 'premise' | 'conclusion' | 'objection' | 'reply' | 'fact'; r: number; c: number };
export type Arg = { id: string; thinker: string; en: { name: string; sum: string }; es: { name: string; sum: string }; nodes: ArgNode[]; edges: [string, string, string][]; qs?: string[] };
export type Witness = { id: string; who: string; exact: boolean; src: string; url?: string; en: { role: string; text: string; point: string }; es: { role: string; text: string; point: string }; qs: string[] };
export type Book = Bi<string> & { id: string; by?: string; author?: string; year?: number };
export type Path = { id: string; en: { name: string; sum: string }; es: { name: string; sum: string }; steps: [string, string?, string?][] };

export type QA = {
  version: string;
  groups: Group[];
  moves: Move[];
  authors: Person[];
  defaultBy: string;
  questions: Question[];
  thinkers: Person[];
  args: Arg[];
  witnesses: Witness[];
  books: Book[];
  paths: Path[];
  axes: Axis[];
  traditions: Tradition[];
  councils: Council[];
  resources: Resource[];
  glossary: Term[];
  hard: HardText[];
  hardTopics: (Bi<string> & { id: string })[];
};

export type Axis = Bi<string> & { id: string };
export type Cell = [string, string, string, string, string];
export type Tradition = {
  id: string; parent?: string; kind: 'family' | 'church' | 'branch' | 'religion' | 'worldview'; sym: string; origin: string; g?: string;
  symNote?: Bi<string>;
  en: { name: string; sum: string }; es: { name: string; sum: string };
  teach: Partial<Record<string, Cell>>;
  push?: (Bi<string> & { qs: string[] })[];
};
type CouncilText = { name: string; sum: string; decided: string[]; tension: string[] };
export type Council = { id: string; kind: 'council' | 'synod' | 'event'; year: number; end?: number; place: string; trad: string; accepted: string[]; src: string; en: CouncilText; es: CouncilText; qs: string[] };
export type Resource = { id: string; type: 'site' | 'video' | 'tool' | 'source'; url: string; lang: Lang[]; by?: string; own?: boolean; topics: string[]; level: 1 | 2 | 3; en: { title: string; note: string }; es: { title: string; note: string } };
export type Term = { id: string; lang: 'grc' | 'hbo' | 'ar' | 'la' | 'pi' | 'sa'; term: string; tr: string; strong?: string; refs: string[]; qs: string[]; trads?: string[]; en: { gloss: string; note: string }; es: { gloss: string; note: string } };
type HardBody = { title: string; sum: string; text?: string; read: string[]; ask: string[]; care?: string };
export type HardText = {
  id: string; topic: string; trad: string; ref: Bi<string>; url: string; tr?: Bi<string>; grade?: Bi<string>; weak?: boolean;
  qs: string[]; see?: string[]; en: HardBody; es: HardBody;
};

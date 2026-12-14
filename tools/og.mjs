// Draws one 1200x630 share card per question into client/public/og/<id>.png (Spanish text).
// Needs satori + @resvg/resvg-js (client devDependencies). Run: node tools/og.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const root = new URL('../client/', import.meta.url);
const require = createRequire(new URL('package.json', root));
const satoriMod = require("satori");
const satori = satoriMod.default ?? satoriMod;
const { Resvg } = require('@resvg/resvg-js');

const qa = JSON.parse(readFileSync(new URL('content/qa.json', root), 'utf8'));
const font = p => readFileSync(fileURLToPath(new URL(`node_modules/@expo-google-fonts/${p}`, root)));
const fonts = [
  { name: 'Bricolage', data: font('bricolage-grotesque/700Bold/BricolageGrotesque_700Bold.ttf'), weight: 700, style: 'normal' },
  { name: 'Literata', data: font('literata/400Regular_Italic/Literata_400Regular_Italic.ttf'), weight: 400, style: 'italic' },
  { name: 'Literata', data: font('literata/600SemiBold/Literata_600SemiBold.ttf'), weight: 600, style: 'normal' },
];
const plain = s => String(s).replace(/\*\*?(.+?)\*\*?/g, '$1').replace(/\s+/g, ' ').trim();
const h = (type, style, children) => ({ type, props: { style: { display: 'flex', ...style }, children } });
const grid = 'rgba(232,238,246,0.09)';

const card = (q, group) => {
  const text = plain(q.es.q), n = text.length;
  const size = n <= 55 ? 74 : n <= 95 ? 62 : n <= 135 ? 52 : 44;
  const ask = plain(q.es.clarify[0]);
  return h('div', {
    width: 1200, height: 630, flexDirection: 'column', justifyContent: 'space-between', padding: '64px 72px', boxSizing: 'border-box', background: '#183c6e',
    backgroundImage: `linear-gradient(${grid} 1px, transparent 1px), linear-gradient(90deg, ${grid} 1px, transparent 1px)`, backgroundSize: '40px 40px',
  }, [
    h('div', { justifyContent: 'space-between', alignItems: 'center', fontFamily: 'Bricolage', fontWeight: 700, fontSize: 26, letterSpacing: 3, color: '#ffd84d' }, [
      h('div', {}, 'LA PREGUNTA CORRECTA'), h('div', { color: '#9fb4d3', fontSize: 22 }, group.toUpperCase()),
    ]),
    h('div', { fontFamily: 'Bricolage', fontWeight: 700, fontSize: size, lineHeight: 1.12, color: '#e8eef6' }, `«${text}»`),
    h('div', { flexDirection: 'column' }, [
      h('div', { fontFamily: 'Literata', fontWeight: 600, fontSize: 22, color: '#ffd84d', marginBottom: 8 }, 'Antes de responder, pregunta:'),
      h('div', { fontFamily: 'Literata', fontStyle: 'italic', fontSize: 30, lineHeight: 1.3, color: '#dbe6f5' }, ask.length > 120 ? `${ask.slice(0, 117)}…` : ask),
    ]),
  ]);
};

const out = new URL('public/og/', root);
mkdirSync(out, { recursive: true });
const groups = Object.fromEntries(qa.groups.map(g => [g.id, g.es]));
for (const q of qa.questions) {
  const svg = await satori(card(q, groups[q.g]), { width: 1200, height: 630, fonts });
  writeFileSync(new URL(`${q.id}.png`, out), new Resvg(svg).render().asPng());
}
console.log(`og: ${qa.questions.length} cards`);

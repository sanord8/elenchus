import { bookAuthor, bookById, groupById, locFmt, moveById, personName, quote, type Lang, type Question } from '@/content';
import type { Strings } from '@/i18n';

const esc = (s: string) => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
const md = (s: string) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<i>$1</i>');
const ul = (xs: string[]) => `<ul>${xs.map(x => `<li>${x}</li>`).join('')}</ul>`;

export function printableQ(q: Question, l: Lang, t: Strings, pocket: boolean, url?: string) {
  const d = q[l], W = t.who;
  const head = `<h1>${md(d.q)}</h1><div class="pm">${esc(groupById[q.g][l])} — ${esc(t.temperature)}: ${esc(t.heat[q.heat])} — ${q.moves.map(m => esc(moveById[m][l][0])).join(', ')}</div>`;
  const asks = `<h2>${esc(t.askFirst)}</h2>${ul(d.clarify.map(md))}`;
  const land = d.flow[d.flow.length - 1][1] as string;
  const foot = `<div class="pf">${esc(t.pfoot)}${url ? ` — ${esc(url)}` : ''}</div>`;
  if (pocket) return `<section class="pq pocket">${head}${asks}<h2>${esc(t.landing)}</h2><p class="land">${md(land)}</p>${d.refs ? `<div class="pf">${esc(d.refs.join(' · '))}</div>` : ''}</section>`;
  const flow = d.flow.map(n => n[0] === 'fork'
    ? `<li><b>${esc(W.fork)}:</b>${ul(n[1].map(md))}</li>`
    : `<li${n[0] === 'land' ? ' class="land"' : ''}><b>${esc(W[n[0]])}:</b> ${md(n[1])}</li>`).join('');
  return `<section class="pq">${head}${asks}<h2>${esc(t.assume)}</h2>${ul(d.assume.map(md))}<h2>${esc(t.map)}</h2><ol class="flow">${flow}</ol>
<h2>${esc(t.answers)}</h2>${d.answers.map(([a, b]) => `<p><b>${esc(a)}.</b> ${md(b.replace(/\n\n/g, ' '))}</p>`).join('')}
${(q.voices ?? []).map(v => `<p><b>${esc(personName(v.by, l))}.</b> ${v.exact ? quote(md(v[l]), l) : md(v[l])}${v.book ? ` (<i>${esc(bookById[v.book][l])}</i>${locFmt(v.loc, l) ? ', ' + esc(locFmt(v.loc, l)) : ''})` : ''}</p>`).join('')}
${d.defuse ? `<p><b>${esc(t.defuse)}.</b> ${md(d.defuse)}</p>` : ''}
${d.comebacks?.length ? `<h2>${esc(t.comebacks)}</h2>${ul(d.comebacks.map(([a, b]) => `<b>${quote(md(a), l)}</b> ${md(b)}`))}` : ''}
${q.read?.length ? `<h2>${esc(t.read)}</h2>${ul(q.read.map(([b, loc]) => `<i>${esc(bookById[b][l])}</i>${locFmt(loc, l) ? ', ' + esc(locFmt(loc, l)) : ''} — ${esc(bookAuthor(b, l))}`))}` : ''}
${d.facts?.length ? `<h2>${esc(t.facts)}</h2>${ul(d.facts.map(([f, s]) => `${md(f)} (${esc(s)})`))}` : ''}
${d.refs?.length ? `<h2>${esc(t.refs)}</h2><p>${esc(d.refs.join(' · '))}</p>` : ''}${foot}</section>`;
}

export const printDoc = (body: string, l: Lang) => `<!doctype html><html lang="${l}"><head><meta charset="utf-8"><title>La pregunta correcta</title><style>
@page { margin: 15mm 14mm; }
body { font: 10.5pt/1.45 Georgia, "Iowan Old Style", serif; color: #111; margin: 0; }
h1, h2, .pm, .pf, b { font-family: "Avenir Next", "Segoe UI", system-ui, sans-serif; }
.pq { break-after: page; } .pq:last-child { break-after: auto; }
h1 { font-size: 20pt; line-height: 1.1; margin: 0 0 8px; }
.pm { font-size: 9pt; color: #555; margin-bottom: 10px; }
h2 { font-size: 10.5pt; font-weight: 600; margin: 12px 0 4px; }
ul, ol { margin: 0; padding-left: 1.2em; } li { margin-bottom: 3px; } p { margin: 0 0 6px; }
.land { background: #ffe680; padding: 1px 4px; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
.pf { margin-top: 12px; padding-top: 4px; border-top: 1px solid #ccc; font-size: 8pt; color: #666; }
.pocket { break-after: auto; break-inside: avoid; border: 1px dashed #999; padding: 7mm; margin-bottom: 6mm; max-height: 128mm; overflow: hidden; }
.pocket h1 { font-size: 15pt; }
</style></head><body>${body}</body></html>`;

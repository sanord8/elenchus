// Writes client/public/sitemap.xml and robots.txt from client/content/qa.json. Run before `expo export -p web`.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const SITE = 'https://la-pregunta-correcta.expo.app';
const root = new URL('../client/', import.meta.url);
const qa = JSON.parse(readFileSync(new URL('content/qa.json', root), 'utf8'));

const paths = [
  '/', '/questions', '/beliefs', '/library', '/paths', '/practice', '/hard', '/glossary', '/resources', '/witnesses', '/compare', '/sources',
  ...qa.questions.map(q => `/q/${q.id}`),
  ...qa.traditions.map(t => `/tradition/${t.id}`),
  ...qa.councils.map(c => `/council/${c.id}`),
  ...qa.args.map(a => `/arg/${a.id}`),
  ...qa.thinkers.map(t => `/thinker/${t.id}`),
  ...qa.paths.map(p => `/path/${p.id}`),
];
const urls = [...new Set(paths)].map(p => `  <url><loc>${SITE}${p === '/' ? '' : p}</loc></url>`).join('\n');
writeFileSync(fileURLToPath(new URL('public/sitemap.xml', root)), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
writeFileSync(fileURLToPath(new URL('public/robots.txt', root)), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`sitemap: ${new Set(paths).size} urls`);

// --inject: write title and share-preview tags into the exported HTML (the app renders on the client, so the static files have none).
if (process.argv.includes('--inject')) {
  const { existsSync } = await import('node:fs');
  const plain = s => String(s).replace(/\*\*?(.+?)\*\*?/g, '$1').replace(/\s+/g, ' ').trim();
  const clip = (s, n = 158) => { const t = plain(s); return t.length > n ? `${t.slice(0, n - 1).trimEnd()}…` : t; };
  const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  const byId = xs => Object.fromEntries(xs.map(x => [x.id, x]));
  const NAME = 'La pregunta correcta';
  const pages = [{ file: 'index.html', path: '/', title: '', desc: 'Las objeciones más habituales a la fe cristiana, cada una con las preguntas que conviene devolver, los supuestos que esconde, un mapa de la conversación y respuestas razonadas.' }];
  const add = (dir, xs, f) => xs.forEach(x => pages.push({ file: `${dir}/${x.id}.html`, path: `/${dir}/${x.id}`, ...f(x) }));
  const li = xs => `<ul>${xs.map(x => `<li>${esc(plain(x))}</li>`).join('')}</ul>`;
  // Crawlers and link unfurlers read raw HTML, and the app renders on the client: put the question's substance in the page, hidden from sight and from screen readers (the app shows the same text).
  const qBody = q => [`<h1>${esc(plain(q.es.q))}</h1>`, '<h2>Pregunta primero</h2>', li(q.es.clarify), '<h2>Lo que quizá se da por supuesto</h2>', li(q.es.assume), `<h2>${esc(q.es.answers[0][0])}</h2><p>${esc(plain(q.es.answers[0][1]))}</p>`,
    ...(q.es.comebacks?.length ? ['<h2>Si responden…</h2>', `<ul>${q.es.comebacks.map(([a, b]) => `<li>${esc(plain(a))} — ${esc(plain(b))}</li>`).join('')}</ul>`] : []), ...(q.es.refs?.length ? ['<h2>Pasajes</h2>', li(q.es.refs)] : [])].join('');
  add('q', qa.questions, q => ({ title: q.es.q, desc: `Tu primera pregunta: ${q.es.clarify[0]}`, img: `/og/${q.id}.png`, body: qBody(q) }));
  add('tradition', qa.traditions, t => ({ title: t.es.name, desc: t.es.sum }));
  add('council', qa.councils, c => ({ title: c.es.name, desc: c.es.sum }));
  add('arg', qa.args, a => ({ title: a.es.name, desc: a.es.sum }));
  add('thinker', qa.thinkers, t => ({ title: t.es.name ?? t.name, desc: t.es.role }));
  add('path', qa.paths, p => ({ title: p.es.name, desc: p.es.sum }));
  for (const [file, path, title, desc] of [['questions.html', '/questions', 'Preguntas', 'Todas las objeciones, por tema, con la pregunta que conviene devolver.'], ['beliefs.html', '/beliefs', 'Creencias', 'Religiones, iglesias y cosmovisiones, descritas primero como ellas mismas se entienden.'], ['library.html', '/library', 'Biblioteca', 'Recursos, glosario, textos difíciles, testigos, argumentos y pensadores.']]) pages.push({ file, path, title, desc });

  const dist = new URL('dist/', root);
  let n = 0;
  for (const p of pages) {
    const f = fileURLToPath(new URL(p.file, dist));
    if (!existsSync(f)) continue;
    const full = p.title ? `${plain(p.title)} · ${NAME}` : `${NAME} · Responde con una pregunta mejor`;
    const d = esc(clip(p.desc)), url = `${SITE}${p.path === '/' ? '' : p.path}`;
    const tags = [
      `<title>${esc(full)}</title>`, `<meta name="description" content="${d}"/>`, `<link rel="canonical" href="${url}"/>`,
      `<meta property="og:type" content="website"/>`, `<meta property="og:site_name" content="${NAME}"/>`, `<meta property="og:title" content="${esc(full)}"/>`,
      `<meta property="og:description" content="${d}"/>`, `<meta property="og:url" content="${url}"/>`, `<meta property="og:image" content="${SITE}${p.img || '/og.png'}"/>`, `<meta name="twitter:image" content="${SITE}${p.img || '/og.png'}"/>`,
      `<meta property="og:image:width" content="1200"/>`, `<meta property="og:image:height" content="630"/>`, `<meta name="twitter:card" content="summary_large_image"/>`,
    ].join('');
    const html = readFileSync(f, 'utf8');
    writeFileSync(f, html.replace(/<title>[^<]*<\/title>/, '').replace('</head>', `${tags}</head>`).replace('</body>', `${p.body ? `<div aria-hidden="true" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap">${p.body}</div>` : ''}</body>`));
    n++;
  }
  console.log(`injected tags into ${n} pages`);
}

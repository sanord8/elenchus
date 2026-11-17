// End-to-end checks over the Chrome DevTools Protocol (no dependencies; Node >= 22 for global WebSocket).
// 1. Start Chrome:  chrome --headless=new --remote-debugging-port=9333 --remote-allow-origins=* <path>/legacy/index.html
// 2. Run:           node tools/e2e.mjs [port]
const port = process.argv[2] || 9333;
const targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
const page = targets.find(t => t.type === 'page' && t.url.includes('index.html'));
if (!page) { console.error('No index.html tab found'); process.exit(2); }
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise(r => ws.addEventListener('open', r, { once: true }));
let id = 0; const pending = new Map(), errors = [];
ws.addEventListener('message', e => {
  const m = JSON.parse(e.data);
  if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
  if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
});
const send = (method, params = {}) => new Promise(r => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (expr) => { const r = await send('Runtime.evaluate', { expression: `(async()=>{${expr}})()`, awaitPromise: true, returnByValue: true }); if (r.result.exceptionDetails) throw new Error(r.result.exceptionDetails.exception?.description); return r.result.result.value; };
const wait = ms => new Promise(r => setTimeout(r, ms));
await send('Runtime.enable');

let pass = 0, fail = 0;
const check = (name, ok, got) => { ok ? pass++ : fail++; console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${ok ? '' : '  got: ' + JSON.stringify(got)}`); };
const go = async (hash) => { await ev(`location.hash='${hash}'`); await wait(500); };
const clipped = () => ev(`await document.fonts.ready; await new Promise(r=>setTimeout(r,300));
  return [...document.querySelectorAll('.gfo .gn')].filter(n=>n.scrollHeight>n.clientHeight+2).map(n=>n.textContent.slice(0,40))`);

await ev(`localStorage.clear(); history.replaceState(null, '', location.href.split('?')[0].split('#')[0] + '#/')`);
await send('Page.reload', { ignoreCache: true }); await wait(2000);
check('default language is Spanish', await ev(`return document.documentElement.lang`) === 'es');
check('title in Spanish', await ev(`return document.title`) === 'La pregunta correcta');
const total = await ev(`return document.querySelectorAll('.snav .qa').length`);
check('sidebar lists all questions', total === 105, total);
check('sidebar groups start collapsed on home', await ev(`return document.querySelectorAll('.snav details.grp[open]').length`) === 0);
await ev(`const q=document.querySelector('#qf'); q.value='galileo'; q.dispatchEvent(new Event('input',{bubbles:true}))`); await wait(200);
check('home quick-find lists matches', await ev(`return document.querySelectorAll('#qfr a').length`) >= 1);
await ev(`document.querySelector('#qf').dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}))`); await wait(500);
check('Enter opens first match', await ev(`return location.hash`) === '#/q/church-vs-science');
check('current group opens in sidebar', await ev(`return document.querySelector('.snav details[data-g="culture"]').open`));
check('home demo graph rendered', await ev(`return document.querySelectorAll('.graph svg foreignObject').length`) > 3);

await ev(`const s=document.querySelector('#search'); s.value='Dawkins'; s.dispatchEvent(new Event('input'))`); await wait(400);
const found = await ev(`return document.querySelectorAll('.snav .qa').length`);
check('search narrows the index', found > 0 && found < total, found);
await ev(`const s=document.querySelector('#search'); s.value='zzqqxx'; s.dispatchEvent(new Event('input'))`); await wait(400);
check('empty search shows a Spanish message', (await ev(`return document.querySelector('.snav .empty')?.textContent`) || '').startsWith('Ninguna'));
await ev(`const s=document.querySelector('#search'); s.value=''; s.dispatchEvent(new Event('input'))`); await wait(300);
await ev(`const m=document.querySelector('#moveFilter'); m.value='suicide'; m.dispatchEvent(new Event('change'))`); await wait(200);
const sui = await ev(`return document.querySelectorAll('.snav .qa').length`);
check('move filter works', sui > 0 && sui < total, sui);
await ev(`const m=document.querySelector('#moveFilter'); m.value='all'; m.dispatchEvent(new Event('change'))`);

await go('#/q/problem-of-evil');
check('answers by author: voice tabs', await ev(`return document.querySelectorAll('.tabs .voice').length`) >= 3);
check('answered-by line names Aquinas in Spanish', (await ev(`return document.querySelector('.who-ans').textContent`)).includes('Tomás de Aquino'));
await ev(`document.querySelector('.tabs .voice').click()`);
check('voice panel shows book and badge', await ev(`const p=[...document.querySelectorAll('.panel')].find(x=>!x.hidden); return !!p.querySelector('.byline cite') && !!p.querySelector('.badge')`));
check('comebacks section in Spanish', await ev(`return [...document.querySelectorAll('.sh')].some(h=>h.textContent==='Si te responde…') && document.querySelectorAll('.cb').length >= 2`));
check('further reading links to library', await ev(`return document.querySelectorAll('.reads a[href^="#/books/"]').length`) >= 2);
await ev(`const m=document.querySelector('#byFilter'); m.value='lewis'; m.dispatchEvent(new Event('change'))`); await wait(200);
const lw = await ev(`return document.querySelectorAll('.snav .qa').length`);
check('author filter narrows index', lw > 3 && lw < 78, lw);
await go('#/q/hell-loving-god');
check('author filter preselects that author\'s tab', await ev(`return document.querySelector('[role=tab][aria-selected=true]').textContent`) === 'C. S. Lewis');
await ev(`const m=document.querySelector('#byFilter'); m.value='all'; m.dispatchEvent(new Event('change'))`);
await go('#/by');
check('by-author index lists authors', await ev(`return document.querySelectorAll('.gindex.authors a').length`) >= 15);
await go('#/by/aquinas');
check('author page lists answers', await ev(`return document.querySelectorAll('.item').length`) >= 3);
await go('#/books/mere-christianity');
check('library page lists passages', await ev(`return document.querySelector('#item-mere-christianity').querySelectorAll('li').length`) >= 4);
check('library uses Spanish titles', await ev(`return document.querySelector('#item-mere-christianity cite').textContent`) === 'Mero cristianismo');
await go('#/q/show-yourself');
check('question page title', (await ev(`return document.querySelector('.qtitle').textContent`)).startsWith('Si Dios existe'));
check('conversation map has 7 nodes', await ev(`return document.querySelectorAll('.graph foreignObject').length`) === 7);
check('witness linked in margin', await ev(`return document.querySelectorAll('.margin .witness').length`) >= 2);
await ev(`document.querySelector('[data-act="list"]').click()`); await wait(100);
check('add to print list', await ev(`return document.querySelector('#listCount').textContent`) === '1');
check('list persisted', await ev(`return localStorage.getItem('trq-list')`) === '["show-yourself"]');
await ev(`document.querySelectorAll('[role="tab"]')[1].click()`);
check('answer tabs switch', await ev(`return document.querySelector('#p1').hidden === false && document.querySelector('#p0').hidden === true`));
await ev(`document.querySelector('[data-g="all"]').click()`); await wait(100);
await ev(`document.querySelector('[data-g="play"]').click()`); await wait(200);
check('playback hides later nodes', await ev(`return document.querySelectorAll('.gfo.off').length`) > 0);
check('play button turns into pause', await ev(`return document.querySelector('[data-g="play"]').textContent`) === 'Pausa');
await ev(`document.querySelector('[data-g="all"]').click()`);
await ev(`document.querySelector('[data-g="in"]').click()`);
check('zoom changes the viewBox', await ev(`return document.querySelector('.graph').classList.contains('zoomed')`));
check('no clipped node text (question)', (await clipped()).length === 0, await clipped());

await go('#/arg/kalam');
check('kalam map: 10 nodes', await ev(`return document.querySelectorAll('.graph foreignObject').length`) === 10);
check('kalam map: 9 edge labels', await ev(`return document.querySelectorAll('.graph .gl').length`) === 9);
check('edge labels in Spanish', await ev(`return [...document.querySelectorAll('.gl text')].some(t=>t.textContent==='por tanto')`));
check('no clipped node text (kalam)', (await clipped()).length === 0, await clipped());
for (const a of ['moral', 'fine-tuning', 'contingency', 'resurrection', 'eaan']) { await go('#/arg/' + a); const c = await clipped(); check(`no clipped text (${a})`, c.length === 0, c); }

await go('#/method');
check('method graph has bridge node', await ev(`return !!document.querySelector('.gn.k-bridge')`));
await go('#/method/mirror');
check('move deep link opens its list', await ev(`return document.querySelector('#item-mirror details').open`));
await go('#/thinkers/craig');
check('thinkers page renders 29', await ev(`return document.querySelectorAll('.item').length`) === 29);
check('Zacharias card carries the note', await ev(`return !!document.querySelector('#item-zacharias .note')`));
await go('#/paths');
check('paths index lists every path', await ev(`return document.querySelectorAll('.doors.paths a').length === QA.paths.length`));
await go('#/path/first-week');
check('path shows 7 numbered steps', await ev(`return document.querySelectorAll('.steps > li').length`) === 7);
check('path step has a Spanish discussion prompt', await ev(`return [...document.querySelectorAll('.steps dt')].some(d=>d.textContent==='Para hablarlo')`));
await ev(`document.querySelector('[data-act="addpath"]').click(); return 1`);
check('add path fills the print list', await ev(`const l = JSON.parse(localStorage.getItem('trq-list')); return ['no-absolute-truth','good-person-heaven','problem-of-evil'].every(x=>l.includes(x))`));
await go('#/path/bible-path');
await go('#/q/telephone-game');
check('path strip shows step and next', await ev(`const s=document.querySelector('.pathstrip'); return !!s && /Paso 1 de la ruta 7/.test(s.textContent) && /Siguiente/.test(s.textContent)`));
await go('#/q/god-silent');
check('doubts group question renders a Teresa voice', await ev(`return [...document.querySelectorAll('.tabs .voice')].some(b=>b.textContent.includes('Teresa'))`));
await go('#/q/meaning-you-give');
check('see-also lists related questions', await ev(`return document.querySelectorAll('.see li').length`) >= 3);
await go('#/q/trinity-math');
check('see-also includes reverse links', await ev(`return [...document.querySelectorAll('.see a')].some(a=>a.getAttribute('href')==='#/q/heavy-rock')`));
await go('#/by/augustine');
check('nearby-question voices show their context line', await ev(`return document.querySelectorAll('.vctx').length`) >= 3);
check('voice without a book still shows its source', await ev(`return [...document.querySelectorAll('.byline')].some(b=>b.textContent.includes('Carta 93'))`));
await go('#/witnesses');
check('witnesses page renders 18', await ev(`return document.querySelectorAll('.item').length`) === 18);

await go('#/practice/quiz');
await ev(`document.querySelector('.opt').click()`); await wait(100);
check('quiz gives feedback', await ev(`return document.querySelector('#fb').textContent.length`) > 10);
check('quiz score updates', await ev(`return document.querySelector('.score').textContent`) === 'Aciertos: 0 de 1' || await ev(`return document.querySelector('.score').textContent`) === 'Aciertos: 1 de 1');
await go('#/practice/cards');
await ev(`document.querySelector('[data-act="reveal"]').click()`);
check('flashcard reveals answer', await ev(`return document.querySelector('#rev').hidden`) === false);

await go('#/q/no-absolute-truth');
await ev(`document.querySelector('[data-lang="en"]').click()`); await wait(400);
check('switch to English', await ev(`return document.querySelector('.qtitle').textContent`) === 'There is no absolute truth.');
check('graph controls in English', await ev(`return document.querySelector('[data-g="play"]').textContent`) === 'Play');
await ev(`document.querySelector('[data-lang="es"]').click()`); await wait(300);

await go('#/nope');
check('unknown route shows Spanish 404', (await ev(`return document.querySelector('.main h1').textContent`)) === 'Esta página no existe.');
await ev(`location.href = location.href.split('#')[0] + '?q=crutch'`); await wait(1200);
check('legacy ?q= link redirects', await ev(`return location.hash`) === '#/q/crutch');

check('no uncaught JS errors', errors.length === 0, errors);
console.log(`\n${pass} passed, ${fail} failed`);
ws.close(); process.exit(fail ? 1 : 0);

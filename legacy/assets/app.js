/* La pregunta correcta / The Right Question — router + views. No dependencies besides graph.js. */
(function () {
  'use strict';

  /* ---------- UI strings (Spanish first: most readers use it) ---------- */
  var T = {
    es: {
      title: 'La pregunta correcta', skip: 'Saltar al contenido', index: 'Índice', printList: 'Imprimir lista', theme: 'Tema', language: 'Idioma',
      search: 'Buscar preguntas, respuestas, versículos…', filters: 'Filtros', move: 'Jugada', temperature: 'Temperatura',
      allMoves: 'Todas las jugadas', anyHeat: 'Cualquier temperatura', heat: ['', 'Tranquila', 'Tensa', 'Delicada'],
      nav: { home: 'Inicio', method: 'El método', args: 'Argumentos', thinkers: 'Pensadores', by: 'Por autor', witnesses: 'Testigos', sources: 'Fuentes', books: 'Biblioteca', paths: 'Rutas', practice: 'Practicar' },
      sourcesTitle: 'Fuentes', sourcesLede: 'La regla de esta web: cada cita textual lleva su localización exacta, y toda paráfrasis está marcada como tal.',
      sourcesPolicyH: 'Nuestra regla de citas', sourcesPolicy: 'Solo citamos literalmente lo que podemos localizar, y cada cita textual lleva su fuente: libro, página o pasaje. Lo que no podemos comprobar palabra por palabra lo presentamos como paráfrasis, marcada con su distintivo. Si encuentras una cita que no es exacta, escríbenos y la corregiremos. Las citas en otros idiomas llevan traducción propia.',
      sourcesExactH: 'Citas textuales y su fuente',
      author: 'Autor', anyAuthor: 'Cualquier autor',
      quickFind: '¿Qué te han dicho?', quickPh: 'Escribe la objeción: «la fe es ciega», «Galileo», «reencarnación»…', quickHint: 'Intro abre la primera.',
      comebacks: 'Si te responde…', theySay: 'Si dice', youSay: 'Tú', read: 'Para leer más', answeredBy: 'Responden',
      copy: 'Copiar', copiedText: 'Respuesta copiada', ch: 'cap.', bk: 'libro', note: 'Ojo',
      booksTitle: 'Biblioteca', booksLede: 'Los libros a los que remiten las respuestas, con el pasaje concreto. Cada pasaje enlaza con la pregunta donde se usa.', passages: 'Pasajes citados',
      byTitle: 'Respuestas por autor', byLede: 'Cada pregunta tiene las respuestas de Santi y, cuando existen, las de autores que la respondieron de forma memorable. Elige un autor para leer todas sus respuestas.',
      answersN: function (n) { return n === 1 ? '1 respuesta' : n + ' respuestas'; }, seeAnswers: 'Ver sus respuestas',
      noMatch: 'Ninguna pregunta coincide. Borra la búsqueda o los filtros.',
      heroTitle: 'Responde con una pregunta mejor.',
      heroLede: 'Las objeciones más habituales a la fe cristiana, cada una con las preguntas que conviene devolver, los supuestos que esconde, un mapa de la conversación y respuestas razonadas. Con las herramientas de Koukl, Craig, Lewis, Plantinga y otros.',
      jesusCount: ['En los Evangelios, Jesús hace ', ' preguntas. Le hacen ', '. Responde directamente a ', '.'],
      jesusSrc: 'Recuento de Martin B. Copenhaver, Jesus Is the Question (2014).',
      demoCap: 'Así se ve una conversación. Pasa el cursor por un recuadro para seguir su camino.',
      jesusTitle: 'Cómo lo hacía Jesús',
      jesus: [
        ['¿De quién es esta imagen y esta inscripción?', 'Marcos 12:16', 'Ante una trampa sobre impuestos, una pregunta que desmonta el falso dilema.'],
        ['¿El bautismo de Juan era del cielo o de los hombres?', 'Marcos 11:30', 'Ante un desafío a su autoridad, obliga a los que preguntan a mostrar su postura.'],
        ['¿Qué está escrito en la ley? ¿Cómo lees?', 'Lucas 10:26', 'Deja que el intérprete responda su propia pregunta con la Escritura.'],
        ['Y vosotros, ¿quién decís que soy yo?', 'Mateo 16:15', 'Toda conversación acaba aterrizando aquí.']
      ],
      groupsTitle: 'Las preguntas, por grupo',
      seeAlso: 'Ver también',
      metaDesc: 'Apologética y evangelización: las preguntas difíciles que le hacen a un cristiano, respondidas con mejores preguntas. Castellano e inglés.',
      doorsTitle: 'Más herramientas',
      pathsTitle: 'Rutas', pathsLede: 'Series de preguntas en un orden pensado. Para un grupo de jóvenes, un estudio o un café con un amigo.', stepsN: function (n) { return n + (n === 1 ? ' pregunta' : ' preguntas'); }, askFirst: 'Pregunta primero', landsOn: 'Para terminar', talk: 'Para hablarlo', addPath: 'Añadir todo a la lista', pathAdded: 'Ruta añadida a la lista de impresión', startPath: 'Empezar', step: 'Paso', ofPath: 'de la ruta', pathIn: 'Ruta', nextStep: 'Siguiente', prevStep: 'Anterior',
      doors: { paths: 'Series de preguntas en orden, para un grupo o para leer con un amigo.', by: 'Lo que respondieron Tomás de Aquino, Lewis, Agustín y otros, pregunta a pregunta.', books: 'Los libros y el pasaje exacto donde seguir leyendo.', method: 'Cómo razonar cada pregunta, paso a paso, y las ocho jugadas.', args: 'Los grandes argumentos dibujados: premisas, objeciones y respuestas.', thinkers: 'De Agustín a Craig: quién dijo qué y cuándo usarlo.', witnesses: 'Lo que han reconocido críticos como Dawkins, Nagel o Darwin.', practice: 'Tarjetas y un juego para entrenar tus primeras preguntas.' },
      askFirst: 'Pregunta primero', assume: 'Supuestos que quizá está haciendo', map: 'Mapa de la conversación', answers: 'Respuestas',
      defuse: 'Baja la temperatura', facts: 'Datos y fuentes', refs: 'Escritura', witnessesH: 'Testigos', thinkersH: 'Pensadores', argsH: 'Argumentos',
      who: { them: 'Él o ella', you: 'Tú', land: 'Aterrizaje', fork: 'Según responda' },
      kind: { premise: 'Premisa', conclusion: 'Conclusión', objection: 'Objeción', reply: 'Respuesta', fact: 'Hecho' },
      edge: { and: 'y', therefore: 'por tanto', so: 'así que', objection: 'objeción', reply: 'respuesta', heated: 'si hay tensión' },
      g: { play: 'Reproducir', pause: 'Pausa', step: 'Paso a paso', all: 'Ver todo', zoomIn: 'Acercar', zoomOut: 'Alejar', fit: 'Encajar', hint: 'Reproducir lo muestra paso a paso. Pasa el cursor por un recuadro para seguir su camino. Con zoom, arrastra para moverte.' },
      print: 'Imprimir', pocket: 'Tarjeta de bolsillo', poster: 'Imprimir póster', copyLink: 'Copiar enlace', inList: 'En la lista', addList: 'Añadir a la lista',
      copied: 'Enlace copiado', added: 'Añadida a la lista de impresión', removed: 'Quitada de la lista de impresión',
      prev: 'Anterior', next: 'Siguiente', exact: 'Cita literal', paraphrase: 'Paráfrasis: comprueba la fuente', why: 'Por qué importa', source: 'Fuente', openSource: 'Buscar la fuente',
      related: 'Preguntas relacionadas', useIt: 'Úsalo cuando', books: 'Libros', mapsBy: 'Mapas',
      methodTitle: 'El método', methodLede: 'Cada entrada sigue el mismo camino. No necesitas ganar: necesitas dejar una piedra en el zapato, una buena pregunta en la que la otra persona siga pensando.',
      steps: [['Escuchar', 'Hace una afirmación. No te precipites.'], ['Aclarar', '«¿Qué quieres decir con eso?»'], ['Pedir razones', '«¿Cómo has llegado a esa conclusión?»'], ['Sacar supuestos', '¿Qué tiene que creer, sabiéndolo o no, para que funcione?'], ['Hacer una jugada', 'Autorrefutación, techo, espejo, hechos o terreno prestado.'], ['Aterrizar', 'Una frase de verdad. Y, si se abre la puerta, Cristo.']],
      bridgeStep: ['Puente', '«¿Te consideras una persona tolerante?» Primero el terreno común.'],
      movesTitle: 'Las ocho jugadas', usedIn: function (n) { return n === 1 ? 'Se usa en 1 pregunta' : 'Se usa en ' + n + ' preguntas'; },
      argsTitle: 'Argumentos', argsLede: 'Los argumentos clásicos, dibujados como planos: las premisas en el eje central, las objeciones y respuestas a la derecha.',
      thinkersTitle: 'Pensadores', thinkersLede: 'Esta herramienta no es de un solo autor. Estos son los pensadores en los que se apoya, y cuándo conviene recurrir a cada uno.',
      witnessesTitle: 'Testigos', witnessesLede: 'Lo que han dicho o reconocido algunos críticos de la fe. Úsalo con respeto: el objetivo no es humillar a nadie, sino mostrar que la cuestión no es tan sencilla como parece. Las citas en inglés llevan traducción propia.',
      practiceTitle: 'Practicar', practiceLede: 'Entrena antes de la conversación real.', cards: 'Tarjetas', quiz: 'Elige la jugada',
      showHow: 'Ver cómo responder', nextCard: 'Otra tarjeta', firstQ: 'Tu primera pregunta', landing: 'Adónde quieres llegar', openFull: 'Abrir la pregunta completa',
      quizAsk: '¿Qué jugada encaja mejor con esta objeción?', right: '¡Bien! ', wrong: 'No es la mejor aquí. ', score: function (a, b) { return 'Aciertos: ' + a + ' de ' + b; }, nextQuiz: 'Siguiente objeción',
      inThisQ: 'En esta pregunta se usa:', notFound: 'Esta página no existe.', backHome: 'Volver al inicio',
      pfoot: 'La pregunta correcta', yes: 'Sí', no: 'No'
    },
    en: {
      title: 'The Right Question', skip: 'Skip to content', index: 'Index', printList: 'Print list', theme: 'Theme', language: 'Language',
      search: 'Search questions, answers, verses…', filters: 'Filters', move: 'Move', temperature: 'Temperature',
      allMoves: 'All moves', anyHeat: 'Any temperature', heat: ['', 'Calm', 'Charged', 'Sensitive'],
      nav: { home: 'Home', method: 'The method', args: 'Arguments', thinkers: 'Thinkers', by: 'By author', witnesses: 'Witnesses', sources: 'Sources', books: 'Library', paths: 'Paths', practice: 'Practice' },
      sourcesTitle: 'Sources', sourcesLede: 'The rule of this site: every verbatim quotation carries its exact location, and every paraphrase is marked as such.',
      sourcesPolicyH: 'Our quoting rule', sourcesPolicy: 'We quote verbatim only what we can locate, and every verbatim quotation carries its source: book, page or passage. What we cannot verify word for word we present as a paraphrase, marked as such. If you find a quotation that is not exact, write to us and we will correct it. Quotations from other languages carry our own translation.',
      sourcesExactH: 'Verbatim quotations and their source',
      author: 'Author', anyAuthor: 'Any author',
      quickFind: 'What did they say?', quickPh: 'Type the objection: "faith is blind", "Galileo", "reincarnation"…', quickHint: 'Enter opens the first.',
      comebacks: 'If they reply…', theySay: 'If they say', youSay: 'You', read: 'Further reading', answeredBy: 'Answered by',
      copy: 'Copy', copiedText: 'Answer copied', ch: 'ch.', bk: 'Book', note: 'Note',
      booksTitle: 'Library', booksLede: 'The books the answers point to, with the exact passage. Each passage links to the question where it is used.', passages: 'Passages cited',
      byTitle: 'Answers by author', byLede: 'Every question has Santi\'s answers and, where they exist, answers from authors who answered it memorably. Pick an author to read all their answers.',
      answersN: function (n) { return n === 1 ? '1 answer' : n + ' answers'; }, seeAnswers: 'See their answers',
      noMatch: 'No questions match. Clear the search or filters.',
      heroTitle: 'Answer with a better question.',
      heroLede: 'The most common objections to Christian faith, each with the questions worth asking back, the assumptions underneath, a map of the conversation, and reasoned answers. Drawing on Koukl, Craig, Lewis, Plantinga and others.',
      jesusCount: ['In the Gospels Jesus asks ', ' questions. He is asked ', '. He answers directly ', '.'],
      jesusSrc: 'Count by Martin B. Copenhaver, Jesus Is the Question (2014).',
      demoCap: 'This is what a conversation looks like. Hover a box to follow its path.',
      jesusTitle: 'How Jesus did it',
      jesus: [
        ['Whose likeness and inscription is this?', 'Mark 12:16', 'Faced with a trap about taxes, a question that exposes the false dilemma.'],
        ['Was the baptism of John from heaven or from man?', 'Mark 11:30', 'Challenged on His authority, He makes the questioners show their hand.'],
        ['What is written in the Law? How do you read it?', 'Luke 10:26', 'He lets the lawyer answer his own question from Scripture.'],
        ['But who do you say that I am?', 'Matthew 16:15', 'Every conversation finally lands here.']
      ],
      groupsTitle: 'The questions, by group',
      seeAlso: 'See also',
      metaDesc: 'Apologetics and evangelism: the hard questions Christians get asked, answered with better questions. Spanish and English.',
      doorsTitle: 'More tools',
      pathsTitle: 'Paths', pathsLede: 'Questions in a thought-out order. For a youth group, a study, or coffee with a friend.', stepsN: function (n) { return n + (n === 1 ? ' question' : ' questions'); }, askFirst: 'Ask first', landsOn: 'Land on', talk: 'Talk it over', addPath: 'Add all to the list', pathAdded: 'Path added to the print list', startPath: 'Start', step: 'Step', ofPath: 'of the path', pathIn: 'Path', nextStep: 'Next', prevStep: 'Previous',
      doors: { paths: 'Questions in order, for a group or to read with a friend.', by: 'What Aquinas, Lewis, Augustine and others answered, question by question.', books: 'The books, and the exact passage to keep reading.', method: 'How to reason through each question, step by step, and the eight moves.', args: 'The great arguments drawn out: premises, objections and replies.', thinkers: 'From Augustine to Craig: who said what, and when to use it.', witnesses: 'What critics such as Dawkins, Nagel and Darwin have admitted.', practice: 'Flashcards and a game to train your first questions.' },
      askFirst: 'Ask first', assume: 'Assumptions they may be making', map: 'Conversation map', answers: 'Answers',
      defuse: 'Lower the temperature', facts: 'Facts & sources', refs: 'Scripture', witnessesH: 'Witnesses', thinkersH: 'Thinkers', argsH: 'Arguments',
      who: { them: 'They', you: 'You', land: 'Landing', fork: 'Depending on the answer' },
      kind: { premise: 'Premise', conclusion: 'Conclusion', objection: 'Objection', reply: 'Reply', fact: 'Fact' },
      edge: { and: 'and', therefore: 'therefore', so: 'so', objection: 'objection', reply: 'reply', heated: 'if tense' },
      g: { play: 'Play', pause: 'Pause', step: 'Step', all: 'Show all', zoomIn: 'Zoom in', zoomOut: 'Zoom out', fit: 'Fit', hint: 'Play reveals it step by step. Hover a box to follow its path. When zoomed, drag to move.' },
      print: 'Print', pocket: 'Pocket card', poster: 'Print poster', copyLink: 'Copy link', inList: 'In the list', addList: 'Add to list',
      copied: 'Link copied', added: 'Added to print list', removed: 'Removed from print list',
      prev: 'Previous', next: 'Next', exact: 'Exact quote', paraphrase: 'Paraphrase: check the source', why: 'Why it matters', source: 'Source', openSource: 'Find the source',
      related: 'Related questions', useIt: 'Use it when', books: 'Books', mapsBy: 'Maps',
      methodTitle: 'The method', methodLede: 'Every entry follows the same path. You do not need to win: you need to put a stone in their shoe, one good question they keep thinking about.',
      steps: [['Listen', 'They make a claim. Do not rush.'], ['Clarify', '"What do you mean by that?"'], ['Ask for reasons', '"How did you come to that conclusion?"'], ['Surface assumptions', 'What must they believe, knowingly or not, for it to work?'], ['Make a move', 'Self-refuting, roof, mirror, facts or borrowed ground.'], ['Land', 'One sentence of truth. And, if the door opens, Christ.']],
      bridgeStep: ['Bridge', '"Do you consider yourself a tolerant person?" Shared ground first.'],
      movesTitle: 'The eight moves', usedIn: function (n) { return n === 1 ? 'Used in 1 question' : 'Used in ' + n + ' questions'; },
      argsTitle: 'Arguments', argsLede: 'The classic arguments, drawn as blueprints: premises down the middle, objections and replies to the right.',
      thinkersTitle: 'Thinkers', thinkersLede: 'This tool is not one author\'s. These are the thinkers it draws on, and when to reach for each.',
      witnessesTitle: 'Witnesses', witnessesLede: 'What some critics of faith have said or admitted. Use it with respect: the aim is not to embarrass anyone but to show the question is less simple than it seems.',
      practiceTitle: 'Practice', practiceLede: 'Train before the real conversation.', cards: 'Flashcards', quiz: 'Pick the move',
      showHow: 'Show how to respond', nextCard: 'Another card', firstQ: 'Your first question', landing: 'Where you want to land', openFull: 'Open the full question',
      quizAsk: 'Which move fits this objection best?', right: 'Good! ', wrong: 'Not the best here. ', score: function (a, b) { return 'Score: ' + a + ' of ' + b; }, nextQuiz: 'Next objection',
      inThisQ: 'This question uses:', notFound: 'This page does not exist.', backHome: 'Back to home',
      pfoot: 'The Right Question', yes: 'Yes', no: 'No'
    }
  };

  /* ---------- State ---------- */
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) { /* storage unavailable */ } }
  };
  var params = new URLSearchParams(location.search);
  var S = {
    lang: params.get('lang') || store.get('trq-lang') || 'es',
    q: '', move: 'all', heat: 0, by: 'all', open: new Set(),
    list: new Set(safeJSON(store.get('trq-list'), [])),
    quiz: { right: 0, total: 0 }
  };
  if (!T[S.lang]) S.lang = 'es';
  function safeJSON(s, d) { try { return JSON.parse(s) || d; } catch (e) { return d; } }

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var QS = QA.questions, byId = {}, order = [];
  QA.groups.forEach(function (g) { QS.filter(function (q) { return q.g === g.id; }).forEach(function (q) { order.push(q); }); });
  order.forEach(function (q) { byId[q.id] = q; });
  var thinkerById = {}, argById = {}, moveById = {};
  QA.thinkers.forEach(function (x) { thinkerById[x.id] = x; });
  QA.args.forEach(function (x) { argById[x.id] = x; });
  QA.moves.forEach(function (x) { moveById[x.id] = x; });
  QA.finish();
  var authorById = {}, bookById = {};
  QA.thinkers.concat(QA.authors).forEach(function (x) { authorById[x.id] = x; });
  (QA.books || []).forEach(function (b) { bookById[b.id] = b; });
  /* all answers of a question, own first: { label, text, by, book, loc, exact, voice } */
  function answerList(q) {
    var d = q[S.lang], own = d.answers.map(function (a) { return { label: a[0], text: a[1], by: q.by || QA.defaultBy }; });
    var seen = {};
    return own.concat((q.voices || []).map(function (v) {
      var n = aName(v.by); seen[v.by] = (seen[v.by] || 0) + 1;
      return { label: seen[v.by] > 1 ? n + ' ' + seen[v.by] : n, text: v[S.lang], by: v.by, book: v.book, loc: v.loc, exact: v.exact, ctx: v.ctx ? v.ctx[S.lang] : '', voice: true };
    }));
  }
  /* related questions: q.see plus every question that points here, deduplicated */
  function seeAlso(q) {
    var ids = [], seen = {};
    (q.see || []).concat(QS.filter(function (o) { return (o.see || []).indexOf(q.id) >= 0; }).map(function (o) { return o.id; })).forEach(function (i) {
      if (i !== q.id && !seen[i]) { seen[i] = true; ids.push(i); }
    });
    return ids.length ? '<h2 class="sh">' + esc(t('seeAlso')) + '</h2><ul class="xlinks see">' + ids.map(function (i) { return '<li>' + qLink(byId[i]) + '</li>'; }).join('') + '</ul>' : '';
  }
  function authorsOf(q) { var a = [q.by || QA.defaultBy]; (q.voices || []).forEach(function (v) { if (a.indexOf(v.by) < 0) a.push(v.by); }); return a; }

  /* reverse links: question → witnesses / thinkers / arguments */
  var rev = { w: {}, t: {}, a: {} };
  function addRev(map, qid, item) { (map[qid] = map[qid] || []).push(item); }
  QA.witnesses.forEach(function (w) { (w.qs || []).forEach(function (q) { addRev(rev.w, q, w); }); });
  QA.thinkers.forEach(function (x) { (x.qs || []).forEach(function (q) { addRev(rev.t, q, x); }); });
  QA.args.forEach(function (x) { (x.qs || []).forEach(function (q) { addRev(rev.a, q, x); }); });

  /* ---------- Helpers ---------- */
  function t(k) { return T[S.lang][k]; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function md(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\*(.+?)\*/g, '<em>$1</em>'); }
  function norm(s) { return String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); }
  function L(o) { return o[S.lang]; }
  function aName(id) { var x = authorById[id]; return x ? (x[S.lang] && x[S.lang].name) || x.name : id; }
  function bookAuthor(b) { return b.by ? aName(b.by) : b.author; }
  var ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
  function locFmt(loc) {
    if (loc == null || loc === '') return '';
    if (typeof loc === 'number') return t('ch') + ' ' + loc;
    if (Array.isArray(loc)) return t('bk') + ' ' + ROMAN[loc[0]] + ', ' + t('ch') + ' ' + loc[1];
    return typeof loc === 'object' ? loc[S.lang] : loc;
  }
  function bookCite(id, loc) { var b = bookById[id]; if (!b) return ''; var l = locFmt(loc); return '<span><a class="bk" href="#/books/' + b.id + '"><cite>' + esc(b[S.lang]) + '</cite></a>' + (l ? ', ' + esc(l) : '') + '</span>'; }
  function qt(s) { return S.lang === 'es' ? '«' + s + '»' : '\u201c' + s + '\u201d'; }
  function plain(s) { return String(s).replace(/\*\*?(.+?)\*\*?/g, '$1'); }
  function gName(id) { var g = QA.groups.filter(function (x) { return x.id === id; })[0]; return g ? g[S.lang] : id; }
  function mvName(id) { return moveById[id][S.lang][0]; }
  function refUrl(ref) {
    var m = ref.match(/^(?:Qur'an|Corán)\s+(\d+):([\d\-]+)/);
    if (m) return 'https://quran.com/' + m[1] + '/' + m[2];
    return 'https://www.biblegateway.com/passage/?search=' + encodeURIComponent(ref) + '&version=' + (S.lang === 'es' ? 'RVR1960' : 'ESV');
  }
  function heat(h) { return '<span class="heat" title="' + esc(t('heat')[h]) + '" aria-label="' + esc(t('temperature') + ': ' + t('heat')[h]) + '">' + [1, 2, 3].map(function (i) { return '<i class="' + (i <= h ? 'on' : '') + '"></i>'; }).join('') + '</span>'; }
  function qLink(q) { return '<a href="#/q/' + q.id + '">' + md(L(q).q) + '</a>'; }
  function toast(msg) { var el = $('#toast'); el.textContent = msg; el.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(function () { el.classList.remove('show'); }, 1700); }
  function saveList() { store.set('trq-list', JSON.stringify(Array.from(S.list))); $('#listCount').textContent = S.list.size; $('#printListBtn').disabled = !S.list.size; }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }

  /* ---------- Graph specs ---------- */
  function flowSpec(flow) {
    var W = t('who'), nodes = [], edges = [], prev = [], r = 0;
    flow.forEach(function (n, i) {
      var cur = [];
      if (n[0] === 'fork') n[1].forEach(function (txt, j) { var id = 'n' + i + '_' + j; nodes.push({ id: id, k: 'fork', head: W.fork, text: txt, r: r, c: j - 0.5 }); cur.push(id); });
      else { nodes.push({ id: 'n' + i, k: n[0], head: W[n[0]], text: n[1], r: r, c: 0 }); cur.push('n' + i); }
      prev.forEach(function (a) { cur.forEach(function (b) { edges.push({ from: a, to: b, k: 'main' }); }); });
      prev = cur; r++;
    });
    return { nodes: nodes, edges: edges };
  }
  function argSpec(a) {
    var K = t('kind'), E = t('edge'), count = {};
    var nodes = a.nodes.map(function (n) {
      count[n.k] = (count[n.k] || 0) + 1;
      var numbered = n.k === 'premise' || n.k === 'fact';
      return { id: n.id, k: n.k, head: K[n.k] + (numbered ? ' ' + count[n.k] : ''), text: n[S.lang], r: n.r, c: n.c };
    });
    var edges = a.edges.map(function (e) { return { from: e[0], to: e[1], k: e[2], label: E[e[2]] }; });
    return { nodes: nodes, edges: edges };
  }
  function methodSpec() {
    var st = t('steps'), nodes = st.map(function (s, i) { return { id: 's' + i, k: i === 5 ? 'land' : 'step', head: (i + 1) + '. ' + s[0], text: s[1], r: i, c: 0 }; });
    nodes.push({ id: 'b', k: 'bridge', head: t('bridgeStep')[0], text: t('bridgeStep')[1], r: 0, c: 1 });
    var edges = st.slice(1).map(function (s, i) { return { from: 's' + i, to: 's' + (i + 1), k: 'main' }; });
    edges.push({ from: 's0', to: 'b', k: 'objection', label: t('edge').heated }, { from: 'b', to: 's1', k: 'reply' });
    return { nodes: nodes, edges: edges };
  }
  var graphQueue = [];
  function graph(spec, opt) { var id = 'gq' + graphQueue.length; graphQueue.push({ id: id, spec: spec, opt: opt || {} }); return '<div class="graph" id="' + id + '"></div>'; }
  function mountGraphs() {
    graphQueue.forEach(function (g) {
      var host = document.getElementById(g.id); if (!host) return;
      var ctl = TRQGraph.render(host, g.spec, { t: t('g'), minW: g.opt.minW || 170, maxW: g.opt.maxW || 300, gapX: g.opt.gapX, label: g.opt.label });
      if (g.opt.autoplay) ctl.autoplay();
    });
    graphQueue = [];
  }

  /* ---------- Sidebar ---------- */
  var hay = {};
  function haystack(q) {
    var k = S.lang + q.id;
    if (!hay[k]) {
      var d = L(q);
      hay[k] = norm([d.q, d.q, d.clarify.join(' '), d.assume.join(' '), answerList(q).map(function (a) { return a.text + ' ' + aName(a.by); }).join(' '),
        (d.comebacks || []).map(function (c) { return c.join(' '); }).join(' '), d.defuse || '', (d.refs || []).join(' '),
        (q.read || []).map(function (r) { var b = bookById[r[0]]; return b ? b[S.lang] + ' ' + bookAuthor(b) : ''; }).join(' '), gName(q.g)].join(' '));
    }
    return hay[k];
  }
  function matches(q) {
    if (S.move !== 'all' && q.moves.indexOf(S.move) < 0) return false;
    if (S.heat && q.heat !== S.heat) return false;
    if (S.by !== 'all' && authorsOf(q).indexOf(S.by) < 0) return false;
    if (S.q) return hits(q, S.q);
    return true;
  }
  function hits(q, str) { var h = haystack(q); return norm(str).split(/\s+/).every(function (w) { return h.indexOf(w) >= 0; }); }
  /* ranked search: title matches first */
  function find(str) {
    var n = norm(str).trim(); if (!n) return [];
    var r = order.filter(function (q) { return hits(q, n); });
    return r.filter(function (q) { return norm(L(q).q).indexOf(n) >= 0; }).concat(r.filter(function (q) { return norm(L(q).q).indexOf(n) < 0; }));
  }
  function filtering() { return !!(S.q || S.move !== 'all' || S.heat || S.by !== 'all'); }
  function renderSide() {
    var N = t('nav'), cur = location.hash || '#/';
    var top = [['#/', N.home], ['#/method', N.method], ['#/args', N.args], ['#/thinkers', N.thinkers], ['#/by', N.by], ['#/witnesses', N.witnesses], ['#/sources', N.sources], ['#/books', N.books], ['#/paths', N.paths], ['#/practice', N.practice]];
    var html = top.map(function (x) { return '<a href="' + x[0] + '"' + (cur === x[0] || (x[0] !== '#/' && cur.indexOf(x[0] + '/') === 0) || (x[0] === '#/paths' && cur.indexOf('#/path/') === 0) ? ' aria-current="page"' : '') + '>' + esc(x[1]) + '</a>'; }).join('');
    var any = false, fil = filtering(), curQ = byId[(cur.match(/^#\/q\/(.+)$/) || [])[1]];
    QA.groups.forEach(function (g) {
      var qs = order.filter(function (q) { return q.g === g.id && matches(q); });
      if (!qs.length) return; any = true;
      var open = fil || S.open.has(g.id) || (curQ && curQ.g === g.id);
      html += '<details class="grp" data-g="' + g.id + '"' + (open ? ' open' : '') + '><summary class="grp-h"><span>' + esc(g[S.lang]) + '</span><span>' + qs.length + '</span></summary>' +
        qs.map(function (q) { return '<a class="qa" href="#/q/' + q.id + '"' + (cur === '#/q/' + q.id ? ' aria-current="page"' : '') + '>' + md(L(q).q) + '</a>'; }).join('') + '</details>';
    });
    if (!any) html += '<p class="empty">' + esc(t('noMatch')) + '</p>';
    $('#snav').innerHTML = html;
    $('#snav').setAttribute('aria-label', t('index'));
  }

  function renderChrome() {
    document.documentElement.lang = S.lang;
    var md0 = document.querySelector('meta[name="description"]'); if (md0) md0.content = t('metaDesc');
    $$('[data-i18n]').forEach(function (el) { var v = t(el.dataset.i18n); if (typeof v === 'string') el.textContent = v; });
    $$('[data-i18n-aria]').forEach(function (el) { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
    $$('.lang button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lang === S.lang)); });
    $('#search').placeholder = t('search'); $('#search').setAttribute('aria-label', t('search'));
    $('#moveFilter').innerHTML = '<option value="all">' + esc(t('allMoves')) + '</option>' + QA.moves.map(function (m) { return '<option value="' + m.id + '">' + esc(m[S.lang][0]) + '</option>'; }).join('');
    $('#moveFilter').value = S.move;
    $('#heatFilter').innerHTML = '<option value="0">' + esc(t('anyHeat')) + '</option>' + [1, 2, 3].map(function (h) { return '<option value="' + h + '">' + esc(t('heat')[h]) + '</option>'; }).join('');
    $('#heatFilter').value = String(S.heat);
    var used = {}; QS.forEach(function (q) { authorsOf(q).forEach(function (a) { used[a] = (used[a] || 0) + 1; }); });
    $('#byFilter').innerHTML = '<option value="all">' + esc(t('anyAuthor')) + '</option>' + Object.keys(used).sort(function (a, b) { return used[b] - used[a]; }).map(function (a) { return '<option value="' + a + '">' + esc(aName(a)) + ' (' + used[a] + ')</option>'; }).join('');
    $('#byFilter').value = S.by;
    saveList();
  }

  /* ---------- Views ---------- */
  function viewHome() {
    var J = t('jesusCount'), demo = byId['no-absolute-truth'];
    var gCount = {}; QS.forEach(function (q) { gCount[q.g] = (gCount[q.g] || 0) + 1; });
    var max = Math.max.apply(null, QA.groups.map(function (g) { return gCount[g.id] || 0; }));
    var N = t('nav'), D = t('doors');
    document.title = t('title');
    return '<div class="hero"><div><h1>' + esc(t('heroTitle')) + '</h1><p class="lede">' + esc(t('heroLede')) + '</p>' +
      '<div class="qf"><label for="qf">' + esc(t('quickFind')) + '</label><input type="search" id="qf" autocomplete="off" placeholder="' + esc(t('quickPh')) + '"><ol id="qfr" class="qfr"></ol></div>' +
      '<p class="jesus-count">' + esc(J[0]) + '<strong>307</strong>' + esc(J[1]) + '<strong>183</strong>' + esc(J[2]) + '<strong>3</strong>' + esc(J[3]) + '<small>' + esc(t('jesusSrc')) + '</small></p></div>' +
      '<div>' + graph(flowSpec(L(demo).flow), { autoplay: true, maxW: 280, label: L(demo).q }) + '<p class="demo-cap">' + esc(t('demoCap')) + ' <a href="#/q/' + demo.id + '">' + md(L(demo).q) + '</a></p></div></div>' +
      '<section class="home-sec"><h2>' + esc(t('jesusTitle')) + '</h2><ul class="jq-list">' + t('jesus').map(function (j) {
        return '<li><q>' + esc(j[0]) + '</q><p>' + esc(j[2]) + '</p><a href="' + refUrl(j[1]) + '" target="_blank" rel="noopener">' + esc(j[1]) + '</a></li>';
      }).join('') + '</ul></section>' +
      '<section class="home-sec"><h2>' + esc(t('groupsTitle')) + '</h2><div class="gindex">' + QA.groups.map(function (g) {
        var first = order.filter(function (q) { return q.g === g.id; })[0];
        return '<a href="#/q/' + first.id + '"><span>' + esc(g[S.lang]) + '</span><span class="bar"><i style="width:' + ((gCount[g.id] || 0) / max * 100).toFixed(0) + '%"></i></span><span class="n">' + (gCount[g.id] || 0) + '</span></a>';
      }).join('') + '</div></section>' +
      '<section class="home-sec"><h2>' + esc(t('doorsTitle')) + '</h2><div class="doors">' + ['paths', 'by', 'books', 'method', 'args', 'thinkers', 'witnesses', 'practice'].map(function (k) {
        return '<a href="#/' + k + '"><b>' + esc(N[k]) + '</b><span>' + esc(D[k]) + '</span></a>';
      }).join('') + '</div></section>';
  }

  function witnessFig(w) {
    var d = L(w);
    return '<figure class="witness"><blockquote>' + (w.exact ? qt(esc(d.text)) : esc(d.text)) + '</blockquote><figcaption>' + esc(w.who) + (w.exact ? '' : ' <span class="badge">' + esc(t('paraphrase')) + '</span>') +
      ' <a href="#/witnesses/' + w.id + '">' + esc(t('source')) + '</a></figcaption></figure>';
  }

  function viewQuestion(id) {
    var q = byId[id]; if (!q) return viewNotFound();
    var d = L(q), i = order.indexOf(q), prev = order[i - 1], next = order[i + 1];
    document.title = d.q.replace(/\*/g, '') + ' · ' + t('title');
    var pid = null; try { pid = sessionStorage.getItem('trq-path'); } catch (e) { /* private mode */ }
    var ps = pid ? (QA.paths || []).filter(function (x) { return x.id === pid; })[0] : null;
    var pIdx = ps ? ps.steps.map(function (s) { return s[0]; }).indexOf(id) : -1;
    var pathStrip = ps && pIdx >= 0
      ? '<nav class="pathstrip" aria-label="' + esc(t('pathIn')) + '">' + esc(t('pathIn')) + ': <a href="#/path/' + ps.id + '">' + esc(ps[S.lang].name) + '</a> · ' + esc(t('step')) + ' ' + (pIdx + 1) + ' ' + esc(t('ofPath')) + ' ' + ps.steps.length +
        (pIdx > 0 ? ' · <a href="#/q/' + ps.steps[pIdx - 1][0] + '">← ' + esc(t('prevStep')) + '</a>' : '') +
        (pIdx < ps.steps.length - 1 ? ' · <a href="#/q/' + ps.steps[pIdx + 1][0] + '">' + esc(t('nextStep')) + ' →</a>' : '') + '</nav>'
      : '';
    var inList = S.list.has(id);
    var all = answerList(q), sel = 0;
    all.forEach(function (a, k) { if (S.by !== 'all' && a.by === S.by && !sel && a.voice) sel = k; });
    var tabs = all.length > 1 ? '<div class="tabs" role="tablist">' + all.map(function (a, k) {
      return '<button type="button" role="tab" id="t' + k + '" aria-controls="p' + k + '" aria-selected="' + (k === sel) + '" tabindex="' + (k === sel ? 0 : -1) + '"' + (a.voice ? ' class="voice"' : '') + '>' + esc(a.label) + '</button>';
    }).join('') + '</div>' : '';
    var panels = all.map(function (a, k) {
      var body = a.voice && a.exact ? '<blockquote class="vq">' + qt(md(a.text)) + '</blockquote>' : a.text.split('\n\n').map(function (p) { return '<p>' + md(p) + '</p>'; }).join('');
      var src = a.book ? bookCite(a.book, a.loc) : (a.loc ? '<span>' + esc(locFmt(a.loc)) + '</span>' : '');
      var badge = a.voice ? ' <span class="badge' + (a.exact ? ' exact' : '') + '">' + esc(a.exact ? t('exact') : t('paraphrase')) + '</span>' : '';
      return '<div class="panel" role="tabpanel" id="p' + k + '" aria-labelledby="t' + k + '"' + (k === sel ? '' : ' hidden') + '><h4>' + esc(a.label) + '</h4>' + (a.ctx ? '<p class="vctx">' + md(a.ctx) + '</p>' : '') + body +
        '<p class="byline"><span>— <a href="#/by/' + a.by + '">' + esc(aName(a.by)) + '</a>' + (src ? ',' : '') + '</span>' + src + badge +
        ' <button type="button" class="tb copy" data-act="copy" data-k="' + k + '">' + esc(t('copy')) + '</button></p></div>';
    }).join('');
    var cbs = (d.comebacks || []).length ? '<h2 class="sh">' + esc(t('comebacks')) + '</h2><div class="cbs">' + d.comebacks.map(function (c) {
      return '<div class="cb"><p class="they"><b>' + esc(t('theySay')) + ':</b> ' + qt(md(c[0])) + '</p><p class="you"><b>' + esc(t('youSay')) + ':</b> ' + md(c[1]) + '</p></div>';
    }).join('') + '</div>' : '';
    var ws = rev.w[id] || [], th = rev.t[id] || [], ar = rev.a[id] || [];
    var margin = '';
    if (ws.length) margin += '<h2 class="sh">' + esc(t('witnessesH')) + '</h2>' + ws.map(witnessFig).join('');
    if (ar.length) margin += '<h2 class="sh">' + esc(t('argsH')) + '</h2><ul class="xlinks">' + ar.map(function (a) { return '<li><a href="#/arg/' + a.id + '">' + esc(L(a).name) + '</a></li>'; }).join('') + '</ul>';
    if (th.length) margin += '<h2 class="sh">' + esc(t('thinkersH')) + '</h2><ul class="xlinks">' + th.map(function (x) { return '<li><a href="#/thinkers/' + x.id + '">' + esc(aName(x.id)) + '</a><small>' + esc(L(x).role) + '</small></li>'; }).join('') + '</ul>';
    if (d.facts && d.facts.length) margin += '<h2 class="sh">' + esc(t('facts')) + '</h2><ul class="facts">' + d.facts.map(function (f) { return '<li>' + md(f[0]) + '<small>' + esc(f[1]) + '</small></li>'; }).join('') + '</ul>';
    if (q.read && q.read.length) margin += '<h2 class="sh">' + esc(t('read')) + '</h2><ul class="reads">' + q.read.map(function (r) {
      var b = bookById[r[0]], note = S.lang === 'es' ? r[3] : r[2];
      return '<li>' + bookCite(r[0], r[1]) + '<small>' + esc(bookAuthor(b)) + (note ? '. ' + esc(note) : '') + '</small></li>';
    }).join('') + '</ul>';
    if (d.refs && d.refs.length) margin += '<h2 class="sh">' + esc(t('refs')) + '</h2><div class="refs">' + d.refs.filter(function (r, i) { return d.refs.indexOf(r) === i; }).map(function (r) { return '<a href="' + refUrl(r) + '" target="_blank" rel="noopener">' + esc(r) + '</a>'; }).join('') + '</div>';

    return '<article class="page">' +
      '<div class="crumb"><a href="#/q/' + order.filter(function (x) { return x.g === q.g; })[0].id + '">' + esc(gName(q.g)) + '</a>' + heat(q.heat) +
      '<span class="moves">' + q.moves.map(function (m) { return '<a class="mv" href="#/method/' + m + '" title="' + esc(moveById[m][S.lang][1]) + '">' + esc(mvName(m)) + '</a>'; }).join('') + '</span></div>' +
      '<h1 class="qtitle">' + md(d.q) + '</h1>' + pathStrip +
      '<p class="who-ans">' + esc(t('answeredBy')) + ': ' + authorsOf(q).map(function (a) { return '<a href="#/by/' + a + '">' + esc(aName(a)) + '</a>'; }).join(', ') + '</p>' +
      '<div class="actions"><button type="button" class="tb" data-act="print">' + esc(t('print')) + '</button>' +
      '<button type="button" class="tb" data-act="pocket">' + esc(t('pocket')) + '</button>' +
      '<button type="button" class="tb" data-act="link">' + esc(t('copyLink')) + '</button>' +
      '<button type="button" class="tb" data-act="list" aria-pressed="' + inList + '">' + esc(inList ? t('inList') : t('addList')) + '</button></div>' +
      '<div class="cols"><div>' +
      '<h2 class="sh">' + esc(t('askFirst')) + '</h2><ul class="asks">' + d.clarify.map(function (c) { return '<li>' + md(c) + '</li>'; }).join('') + '</ul>' +
      '<h2 class="sh">' + esc(t('assume')) + '</h2><ul class="assume">' + d.assume.map(function (c) { return '<li>' + md(c) + '</li>'; }).join('') + '</ul>' +
      '<h2 class="sh">' + esc(t('map')) + '</h2>' + graph(flowSpec(d.flow), { autoplay: true, label: t('map') }) +
      '<h2 class="sh">' + esc(t('answers')) + '</h2><div class="answer">' + tabs + panels + '</div>' +
      (d.defuse ? '<div class="calm"><b>' + esc(t('defuse')) + '.</b> ' + md(d.defuse) + '</div>' : '') + cbs + seeAlso(q) +
      '</div><aside class="margin">' + margin + '</aside></div>' +
      '<nav class="pager">' + (prev ? '<a href="#/q/' + prev.id + '"><small>' + esc(t('prev')) + '</small>' + md(L(prev).q) + '</a>' : '<span></span>') +
      (next ? '<a href="#/q/' + next.id + '"><small>' + esc(t('next')) + '</small>' + md(L(next).q) + '</a>' : '') + '</nav></article>';
  }

  function viewMethod(focus) {
    document.title = t('methodTitle') + ' · ' + t('title');
    var count = {}; QS.forEach(function (q) { q.moves.forEach(function (m) { count[m] = (count[m] || 0) + 1; }); });
    return '<div class="lib"><h1>' + esc(t('methodTitle')) + '</h1><p class="lede">' + esc(t('methodLede')) + '</p>' +
      graph(methodSpec(), { maxW: 320, gapX: 96, label: t('methodTitle') }) +
      '<h2 class="sh" style="font-size:1.5rem;margin-top:48px">' + esc(t('movesTitle')) + '</h2>' +
      QA.moves.map(function (m) {
        var qs = order.filter(function (q) { return q.moves.indexOf(m.id) >= 0; });
        return '<section class="item" id="item-' + m.id + '"><h2>' + esc(m[S.lang][0]) + '</h2><div class="meta">' + esc(t('usedIn')(qs.length)) + '</div><p>' + esc(m[S.lang][1]) + '</p>' +
          '<details' + (focus === m.id ? ' open' : '') + '><summary>' + esc(t('related')) + '</summary><ul class="xlinks">' + qs.map(function (q) { return '<li>' + qLink(q) + '</li>'; }).join('') + '</ul></details></section>';
      }).join('') + '</div>';
  }

  function viewArgs() {
    document.title = t('argsTitle') + ' · ' + t('title');
    return '<div class="lib"><h1>' + esc(t('argsTitle')) + '</h1><p class="lede">' + esc(t('argsLede')) + '</p>' +
      QA.args.map(function (a) {
        var th = thinkerById[a.thinker];
        return '<section class="item"><h2><a href="#/arg/' + a.id + '">' + esc(L(a).name) + '</a></h2><div class="meta">' + (th ? '<a href="#/thinkers/' + th.id + '">' + esc(aName(th.id)) + '</a>' : '') + '</div><p class="arg-sum">' + esc(L(a).sum) + '</p></section>';
      }).join('') + '</div>';
  }

  function viewArg(id) {
    var a = argById[id]; if (!a) return viewNotFound();
    var th = thinkerById[a.thinker];
    document.title = L(a).name + ' · ' + t('title');
    return '<article class="page"><div class="crumb"><a href="#/args">' + esc(t('nav').args) + '</a>' + (th ? '<a href="#/thinkers/' + th.id + '">' + esc(aName(th.id)) + '</a>' : '') + '</div>' +
      '<h1 class="qtitle">' + esc(L(a).name) + '</h1><p class="arg-sum">' + esc(L(a).sum) + '</p>' +
      '<div class="actions"><button type="button" class="tb" data-act="poster">' + esc(t('poster')) + '</button></div>' +
      graph(argSpec(a), { maxW: 340, gapX: 84, autoplay: true, label: L(a).name }) +
      '<h2 class="sh">' + esc(t('related')) + '</h2><ul class="xlinks">' + (a.qs || []).filter(function (q) { return byId[q]; }).map(function (q) { return '<li>' + qLink(byId[q]) + '</li>'; }).join('') + '</ul></article>';
  }

  function viewThinkers() {
    document.title = t('thinkersTitle') + ' · ' + t('title');
    return '<div class="lib"><h1>' + esc(t('thinkersTitle')) + '</h1><p class="lede">' + esc(t('thinkersLede')) + '</p>' +
      QA.thinkers.map(function (x) {
        var d = L(x);
        var bks = QA.books.filter(function (b) { return b.by === x.id; }), nv = order.filter(function (q) { return authorsOf(q).indexOf(x.id) >= 0; }).length;
        return '<section class="item" id="item-' + x.id + '"><h2>' + esc(aName(x.id)) + '</h2><div class="meta"><span>' + esc(x.years) + '</span><span>' + esc(d.role) + '</span>' +
          (nv ? '<a href="#/by/' + x.id + '">' + esc(t('seeAnswers')) + ' (' + nv + ')</a>' : '') + '</div>' +
          '<p>' + esc(d.idea) + '</p>' + (d.note ? '<p class="note"><b>' + esc(t('note')) + ':</b> ' + esc(d.note) + '</p>' : '') +
          (x.quote ? '<blockquote>' + qt(esc(x.quote[S.lang])) + '<cite>' + esc(x.quote.src) + '</cite></blockquote>' : '') +
          '<p class="use"><b>' + esc(t('useIt')) + ':</b> ' + esc(d.use) + '</p>' +
          '<div class="chips"><span>' + esc(t('books')) + '</span>' + (bks.length ? bks.map(function (b) { return '<a href="#/books/' + b.id + '"><cite>' + esc(b[S.lang]) + '</cite> (' + b.year + ')</a>'; }) : x.books.map(function (b) { return '<i>' + esc(b) + '</i>'; })).join('') + '</div>' +
          (x.args.length ? '<div class="chips"><span>' + esc(t('mapsBy')) + '</span>' + x.args.map(function (a) { return '<a href="#/arg/' + a + '">' + esc(L(argById[a]).name) + '</a>'; }).join('') + '</div>' : '') +
          (x.qs.length ? '<div class="chips"><span>' + esc(t('related')) + '</span>' + x.qs.filter(function (q) { return byId[q]; }).map(function (q) { return qLink(byId[q]); }).join('') + '</div>' : '') +
          '</section>';
      }).join('') + '</div>';
  }

  function viewWitnesses() {
    document.title = t('witnessesTitle') + ' · ' + t('title');
    return '<div class="lib"><h1>' + esc(t('witnessesTitle')) + '</h1><p class="lede">' + esc(t('witnessesLede')) + '</p>' +
      QA.witnesses.map(function (w) {
        var d = L(w);
        return '<section class="item" id="item-' + w.id + '"><h2>' + esc(w.who) + '</h2><div class="meta"><span>' + esc(d.role) + '</span><span class="badge' + (w.exact ? ' exact' : '') + '">' + esc(w.exact ? t('exact') : t('paraphrase')) + '</span></div>' +
          '<p class="wq">' + (w.exact ? qt(esc(d.text)) : esc(d.text)) + '</p>' +
          '<p class="use"><b>' + esc(t('why')) + ':</b> ' + esc(d.point) + '</p>' +
          '<div class="chips"><span>' + esc(t('source')) + '</span><i>' + esc(w.src) + '</i>' + (w.link ? '<a href="' + esc(w.link) + '" target="_blank" rel="noopener">' + esc(t('openSource')) + '</a>' : '') + '</div>' +
          '<div class="chips"><span>' + esc(t('related')) + '</span>' + w.qs.filter(function (q) { return byId[q]; }).map(function (q) { return qLink(byId[q]); }).join('') + '</div></section>';
      }).join('') + '</div>';
  }

  function viewSources() {
    document.title = t('sourcesTitle') + ' · ' + t('title');
    var items = [];
    QA.witnesses.forEach(function (w) { if (w.exact && w[S.lang]) items.push({ who: w.who, text: w[S.lang].text, src: '<i>' + esc(w.src) + '</i>' }); });
    QS.forEach(function (q) { (q.voices || []).forEach(function (v) { if (v.exact && v[S.lang]) items.push({ who: aName(v.by), text: v[S.lang], src: v.book ? bookCite(v.book, v.loc) : '<i>' + esc(locFmt(v.loc)) + '</i>' }); }); });
    QA.thinkers.forEach(function (x) { if (x.quote) items.push({ who: aName(x.id), text: x.quote[S.lang], src: '<i>' + esc(x.quote.src) + '</i>' }); });
    return '<div class="lib"><h1>' + esc(t('sourcesTitle')) + '</h1><p class="lede">' + esc(t('sourcesLede')) + '</p>' +
      '<h2>' + esc(t('sourcesPolicyH')) + '</h2><p>' + esc(t('sourcesPolicy')) + '</p>' +
      '<h2>' + esc(t('sourcesExactH')) + '</h2>' +
      items.map(function (i) {
        return '<section class="item"><p class="wq">' + qt(esc(i.text)) + '</p><p class="byline">— ' + esc(i.who) + ' <span class="badge exact">' + esc(t('exact')) + '</span> · ' + i.src + '</p></section>';
      }).join('') + '</div>';
  }

  function viewBy(id) {
    if (!id) {
      document.title = t('byTitle') + ' · ' + t('title');
      var cnt = {}; QS.forEach(function (q) { authorsOf(q).forEach(function (a) { cnt[a] = (cnt[a] || 0) + (a === (q.by || QA.defaultBy) ? q[S.lang].answers.length : 0) + (q.voices || []).filter(function (v) { return v.by === a; }).length; }); });
      return '<div class="lib"><h1>' + esc(t('byTitle')) + '</h1><p class="lede">' + esc(t('byLede')) + '</p><div class="gindex authors">' +
        Object.keys(cnt).sort(function (a, b) { return cnt[b] - cnt[a]; }).map(function (a) {
          var x = authorById[a];
          return '<a href="#/by/' + a + '"><span>' + esc(aName(a)) + '<small>' + esc(x && x[S.lang] ? x[S.lang].role : '') + '</small></span><span class="n">' + esc(t('answersN')(cnt[a])) + '</span></a>';
        }).join('') + '</div></div>';
    }
    var x = authorById[id]; if (!x) return viewNotFound();
    document.title = aName(id) + ' · ' + t('title');
    var qs = order.filter(function (q) { return authorsOf(q).indexOf(id) >= 0; });
    return '<div class="lib"><div class="crumb"><a href="#/by">' + esc(t('byTitle')) + '</a>' + (QA.thinkers.indexOf(x) >= 0 ? '<a href="#/thinkers/' + id + '">' + esc(t('nav').thinkers) + '</a>' : '') + '</div>' +
      '<h1>' + esc(aName(id)) + '</h1><p class="lede">' + esc(x[S.lang] ? x[S.lang].role : '') + ' · ' + esc(t('answersN')(qs.length)) + '</p>' +
      qs.map(function (q) {
        return '<section class="item"><h2>' + qLink(q) + '</h2>' + answerList(q).filter(function (a) { return a.by === id; }).map(function (a) {
          var body = a.voice && a.exact ? '<blockquote class="vq">' + qt(md(a.text)) + '</blockquote>' : a.text.split('\n\n').map(function (p) { return '<p>' + md(p) + '</p>'; }).join('');
          return (a.voice ? '' : '<h3 class="sh">' + esc(a.label) + '</h3>') + (a.ctx ? '<p class="vctx">' + md(a.ctx) + '</p>' : '') + body + (a.book || a.loc ? '<p class="byline">' + (a.book ? bookCite(a.book, a.loc) : '<span>' + esc(locFmt(a.loc)) + '</span>') + (a.voice ? ' <span class="badge' + (a.exact ? ' exact' : '') + '">' + esc(a.exact ? t('exact') : t('paraphrase')) + '</span>' : '') + '</p>' : '');
        }).join('') + '</section>';
      }).join('') + '</div>';
  }

  function viewBooks() {
    document.title = t('booksTitle') + ' · ' + t('title');
    var uses = {}, seen = {};
    function use(b, q, loc, note) { var k = b + q.id + locFmt(loc); if (seen[k]) return; seen[k] = 1; (uses[b] = uses[b] || []).push([q, loc, note]); }
    order.forEach(function (q) {
      (q.read || []).forEach(function (r) { use(r[0], q, r[1], S.lang === 'es' ? r[3] : r[2]); });
      (q.voices || []).forEach(function (v) { if (v.book) use(v.book, q, v.loc, ''); });
    });
    var key = function (b) { return norm(b[S.lang]).replace(/^[^a-z0-9]+/, ''); };
    var list = QA.books.filter(function (b) { return uses[b.id]; }).sort(function (a, b) { return key(a).localeCompare(key(b)); });
    return '<div class="lib"><h1>' + esc(t('booksTitle')) + '</h1><p class="lede">' + esc(t('booksLede')) + '</p>' +
      list.map(function (b) {
        return '<section class="item" id="item-' + b.id + '"><h2><cite>' + esc(b[S.lang]) + '</cite></h2><div class="meta"><span>' + (b.by ? '<a href="#/thinkers/' + b.by + '">' + esc(bookAuthor(b)) + '</a>' : esc(b.author)) + '</span><span>' + esc(b.year) + '</span></div>' +
          '<ul class="xlinks">' + uses[b.id].map(function (u) { var l = locFmt(u[1]); return '<li>' + (l ? '<b>' + esc(l) + '</b> · ' : '') + qLink(u[0]) + (u[2] ? '<small>' + esc(u[2]) + '</small>' : '') + '</li>'; }).join('') + '</ul></section>';
      }).join('') + '</div>';
  }

  function viewPaths() {
    document.title = t('pathsTitle') + ' · ' + t('title');
    return '<div class="lib"><h1>' + esc(t('pathsTitle')) + '</h1><p class="lede">' + esc(t('pathsLede')) + '</p><div class="doors paths">' +
      (QA.paths || []).map(function (p) {
        return '<a href="#/path/' + p.id + '"><b>' + esc(p[S.lang].name) + '</b><span>' + esc(p[S.lang].sum) + '</span><small>' + esc(t('stepsN')(p.steps.length)) + '</small></a>';
      }).join('') + '</div></div>';
  }
  function viewPath(id) {
    var p = (QA.paths || []).filter(function (x) { return x.id === id; })[0]; if (!p) return viewNotFound();
    var P = p[S.lang]; document.title = P.name + ' · ' + t('title');
    try { sessionStorage.setItem('trq-path', p.id); } catch (e) { /* private mode */ }
    return '<div class="lib path"><div class="crumb"><a href="#/paths">' + esc(t('pathsTitle')) + '</a></div><h1>' + esc(P.name) + '</h1><p class="lede">' + esc(P.sum) + '</p>' +
      '<div class="actions"><a class="tb" href="#/q/' + p.steps[0][0] + '">' + esc(t('startPath')) + '</a><button type="button" class="tb" data-act="print">' + esc(t('print')) + '</button><button type="button" class="tb" data-act="addpath" data-path="' + p.id + '">' + esc(t('addPath')) + '</button></div>' +
      '<ol class="steps">' + p.steps.map(function (s) {
        var q = byId[s[0]], d = L(q), land = d.flow.filter(function (n) { return n[0] === 'land'; }).pop(), prompt = S.lang === 'es' ? s[2] : s[1];
        return '<li><h2>' + qLink(q) + '</h2><dl>' +
          '<dt>' + esc(t('askFirst')) + '</dt><dd>' + qt(md(d.clarify[0])) + '</dd>' +
          (land ? '<dt>' + esc(t('landsOn')) + '</dt><dd>' + md(land[1]) + '</dd>' : '') +
          (prompt ? '<dt>' + esc(t('talk')) + '</dt><dd>' + md(prompt) + '</dd>' : '') + '</dl></li>';
      }).join('') + '</ol></div>';
  }

  function viewPractice(mode) {
    mode = mode === 'quiz' ? 'quiz' : 'cards';
    document.title = t('practiceTitle') + ' · ' + t('title');
    var head = '<div class="prac"><h1 class="qtitle" style="font-size:clamp(2rem,4.5vw,3rem)">' + esc(t('practiceTitle')) + '</h1><p class="lede">' + esc(t('practiceLede')) + '</p>' +
      '<div class="tabs" role="tablist"><button type="button" role="tab" data-href="#/practice/cards" aria-selected="' + (mode === 'cards') + '">' + esc(t('cards')) + '</button>' +
      '<button type="button" role="tab" data-href="#/practice/quiz" aria-selected="' + (mode === 'quiz') + '">' + esc(t('quiz')) + '</button></div><div id="pracBody"></div></div>';
    setTimeout(function () { mode === 'quiz' ? drawQuiz() : drawCard(); }, 0);
    return head;
  }
  function drawCard() {
    var q = pick(order), d = L(q), land = d.flow[d.flow.length - 1][1];
    $('#pracBody').innerHTML = '<div class="card"><div class="crumb">' + esc(gName(q.g)) + heat(q.heat) + '</div><h2 class="qtitle">' + md(d.q) + '</h2>' +
      '<div id="rev" hidden><h3 class="sh">' + esc(t('firstQ')) + '</h3><ul class="asks"><li>' + md(d.clarify[0]) + '</li></ul>' +
      '<h3 class="sh">' + esc(t('landing')) + '</h3><p>' + md(land) + '</p>' +
      (d.comebacks && d.comebacks.length ? '<h3 class="sh">' + esc(t('comebacks')) + '</h3><p class="they">' + qt(md(d.comebacks[0][0])) + '</p><p>' + md(d.comebacks[0][1]) + '</p>' : '') +
      '<p><a href="#/q/' + q.id + '">' + esc(t('openFull')) + '</a></p></div>' +
      '<div class="actions"><button type="button" class="tb" data-act="reveal">' + esc(t('showHow')) + '</button><button type="button" class="tb" data-act="card">' + esc(t('nextCard')) + '</button></div></div>';
  }
  function drawQuiz() {
    var q = pick(order), d = L(q), right = q.moves[0];
    var wrong = shuffle(QA.moves.map(function (m) { return m.id; }).filter(function (m) { return q.moves.indexOf(m) < 0 && m !== 'bridge'; })).slice(0, 2);
    var opts = shuffle([right].concat(wrong));
    $('#pracBody').innerHTML = '<div class="card"><p class="score">' + esc(t('score')(S.quiz.right, S.quiz.total)) + '</p><h2 class="qtitle">' + md(d.q) + '</h2><p>' + esc(t('quizAsk')) + '</p>' +
      '<div class="opts">' + opts.map(function (m) { return '<button type="button" class="opt" data-move="' + m + '" data-q="' + q.id + '">' + esc(mvName(m)) + '<small>' + esc(moveById[m][S.lang][1]) + '</small></button>'; }).join('') + '</div><div id="fb"></div></div>';
  }
  function answerQuiz(btn) {
    var q = byId[btn.dataset.q], ok = q.moves.indexOf(btn.dataset.move) >= 0, d = L(q);
    S.quiz.total++; if (ok) S.quiz.right++;
    $$('.opt').forEach(function (b) { b.disabled = true; if (q.moves.indexOf(b.dataset.move) >= 0) b.classList.add('right'); });
    if (!ok) btn.classList.add('wrong');
    var you = d.flow.filter(function (n) { return n[0] === 'you'; })[0];
    $('#fb').innerHTML = '<div class="feedback"><b>' + esc(ok ? t('right') : t('wrong')) + '</b>' + esc(t('inThisQ')) + ' ' + q.moves.map(mvName).map(esc).join(', ') + '.' +
      (you ? '<br><i>' + qt(md(you[1])) + '</i>' : '') + '</div><div class="actions"><button type="button" class="tb" data-act="quiz">' + esc(t('nextQuiz')) + '</button><a class="tb" href="#/q/' + q.id + '">' + esc(t('openFull')) + '</a></div>';
    $('.score').textContent = t('score')(S.quiz.right, S.quiz.total);
  }

  function viewNotFound() { return '<div class="lib"><h1>' + esc(t('notFound')) + '</h1><p><a href="#/">' + esc(t('backHome')) + '</a></p></div>'; }

  /* ---------- Router ---------- */
  function route() {
    var parts = (location.hash.replace(/^#\/?/, '') || '').split('/'), html, focus = null;
    graphQueue = [];
    switch (parts[0]) {
      case '': html = viewHome(); break;
      case 'q': html = viewQuestion(parts[1]); break;
      case 'method': html = viewMethod(parts[1]); focus = parts[1]; break;
      case 'args': html = viewArgs(); break;
      case 'arg': html = viewArg(parts[1]); break;
      case 'thinkers': html = viewThinkers(); focus = parts[1]; break;
      case 'by': html = viewBy(parts[1]); break;
      case 'books': html = viewBooks(); focus = parts[1]; break;
      case 'witnesses': html = viewWitnesses(); focus = parts[1]; break;
      case 'sources': html = viewSources(); break;
      case 'paths': html = viewPaths(); break;
      case 'path': html = viewPath(parts[1]); break;
      case 'practice': html = viewPractice(parts[1]); break;
      default: html = viewNotFound();
    }
    var main = $('#main');
    main.innerHTML = html;
    mountGraphs();
    renderSide();
    document.body.classList.remove('nav-open'); $('#menuBtn').setAttribute('aria-expanded', 'false');
    var target = focus && document.getElementById('item-' + focus);
    if (target) target.scrollIntoView(); else window.scrollTo(0, 0);
    if (route.ran) main.focus({ preventScroll: true });
    route.ran = true;
    var cur = $('.snav [aria-current="page"].qa'); if (cur) cur.scrollIntoView({ block: 'nearest' });
  }

  /* ---------- Printing ---------- */
  function printableQ(q, pocket) {
    var d = L(q), W = t('who');
    var flow = d.flow.map(function (n) {
      if (n[0] === 'fork') return '<li><b>' + esc(W.fork) + ':</b><ul>' + n[1].map(function (x) { return '<li>' + md(x) + '</li>'; }).join('') + '</ul></li>';
      return '<li' + (n[0] === 'land' ? ' class="land"' : '') + '><b>' + esc(W[n[0]]) + ':</b> ' + md(n[1]) + '</li>';
    }).join('');
    var head = '<h1>' + md(d.q) + '</h1><div class="pm">' + esc(gName(q.g)) + ' — ' + esc(t('temperature')) + ': ' + esc(t('heat')[q.heat]) + ' — ' + q.moves.map(mvName).map(esc).join(', ') + '</div>';
    var asks = '<h2>' + esc(t('askFirst')) + '</h2><ul>' + d.clarify.map(function (c) { return '<li>' + md(c) + '</li>'; }).join('') + '</ul>';
    if (pocket) return '<section class="pq">' + head + asks + '<h2>' + esc(t('landing')) + '</h2><p class="land">' + md(d.flow[d.flow.length - 1][1]) + '</p>' +
      (d.refs ? '<div class="pf">' + esc(d.refs.join(' · ')) + '</div>' : '') + '</section>';
    return '<section class="pq">' + head + asks +
      '<h2>' + esc(t('assume')) + '</h2><ul>' + d.assume.map(function (c) { return '<li>' + md(c) + '</li>'; }).join('') + '</ul>' +
      '<h2>' + esc(t('map')) + '</h2><ol class="flow">' + flow + '</ol>' +
      '<h2>' + esc(t('answers')) + '</h2>' + d.answers.map(function (a) { return '<p><b>' + esc(a[0]) + '.</b> ' + md(a[1].replace(/\n\n/g, ' ')) + '</p>'; }).join('') +
      (q.voices || []).map(function (v) { var b = bookById[v.book]; return '<p><b>' + esc(aName(v.by)) + '.</b> ' + (v.exact ? qt(md(v[S.lang])) : md(v[S.lang])) + (b ? ' (<i>' + esc(b[S.lang]) + '</i>' + (v.loc ? ', ' + esc(locFmt(v.loc)) : '') + ')' : '') + '</p>'; }).join('') +
      (d.defuse ? '<p><b>' + esc(t('defuse')) + '.</b> ' + md(d.defuse) + '</p>' : '') +
      (d.comebacks && d.comebacks.length ? '<h2>' + esc(t('comebacks')) + '</h2><ul>' + d.comebacks.map(function (c) { return '<li><b>' + qt(md(c[0])) + '</b> ' + md(c[1]) + '</li>'; }).join('') + '</ul>' : '') +
      (q.read && q.read.length ? '<h2>' + esc(t('read')) + '</h2><ul>' + q.read.map(function (r) { var b = bookById[r[0]], l = locFmt(r[1]); return '<li><i>' + esc(b[S.lang]) + '</i>' + (l ? ', ' + esc(l) : '') + ' — ' + esc(bookAuthor(b)) + '</li>'; }).join('') + '</ul>' : '') +
      (d.facts && d.facts.length ? '<h2>' + esc(t('facts')) + '</h2><ul>' + d.facts.map(function (f) { return '<li>' + md(f[0]) + ' (' + esc(f[1]) + ')</li>'; }).join('') + '</ul>' : '') +
      (d.refs ? '<h2>' + esc(t('refs')) + '</h2><p>' + esc(d.refs.join(' · ')) + '</p>' : '') +
      '<div class="pf">' + esc(t('pfoot')) + ' — ' + esc(location.href.split('#')[0].split('?')[0]) + '#/q/' + q.id + '</div></section>';
  }
  function printArea(ids, mode) {
    $('#printArea').innerHTML = ids.map(function (id) { return printableQ(byId[id], mode === 'pocket'); }).join('');
    document.body.dataset.print = mode;
    window.print();
  }
  window.addEventListener('afterprint', function () { delete document.body.dataset.print; $('#printArea').innerHTML = ''; });

  /* ---------- Events ---------- */
  document.addEventListener('click', function (e) {
    var el = e.target.closest('button, [data-href]'); if (!el) return;
    if (el.dataset.lang) { S.lang = el.dataset.lang; store.set('trq-lang', S.lang); renderChrome(); route(); return; }
    if (el.id === 'themeBtn') {
      var root = document.documentElement;
      var dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
      root.dataset.theme = dark ? 'light' : 'dark'; store.set('trq-theme', root.dataset.theme); return;
    }
    if (el.id === 'menuBtn') { var open = document.body.classList.toggle('nav-open'); el.setAttribute('aria-expanded', String(open)); return; }
    if (el.id === 'printListBtn') { printArea(order.map(function (q) { return q.id; }).filter(function (id) { return S.list.has(id); }), 'full'); return; }
    if (el.dataset.href) { location.hash = el.dataset.href; return; }
    if (el.classList.contains('opt')) { answerQuiz(el); return; }
    var act = el.dataset.act, qid = (location.hash.match(/^#\/q\/(.+)$/) || [])[1];
    if (act === 'print') { window.print(); return; }
    if (act === 'poster') { document.body.dataset.print = 'poster'; window.print(); return; }
    if (act === 'addpath') { (QA.paths || []).filter(function (x) { return x.id === el.dataset.path; })[0].steps.forEach(function (s) { S.list.add(s[0]); }); saveList(); toast(t('pathAdded')); return; }
    if (act === 'pocket' && qid) { printArea([qid], 'pocket'); return; }
    if (act === 'link' && qid) {
      var url = location.href.split('#')[0].split('?')[0] + '?lang=' + S.lang + '#/q/' + qid;
      (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject()).then(function () { toast(t('copied')); }, function () { window.prompt(t('copyLink'), url); });
      return;
    }
    if (act === 'list' && qid) {
      var on = !S.list.has(qid); if (on) S.list.add(qid); else S.list.delete(qid);
      saveList(); el.setAttribute('aria-pressed', String(on)); el.textContent = on ? t('inList') : t('addList'); toast(on ? t('added') : t('removed')); return;
    }
    if (act === 'copy' && qid) {
      var a = answerList(byId[qid])[+el.dataset.k], txt = plain(a.voice && a.exact ? qt(a.text) : a.text) + '\n— ' + aName(a.by) + (a.book ? ', ' + bookById[a.book][S.lang] + (a.loc ? ', ' + locFmt(a.loc) : '') : '');
      (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(function () { toast(t('copiedText')); }, function () { window.prompt(t('copy'), txt); });
      return;
    }
    if (act === 'reveal') { $('#rev').hidden = false; el.hidden = true; return; }
    if (act === 'card') { drawCard(); return; }
    if (act === 'quiz') { drawQuiz(); return; }
    if (el.getAttribute('role') === 'tab') selectTab(el);
  });
  function selectTab(tab) {
    $$('[role="tab"]', tab.parentNode).forEach(function (b) {
      var on = b === tab; b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1;
      var p = document.getElementById(b.getAttribute('aria-controls')); if (p) p.hidden = !on;
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === '/' && !/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); if (innerWidth <= 900) document.body.classList.add('nav-open'); $('#search').focus(); }
    if (e.key === 'Escape') document.body.classList.remove('nav-open');
    var tab = e.target.closest && e.target.closest('[role="tab"][aria-controls]');
    if (tab && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
      var sibs = $$('[role="tab"]', tab.parentNode), i = sibs.indexOf(tab), n = sibs[(i + (e.key === 'ArrowRight' ? 1 : sibs.length - 1)) % sibs.length];
      selectTab(n); n.focus();
    }
  });
  var st;
  $('#search').addEventListener('input', function (e) { clearTimeout(st); st = setTimeout(function () { S.q = e.target.value.trim(); renderSide(); }, 120); });
  $('#moveFilter').addEventListener('change', function (e) { S.move = e.target.value; renderSide(); });
  $('#heatFilter').addEventListener('change', function (e) { S.heat = +e.target.value; renderSide(); });
  $('#byFilter').addEventListener('change', function (e) { S.by = e.target.value; renderSide(); });
  $('#snav').addEventListener('toggle', function (e) { var g = e.target.dataset && e.target.dataset.g; if (!g || filtering()) return; if (e.target.open) S.open.add(g); else S.open.delete(g); }, true);
  $('#search').addEventListener('keydown', function (e) { if (e.key === 'Enter') { var a = $('.snav .qa'); if (a) { e.preventDefault(); location.hash = a.getAttribute('href'); } } });
  /* home quick-find */
  function drawQuick(v) {
    var r = find(v).slice(0, 8), box = $('#qfr'); if (!box) return;
    box.innerHTML = v.trim() ? (r.length ? r.map(function (q) { return '<li><a href="#/q/' + q.id + '">' + md(L(q).q) + '<small>' + esc(gName(q.g)) + '</small></a></li>'; }).join('') + '<li class="hint">' + esc(t('quickHint')) + '</li>' : '<li class="hint">' + esc(t('noMatch')) + '</li>') : '';
  }
  document.addEventListener('input', function (e) { if (e.target.id === 'qf') drawQuick(e.target.value); });
  document.addEventListener('keydown', function (e) { if (e.target.id === 'qf' && e.key === 'Enter') { var a = $('#qfr a'); if (a) location.hash = a.getAttribute('href'); } });
  window.addEventListener('hashchange', route);

  /* legacy links from v1: ?q=id and #q-id */
  var legacy = params.get('q') || (location.hash.match(/^#q-(.+)$/) || [])[1];
  if (legacy && byId[legacy]) history.replaceState(null, '', location.pathname + (params.get('lang') ? '?lang=' + params.get('lang') : '') + '#/q/' + legacy);

  renderChrome();
  route();
})();

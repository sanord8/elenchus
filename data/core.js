/* Core content: groups, moves (tactics), and the Q() registrar.
 * Each data/q-*.js file calls Q({...}) once per question. Schema: see .claude/skills/tactica-qa/SKILL.md */
var QA = {
  groups: [
    { id: 'skeptic', en: 'Skeptics & atheists', es: 'Escépticos y ateos' },
    { id: 'culture', en: 'Culture & ethics', es: 'Cultura y ética' },
    { id: 'bible', en: 'The Bible & Jesus', es: 'La Biblia y Jesús' },
    { id: 'salvation', en: 'Salvation & the gospel', es: 'La salvación y el evangelio' },
    { id: 'spiritual', en: 'Spiritual, not religious', es: 'Espirituales sin religión' },
    { id: 'doubts', en: "Believers' doubts", es: 'Dudas de creyentes',
      note: { en: 'Questions Christians ask themselves. Answer as a friend, not as a debater.', es: 'Preguntas que se hacen los propios cristianos. Responde como amigo, no como polemista.' } },
    { id: 'islam', en: 'Muslims', es: 'Musulmanes' },
    { id: 'jw', en: "Jehovah's Witnesses", es: 'Testigos de Jehová' },
    { id: 'lds', en: 'Latter-day Saints', es: 'Santos de los Últimos Días' },
    { id: 'catholic', en: 'Catholics', es: 'Católicos',
      note: {
        en: 'Answered from an evangelical Protestant perspective, as a conversation between people who share the creeds. Aim to clarify, not to win.',
        es: 'Respondido desde una perspectiva protestante evangélica, como conversación entre quienes comparten los credos. El objetivo es aclarar, no ganar.'
      } },
    { id: 'difficulties', en: 'Bible difficulties', es: 'Dificultades bíblicas',
      note: {
        en: 'Famous apparent contradictions, worked through honestly: what the text says, what the manuscripts say, and what difference it makes.',
        es: 'Contradicciones aparentes famosas, resueltas con honestidad: qué dice el texto, qué dicen los manuscritos y qué diferencia real supone.'
      } },
    { id: 'progressive', en: 'Progressive Christianity', es: 'Cristianismo progresista',
      note: {
        en: 'Objections from friends who keep the name of Christ but want to move past the Bible\'s teaching. Concede what is true in the concern before disagreeing.',
        es: 'Objeciones de amigos que conservan el nombre de Cristo pero quieren ir más allá de la enseñanza de la Biblia. Concede lo que haya de verdad en su inquietud antes de discrepar.'
      } },
    { id: 'jewish', en: 'Jewish friends', es: 'Amigos judíos',
      note: {
        en: 'Old objections from a people who read the same Scriptures. Speak as a friend to a friend; remember the history of Christian persecution of Jews.',
        es: 'Objeciones antiguas de un pueblo que lee las mismas Escrituras. Habla de amigo a amigo; recuerda la historia de persecución cristiana contra los judíos.'
      } },
    { id: 'oneness', en: 'Oneness Pentecostals', es: 'Pentecostales unicitarios',
      note: {
        en: 'Pentecostal churches that baptise in Jesus\' name and confess one divine person. A family conversation: we share much, and disagree on how the one God is three.',
        es: 'Iglesias pentecostales que bautizan en el nombre de Jesús y confiesan una sola persona divina. Conversación de familia: compartimos mucho y discrepamos en cómo el único Dios es tres.'
      } }
  ],
  moves: [
    { id: 'clarify', en: ['Clarify', '"What do you mean by that?" Define terms before engaging. Many objections dissolve once a word is pinned down. (Koukl: Columbo, step 1)'],
      es: ['Aclarar', '«¿Qué quieres decir con eso?» Define los términos antes de entrar. Muchas objeciones se disuelven al precisar una palabra. (Koukl: Colombo, paso 1)'] },
    { id: 'burden', en: ['Burden of proof', '"How did you come to that conclusion?" Whoever makes a claim gives the reasons. A slogan is not an argument. (Koukl: Columbo, step 2)'],
      es: ['Carga de la prueba', '«¿Cómo has llegado a esa conclusión?» Quien afirma, da razones. Un eslogan no es un argumento. (Koukl: Colombo, paso 2)'] },
    { id: 'suicide', en: ['Self-refuting', 'The claim fails its own standard. Apply the statement to itself. (Koukl: Suicide)'],
      es: ['Autorrefutación', 'La afirmación no supera su propio criterio. Aplícala a sí misma. (Koukl: Suicidio)'] },
    { id: 'roof', en: ['Take the roof off', 'Grant the premise for a moment and follow it to its logical end. If the end is absurd, the premise is suspect. (Koukl)'],
      es: ['Quitar el techo', 'Concede la premisa un momento y llévala hasta el final. Si el final es absurdo, la premisa es sospechosa. (Koukl)'] },
    { id: 'mirror', en: ['Mirror', 'Apply the same logic to a parallel case. If they reject it there, it was never the real reason.'],
      es: ['Espejo', 'Aplica la misma lógica a un caso paralelo. Si allí la rechazan, no era la verdadera razón.'] },
    { id: 'facts', en: ['Just the facts', 'Some objections rest on a factual error. Correct the record gently, with sources. (Koukl)'],
      es: ['Solo los hechos', 'Algunas objeciones descansan en un error de hecho. Corrige con amabilidad y con fuentes. (Koukl)'] },
    { id: 'ground', en: ['Borrowed ground', 'The objection uses concepts (good, evil, reason, rights) that its own worldview cannot ground. It borrows from theism to argue against it. (cf. Turek: Stealing from God)'],
      es: ['Terreno prestado', 'La objeción usa conceptos (bien, mal, razón, derechos) que su propia cosmovisión no puede fundamentar. Toma prestado del teísmo para atacarlo. (cf. Turek: Robarle a Dios)'] },
    { id: 'bridge', en: ['Bridge', 'A question that lowers the temperature before a hard answer: "Do you consider yourself a tolerant person?" Shared ground first, disagreement second.'],
      es: ['Puente', 'Una pregunta que baja la tensión antes de una respuesta difícil: «¿Te consideras una persona tolerante?» Primero el terreno común, luego el desacuerdo.'] }
  ],
  /* Who wrote an entry's own answers. Famous answers by others live in `voices` (see data/voices.js). */
  authors: [
    { id: 'stott', name: 'John Stott', years: '1921–2011', en: { role: 'Anglican pastor and author' }, es: { role: 'Pastor anglicano y autor' } },
    { id: 'santi', name: 'Santi', en: { role: 'Author of La pregunta correcta' }, es: { role: 'Autor de La pregunta correcta' } },
    { id: 'galileo', name: 'Galileo Galilei', years: '1564–1642', en: { role: 'Astronomer and physicist' }, es: { role: 'Astrónomo y físico' } },
    { id: 'athanasius', name: 'Athanasius of Alexandria', years: 'c. 296–373', en: { role: 'Bishop of Alexandria' }, es: { name: 'Atanasio de Alejandría', role: 'Obispo de Alejandría' } },
    { id: 'bono', name: 'Bono', years: '1960–', en: { role: 'Singer, U2' }, es: { role: 'Cantante de U2' } },
    { id: 'carson', name: 'D. A. Carson', years: '1946–', en: { role: 'New Testament scholar' }, es: { role: 'Especialista en Nuevo Testamento' } },
    { id: 'newton', name: 'Isaac Newton', years: '1643–1727', en: { role: 'Physicist and mathematician' }, es: { role: 'Físico y matemático' } },
    { id: 'archer', name: 'Gleason L. Archer', years: '1916–2004', en: { role: 'Old Testament scholar' }, es: { role: 'Especialista en Antiguo Testamento' } },
    { id: 'machen', name: 'J. Gresham Machen', years: '1881–1937', en: { role: 'New Testament scholar, Princeton' }, es: { role: 'Especialista en Nuevo Testamento, Princeton' } }
  ],
  defaultBy: 'santi',
  questions: [], patches: []
};
function Q(o) { QA.questions.push(o); }
/* X(id, {...}) adds to an existing question: en/es arrays (e.g. comebacks) and top-level arrays (voices, read) are appended. */
function X(id, o) { QA.patches.push([id, o]); }
/* V(id, voice) adds one famous answer: { by, book?, loc?, exact, en, es } */
function V(id, v) { X(id, { voices: [v] }); }
QA.finish = function () {
  if (QA.done) return QA.unknown; QA.done = true; QA.unknown = [];
  var byId = {}; QA.questions.forEach(function (q) { byId[q.id] = q; });
  QA.patches.forEach(function (p) {
    var q = byId[p[0]]; if (!q) { QA.unknown.push(p[0]); return; }
    Object.keys(p[1]).forEach(function (k) {
      var v = p[1][k];
      if (k === 'en' || k === 'es') Object.keys(v).forEach(function (f) { q[k][f] = (q[k][f] || []).concat(v[f]); });
      else q[k] = (q[k] || []).concat(v);
    });
  });
  return QA.unknown;
};
if (typeof module !== 'undefined') module.exports = { QA: QA, Q: Q, X: X, V: V };

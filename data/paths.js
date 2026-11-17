/* Reading paths: a sequence of questions for a group study or a friend.
   step = [questionId, enPrompt?, esPrompt?]  (prompt = a question to discuss together) */
QA.paths = [
  { id: 'first-week',
    en: { name: 'First steps', sum: 'Seven questions almost everyone hears first. One a day, or one per group meeting.' },
    es: { name: 'Primeros pasos', sum: 'Siete preguntas que casi todo el mundo oye primero. Una al día, o una por reunión de grupo.' },
    steps: [
      ['no-absolute-truth', 'Where have you heard this said? How did you answer?', '¿Dónde has oído esto? ¿Cómo respondiste?'],
      ['faith-no-evidence', 'What do you trust every day without seeing it?', '¿En qué confías cada día sin verlo?'],
      ['who-made-god', 'Why does something that began need a cause, and something eternal not?', '¿Por qué lo que empieza necesita una causa y lo eterno no?'],
      ['problem-of-evil', 'Is this question about an argument or about a wound? How can you tell?', '¿Esta pregunta va de un argumento o de una herida? ¿Cómo lo distingues?'],
      ['jesus-never-claimed-god', 'Which saying of Jesus surprised you most?', '¿Qué frase de Jesús te ha sorprendido más?'],
      ['resurrection-impossible', 'Which of the minimal facts would be hardest to explain away?', '¿Cuál de los hechos mínimos sería más difícil de descartar?'],
      ['good-person-heaven', 'Why is grace good news, and why does it offend?', '¿Por qué la gracia es buena noticia, y por qué ofende?']
    ] },
  { id: 'skeptic-friend',
    en: { name: 'For a sceptical friend', sum: 'Science, evidence and meaning, in an order that builds.' },
    es: { name: 'Para un amigo escéptico', sum: 'Ciencia, pruebas y sentido, en un orden que va construyendo.' },
    steps: [
      ['science-only'], ['god-of-gaps'], ['atheism-lack-belief'], ['spaghetti-monster'], ['show-yourself'], ['extraordinary-claims'], ['meaning-you-give']
    ] },
  { id: 'other-faiths',
    en: { name: 'Other faiths', sum: 'From "all religions are the same" to talking with Muslims, Jehovah\'s Witnesses and Latter-day Saints.' },
    es: { name: 'Otras creencias', sum: 'De «todas las religiones son iguales» a hablar con musulmanes, testigos de Jehová y mormones.' },
    steps: [
      ['all-religions-same'], ['only-way-arrogant'], ['bible-corrupted'], ['trinity-math'], ['jw-a-god'], ['lds-burning-bosom']
    ] },
  { id: 'doubts',
    en: { name: 'When I doubt', sum: 'For a believer going through doubt. Read slowly, and talk it over with someone you trust.' },
    es: { name: 'Cuando dudo', sum: 'Para un creyente que pasa por la duda. Léelo despacio y háblalo con alguien de confianza.' },
    steps: [
      ['doubts-real-christian', 'What is your doubt really about?', '¿Sobre qué es en realidad tu duda?'],
      ['god-silent', 'When did God last feel near? What was different?', '¿Cuándo sentiste a Dios cerca por última vez? ¿Qué era distinto?'],
      ['assurance'], ['natural-evil'], ['faith-no-evidence'], ['hypocrites']
    ] },
  { id: 'skeptic-path',
    en: { name: 'The sceptic\'s road', sum: 'From science to meaning: the questions a sceptical friend asks, in the order they build on each other.' },
    es: { name: 'El camino del escéptico', sum: 'De la ciencia al sentido: las preguntas de un amigo escéptico, en el orden en que se construyen unas sobre otras.' },
    steps: [
      ['science-only'], ['religion-anti-intellectual'], ['free-will-illusion'], ['nihilism-fine'], ['meaning-you-give'], ['universe-from-nothing'], ['problem-of-evil']
    ] },
  { id: 'bible-path',
    en: { name: 'Trusting the Bible', sum: 'From "changed so many times" to the resurrection: the case for the documents, one step at a time.' },
    es: { name: 'Confiar en la Biblia', sum: 'De «la han cambiado tantas veces» a la resurrección: el caso a favor de los documentos, paso a paso.' },
    steps: [
      ['telephone-game'], ['contradictions'], ['prophecy-after-fact'], ['bible-facts-wrong'], ['jesus-never-claimed-god'], ['resurrection-impossible'], ['jesus-myth']
    ] },
  { id: 'culture-path',
    en: { name: 'Culture wars', sum: 'The charged questions: judgement, tolerance, the church\'s record, the body and life.' },
    es: { name: 'Guerras culturales', sum: 'Las preguntas cargadas: el juicio, la tolerancia, el historial de la iglesia, el cuerpo y la vida.' },
    steps: [
      ['dont-judge', 'Why does the word "judge" end conversations?', '¿Por qué la palabra «juzgar» corta las conversaciones?'],
      ['intolerant'], ['inquisition'], ['bible-slavery'], ['misogyny'], ['abortion-choice']
    ] },
  { id: 'salvation-path',
    en: { name: 'The good news', sum: 'Grace, judgment and the only way: how the gospel answers the hardest questions about salvation.' },
    es: { name: 'La buena noticia', sum: 'La gracia, el juicio y el único camino: cómo el evangelio responde a las preguntas más duras sobre la salvación.' },
    steps: [
      ['good-person-heaven'], ['grace-unfair'], ['karma-grace'], ['never-heard'], ['only-way-arrogant'], ['assurance']
    ] },
  { id: 'spiritual-path',
    en: { name: 'Spiritual, not religious', sum: 'For the friend who wants God without religion, and meaning without rules.' },
    es: { name: 'Espirituales sin religión', sum: 'Para el amigo que quiere a Dios sin religión, y sentido sin reglas.' },
    steps: [
      ['spiritual-not-religious'], ['indifferent'], ['reincarnation'], ['near-death'], ['buddhism-no-god'], ['religion-private']
    ] },
  { id: 'progressive-path',
    en: { name: 'Progressive Christianity', sum: 'The questions of friends who keep Christ but want to move past the Bible. Concede first, then disagree gently.' },
    es: { name: 'Cristianismo progresista', sum: 'Las preguntas de amigos que conservan a Cristo pero quieren ir más allá de la Biblia. Concede primero, discrepa después con suavidad.' },
    steps: [
      ['jesus-social-revolutionary'], ['bible-moral-arc'], ['hell-invention'], ['written-by-men']
    ] },
  { id: 'jewish-path',
    en: { name: 'With a Jewish friend', sum: 'Isaiah 53, the Torah and the Messiah — read together as friends, with the history honoured.' },
    es: { name: 'Con un amigo judío', sum: 'Isaías 53, la Torá y el Mesías: para leer juntos como amigos, honrando la historia.' },
    steps: [
      ['isaiah-53-israel'], ['messiah-not-come'], ['why-not-torah'], ['jesus-never-claimed-god']
    ] },
  { id: 'oneness-path',
    en: { name: 'Oneness Pentecostals', sum: 'A family conversation about the one God, His name, and baptism.' },
    es: { name: 'Pentecostales unicitarios', sum: 'Una conversación de familia sobre el único Dios, su nombre y el bautismo.' },
    steps: [
      ['jesus-is-the-father'], ['baptism-jesus-name'], ['trinity-math'], ['jesus-never-claimed-god']
    ] },
  { id: 'difficulties-path',
    en: { name: 'Bible difficulties', sum: 'Six famous apparent contradictions, worked through honestly, from Judas to the comma.' },
    es: { name: 'Dificultades bíblicas', sum: 'Seis contradicciones aparentes famosas, resueltas con honestidad, de Judas a la coma.' },
    steps: [
      ['judas-death'], ['ahaziah-age'], ['census-quirinius'], ['adulteress-pericope'], ['mark-ending'], ['comma-johanneum']
    ] }
];

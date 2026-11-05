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
      ['science-only'], ['god-of-gaps'], ['atheism-lack-belief'], ['show-yourself'], ['extraordinary-claims'], ['meaning-you-give']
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
    ] }
];

/* Wave 3: skeptics. Each entry carries comebacks (en/es), voices (famous answers) and read (book + passage). */
Q({ id: 'god-of-gaps', g: 'skeptic', heat: 1, moves: ['clarify', 'mirror', 'facts'],
  en: {
    q: 'God is just a way to fill the gaps that science hasn\'t explained yet.',
    clarify: ['Which argument for God do you think depends on a gap?', 'What do you mean by "explain": how something works, or why it exists at all?'],
    assume: ['That God and science compete as the same kind of explanation.', 'That belief in God rests on what we do not know rather than on what we do.', 'That science could, in principle, explain why there is anything at all.'],
    flow: [
      ['them', 'God is just a stopgap for what science hasn\'t explained.'],
      ['you', 'Which argument for God depends on a gap?'],
      ['them', 'Like "we don\'t know how life started, so God did it".'],
      ['you', 'Agreed, that is a bad argument. What about arguments from what we *know*: the universe began, its laws are mathematical, its constants are finely tuned?'],
      ['land', 'God is not a gap in the explanation. He is the reason there is anything to explain.']
    ],
    answers: [
      ['Short', 'A "God of the gaps" argument is bad, and Christians should not use one. But the classic arguments start from what science has found, not from what it has not: a universe with a beginning, intelligible laws, fine-tuned constants. Those are not gaps that shrink with research. They grow.'],
      ['Ford', 'Explaining how a car engine works never disproves Henry Ford. Mechanism and agent are two different kinds of explanation, and you need both. Science tells us how nature works; it cannot tell us whether someone is behind the nature it describes.']
    ],
    comebacks: [
      ['Every time science advances, God shrinks.', 'Only if God were a mechanism. Newton discovered universal gravitation and wrote in the same book that the solar system "could only proceed from the counsel and dominion of an intelligent and powerful Being". Finding out *how* did not push out *who*.'],
      ['Saying "God did it" stops research.', 'Historically it started it. Kepler, Boyle, Newton and Faraday studied nature because they expected order from a Lawgiver. Belief in a rational Creator is one reason modern science arose where it did.']
    ],
    facts: [['Newton saw his physics as pointing to a designer.', 'Isaac Newton, Principia, General Scholium (2nd ed., 1713)']],
    refs: ['Psalm 19:1', 'Romans 1:20', 'Colossians 1:16-17']
  },
  es: {
    q: 'Dios es solo un parche para lo que la ciencia aún no ha explicado.',
    clarify: ['¿Qué argumento a favor de Dios crees que depende de un hueco?', '¿Qué quieres decir con «explicar»: cómo funciona algo, o por qué existe?'],
    assume: ['Que Dios y la ciencia compiten como el mismo tipo de explicación.', 'Que creer en Dios se apoya en lo que no sabemos y no en lo que sabemos.', 'Que la ciencia podría, en principio, explicar por qué existe algo.'],
    flow: [
      ['them', 'Dios es un parche para lo que la ciencia no ha explicado.'],
      ['you', '¿Qué argumento a favor de Dios depende de un hueco?'],
      ['them', 'Como «no sabemos cómo empezó la vida, así que fue Dios».'],
      ['you', 'De acuerdo, ese es un mal argumento. ¿Y los que parten de lo que *sabemos*: que el universo tuvo un comienzo, que sus leyes son matemáticas, que sus constantes están finamente ajustadas?'],
      ['land', 'Dios no es un hueco en la explicación. Es la razón de que haya algo que explicar.']
    ],
    answers: [
      ['Breve', 'Un argumento del «Dios tapagujeros» es malo, y los cristianos no deberían usarlo. Pero los argumentos clásicos parten de lo que la ciencia ha descubierto, no de lo que ignora: un universo con comienzo, leyes inteligibles, constantes ajustadas. No son huecos que se cierran al investigar. Crecen.'],
      ['Ford', 'Explicar cómo funciona el motor de un coche nunca refuta a Henry Ford. Mecanismo y agente son dos tipos distintos de explicación, y hacen falta los dos. La ciencia nos dice cómo funciona la naturaleza; no puede decirnos si hay alguien detrás de lo que describe.']
    ],
    comebacks: [
      ['Cada vez que la ciencia avanza, Dios encoge.', 'Solo si Dios fuera un mecanismo. Newton descubrió la gravitación universal y escribió en el mismo libro que el sistema solar «solo pudo proceder del consejo y dominio de un Ser inteligente y poderoso». Descubrir el *cómo* no expulsó al *quién*.'],
      ['Decir «lo hizo Dios» frena la investigación.', 'Históricamente la impulsó. Kepler, Boyle, Newton y Faraday estudiaron la naturaleza porque esperaban orden de un Legislador. Creer en un Creador racional es una de las razones por las que la ciencia moderna nació donde nació.']
    ],
    facts: [['Newton veía su física como señal de un diseñador.', 'Isaac Newton, Principia, Escolio general (2.ª ed., 1713)']],
    refs: ['Salmos 19:1', 'Romanos 1:20', 'Colosenses 1:16-17']
  },
  voices: [
    { by: 'lennox', book: 'gods-undertaker', exact: false,
      en: 'Lennox\'s point: there are two kinds of explanation, mechanism and agency. Knowing how the internal combustion engine works does not make Henry Ford unnecessary; knowing how the universe works does not make God unnecessary. God is not a rival to scientific explanation but the reason science is possible.',
      es: 'La idea de Lennox: hay dos tipos de explicación, el mecanismo y el agente. Saber cómo funciona el motor de combustión no hace innecesario a Henry Ford; saber cómo funciona el universo no hace innecesario a Dios. Dios no es rival de la explicación científica, sino la razón de que la ciencia sea posible.' }
  ],
  read: [['gods-undertaker', null, 'Mechanism and agency; why science arose under theism.', 'Mecanismo y agente; por qué la ciencia nació bajo el teísmo.'], ['reason-for-god', 6, '"Science has disproved Christianity."', '«La ciencia ha refutado el cristianismo».']]
});

Q({ id: 'evolution-disproves', g: 'skeptic', heat: 1, moves: ['clarify', 'facts', 'burden'],
  en: {
    q: 'Evolution has disproved God.',
    clarify: ['What do you mean by evolution: change over time, common descent, or a process that no mind is behind?', 'Which part of the evidence shows that no one is behind it?'],
    assume: ['That biology has shown there is no purpose behind evolution.', 'That Genesis must be read as a science textbook.', 'That if a process explains something, no one stands behind the process.'],
    flow: [
      ['them', 'Evolution has disproved God.'],
      ['you', 'Which part: that species change, or that no mind is behind it?'],
      ['them', 'That it\'s unguided. No designer needed.'],
      ['you', 'Is "unguided" something the data shows, or a philosophical conclusion added to the data?'],
      ['land', 'Science can describe a process. It cannot show that no one stands behind it.']
    ],
    answers: [
      ['Short', 'Biology describes how living things change. Whether that process has a purpose behind it is not something a fossil or a gene can show. Plenty of leading biologists believe in God: Francis Collins led the Human Genome Project and is a Christian. The conflict is not between science and God; it is between two philosophies of science.'],
      ['Where Christians differ', 'Christians hold different views on how God created: young earth, old earth, evolutionary creation. That is an in-house debate about *how*. The question you raised is whether there is a *Who*. Let us keep those apart, or we will argue about Genesis 1 and miss the real question.']
    ],
    comebacks: [
      ['If evolution is true, Genesis is false.', 'Only if Genesis is a science textbook. Augustine, fourteen centuries before Darwin, already argued that the six "days" were not ordinary days. Ask first what kind of text it is and what it is trying to say: that one God made everything, and made it good.'],
      ['Natural selection explains design without a designer.', 'It explains how life adapts once self-replicating life exists. It does not explain the origin of life, the laws that make chemistry possible, or why the universe is the kind of place where evolution can happen at all.']
    ],
    facts: [['Francis Collins, director of the Human Genome Project, describes his faith in God.', 'Francis S. Collins, The Language of God (2006)'], ['Augustine read the days of Genesis as non-literal.', 'Augustine, The Literal Meaning of Genesis, book IV (c. 415)']],
    refs: ['Genesis 1:1', 'Psalm 104:24-30', 'Romans 1:20']
  },
  es: {
    q: 'La evolución ha refutado a Dios.',
    clarify: ['¿Qué entiendes por evolución: cambio a lo largo del tiempo, ascendencia común, o un proceso sin ninguna mente detrás?', '¿Qué parte de las pruebas muestra que no hay nadie detrás?'],
    assume: ['Que la biología ha demostrado que no hay ningún propósito detrás de la evolución.', 'Que el Génesis debe leerse como un libro de ciencias.', 'Que si un proceso explica algo, nadie está detrás del proceso.'],
    flow: [
      ['them', 'La evolución ha refutado a Dios.'],
      ['you', '¿Qué parte: que las especies cambian, o que no hay ninguna mente detrás?'],
      ['them', 'Que no está guiada. No hace falta diseñador.'],
      ['you', '¿«No guiado» es algo que muestran los datos, o una conclusión filosófica que se añade a los datos?'],
      ['land', 'La ciencia puede describir un proceso. No puede demostrar que nadie esté detrás.']
    ],
    answers: [
      ['Breve', 'La biología describe cómo cambian los seres vivos. Si ese proceso tiene un propósito detrás no es algo que pueda mostrar un fósil o un gen. Muchos biólogos destacados creen en Dios: Francis Collins dirigió el Proyecto Genoma Humano y es cristiano. El conflicto no es entre ciencia y Dios, sino entre dos filosofías de la ciencia.'],
      ['Donde discrepamos', 'Los cristianos tienen distintas posturas sobre cómo creó Dios: tierra joven, tierra antigua, creación evolutiva. Es un debate de casa sobre el *cómo*. Tu pregunta es si hay un *Quién*. Separemos las dos cosas, o discutiremos sobre Génesis 1 y nos perderemos la cuestión de fondo.']
    ],
    comebacks: [
      ['Si la evolución es verdad, el Génesis es falso.', 'Solo si el Génesis es un libro de ciencias. Agustín, catorce siglos antes de Darwin, ya defendía que los seis «días» no eran días corrientes. Pregunta primero qué tipo de texto es y qué quiere decir: que un solo Dios lo hizo todo, y lo hizo bueno.'],
      ['La selección natural explica el diseño sin diseñador.', 'Explica cómo se adapta la vida una vez que existe vida capaz de replicarse. No explica el origen de la vida, ni las leyes que hacen posible la química, ni por qué el universo es un lugar donde la evolución puede ocurrir.']
    ],
    facts: [['Francis Collins, director del Proyecto Genoma Humano, explica su fe en Dios.', 'Francis S. Collins, ¿Cómo habla Dios? (The Language of God, 2006)'], ['Agustín leía los días del Génesis de forma no literal.', 'Agustín, Del Génesis a la letra, libro IV (c. 415)']],
    refs: ['Génesis 1:1', 'Salmos 104:24-30', 'Romanos 1:20']
  },
  voices: [
    { by: 'plantinga', book: 'where-conflict', loc: { en: 'Preface', es: 'Prefacio' }, exact: true,
      en: 'There is superficial conflict but deep concord between science and theistic religion, but superficial concord and deep conflict between science and naturalism.',
      es: 'Hay un conflicto superficial pero una concordia profunda entre la ciencia y la religión teísta, y una concordia superficial pero un conflicto profundo entre la ciencia y el naturalismo.' }
  ],
  read: [['where-conflict', null, 'Evolution, guidance and naturalism.', 'Evolución, guía y naturalismo.'], ['seven-days', null, 'Reading Genesis 1 without forcing it into a science debate.', 'Leer Génesis 1 sin forzarlo a un debate científico.'], ['genesis-letter', 'IV']]
});

Q({ id: 'atheism-lack-belief', g: 'skeptic', heat: 1, moves: ['clarify', 'burden', 'mirror'],
  en: {
    q: 'Atheism is just a lack of belief. I don\'t have to prove anything.',
    clarify: ['Do you think God does not exist, or are you unsure?', 'Is your view that the universe is all there is?'],
    assume: ['That defining atheism differently is enough to avoid giving reasons.', 'That the person holds no view about whether God exists.', 'That not believing is a neutral, cost-free position.'],
    flow: [
      ['them', 'Atheism is just lack of belief. I don\'t need to prove anything.'],
      ['you', 'Fair enough. So do you think God does not exist, or are you unsure?'],
      ['fork', ['If unsure: that is agnosticism, and the honest next step is to look at the evidence together.', 'If God does not exist: that is a claim too. What are your reasons?']],
      ['land', 'Whoever makes a claim carries a burden, including the claim that there is nothing there.']
    ],
    answers: [
      ['Short', 'By that definition my cat is an atheist: it lacks belief in God. That makes atheism a state of mind, not a view about the world. Most atheists do hold a view: that the universe is all there is. That is a claim, and claims need reasons.'],
      ['Honest middle', 'If you really have no view, you are an agnostic, and that is a reasonable place to stand while you look. But then "there is no God" is off the table, and so is mocking those who think there is. Let us look at the evidence together.']
    ],
    comebacks: [
      ['You can\'t prove a negative.', 'We prove negatives all the time: there is no elephant in this room. What you mean is that this one is hard. Then the honest position is "I don\'t know", not "there is no God".'],
      ['The burden is on whoever says something exists.', 'The burden is on whoever claims anything. "Matter and energy are all there is" is a claim about everything that exists. It needs support like any other.']
    ],
    facts: [['The "lack of belief" definition was argued for influentially by philosopher Antony Flew.', 'Antony Flew, "The Presumption of Atheism" (1972; book 1976)'], ['Standard philosophy reference works define atheism as the claim that God does not exist.', 'Paul Draper, "Atheism and Agnosticism", Stanford Encyclopedia of Philosophy (2017)']],
    refs: ['Psalm 14:1', 'Acts 17:27-28', 'Romans 1:20']
  },
  es: {
    q: 'El ateísmo es solo falta de creencia. Yo no tengo que demostrar nada.',
    clarify: ['¿Crees que Dios no existe, o no estás seguro?', '¿Tu postura es que el universo es todo lo que hay?'],
    assume: ['Que basta con definir el ateísmo de otra forma para no tener que dar razones.', 'Que la persona no tiene ninguna postura sobre si Dios existe.', 'Que no creer es una posición neutral y sin coste.'],
    flow: [
      ['them', 'El ateísmo es solo falta de creencia. No tengo que demostrar nada.'],
      ['you', 'Vale. Entonces, ¿crees que Dios no existe, o no estás seguro?'],
      ['fork', ['Si no está seguro: eso es agnosticismo, y lo honesto es mirar las pruebas juntos.', 'Si cree que Dios no existe: eso también es una afirmación. ¿Qué razones tienes?']],
      ['land', 'Quien afirma algo carga con la prueba, también quien afirma que no hay nada.']
    ],
    answers: [
      ['Breve', 'Con esa definición, mi gato es ateo: carece de creencia en Dios. Eso convierte el ateísmo en un estado mental, no en una visión del mundo. La mayoría de los ateos sí tienen una visión: que el universo es todo lo que hay. Eso es una afirmación, y las afirmaciones necesitan razones.'],
      ['Punto medio honesto', 'Si de verdad no tienes postura, eres agnóstico, y es un lugar razonable mientras buscas. Pero entonces «Dios no existe» queda fuera, y también burlarse de quien cree que sí. Miremos las pruebas juntos.']
    ],
    comebacks: [
      ['No se puede demostrar una negación.', 'Demostramos negaciones a diario: en esta habitación no hay un elefante. Lo que quieres decir es que esta es difícil. Entonces lo honesto es «no lo sé», no «Dios no existe».'],
      ['La carga es de quien dice que algo existe.', 'La carga es de quien afirma cualquier cosa. «La materia y la energía son todo lo que hay» es una afirmación sobre todo lo que existe. Necesita apoyo como cualquier otra.']
    ],
    facts: [['La definición de «falta de creencia» la defendió con mucha influencia el filósofo Antony Flew.', 'Antony Flew, «The Presumption of Atheism» (1972; libro 1976)'], ['Las obras de referencia de filosofía definen el ateísmo como la afirmación de que Dios no existe.', 'Paul Draper, «Atheism and Agnosticism», Stanford Encyclopedia of Philosophy (2017)']],
    refs: ['Salmos 14:1', 'Hechos 17:27-28', 'Romanos 1:20']
  },
  read: [['tactics', null, 'Columbo, step 2: "How did you come to that conclusion?"', 'Colombo, paso 2: «¿Cómo has llegado a esa conclusión?».'], ['enough-faith', null, 'Why atheism also requires faith.', 'Por qué el ateísmo también requiere fe.']]
});

Q({ id: 'spaghetti-monster', g: 'skeptic', heat: 1, moves: ['clarify', 'mirror', 'facts'],
  en: {
    q: 'Believing in God is like believing in the Flying Spaghetti Monster.',
    clarify: ['What reasons do people give for believing in the Monster?', 'Which arguments for God do you have in mind?'],
    assume: ['That God would be one more object inside the universe.', 'That there is no more evidence for God than for an invented being.', 'That believers argue "you can\'t disprove it, so it\'s true".'],
    flow: [
      ['them', 'God is like the Flying Spaghetti Monster.'],
      ['you', 'What evidence do people give for the Monster?'],
      ['them', 'None. That\'s the point.'],
      ['you', 'Then the comparison only works if there is no evidence for God either. Shall we look at what the arguments actually say?'],
      ['land', 'The Monster was invented in 2005 to make a point. Why anything exists at all is an older and harder question.']
    ],
    answers: [
      ['Short', 'The Monster and Russell\'s teapot are objects inside the universe, made of stuff, invented on a known date. Nobody argues for them from the beginning of the universe, the moral law or a historical resurrection. The comparison only works if those arguments do not exist. They do. Which one have you looked at?'],
      ['Different question', 'The question of God is not "is there one more thing out there?" but "why is there anything at all, and why is it intelligible?" A teapot cannot answer that. A necessary, personal Creator is a candidate answer. You may reject it, but it is not the same kind of claim.']
    ],
    comebacks: [
      ['You\'re an atheist about Zeus too; same thing.', 'Zeus was born, had parents and lived on a mountain: a being inside the world. Classical theism asks about the source of the world itself. Rejecting Zeus and accepting God is not inconsistent; they answer different questions.'],
      ['You only believe because I can\'t disprove it.', 'That would be a bad reason, I agree. I believe for positive reasons: a beginning, fine-tuning, the moral law, the resurrection. Pick one and let us test it.']
    ],
    facts: [['Russell\'s teapot comes from an essay commissioned in 1952 and unpublished in his lifetime.', 'Bertrand Russell, "Is There a God?" (1952)'], ['The Flying Spaghetti Monster began as a satirical letter to a school board.', 'Bobby Henderson, open letter to the Kansas State Board of Education (2005)']],
    refs: ['Romans 1:20', 'Acts 17:24-28', 'Hebrews 11:3']
  },
  es: {
    q: 'Creer en Dios es como creer en el Monstruo del Espagueti Volador.',
    clarify: ['¿Qué razones da la gente para creer en el Monstruo?', '¿En qué argumentos a favor de Dios estás pensando?'],
    assume: ['Que Dios sería un objeto más dentro del universo.', 'Que no hay más pruebas de Dios que de un ser inventado.', 'Que los creyentes argumentan «no puedes refutarlo, así que es verdad».'],
    flow: [
      ['them', 'Dios es como el Monstruo del Espagueti Volador.'],
      ['you', '¿Qué pruebas da la gente del Monstruo?'],
      ['them', 'Ninguna. Esa es la gracia.'],
      ['you', 'Entonces la comparación solo funciona si tampoco hay pruebas de Dios. ¿Miramos qué dicen de verdad los argumentos?'],
      ['land', 'El Monstruo se inventó en 2005 para hacer una broma. Por qué existe algo es una pregunta más antigua y más difícil.']
    ],
    answers: [
      ['Breve', 'El Monstruo y la tetera de Russell son objetos dentro del universo, hechos de materia, inventados en una fecha conocida. Nadie argumenta a su favor desde el comienzo del universo, la ley moral o una resurrección histórica. La comparación solo funciona si esos argumentos no existen. Existen. ¿Cuál has mirado?'],
      ['Otra pregunta', 'La cuestión de Dios no es «¿hay una cosa más ahí fuera?», sino «¿por qué existe algo, y por qué es inteligible?». Una tetera no responde a eso. Un Creador necesario y personal es una respuesta candidata. Puedes rechazarla, pero no es el mismo tipo de afirmación.']
    ],
    comebacks: [
      ['Tú también eres ateo respecto a Zeus; es lo mismo.', 'Zeus nació, tuvo padres y vivía en un monte: un ser dentro del mundo. El teísmo clásico pregunta por el origen del mundo mismo. Rechazar a Zeus y aceptar a Dios no es incoherente; responden a preguntas distintas.'],
      ['Solo crees porque no puedo refutarlo.', 'Sería una mala razón, de acuerdo. Creo por razones positivas: un comienzo, el ajuste fino, la ley moral, la resurrección. Elige una y la ponemos a prueba.']
    ],
    facts: [['La tetera de Russell procede de un ensayo encargado en 1952 que no se publicó en vida del autor.', 'Bertrand Russell, «Is There a God?» (1952)'], ['El Monstruo del Espagueti Volador nació como carta satírica a una junta escolar.', 'Bobby Henderson, carta abierta a la Junta de Educación de Kansas (2005)']],
    refs: ['Romanos 1:20', 'Hechos 17:24-28', 'Hebreos 11:3']
  },
  read: [['reasonable-faith', 3, 'The arguments for God, set out formally.', 'Los argumentos a favor de Dios, expuestos formalmente.'], ['handbook', 3, 'Twenty arguments for God, a page each.', 'Veinte argumentos a favor de Dios, una página cada uno.']]
});

Q({ id: 'natural-evil', g: 'skeptic', heat: 3, moves: ['bridge', 'clarify', 'ground'],
  en: {
    q: 'Why does God allow earthquakes and children with cancer?',
    clarify: ['Is this a question you are asking for someone you love?', 'What would you expect a good God to do?'],
    assume: ['That a good God would prevent all suffering we cannot see a reason for.', 'That if we cannot see a reason, there is none.', 'That a world with fixed natural laws could give us every good thing without any danger.'],
    flow: [
      ['them', 'Why does God allow earthquakes and children with cancer?'],
      ['you', 'Can I ask first: is this abstract for you, or has it touched someone you love?'],
      ['fork', ['If personal: listen. Ask their name. The argument can wait.', 'If abstract: what would you expect a good God to do?']],
      ['you', 'If this is really unjust, and I think it is, we are appealing to a justice beyond nature.'],
      ['land', 'Christianity does not explain every tear. It says God entered our suffering, and will wipe every tear away.']
    ],
    answers: [
      ['Short', 'I do not know why this child, this earthquake. Neither does anyone. But the Christian answer is not a theory; it is a person. God did not stay out of suffering: He took it on, on the cross. And He promises a world where "death shall be no more" (Rev 21:4).'],
      ['Stable laws', 'A world with fixed laws, where fire warms, is a world where fire can burn. The same plate tectonics that cause earthquakes recycle carbon and keep the planet habitable. That does not make any loss less painful, but it shows the choice is not as simple as "a world with no dangers".'],
      ['The standard', 'If there is no God, a child\'s cancer is terrible, but not unjust: there is no one to appeal to. Your outrage is right, and it points beyond nature to a justice nature cannot supply. Scripture shares the outrage: death is "the last enemy" (1 Cor 15:26).']
    ],
    defuse: 'If they have lost someone, stop arguing. Ask their name and listen. Grief needs presence before answers: "weep with those who weep" (Rom 12:15).',
    comebacks: [
      ['An all-powerful God could make a world without suffering.', 'Could He make a world with stable laws, free creatures and real consequences, and no possibility of harm? It is not obvious that such a world is coherent. Christianity says He will make a world without suffering, but by redeeming history, not by skipping it.'],
      ['Then God is either cruel or not there.', 'Those are not the only options. A third: God has reasons we cannot see from inside one life, and has shown His character where we can see it, at the cross. We do not trust Him because we understand everything, but because of what He did.']
    ],
    facts: [['Plate tectonics drives the long-term carbon cycle that keeps Earth habitable.', 'Peter Ward, Donald Brownlee, Rare Earth (2000)']],
    refs: ['Romans 8:18-23', 'Revelation 21:4', '1 Corinthians 15:26', 'John 11:35', 'Romans 12:15']
  },
  es: {
    q: '¿Por qué permite Dios los terremotos y que haya niños con cáncer?',
    clarify: ['¿Es una pregunta que haces por alguien a quien quieres?', '¿Qué esperarías que hiciera un Dios bueno?'],
    assume: ['Que un Dios bueno impediría todo sufrimiento cuyo motivo no vemos.', 'Que si no vemos un motivo, no lo hay.', 'Que un mundo con leyes naturales fijas podría darnos todo lo bueno sin ningún peligro.'],
    flow: [
      ['them', '¿Por qué permite Dios los terremotos y los niños con cáncer?'],
      ['you', 'Antes, ¿puedo preguntarte si es algo abstracto para ti, o te ha tocado con alguien a quien quieres?'],
      ['fork', ['Si es personal: escucha. Pregunta su nombre. El argumento puede esperar.', 'Si es abstracto: ¿qué esperarías que hiciera un Dios bueno?']],
      ['you', 'Si esto es de verdad injusto, y creo que lo es, estamos apelando a una justicia que está más allá de la naturaleza.'],
      ['land', 'El cristianismo no explica cada lágrima. Dice que Dios entró en nuestro sufrimiento, y que enjugará toda lágrima.']
    ],
    answers: [
      ['Breve', 'No sé por qué este niño, este terremoto. Nadie lo sabe. Pero la respuesta cristiana no es una teoría; es una persona. Dios no se quedó fuera del sufrimiento: lo cargó, en la cruz. Y promete un mundo donde «ya no habrá muerte» (Ap 21:4).'],
      ['Leyes estables', 'Un mundo con leyes fijas, donde el fuego calienta, es un mundo donde el fuego puede quemar. La misma tectónica de placas que causa terremotos recicla el carbono y mantiene el planeta habitable. Eso no hace menos dolorosa ninguna pérdida, pero muestra que la elección no es tan simple como «un mundo sin peligros».'],
      ['El criterio', 'Si no hay Dios, el cáncer de un niño es terrible, pero no injusto: no hay nadie ante quien reclamar. Tu indignación es correcta, y apunta más allá de la naturaleza, a una justicia que la naturaleza no puede dar. La Escritura comparte esa indignación: la muerte es «el postrer enemigo» (1 Cor 15:26).']
    ],
    defuse: 'Si ha perdido a alguien, deja de argumentar. Pregunta su nombre y escucha. El duelo necesita presencia antes que respuestas: «llorad con los que lloran» (Rom 12:15).',
    comebacks: [
      ['Un Dios todopoderoso podría hacer un mundo sin sufrimiento.', '¿Podría hacer un mundo con leyes estables, criaturas libres y consecuencias reales, sin posibilidad de daño? No es evidente que ese mundo sea coherente. El cristianismo dice que hará un mundo sin sufrimiento, pero redimiendo la historia, no saltándosela.'],
      ['Entonces Dios es cruel o no existe.', 'No son las únicas opciones. Hay una tercera: Dios tiene razones que no vemos desde dentro de una sola vida, y ha mostrado su carácter donde sí podemos verlo, en la cruz. No confiamos en Él porque lo entendamos todo, sino por lo que hizo.']
    ],
    facts: [['La tectónica de placas impulsa el ciclo del carbono a largo plazo que mantiene la Tierra habitable.', 'Peter Ward, Donald Brownlee, Rare Earth (2000)']],
    refs: ['Romanos 8:18-23', 'Apocalipsis 21:4', '1 Corintios 15:26', 'Juan 11:35', 'Romanos 12:15']
  },
  voices: [
    { by: 'lewis', book: 'problem-of-pain', loc: 6, exact: true,
      en: 'God whispers to us in our pleasures, speaks in our conscience, but shouts in our pains: it is His megaphone to rouse a deaf world.',
      es: 'Dios nos susurra en nuestros placeres, nos habla en nuestra conciencia, pero nos grita en nuestros dolores: es su megáfono para despertar a un mundo sordo.' }
  ],
  read: [['problem-of-pain', 2, 'Why a world of fixed laws makes pain possible.', 'Por qué un mundo de leyes fijas hace posible el dolor.'], ['grief-observed', null, 'Lewis after his wife\'s death: faith that does not pretend.', 'Lewis tras la muerte de su mujer: una fe que no finge.'], ['reason-for-god', 2]]
});

Q({ id: 'extraordinary-claims', g: 'skeptic', heat: 1, moves: ['clarify', 'mirror', 'burden'],
  en: {
    q: 'Extraordinary claims require extraordinary evidence.',
    clarify: ['What would count as extraordinary evidence for you?', 'Who decides in advance what is extraordinary?'],
    assume: ['That something is "extraordinary" simply because the skeptic finds it unlikely before looking at the evidence.', 'That historical evidence must be of a special kind when the event is a miracle.', 'That the slogan is obviously true and needs no explanation.'],
    flow: [
      ['them', 'Extraordinary claims require extraordinary evidence.'],
      ['you', 'What would count as extraordinary evidence for you?'],
      ['them', 'I don\'t know. Something I could see myself.'],
      ['you', 'So ordinary evidence (testimony, documents, an empty tomb) could never be enough, however much of it there is?'],
      ['land', 'Claims need *sufficient* evidence. The question is whether the evidence for the resurrection is sufficient, not whether it is exotic.']
    ],
    answers: [
      ['Short', 'Every claim needs sufficient evidence. But "extraordinary" is in the eye of the beholder: to a naturalist any miracle is extraordinary, so no evidence is ever enough. That is not a standard; it is a filter. Let us ask instead: what is the best explanation of the facts we have?'],
      ['Mirror', 'A universe from nothing, life from non-life, consciousness from matter: all extraordinary, and accepted on ordinary evidence by many skeptics. Even a lottery win, wildly improbable, is believed on a newspaper report. Enough ordinary evidence can establish an extraordinary event.']
    ],
    comebacks: [
      ['A miracle is always less likely than a mistake.', 'Only if you already know miracles do not happen, which is the question. How likely a resurrection is depends on whether God exists. If He does, raising Jesus is not unlikely at all.'],
      ['I would need to see it myself.', 'Do you believe anything in history you did not see? That Caesar crossed the Rubicon? We believe it on testimony. The question is whether the testimony for the resurrection is good. Let us look at it.']
    ],
    facts: [['The slogan was popularised by Carl Sagan; earlier versions go back to Laplace and Hume.', 'Carl Sagan, Cosmos (TV series, 1980), episode 12']],
    refs: ['1 Corinthians 15:3-8', 'Luke 1:1-4', 'Acts 26:26']
  },
  es: {
    q: 'Las afirmaciones extraordinarias requieren pruebas extraordinarias.',
    clarify: ['¿Qué contaría para ti como prueba extraordinaria?', '¿Quién decide de antemano qué es extraordinario?'],
    assume: ['Que algo es «extraordinario» simplemente porque al escéptico le parece improbable antes de mirar las pruebas.', 'Que las pruebas históricas deben ser de un tipo especial cuando se trata de un milagro.', 'Que la frase es obviamente verdadera y no hace falta explicarla.'],
    flow: [
      ['them', 'Las afirmaciones extraordinarias requieren pruebas extraordinarias.'],
      ['you', '¿Qué contaría para ti como prueba extraordinaria?'],
      ['them', 'No sé. Algo que pudiera ver yo mismo.'],
      ['you', 'Entonces, ¿las pruebas corrientes (testimonios, documentos, una tumba vacía) nunca bastarían, por muchas que haya?'],
      ['land', 'Las afirmaciones necesitan pruebas *suficientes*. La pregunta es si las de la resurrección lo son, no si son exóticas.']
    ],
    answers: [
      ['Breve', 'Toda afirmación necesita pruebas suficientes. Pero «extraordinario» depende de quien mira: para un naturalista todo milagro es extraordinario, así que ninguna prueba basta nunca. Eso no es un criterio; es un filtro. Preguntemos mejor: ¿cuál es la mejor explicación de los hechos que tenemos?'],
      ['Espejo', 'Un universo de la nada, vida a partir de lo inerte, conciencia a partir de materia: todo extraordinario, y muchos escépticos lo aceptan con pruebas corrientes. Incluso un premio de lotería, tremendamente improbable, se cree por una noticia en el periódico. Bastantes pruebas corrientes pueden establecer un hecho extraordinario.']
    ],
    comebacks: [
      ['Un milagro siempre es menos probable que un error.', 'Solo si ya sabes que los milagros no ocurren, que es justo lo que discutimos. Lo probable que sea una resurrección depende de si Dios existe. Si existe, que resucite a Jesús no es improbable en absoluto.'],
      ['Necesitaría verlo con mis propios ojos.', '¿Crees algo de la historia que no has visto? ¿Que César cruzó el Rubicón? Lo creemos por testimonio. La cuestión es si el testimonio de la resurrección es bueno. Mirémoslo.']
    ],
    facts: [['El eslogan lo popularizó Carl Sagan; hay versiones anteriores en Laplace y Hume.', 'Carl Sagan, Cosmos (serie, 1980), episodio 12']],
    refs: ['1 Corintios 15:3-8', 'Lucas 1:1-4', 'Hechos 26:26']
  },
  voices: [
    { by: 'lewis', book: 'miracles', loc: 8, exact: false,
      en: 'Lewis argues that a miracle does not break the laws of nature. The laws tell us what happens if nothing interferes; a miracle is a new event fed into nature from outside, after which the laws carry on as usual. The real question is not whether nature allows it, but whether there is anything outside nature.',
      es: 'Lewis sostiene que un milagro no rompe las leyes de la naturaleza. Las leyes dicen qué ocurre si nada interfiere; un milagro es un acontecimiento nuevo que entra en la naturaleza desde fuera, y después las leyes siguen su curso. La cuestión no es si la naturaleza lo permite, sino si hay algo fuera de la naturaleza.' }
  ],
  read: [['miracles', 8], ['case-resurrection', null, 'The minimal facts most historians accept.', 'Los hechos mínimos que aceptan la mayoría de historiadores.'], ['cold-case', null, 'Testing the Gospels as eyewitness statements.', 'Los Evangelios examinados como declaraciones de testigos.']]
});

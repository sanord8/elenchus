/* Wave 11 (2026-11-17): related-question links for questions that had none, and eight new paths
   so every question sits on at least one path. Prompts are questions for the group, not answers. */

[
  ['pray-to-saints', ['sola-scriptura', 'james-faith-works']],
  ['prophecy-after-fact', ['old-book', 'telephone-game']],
  ['bible-facts-wrong', ['contradictions', 'genesis-literal']],
  ['free-will-illusion', ['morality-evolution', 'just-animals']],
  ['religion-anti-intellectual', ['faith-no-evidence', 'church-vs-science']],
  ['nihilism-fine', ['meaning-you-give', 'good-without-god']],
  ['judas-death', ['contradictions']],
  ['ahaziah-age', ['telephone-game', 'contradictions']],
  ['census-quirinius', ['gospels-anonymous', 'jesus-myth']],
  ['adulteress-pericope', ['telephone-game', 'mark-ending']],
  ['mark-ending', ['resurrection-impossible', 'comma-johanneum']],
  ['comma-johanneum', ['trinity-math']],
  ['jesus-social-revolutionary', ['jesus-never-claimed-god', 'paul-invented']],
  ['bible-moral-arc', ['old-book', 'ot-moral-monster', 'bible-slavery']],
  ['hell-invention', ['hell-loving-god', 'never-heard']],
  ['isaiah-53-israel', ['prophecy-after-fact', 'messiah-not-come']],
  ['why-not-torah', ['paul-invented', 'rules-no-fun']],
  ['messiah-not-come', ['resurrection-impossible']],
  ['jesus-is-the-father', ['trinity-math', 'jw-a-god']],
  ['baptism-jesus-name', ['jesus-is-the-father']],
  ['muhammad-best-example', ['islam-liberated-women', 'quran-challenge']]
].forEach(function (p) { X(p[0], { see: p[1] }); });

QA.paths.push(
  { id: 'spain',
    en: { name: 'In Spain', sum: 'What a Spanish evangelical hears at work, at home and at school. Our history matters here: listen to the stories behind the questions.' },
    es: { name: 'En España', sum: 'Lo que oye un evangélico español en el trabajo, en casa y en clase. Aquí la historia pesa: escucha lo que hay detrás de cada pregunta.' },
    steps: [
      ['evangelicals-sect', 'What do people around you think evangelicals are?', '¿Qué cree la gente de tu entorno que son los evangélicos?'],
      ['nominal-catholic', 'What is the difference between a label and a faith?', '¿Qué diferencia hay entre una etiqueta y una fe?'],
      ['mary-honour', 'How can we speak of Mary with warmth and still point to Christ?', '¿Cómo podemos hablar de María con cariño y seguir señalando a Cristo?'],
      ['church-franco', 'What did Spanish Protestants live through under Franco? Ask an older believer.', '¿Qué vivieron los protestantes españoles con Franco? Pregúntaselo a un creyente mayor.'],
      ['church-abuse', 'What does your church do to protect children?', '¿Qué hace tu iglesia para proteger a los niños?']
    ] },

  { id: 'hard-times',
    en: { name: 'When believing is hard', sum: 'For young believers going through fear, sadness or friends leaving. Not a debate: answer as a friend, and know when to bring in a pastor or a doctor.' },
    es: { name: 'Cuando cuesta creer', sum: 'Para creyentes jóvenes que pasan por miedo, tristeza o amigos que se van. No es un debate: responde como amigo y sabe cuándo pedir ayuda a un pastor o a un médico.' },
    steps: [
      ['unpardonable-sin', 'What does the fear itself tell us about where your heart is?', '¿Qué nos dice el propio miedo sobre dónde está tu corazón?'],
      ['depression-faith', 'How did God care for Elijah when he wanted to die?', '¿Cómo cuidó Dios de Elías cuando quería morirse?'],
      ['god-silent', 'Which psalm says what you feel right now?', '¿Qué salmo dice lo que sientes ahora mismo?'],
      ['friends-deconstructing', 'How can you stay a good friend to someone who is leaving?', '¿Cómo puedes seguir siendo buen amigo de alguien que se está yendo?'],
      ['porn-shame', 'Why does hiding make a struggle stronger?', '¿Por qué esconder una lucha la hace más fuerte?'],
      ['assurance', 'Who is holding whom?', '¿Quién sujeta a quién?']
    ] },

  { id: 'muslim-friend',
    en: { name: 'With a Muslim friend', sum: 'The questions a Muslim friend is most likely to raise, in the order they usually come up. Listen first: most Muslims know Jesus as a prophet and honour Him.' },
    es: { name: 'Con un amigo musulmán', sum: 'Las preguntas que más suele plantear un amigo musulmán, en el orden en que suelen salir. Escucha primero: la mayoría de los musulmanes conocen a Jesús como profeta y lo honran.' },
    steps: [
      ['where-jesus-said-god', 'How would you show who Jesus is without one magic sentence?', '¿Cómo mostrarías quién es Jesús sin una sola frase mágica?'],
      ['not-crucified', 'Why does it matter so much whether Jesus died on the cross?', '¿Por qué importa tanto si Jesús murió en la cruz?'],
      ['bible-corrupted', 'What would you need to know to say a text has been changed?', '¿Qué tendrías que saber para decir que un texto se ha cambiado?'],
      ['muhammad-foretold', 'Why is it important to read a verse with the verses around it?', '¿Por qué es importante leer un versículo con los que lo rodean?'],
      ['quran-challenge', 'Can beauty prove that something comes from God?', '¿Puede la belleza demostrar que algo viene de Dios?'],
      ['muhammad-best-example', 'What makes someone a good example for every age?', '¿Qué hace que alguien sea un buen ejemplo para todas las épocas?'],
      ['islam-liberated-women', 'Compared with what? Why does the comparison matter?', '¿Comparado con qué? ¿Por qué importa con qué comparamos?']
    ] },

  { id: 'door-knockers',
    en: { name: 'Jehovah\'s Witnesses at the door', sum: 'For when Jehovah\'s Witnesses come to talk. Be kind: they are usually sincere, and many fear losing family if they doubt.' },
    es: { name: 'Testigos de Jehová a la puerta', sum: 'Para cuando vienen a hablar los Testigos de Jehová. Sé amable: suelen ser sinceros, y muchos temen perder a su familia si dudan.' },
    steps: [
      ['jw-governing-body', 'How do you test someone who says they speak for God?', '¿Cómo pones a prueba a alguien que dice hablar en nombre de Dios?'],
      ['jw-1914', 'What should we conclude when a predicted date does not come true?', '¿Qué deberíamos concluir cuando una fecha anunciada no se cumple?'],
      ['jw-michael', 'Why does Hebrews 1 compare Jesus with the angels at all?', '¿Por qué Hebreos 1 compara a Jesús con los ángeles?'],
      ['jw-holy-spirit-force', 'What can a person do that a force cannot?', '¿Qué puede hacer una persona que no puede hacer una fuerza?'],
      ['jw-blood', 'Are God\'s laws meant to protect life or to cost it?', '¿Las leyes de Dios están para proteger la vida o para costarla?']
    ] },

  { id: 'lds-missionaries',
    en: { name: 'Latter-day Saint missionaries', sum: 'For when the missionaries in white shirts stop to talk. They are often young and far from home: offer friendship as well as questions.' },
    es: { name: 'Misioneros mormones', sum: 'Para cuando los misioneros de camisa blanca se paran a hablar. Suelen ser jóvenes y estar lejos de casa: ofrece amistad además de preguntas.' },
    steps: [
      ['lds-burning-bosom', 'When has a strong feeling misled you?', '¿Cuándo te ha engañado un sentimiento fuerte?'],
      ['book-of-mormon', 'How would you test a new book that claims to come from God?', '¿Cómo pondrías a prueba un libro nuevo que dice venir de Dios?'],
      ['lds-god-was-man', 'What changes if God has always been God?', '¿Qué cambia si Dios siempre ha sido Dios?'],
      ['lds-great-apostasy', 'If the church disappeared, what would Jesus\' promise mean?', 'Si la iglesia desapareció, ¿qué significaría la promesa de Jesús?'],
      ['lds-archaeology', 'Why do we expect history to leave traces?', '¿Por qué esperamos que la historia deje rastro?'],
      ['lds-baptism-dead', 'Can anyone believe on someone else\'s behalf?', '¿Puede alguien creer en nombre de otro?']
    ] },

  { id: 'catholic-family',
    en: { name: 'A family conversation with Catholics', sum: 'Five questions about authority that Catholic friends and relatives often ask evangelicals. We share the creeds; this is a conversation within the family, not a fight.' },
    es: { name: 'Conversación en familia con católicos', sum: 'Cinco preguntas sobre la autoridad que amigos y familiares católicos suelen hacer a los evangélicos. Compartimos los credos: es una conversación en familia, no una pelea.' },
    steps: [
      ['sola-scriptura', 'What do we agree on before we disagree?', '¿En qué estamos de acuerdo antes de discrepar?'],
      ['church-gave-bible', 'Does recognising something give you authority over it?', '¿Reconocer algo te da autoridad sobre ello?'],
      ['peter-rock', 'What did Peter himself say about the rock (1 Peter 2:4-8)?', '¿Qué dijo el propio Pedro sobre la piedra (1 Pedro 2:4-8)?'],
      ['papal-infallibility', 'Does an infallible teacher remove the need to interpret?', '¿Un maestro infalible quita la necesidad de interpretar?'],
      ['james-faith-works', 'How can James and Paul both be right?', '¿Cómo pueden tener razón Santiago y Pablo a la vez?']
    ] },

  { id: 'catholic-practice',
    en: { name: 'Mass, Mary and the saints', sum: 'Five questions about Catholic practice. Many Catholics live these with deep devotion: start from what you share, and keep pointing to Christ.' },
    es: { name: 'La misa, la Virgen y los santos', sum: 'Cinco preguntas sobre la práctica católica. Muchos católicos las viven con mucha devoción: empieza por lo que compartís y sigue señalando a Cristo.' },
    steps: [
      ['eucharist', 'How do we meet Christ in the Lord\'s Supper?', '¿Cómo nos encontramos con Cristo en la Santa Cena?'],
      ['mary-honour', 'What did Mary herself tell people to do?', '¿Qué le dijo la propia María a la gente que hiciera?'],
      ['pray-to-saints', 'Why do we go straight to the Father through Christ?', '¿Por qué vamos directamente al Padre por medio de Cristo?'],
      ['confession-priest', 'Who have you confessed to, and what did it do for you?', '¿Con quién te has confesado alguna vez, y qué te aportó?'],
      ['purgatory', 'What did the cross pay for: part of our debt, or all of it?', '¿Qué pagó la cruz: parte de nuestra deuda, o toda?']
    ] },

  { id: 'science-faith',
    en: { name: 'Science and faith', sum: 'For the friend who thinks science has settled the question. The aim is to separate what science shows from the philosophy sometimes added to it.' },
    es: { name: 'Ciencia y fe', sum: 'Para el amigo que cree que la ciencia ya ha zanjado la cuestión. Se trata de separar lo que la ciencia muestra de la filosofía que a veces se le añade.' },
    steps: [
      ['church-vs-science', 'Which scientists of the past were believers?', '¿Qué científicos del pasado eran creyentes?'],
      ['evolution-disproves', 'Does explaining how something happens tell us whether anyone is behind it?', '¿Explicar cómo ocurre algo nos dice si hay alguien detrás?'],
      ['genesis-literal', 'What is Genesis 1 most interested in telling us?', '¿Qué le interesa más contarnos a Génesis 1?'],
      ['multiverse', 'Is an unseen explanation always unscientific?', '¿Una explicación que no se ve es siempre anticientífica?'],
      ['soul-brain', 'Is a thought the same as the brain activity that comes with it?', '¿Un pensamiento es lo mismo que la actividad cerebral que lo acompaña?'],
      ['morality-evolution', 'If evolution explains our feelings, does it explain whether they are true?', 'Si la evolución explica lo que sentimos, ¿explica si es verdad?'],
      ['prayer-useless', 'Can you test a friendship in a laboratory?', '¿Se puede poner a prueba una amistad en un laboratorio?']
    ] },

  { id: 'real-jesus',
    en: { name: 'The Bible and history', sum: 'Seven popular claims about the Bible, Jesus and the early church, and what the historical sources actually say.' },
    es: { name: 'La Biblia y la historia', sum: 'Siete afirmaciones populares sobre la Biblia, Jesús y la iglesia primitiva, y lo que dicen de verdad las fuentes históricas.' },
    steps: [
      ['jesus-myth', 'Which ancient sources outside the Bible mention Jesus?', '¿Qué fuentes antiguas fuera de la Biblia mencionan a Jesús?'],
      ['gospels-anonymous', 'How do we know who wrote any ancient book?', '¿Cómo sabemos quién escribió cualquier libro antiguo?'],
      ['constantine-canon', 'Which books did Christians already read before Nicaea?', '¿Qué libros leían ya los cristianos antes de Nicea?'],
      ['pagan-copycat', 'Where did the claim come from: an ancient text or a modern video?', '¿De dónde salió la afirmación: de un texto antiguo o de un vídeo moderno?'],
      ['virgin-birth', 'What is the difference between a god who desires a woman and God who becomes a man?', '¿Qué diferencia hay entre un dios que desea a una mujer y Dios que se hace hombre?'],
      ['paul-invented', 'What did the first Christians believe before Paul wrote?', '¿Qué creían los primeros cristianos antes de que Pablo escribiera?'],
      ['exodus-archaeology', 'What is the difference between "not found" and "did not happen"?', '¿Qué diferencia hay entre «no se ha encontrado» y «no ocurrió»?']
    ] },

  { id: 'body-identity',
    en: { name: 'Sex, the body and identity', sum: 'The most sensitive conversations. Someone in the room may be living this. Go slowly, listen more than you speak, and keep the person in front of the argument.' },
    es: { name: 'Sexo, cuerpo e identidad', sum: 'Las conversaciones más delicadas. Puede que alguien del grupo lo esté viviendo. Id despacio, escuchad más de lo que habláis y poned a la persona por delante del argumento.' },
    steps: [
      ['just-animals', 'What makes a human being valuable?', '¿Qué hace valioso a un ser humano?'],
      ['sex-before-marriage', 'What does a promise add to love?', '¿Qué añade una promesa al amor?'],
      ['love-is-love', 'What is marriage for?', '¿Para qué es el matrimonio?'],
      ['jesus-silent-homosexuality', 'How did Jesus treat people while keeping His teaching?', '¿Cómo trataba Jesús a la gente sin dejar de lado lo que enseñaba?'],
      ['gender-identity', 'How can we disagree with an idea and still love the person?', '¿Cómo podemos discrepar de una idea y seguir queriendo a la persona?'],
      ['abortion-rape', 'How do we care for both the woman and the child?', '¿Cómo cuidamos a la vez de la mujer y del niño?'],
      ['euthanasia', 'What does real compassion look like at the end of life?', '¿Cómo es la compasión de verdad al final de la vida?']
    ] },

  { id: 'classic-objections',
    en: { name: 'The classic objections', sum: 'Seven one-liners every Christian hears sooner or later. Each sounds final; each hides a question worth asking back.' },
    es: { name: 'Las objeciones de siempre', sum: 'Siete frases que todo cristiano oye tarde o temprano. Todas suenan definitivas; todas esconden una pregunta que merece la pena devolver.' },
    steps: [
      ['one-god-further', 'Is the God of the Bible one more god on a list?', '¿Es el Dios de la Biblia un dios más de una lista?'],
      ['born-christian', 'Where did you learn what you believe? Does that make it true or false?', '¿Dónde aprendiste lo que crees? ¿Eso lo hace verdadero o falso?'],
      ['crutch', 'Can people disbelieve because they want to?', '¿Se puede no creer porque uno quiere?'],
      ['good-without-god', 'What is the difference between knowing what is good and explaining why it exists?', '¿Qué diferencia hay entre saber qué está bien y explicar por qué existe el bien?'],
      ['heavy-rock', 'Is a contradiction something God cannot do, or nothing at all?', '¿Una contradicción es algo que Dios no puede hacer, o no es nada?'],
      ['religion-wars', 'Does misusing an idea prove the idea false?', '¿Abusar de una idea demuestra que la idea es falsa?'],
      ['old-book', 'Is a new idea better just because it is new?', '¿Una idea nueva es mejor solo por ser nueva?']
    ] },

  { id: 'what-bothers',
    en: { name: 'What bothers people about Christianity', sum: 'Not arguments so much as reactions: rules, money, colonialism, a judging God. Start by asking what lies behind the reaction.' },
    es: { name: 'Lo que molesta del cristianismo', sum: 'Más que argumentos, reacciones: normas, dinero, colonialismo, un Dios que juzga. Empieza preguntando qué hay detrás de la reacción.' },
    steps: [
      ['rules-no-fun', 'Which rules have made your life freer, not smaller?', '¿Qué normas han hecho tu vida más libre, no más pequeña?'],
      ['church-money', 'What does your church actually do with its money?', '¿Qué hace de verdad tu iglesia con su dinero?'],
      ['christianity-western', 'Where are most Christians in the world today?', '¿Dónde están hoy la mayoría de los cristianos del mundo?'],
      ['true-for-you', 'What is the difference between a taste and a truth?', '¿Qué diferencia hay entre un gusto y una verdad?'],
      ['ot-moral-monster', 'By what standard do we judge God?', '¿Con qué criterio juzgamos a Dios?'],
      ['noah-flood', 'Is the story more about the water or about what God is like?', '¿El relato habla más del agua o de cómo es Dios?'],
      ['hell-loving-god', 'Can someone who loves also be just?', '¿Puede quien ama ser también justo?']
    ] }
);

/* Unused book: Zacharias on life without God. */
X('nihilism-fine', { read: [['can-man-live', null, 'What follows, in thought and in life, if God does not exist.', 'Qué se sigue, en el pensamiento y en la vida, si Dios no existe.']] });
X('evangelicals-sect', { see: ['church-franco', 'nominal-catholic'] });

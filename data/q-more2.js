/* Wave 4: more skeptic and culture questions */
Q({ id: 'christianity-western', g: 'culture', heat: 2, moves: ['facts', 'clarify'],
  en: {
    q: 'Christianity is a white Western religion, imposed by colonisers.',
    clarify: ['Where do you think Christianity began?', 'Do you mean the faith itself, or how some Europeans used it?'],
    assume: ['That Christianity started in Europe.', 'That colonial abuse expresses Christian teaching.', 'That most Christians today are Western.'],
    flow: [
      ['them', 'Christianity is a white Western religion.'],
      ['you', 'Where do you think it began?'],
      ['them', 'In Europe, with Rome.'],
      ['you', 'It began with a Jew from Galilee, spread early to Ethiopia, Egypt, Syria and, by an ancient tradition, India, before much of Europe, and today most Christians live in Africa, Latin America and Asia.'],
      ['land', 'Christianity is not Western. It is the most widely spread faith in history, and the West received it too.']
    ],
    answers: [
      ['Short', 'Jesus was a Middle Eastern Jew. One of the first converts, an Ethiopian official, was baptised in Acts 8. Ethiopia\'s king adopted Christianity in the fourth century, centuries before many European peoples. Today most Christians live in the Global South. The faith was never a Western possession.'],
      ['Abuse', 'Some colonisers used the name of Christ to justify cruelty, and that must be called what it is. But the fiercest critics of that cruelty, such as Bartolomé de las Casas and Francisco de Vitoria, were Christians arguing from the Gospel.']
    ],
    defuse: 'Concede the real history of colonial abuse first and plainly. Then separate the faith from those who misused it.',
    comebacks: [
      ['Missionaries destroyed cultures.', 'Some did harm, and it is right to say so. But missionaries also wrote the first grammars and dictionaries of many languages. Translating the Bible into a people\'s own tongue often helped preserve their culture.'],
      ['Jesus is always painted white.', 'Paintings show the painter. Ethiopian icons show an African Jesus. The historical Jesus was a first-century Jew from Galilee.']
    ],
    facts: [['Most Christians live outside Europe and North America.', 'Pew Research Center, Global Christianity (2011)'], ['Bible translation into local languages often strengthened local cultures and identities.', 'Lamin Sanneh, Whose Religion Is Christianity? (2003)']],
    refs: ['Acts 8:26-40', 'Acts 2:5-11', 'Galatians 3:28', 'Revelation 7:9']
  },
  es: {
    q: 'El cristianismo es una religión blanca y occidental, impuesta por los colonizadores.',
    clarify: ['¿Dónde crees que empezó el cristianismo?', '¿Hablas de la fe en sí, o de cómo la usaron algunos europeos?'],
    assume: ['Que el cristianismo empezó en Europa.', 'Que el abuso colonial expresa la enseñanza cristiana.', 'Que la mayoría de los cristianos hoy son occidentales.'],
    flow: [
      ['them', 'El cristianismo es una religión blanca y occidental.'],
      ['you', '¿Dónde crees que empezó?'],
      ['them', 'En Europa, con Roma.'],
      ['you', 'Empezó con un judío de Galilea, llegó pronto a Etiopía, Egipto, Siria y, según una antigua tradición, a la India, antes que a gran parte de Europa, y hoy la mayoría de los cristianos vive en África, América Latina y Asia.'],
      ['land', 'El cristianismo no es occidental. Es la fe más extendida de la historia, y Occidente también la recibió.']
    ],
    answers: [
      ['Breve', 'Jesús era un judío de Oriente Medio. Uno de los primeros conversos, un alto funcionario etíope, se bautizó en Hechos 8. El rey de Etiopía adoptó el cristianismo en el siglo IV, siglos antes que muchos pueblos europeos. Hoy la mayoría de los cristianos vive en el Sur global. La fe nunca fue propiedad de Occidente.'],
      ['El abuso', 'Algunos colonizadores usaron el nombre de Cristo para justificar crueldades, y hay que llamarlo por su nombre. Pero los críticos más duros de esa crueldad, como Bartolomé de las Casas y Francisco de Vitoria, eran cristianos que argumentaban desde el Evangelio.']
    ],
    defuse: 'Reconoce primero, y claramente, la historia real del abuso colonial. Después separa la fe de quienes la usaron mal.',
    comebacks: [
      ['Los misioneros destruyeron culturas.', 'Algunos hicieron daño, y es justo decirlo. Pero los misioneros también escribieron las primeras gramáticas y diccionarios de muchas lenguas. Traducir la Biblia a la lengua de un pueblo a menudo ayudó a conservar su cultura.'],
      ['A Jesús siempre lo pintan blanco.', 'Las pinturas muestran al pintor. Los iconos etíopes muestran a un Jesús africano. El Jesús histórico era un judío de Galilea del siglo I.']
    ],
    facts: [['La mayoría de los cristianos vive fuera de Europa y Norteamérica.', 'Pew Research Center, Global Christianity (2011)'], ['Traducir la Biblia a las lenguas locales a menudo fortaleció las culturas e identidades locales.', 'Lamin Sanneh, Whose Religion Is Christianity? (2003)']],
    refs: ['Hechos 8:26-40', 'Hechos 2:5-11', 'Gálatas 3:28', 'Apocalipsis 7:9']
  },
  voices: [
    { by: 'lascasas', book: 'brevisima', exact: false,
      en: 'Las Casas, a former colonist turned friar, wrote this account for the Spanish crown to expose the massacres and enslavement of the native peoples. He argued that conquest by violence was contrary to the Gospel, which must be offered only by persuasion and example.',
      es: 'Las Casas, antiguo encomendero convertido en fraile, escribió esta relación para la Corona española denunciando las matanzas y la esclavitud de los pueblos indígenas. Sostuvo que la conquista violenta era contraria al Evangelio, que solo debe ofrecerse con persuasión y ejemplo.' }
  ],
  read: [['whose-religion', null, 'An African historian on Christianity as a world faith.', 'Un historiador africano sobre el cristianismo como fe mundial.'], ['brevisima'], ['relectio-indis']]
});

Q({ id: 'church-money', g: 'culture', heat: 1, moves: ['clarify', 'mirror', 'facts'],
  en: {
    q: 'The Church only wants your money.',
    clarify: ['Which church do you have in mind?', 'Have you seen how a local church spends its money?'],
    assume: ['That every church is like the worst televangelist.', 'That asking for gifts means greed.', 'That churches are funded by the state or by force.'],
    flow: [
      ['them', 'The Church only wants your money.'],
      ['you', 'Some preachers do, and Jesus condemned that. Which church are you thinking of?'],
      ['them', 'The ones on TV with private jets.'],
      ['you', 'Agreed, that is a scandal. Would you judge every charity by its worst fraud?'],
      ['land', 'Salvation is free. A church that sells it has stopped preaching the gospel.']
    ],
    answers: [
      ['Short', 'Jesus drove the money-changers out of the temple and said "you cannot serve God and money" (Matt 6:24). Paul worked making tents so as not to be a burden (1 Thess 2:9). The "prosperity gospel" is a distortion that most Christians reject. Most local churches are small, run by volunteers, and give away a great deal.'],
      ['Spain', 'In Spain, taxpayers may tick a box giving 0.7 % of their income tax to the Catholic Church; it is voluntary. Evangelical churches receive nothing from that box and live from their members\' voluntary giving. Ask to see a local church\'s accounts: many publish them.']
    ],
    comebacks: [
      ['Then why do they ask for tithes?', 'In the New Testament giving is free and cheerful (2 Cor 9:7), not a fee for God\'s favour. Nobody pays for salvation.'],
      ['The Vatican is full of treasures.', 'That is a fair question to put to the Catholic Church. It does not tell us whether Jesus rose from the dead, which is the question that matters most.']
    ],
    refs: ['Matthew 6:24', 'Matthew 21:12-13', '1 Thessalonians 2:9', 'Acts 20:33-35', '2 Corinthians 9:7', 'Isaiah 55:1']
  },
  es: {
    q: 'La Iglesia solo quiere tu dinero.',
    clarify: ['¿En qué iglesia estás pensando?', '¿Has visto en qué gasta su dinero una iglesia local?'],
    assume: ['Que todas las iglesias son como el peor telepredicador.', 'Que pedir donativos es codicia.', 'Que las iglesias se financian con dinero del Estado o a la fuerza.'],
    flow: [
      ['them', 'La Iglesia solo quiere tu dinero.'],
      ['you', 'Algunos predicadores sí, y Jesús lo condenó. ¿En qué iglesia piensas?'],
      ['them', 'En los de la tele con aviones privados.'],
      ['you', 'De acuerdo, es un escándalo. ¿Juzgarías a todas las ONG por su peor fraude?'],
      ['land', 'La salvación es gratis. Una iglesia que la vende ha dejado de predicar el evangelio.']
    ],
    answers: [
      ['Breve', 'Jesús echó a los cambistas del templo y dijo: «No podéis servir a Dios y a las riquezas» (Mt 6:24). Pablo trabajaba haciendo tiendas para no ser una carga (1 Tes 2:9). El «evangelio de la prosperidad» es una deformación que la mayoría de los cristianos rechaza. La mayoría de las iglesias locales son pequeñas, funcionan con voluntarios y dan mucho.'],
      ['España', 'En España, quien lo desea marca en la renta una casilla que asigna el 0,7 % de su IRPF a la Iglesia católica; es voluntario. Las iglesias evangélicas no reciben nada de esa casilla y viven de las ofrendas voluntarias de sus miembros. Pide ver las cuentas de una iglesia local: muchas las publican.']
    ],
    comebacks: [
      ['Entonces, ¿por qué piden el diezmo?', 'En el Nuevo Testamento dar es libre y alegre (2 Cor 9:7), no una tarifa por el favor de Dios. Nadie paga por la salvación.'],
      ['El Vaticano está lleno de tesoros.', 'Es una pregunta justa para la Iglesia católica. No nos dice si Jesús resucitó, que es la pregunta que más importa.']
    ],
    refs: ['Mateo 6:24', 'Mateo 21:12-13', '1 Tesalonicenses 2:9', 'Hechos 20:33-35', '2 Corintios 9:7', 'Isaías 55:1']
  },
  read: [['counterfeit-gods', null, 'Money as one of the idols of our age.', 'El dinero como uno de los ídolos de nuestro tiempo.']]
});

Q({ id: 'prayer-useless', g: 'skeptic', heat: 2, moves: ['clarify', 'facts', 'mirror'],
  en: {
    q: 'Prayer doesn\'t work. Studies have proved it.',
    clarify: ['Which study do you have in mind?', 'What would have to happen for you to say that prayer "works"?'],
    assume: ['That prayer is a technique for getting outcomes.', 'That God would let Himself be tested like a laboratory experiment.', 'That an unanswered request means no one heard.'],
    flow: [
      ['them', 'Prayer doesn\'t work. Studies prove it.'],
      ['you', 'Which study? And what would "working" mean?'],
      ['them', 'Patients who were prayed for didn\'t recover better.'],
      ['you', 'Could you test a friendship with a double-blind trial? Would your friend still talk to you if he knew he was being tested?'],
      ['land', 'Prayer is not a vending machine. It is talking to Someone who can say yes, no, or wait.']
    ],
    answers: [
      ['Short', 'The best-known study (STEP, 2006) found that prayer by strangers for heart-surgery patients made no measurable difference. Christians should not be surprised: prayer is not a technique that works on God, and Jesus refused to put God to the test (Matt 4:7). A God who could be measured like a drug would not be God.'],
      ['Jesus', 'Jesus Himself asked for the cup to pass and then said "not my will, but yours, be done" (Luke 22:42). The cup did not pass, and the world was saved through it. Unanswered requests are not unheard prayers.']
    ],
    defuse: 'Often behind this is a prayer that was not answered: a grandparent who died, parents who divorced. Ask gently before arguing about studies.',
    comebacks: [
      ['Then prayer is unfalsifiable.', 'Prayer is not a hypothesis about outcomes; it is speaking to someone. The real question is whether that Someone exists, and that we can test in other ways, such as the resurrection.'],
      ['I prayed for my grandmother and she died.', 'I am so sorry. Jesus wept at a grave He was about to empty (John 11:35). Unanswered prayer is real pain, and so is His presence in it.']
    ],
    facts: [['The STEP trial found no effect of intercessory prayer on recovery after cardiac bypass surgery.', 'H. Benson et al., American Heart Journal 151 (2006), pp. 934-942']],
    refs: ['Matthew 4:7', 'Luke 22:42', 'Matthew 7:7-11', '2 Corinthians 12:7-10', 'John 11:35', 'Philippians 4:6-7']
  },
  es: {
    q: 'La oración no funciona. Hay estudios que lo demuestran.',
    clarify: ['¿Qué estudio tienes en mente?', '¿Qué tendría que pasar para que digas que la oración «funciona»?'],
    assume: ['Que la oración es una técnica para conseguir resultados.', 'Que Dios se dejaría poner a prueba como en un experimento de laboratorio.', 'Que una petición no concedida significa que nadie la oyó.'],
    flow: [
      ['them', 'La oración no funciona. Los estudios lo demuestran.'],
      ['you', '¿Qué estudio? ¿Y qué significaría «funcionar»?'],
      ['them', 'Los pacientes por los que rezaban no se recuperaban mejor.'],
      ['you', '¿Podrías probar una amistad con un ensayo doble ciego? ¿Te seguiría hablando tu amigo si supiera que le estás poniendo a prueba?'],
      ['land', 'La oración no es una máquina expendedora. Es hablar con Alguien que puede decir sí, no o espera.']
    ],
    answers: [
      ['Breve', 'El estudio más conocido (STEP, 2006) halló que la oración de desconocidos por pacientes de cirugía cardiaca no producía una diferencia medible. A un cristiano no debería sorprenderle: la oración no es una técnica que funcione sobre Dios, y Jesús se negó a tentar a Dios (Mt 4:7). Un Dios que se pudiera medir como un fármaco no sería Dios.'],
      ['Jesús', 'Jesús mismo pidió que pasara de Él la copa y luego dijo: «no se haga mi voluntad, sino la tuya» (Lc 22:42). La copa no pasó, y por ella se salvó el mundo. Una petición no concedida no es una oración no escuchada.']
    ],
    defuse: 'A menudo detrás hay una oración no respondida: un abuelo que murió, unos padres que se separaron. Pregunta con delicadeza antes de discutir sobre estudios.',
    comebacks: [
      ['Entonces la oración es infalsable.', 'La oración no es una hipótesis sobre resultados; es hablar con alguien. La verdadera pregunta es si ese Alguien existe, y eso sí podemos examinarlo de otras maneras, como la resurrección.'],
      ['Recé por mi abuela y murió.', 'Lo siento mucho. Jesús lloró ante una tumba que estaba a punto de vaciar (Jn 11:35). La oración no respondida es un dolor real, y también lo es su presencia en ella.']
    ],
    facts: [['El ensayo STEP no halló efecto de la oración intercesora en la recuperación tras una cirugía de bypass coronario.', 'H. Benson et al., American Heart Journal 151 (2006), pp. 934-942']],
    refs: ['Mateo 4:7', 'Lucas 22:42', 'Mateo 7:7-11', '2 Corintios 12:7-10', 'Juan 11:35', 'Filipenses 4:6-7']
  },
  voices: [
    { by: 'lewis', book: 'worlds-last-night', loc: { en: '"The Efficacy of Prayer"', es: '«La eficacia de la oración»' }, exact: false,
      en: 'Lewis argues that prayer cannot be tested like a machine, because the person praying for a test result is not really praying. Prayer is a request to a Person who may grant or refuse it; if it worked automatically, it would be magic, not prayer.',
      es: 'Lewis sostiene que la oración no puede probarse como una máquina, porque quien reza para obtener un resultado de prueba no está orando de verdad. La oración es una petición a una Persona que puede concederla o negarla; si funcionara automáticamente, sería magia, no oración.' }
  ],
  read: [['worlds-last-night', { en: '"The Efficacy of Prayer"', es: '«La eficacia de la oración»' }]]
});

Q({ id: 'old-book', g: 'skeptic', heat: 1, moves: ['clarify', 'mirror', 'ground'],
  en: {
    q: 'The Bible is an old book. We\'ve moved on.',
    clarify: ['If we have moved on, where have we moved to?', 'Which part of it do you think is out of date?'],
    assume: ['That newer ideas are better because they are newer.', 'That we can speak of moral progress without a fixed standard that says what is better.', 'That modern values did not come from that old book.'],
    flow: [
      ['them', 'The Bible is an old book. We\'ve moved on.'],
      ['you', 'If we have moved on, where have we moved to?'],
      ['them', 'Equality, human rights, compassion.'],
      ['you', 'Where do you think those ideas came from? Historians trace many of them to that old book.'],
      ['land', 'Old is not the same as false, and new is not the same as true.']
    ],
    answers: [
      ['Short', 'Age does not decide truth. Pythagoras is old and still right. Lewis called the opposite mistake "chronological snobbery": assuming that whatever has gone out of date is discredited. Ask whether it is true, not when it was written.'],
      ['Progress', 'Progress means getting closer to a goal. If we have no fixed standard of good, we cannot say we are progressing, only changing. And the values you name, the equal worth of every person and care for the weak, were taught by that old book long before they were fashionable.']
    ],
    comebacks: [
      ['Old ideas were sexist and racist.', 'Some were. Some of our ideas will look terrible in a hundred years too. Judge ideas by truth, not by date.'],
      ['We don\'t need ancient rules.', 'Do you think "do not murder" and "love your neighbour" are outdated? Tell me which part, specifically.']
    ],
    facts: [['The Dead Sea Scrolls (c. 250 BC–AD 68) show the Hebrew text was transmitted with remarkable care for a thousand years.', 'Israel Museum, Shrine of the Book']],
    refs: ['Isaiah 40:8', 'Matthew 24:35', 'Hebrews 13:8', 'Ecclesiastes 1:9']
  },
  es: {
    q: 'La Biblia es un libro antiguo. Ya lo hemos superado.',
    clarify: ['Si lo hemos superado, ¿hacia dónde hemos avanzado?', '¿Qué parte crees que está desfasada?'],
    assume: ['Que las ideas nuevas son mejores por ser nuevas.', 'Que podemos hablar de progreso moral sin un criterio fijo que diga qué es mejor.', 'Que los valores modernos no vienen de ese libro antiguo.'],
    flow: [
      ['them', 'La Biblia es un libro antiguo. Ya lo hemos superado.'],
      ['you', 'Si lo hemos superado, ¿hacia dónde hemos avanzado?'],
      ['them', 'Hacia la igualdad, los derechos humanos, la compasión.'],
      ['you', '¿De dónde crees que salieron esas ideas? Los historiadores rastrean muchas de ellas hasta ese libro antiguo.'],
      ['land', 'Antiguo no es lo mismo que falso, y nuevo no es lo mismo que verdadero.']
    ],
    answers: [
      ['Breve', 'La edad no decide la verdad. Pitágoras es antiguo y sigue teniendo razón. Lewis llamó al error contrario «esnobismo cronológico»: suponer que lo que ha pasado de moda está desacreditado. Pregunta si es verdad, no cuándo se escribió.'],
      ['El progreso', 'Progresar es acercarse a una meta. Si no tenemos un criterio fijo de bien, no podemos decir que progresamos, solo que cambiamos. Y los valores que nombras, el igual valor de cada persona y el cuidado del débil, los enseñó ese libro antiguo mucho antes de que estuvieran de moda.']
    ],
    comebacks: [
      ['Las ideas antiguas eran machistas y racistas.', 'Algunas sí. Algunas de las nuestras parecerán terribles dentro de cien años. Juzga las ideas por su verdad, no por su fecha.'],
      ['No necesitamos normas antiguas.', '¿Crees que «no matarás» y «ama a tu prójimo» están desfasados? Dime qué parte, en concreto.']
    ],
    facts: [['Los manuscritos del mar Muerto (c. 250 a. C.–68 d. C.) muestran que el texto hebreo se transmitió con un cuidado notable durante mil años.', 'Museo de Israel, Santuario del Libro']],
    refs: ['Isaías 40:8', 'Mateo 24:35', 'Hebreos 13:8', 'Eclesiastés 1:9']
  },
  voices: [
    { by: 'lewis', book: 'surprised-by-joy', loc: 13, exact: true,
      en: 'Chronological snobbery, the uncritical acceptance of the intellectual climate common to our own age and the assumption that whatever has gone out of date is on that account discredited.',
      es: 'Esnobismo cronológico: la aceptación acrítica del clima intelectual propio de nuestra época y la suposición de que todo lo que ha pasado de moda está, por eso mismo, desacreditado.' },
    { by: 'lewis', book: 'mere-christianity', loc: [1, 5], exact: true,
      en: 'We all want progress. But progress means getting nearer to the place where you want to be. And if you have taken a wrong turning, then to go forward does not get you any nearer.',
      es: 'Todos queremos progreso. Pero progresar significa acercarse al lugar al que quieres llegar. Y si te has equivocado de camino, seguir adelante no te acerca nada.' }
  ],
  read: [['dominion', null, 'How Christian ideas shaped the values the West now takes for granted.', 'Cómo las ideas cristianas moldearon los valores que Occidente da hoy por supuestos.'], ['surprised-by-joy', 13]]
});

Q({ id: 'indifferent', g: 'skeptic', heat: 1, moves: ['clarify', 'roof'],
  en: {
    q: 'I don\'t really care whether God exists. It doesn\'t affect my life.',
    clarify: ['If you found out tomorrow that it was true, would nothing change?', 'Is it that you don\'t care, or that you think it can\'t be known?'],
    assume: ['That the question has no consequences.', 'That not deciding is a neutral option.', 'That being busy and happy answers the big questions of life.'],
    flow: [
      ['them', 'I don\'t care whether God exists.'],
      ['you', 'If you found out tomorrow that He does, would anything change?'],
      ['them', 'Well... probably, yes.'],
      ['you', 'Then it does affect your life. It might be the question that affects everything else.'],
      ['land', 'Indifference is still an answer. If God exists, nothing matters more.']
    ],
    answers: [
      ['Short', 'If God exists, then your life has a purpose, death is not the end, and you will meet Him. If He does not, then none of that is true. Few questions change more. Not deciding is deciding, for now, to live as if He did not exist.'],
      ['Gently', 'You do not have to be religious to be honest about this. Would you give the question an hour? Read one Gospel, Mark is short, and ask what you make of Jesus. That is all.']
    ],
    comebacks: [
      ['I\'m happy as I am.', 'I am glad. But happiness now does not answer what your life is for or what happens at death. Pascal said we keep busy precisely so we do not have to think about those questions.'],
      ['There\'s no way to know anyway.', 'That is a question about evidence, not about caring. Would you look at the evidence with me?']
    ],
    refs: ['Ecclesiastes 3:11', 'Mark 8:36', 'Hebrews 9:27', 'Acts 17:30-31', 'Luke 12:16-21']
  },
  es: {
    q: 'Me da igual si Dios existe. No afecta a mi vida.',
    clarify: ['Si mañana descubrieras que es verdad, ¿no cambiaría nada?', '¿Te da igual, o crees que no se puede saber?'],
    assume: ['Que la pregunta no tiene consecuencias.', 'Que no decidir es una opción neutral.', 'Que estar ocupado y ser feliz responde a las grandes preguntas de la vida.'],
    flow: [
      ['them', 'Me da igual si Dios existe.'],
      ['you', 'Si mañana descubrieras que existe, ¿cambiaría algo?'],
      ['them', 'Bueno... supongo que sí.'],
      ['you', 'Entonces sí afecta a tu vida. Quizá sea la pregunta que afecta a todo lo demás.'],
      ['land', 'La indiferencia también es una respuesta. Si Dios existe, nada importa más.']
    ],
    answers: [
      ['Breve', 'Si Dios existe, tu vida tiene un propósito, la muerte no es el final y te encontrarás con Él. Si no existe, nada de eso es verdad. Pocas preguntas cambian más cosas. No decidir es decidir, de momento, vivir como si no existiera.'],
      ['Con suavidad', 'No hace falta ser religioso para ser honesto con esto. ¿Le darías una hora a la pregunta? Lee un Evangelio, Marcos es corto, y pregúntate qué piensas de Jesús. Nada más.']
    ],
    comebacks: [
      ['Yo estoy bien así.', 'Me alegro. Pero estar bien ahora no responde para qué es tu vida ni qué pasa al morir. Pascal decía que nos mantenemos ocupados precisamente para no pensar en esas preguntas.'],
      ['De todas formas no se puede saber.', 'Eso es una cuestión de pruebas, no de interés. ¿Mirarías las pruebas conmigo?']
    ],
    refs: ['Eclesiastés 3:11', 'Marcos 8:36', 'Hebreos 9:27', 'Hechos 17:30-31', 'Lucas 12:16-21']
  },
  voices: [
    { by: 'pascal', book: 'pensees', loc: { en: 'fr. 418 (Lafuma)', es: 'fr. 418 (Lafuma)' }, exact: false,
      en: 'Pascal\'s wager begins here: you must wager; it is not optional, you are already embarked. Since you must choose, weigh what is at stake. If you bet on God and win, you win everything; if you lose, you lose nothing.',
      es: 'Así empieza la apuesta de Pascal: hay que apostar; no es opcional, ya estás embarcado. Puesto que tienes que elegir, sopesa lo que está en juego. Si apuestas por Dios y ganas, lo ganas todo; si pierdes, no pierdes nada.' },
    { by: 'lewis', book: 'god-in-the-dock', loc: { en: '"Christian Apologetics" (1945)', es: '«Apologética cristiana» (1945)' }, exact: true,
      en: 'Christianity is a statement which, if false, is of no importance, and, if true, of infinite importance. The only thing it cannot be is moderately important.',
      es: 'El cristianismo es una afirmación que, si es falsa, no tiene ninguna importancia y, si es verdadera, tiene una importancia infinita. Lo único que no puede ser es moderadamente importante.' }
  ],
  read: [['pensees', { en: 'fr. 418 (Lafuma)', es: 'fr. 418 (Lafuma)' }, 'The wager.', 'La apuesta.']]
});

/* Reading for the two questions that had none */
X('gender-identity', { read: [['love-thy-body', null, 'Body and person: a Christian view of sexuality and identity.', 'Cuerpo y persona: una visión cristiana de la sexualidad y la identidad.'], ['modern-self', null, 'How the idea of the self as inner feeling arose.', 'Cómo surgió la idea del yo como sentimiento interior.']] });
X('euthanasia', { read: [['love-thy-body', null, 'Personhood at the end of life.', 'La persona al final de la vida.']] });

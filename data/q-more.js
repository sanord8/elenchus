/* Wave 2: questions that link to witnesses, thinkers and argument maps */
Q({ id: 'show-yourself', g: 'skeptic', heat: 1, moves: ['clarify', 'mirror', 'facts'],
  en: {
    q: 'If God exists, why doesn\'t He just show Himself? Then I\'d believe.',
    clarify: ['What would count as God showing Himself?', 'If it happened tomorrow, how would you rule out a hallucination?'],
    assume: ['That the only obstacle to belief is a lack of evidence.', 'That God has never shown Himself (Christians say He did, in Jesus).', 'That more spectacular evidence would be accepted.'],
    flow: [
      ['them', 'If God showed Himself, I\'d believe.'],
      ['you', 'What would that look like for you?'],
      ['them', 'A voice from the sky. A miracle in front of me.'],
      ['you', 'Richard Dawkins was asked this. He said he\'d more likely think he was hallucinating. Would you?'],
      ['fork', ['If yes: then the problem is not evidence, but what we allow to count as evidence.', 'If no: then let\'s look at how God already showed Himself, in a person, in history.']],
      ['land', '"If they do not hear Moses and the Prophets, neither will they be convinced if someone should rise from the dead" (Luke 16:31).']
    ],
    answers: [
      ['Mirror', 'Ask what evidence would convince them, then ask if they would really accept it. When Dawkins was asked, he said even a voice from heaven would more likely be a hallucination. If no possible evidence is allowed to count, the issue is not evidence.'],
      ['He did', 'Christianity\'s claim is exactly that God showed Himself: "No one has ever seen God; the only God, who is at the Father\'s side, he has made him known" (John 1:18). Jesus said, "Whoever has seen me has seen the Father" (John 14:9). The question is not whether God appeared, but what we do with the one who did.'],
      ['The will', 'Jesus did miracles in public, and many still refused to believe (John 12:37). Philosopher Thomas Nagel admitted: "I want atheism to be true." Ask gently: "If Christianity were true, would you want it to be?"']
    ],
    refs: ['Luke 16:31', 'John 1:18', 'John 14:9', 'John 12:37', 'Romans 1:18-20', 'John 20:29']
  },
  es: {
    q: 'Si Dios existe, ¿por qué no se muestra? Entonces creería.',
    clarify: ['¿Qué contaría como que Dios se muestra?', 'Si ocurriera mañana, ¿cómo descartarías una alucinación?'],
    assume: ['Que el único obstáculo para creer es la falta de pruebas.', 'Que Dios nunca se ha mostrado (los cristianos dicen que lo hizo en Jesús).', 'Que una prueba más espectacular sería aceptada.'],
    flow: [
      ['them', 'Si Dios se mostrara, creería.'],
      ['you', '¿Cómo sería eso para ti?'],
      ['them', 'Una voz del cielo. Un milagro delante de mí.'],
      ['you', 'A Richard Dawkins le preguntaron eso. Dijo que más bien pensaría que estaba alucinando. ¿Y tú?'],
      ['fork', ['Si dice que sí: entonces el problema no son las pruebas, sino qué dejamos que cuente como prueba.', 'Si dice que no: entonces miremos cómo Dios ya se mostró, en una persona, en la historia.']],
      ['land', '«Si no oyen a Moisés y a los profetas, tampoco se persuadirán aunque alguno se levante de los muertos» (Lc 16:31).']
    ],
    answers: [
      ['Espejo', 'Pregunta qué prueba le convencería, y luego si de verdad la aceptaría. Cuando se lo preguntaron a Dawkins, dijo que incluso una voz del cielo sería más probablemente una alucinación. Si ninguna prueba posible puede contar, el problema no son las pruebas.'],
      ['Ya lo hizo', 'Lo que afirma el cristianismo es justamente que Dios se mostró: «A Dios nadie le vio jamás; el unigénito Hijo, que está en el seno del Padre, él le ha dado a conocer» (Jn 1:18). Jesús dijo: «El que me ha visto a mí, ha visto al Padre» (Jn 14:9). La pregunta no es si Dios apareció, sino qué hacemos con quien apareció.'],
      ['La voluntad', 'Jesús hizo milagros en público, y muchos aun así no creyeron (Jn 12:37). El filósofo Thomas Nagel admitió: «Quiero que el ateísmo sea verdad». Pregunta con suavidad: «Si el cristianismo fuera verdad, ¿querrías que lo fuera?».']
    ],
    refs: ['Lucas 16:31', 'Juan 1:18', 'Juan 14:9', 'Juan 12:37', 'Romanos 1:18-20', 'Juan 20:29']
  }
});

Q({ id: 'crutch', g: 'skeptic', heat: 1, moves: ['mirror', 'clarify', 'facts'],
  en: {
    q: 'Religion is a crutch. You believe because you want it to be true.',
    clarify: ['Does wanting something to be true make it false?', 'Could someone also disbelieve because they want God not to exist?'],
    assume: ['That the origin of a belief decides its truth.', 'That only believers believe for personal reasons.', 'That the Christian God is what people would naturally wish for.'],
    flow: [
      ['them', 'Religion is a crutch. Wish-fulfilment.'],
      ['you', 'If I want something to be true, does that make it false?'],
      ['them', 'No, but it explains why you believe.'],
      ['you', 'Thomas Nagel, an atheist philosopher, wrote: "I want atheism to be true." Does that explain his atheism?'],
      ['land', 'Motives can run both ways. So set them aside and ask: is it true?']
    ],
    answers: [
      ['Mirror', 'Freud said belief in God is wish-fulfilment. But unbelief can be too. Nagel admitted he hopes there is no God. Aldous Huxley wrote that "the philosophy of meaninglessness" liberated him from a morality that "interfered with our sexual freedom". If motives disprove beliefs, they disprove atheism as well. They disprove neither.'],
      ['Not a wish', 'A God invented to comfort us would not be holy, would not judge, and would not demand that we die to ourselves. The God of the Bible is often the opposite of what people wish for. And a crutch is not an insult if your leg is broken (Mark 2:17).']
    ],
    facts: [['Freud called religious ideas "illusions, fulfilments of the oldest, strongest and most urgent wishes of mankind".', 'S. Freud, The Future of an Illusion (1927), ch. 6']],
    refs: ['Mark 2:17', 'Romans 1:18', 'John 3:19-20']
  },
  es: {
    q: 'La religión es una muleta. Crees porque quieres que sea verdad.',
    clarify: ['¿Querer que algo sea verdad lo hace falso?', '¿No podría alguien también no creer porque quiere que Dios no exista?'],
    assume: ['Que el origen de una creencia decide si es verdad.', 'Que solo los creyentes creen por motivos personales.', 'Que el Dios cristiano es lo que la gente desearía de forma natural.'],
    flow: [
      ['them', 'La religión es una muleta. Un deseo cumplido.'],
      ['you', 'Si quiero que algo sea verdad, ¿eso lo hace falso?'],
      ['them', 'No, pero explica por qué crees.'],
      ['you', 'Thomas Nagel, filósofo ateo, escribió: «Quiero que el ateísmo sea verdad». ¿Eso explica su ateísmo?'],
      ['land', 'Los motivos van en ambas direcciones. Así que apártalos y pregunta: ¿es verdad?']
    ],
    answers: [
      ['Espejo', 'Freud dijo que creer en Dios es un deseo cumplido. Pero la incredulidad también puede serlo. Nagel admitió que espera que no haya Dios. Aldous Huxley escribió que «la filosofía de la falta de sentido» le liberó de una moral que «interfería con nuestra libertad sexual». Si los motivos refutan creencias, también refutan el ateísmo. No refutan ninguna.'],
      ['No es un deseo', 'Un Dios inventado para consolarnos no sería santo, no juzgaría y no exigiría morir a uno mismo. El Dios de la Biblia es a menudo lo contrario de lo que la gente desea. Y una muleta no es un insulto si tienes la pierna rota (Mc 2:17).']
    ],
    facts: [['Freud llamó a las ideas religiosas «ilusiones, cumplimientos de los deseos más antiguos, más fuertes y más apremiantes de la humanidad».', 'S. Freud, El porvenir de una ilusión (1927), cap. 6']],
    refs: ['Marcos 2:17', 'Romanos 1:18', 'Juan 3:19-20']
  }
});

Q({ id: 'pagan-copycat', g: 'bible', heat: 1, moves: ['burden', 'facts'],
  en: {
    q: 'Jesus is a copy of Horus, Mithras and other pagan gods.',
    clarify: ['Which ancient text says Horus was born of a virgin, or crucified?', 'Where did you first see this?'],
    assume: ['That these parallels come from ancient texts, not from modern books and videos.', 'That any similarity implies copying.'],
    flow: [
      ['them', 'Horus was born of a virgin on 25 December, had 12 disciples, was crucified and rose again.'],
      ['you', 'Interesting. Which ancient source says that?'],
      ['them', 'It\'s all over the internet. There was a documentary.'],
      ['you', 'So the source is a 2007 film, not an Egyptian text?'],
      ['land', 'The parallels evaporate when you read the primary sources. Even skeptical scholars reject the copycat theory.']
    ],
    answers: [
      ['Facts', 'In Egyptian myth, Isis conceives Horus with the reassembled body of Osiris: not a virgin birth. Mithras is born from a rock. Neither is crucified. The "parallels" mostly trace to 19th-century popular writers and the 2007 online film *Zeitgeist*, not to ancient texts. The Bible never says Jesus was born on 25 December.'],
      ['Scholars', 'Bart Ehrman, an agnostic critic of Christianity, dismisses the copycat theory in *Did Jesus Exist?* The Gospels are rooted in first-century Jewish monotheism, which despised pagan myths, and they name real places, rulers and dates.']
    ],
    refs: ['2 Peter 1:16', 'Luke 1:1-4', 'Luke 3:1-2']
  },
  es: {
    q: 'Jesús es una copia de Horus, Mitra y otros dioses paganos.',
    clarify: ['¿Qué texto antiguo dice que Horus nació de una virgen o fue crucificado?', '¿Dónde lo viste por primera vez?'],
    assume: ['Que esos parecidos salen de textos antiguos, y no de libros y vídeos modernos.', 'Que cualquier parecido implica copia.'],
    flow: [
      ['them', 'Horus nació de una virgen el 25 de diciembre, tuvo 12 discípulos, fue crucificado y resucitó.'],
      ['you', 'Interesante. ¿Qué fuente antigua lo dice?'],
      ['them', 'Está por todo internet. Había un documental.'],
      ['you', '¿Así que la fuente es una película de 2007, no un texto egipcio?'],
      ['land', 'Los paralelos se evaporan al leer las fuentes primarias. Incluso los especialistas escépticos rechazan la teoría de la copia.']
    ],
    answers: [
      ['Hechos', 'En el mito egipcio, Isis concibe a Horus con el cuerpo recompuesto de Osiris: no es un nacimiento virginal. Mitra nace de una roca. Ninguno es crucificado. Los «paralelos» vienen sobre todo de divulgadores del siglo XIX y de la película *Zeitgeist* (2007), no de textos antiguos. La Biblia nunca dice que Jesús naciera el 25 de diciembre.'],
      ['Especialistas', 'Bart Ehrman, crítico agnóstico del cristianismo, descarta la teoría de la copia en *Did Jesus Exist?* Los Evangelios nacen del monoteísmo judío del siglo I, que despreciaba los mitos paganos, y nombran lugares, gobernantes y fechas reales.']
    ],
    refs: ['2 Pedro 1:16', 'Lucas 1:1-4', 'Lucas 3:1-2']
  }
});

Q({ id: 'universe-from-nothing', g: 'skeptic', heat: 1, moves: ['clarify', 'suicide', 'facts'],
  en: {
    q: 'Physics shows the universe can come from nothing. No God needed.',
    clarify: ['What do you mean by "nothing"?', 'Is a law of physics nothing?'],
    assume: ['That the "nothing" of physics is literally nothing.', 'That laws of nature can cause things to exist.'],
    flow: [
      ['them', 'The universe can come from nothing. Hawking said so.'],
      ['you', 'What does he mean by nothing?'],
      ['them', 'A quantum vacuum, or the law of gravity.'],
      ['you', 'Is a vacuum full of energy, governed by laws, nothing?'],
      ['land', 'Physics describes how something changes into something else. It has never shown something coming from nothing.']
    ],
    answers: [
      ['Clarify', 'Hawking wrote: "Because there is a law such as gravity, the universe can and will create itself from nothing." But a law of gravity is not nothing. And for the universe to "create itself" it would have to exist before it existed. Nothing has no properties, no laws, no potential. From nothing, nothing comes.'],
      ['Laws', 'Laws describe what happens; they do not make anything happen. The law of addition has never put a coin in my pocket. As John Lennox puts it, nonsense remains nonsense even when talked by world-famous scientists. Philosopher of physics David Albert made a similar point about Lawrence Krauss\'s book.']
    ],
    facts: [['A universe that is, on average, expanding has a past boundary: it cannot be past-eternal.', 'A. Borde, A. Guth, A. Vilenkin, Physical Review Letters 90 (2003)'], ['Hawking\'s phrase comes from The Grand Design, ch. 8.', 'S. Hawking & L. Mlodinow, The Grand Design (2010)']],
    refs: ['Genesis 1:1', 'Hebrews 11:3', 'Colossians 1:16-17']
  },
  es: {
    q: 'La física demuestra que el universo puede surgir de la nada. No hace falta Dios.',
    clarify: ['¿Qué entiendes por «nada»?', '¿Una ley de la física es «nada»?'],
    assume: ['Que la «nada» de la física es literalmente nada.', 'Que las leyes de la naturaleza pueden hacer que algo exista.'],
    flow: [
      ['them', 'El universo puede surgir de la nada. Lo dijo Hawking.'],
      ['you', '¿Qué entiende él por nada?'],
      ['them', 'Un vacío cuántico, o la ley de la gravedad.'],
      ['you', '¿Un vacío lleno de energía, regido por leyes, es la nada?'],
      ['land', 'La física describe cómo algo se transforma en otra cosa. Nunca ha mostrado algo surgiendo de la nada.']
    ],
    answers: [
      ['Aclarar', 'Hawking escribió: «Porque existe una ley como la gravedad, el universo puede crearse y se creará a sí mismo de la nada». Pero una ley de la gravedad no es la nada. Y para «crearse a sí mismo» el universo tendría que existir antes de existir. La nada no tiene propiedades, ni leyes, ni potencial. De la nada, nada sale.'],
      ['Leyes', 'Las leyes describen lo que ocurre; no hacen que nada ocurra. La ley de la suma nunca me ha puesto una moneda en el bolsillo. Como dice John Lennox, un sinsentido sigue siéndolo aunque lo digan científicos famosos. El filósofo de la física David Albert dijo algo parecido sobre el libro de Lawrence Krauss.']
    ],
    facts: [['Un universo que, en promedio, se expande tiene un límite en el pasado: no puede ser eterno.', 'A. Borde, A. Guth, A. Vilenkin, Physical Review Letters 90 (2003)'], ['La frase de Hawking procede de El gran diseño, cap. 8.', 'S. Hawking y L. Mlodinow, El gran diseño (2010)']],
    refs: ['Génesis 1:1', 'Hebreos 11:3', 'Colosenses 1:16-17']
  }
});

Q({ id: 'morality-evolution', g: 'skeptic', heat: 1, moves: ['ground', 'roof', 'clarify'],
  en: {
    q: 'Morality is just a product of evolution.',
    clarify: ['Do you mean evolution explains why we *feel* things are wrong, or why they *are* wrong?', 'If our minds are only tuned for survival, can we trust them about truth?'],
    assume: ['That explaining a belief\'s origin settles whether it is true.', 'That moral feelings and moral facts are the same.', 'That reason is reliable even if it is only a survival tool.'],
    flow: [
      ['them', 'Morality is just evolution. It helped us survive.'],
      ['you', 'So is rape wrong, or just unhelpful to the species?'],
      ['them', 'It\'s wrong!'],
      ['you', 'Wrong even if it had helped survival?'],
      ['fork', ['If yes: then morality is more than evolution.', 'If no: then nothing is really wrong, only unfit.']],
      ['land', 'Evolution may explain how we come to know morality. It cannot make anything truly right or wrong.']
    ],
    answers: [
      ['Roof', 'If morality is only what helped our ancestors survive, then cruelty that helps survival would be good. Nobody believes that. Richard Dawkins himself wrote that a universe without God has "no evil and no good, nothing but blind, pitiless indifference". Nietzsche saw it too: give up the faith and you lose the right to its morality.'],
      ['Reason too', 'The same logic undercuts reason. Darwin felt the "horrid doubt" whether a mind evolved from animals can be trusted. Patricia Churchland: the brain is for "feeding, fleeing, fighting, and reproducing... Truth, whatever that is, definitely takes the hindmost." If so, why trust the theory of naturalism, which that brain produced? (Plantinga)']
    ],
    facts: [['Two leading evolutionists argue that morality is an illusion put in us by our genes.', 'M. Ruse & E. O. Wilson, "The Evolution of Ethics", New Scientist (1985)']],
    refs: ['Romans 2:14-15', 'Genesis 1:27']
  },
  es: {
    q: 'La moral es solo producto de la evolución.',
    clarify: ['¿Quieres decir que la evolución explica por qué *sentimos* que algo está mal, o por qué *está* mal?', 'Si nuestra mente solo está afinada para sobrevivir, ¿podemos fiarnos de ella sobre la verdad?'],
    assume: ['Que explicar el origen de una creencia decide si es verdadera.', 'Que sentimientos morales y hechos morales son lo mismo.', 'Que la razón es fiable aunque sea solo una herramienta de supervivencia.'],
    flow: [
      ['them', 'La moral es solo evolución. Nos ayudó a sobrevivir.'],
      ['you', 'Entonces, ¿la violación está mal, o solo es poco útil para la especie?'],
      ['them', '¡Está mal!'],
      ['you', '¿Mal incluso si hubiera ayudado a sobrevivir?'],
      ['fork', ['Si dice que sí: entonces la moral es más que evolución.', 'Si dice que no: entonces nada está realmente mal, solo es poco apto.']],
      ['land', 'La evolución quizá explique cómo llegamos a conocer la moral. No puede hacer que nada esté verdaderamente bien o mal.']
    ],
    answers: [
      ['Techo', 'Si la moral es solo lo que ayudó a sobrevivir a nuestros antepasados, la crueldad que ayudara a sobrevivir sería buena. Nadie lo cree. El propio Richard Dawkins escribió que un universo sin Dios no tiene «ni mal, ni bien, nada más que una indiferencia ciega y despiadada». Nietzsche también lo vio: abandona la fe y pierdes el derecho a su moral.'],
      ['También la razón', 'La misma lógica socava la razón. Darwin sentía la «horrible duda» de si una mente evolucionada a partir de animales es fiable. Patricia Churchland: el cerebro sirve para «alimentarse, huir, luchar y reproducirse... La verdad, sea lo que sea, queda decididamente en último lugar». Si es así, ¿por qué fiarse de la teoría naturalista que ese cerebro produjo? (Plantinga)']
    ],
    facts: [['Dos evolucionistas destacados sostienen que la moral es una ilusión que nos metieron los genes.', 'M. Ruse y E. O. Wilson, «The Evolution of Ethics», New Scientist (1985)']],
    refs: ['Romanos 2:14-15', 'Génesis 1:27']
  }
});

Q({ id: 'euthanasia', g: 'culture', heat: 3, moves: ['bridge', 'clarify', 'roof', 'facts'],
  en: {
    q: 'Euthanasia: my life, my choice. It\'s compassion.',
    clarify: ['Is the main reason that each person decides about their own life, or that suffering must be avoided?', 'If it is about deciding for yourself, why limit it to the sick?'],
    assume: ['That the safeguards will stay where they are drawn today.', 'That the choice is free of pressure from family, cost or feeling like a burden.', 'That the only alternatives are suffering or death.'],
    flow: [
      ['you', 'I agree that no one should suffer alone or without care. Can I ask why you support it?'],
      ['them', 'It\'s my life. My choice.'],
      ['you', 'Then why only for the terminally ill? Why not a healthy 20-year-old who wants to die?'],
      ['them', 'Because they could get better.'],
      ['you', 'So it isn\'t only about choice. It\'s a judgment that some lives are not worth living. Who makes that judgment?'],
      ['land', 'Compassion means "suffering with": staying, caring, relieving pain. Not removing the sufferer.']
    ],
    answers: [
      ['Roof', 'If the principle is autonomy, no limit makes sense: any adult who wishes to die should be helped. If the principle is suffering, consent stops being essential. Most supporters accept neither conclusion, which shows the principle is unstable. Where laws exist, limits have widened: Belgium removed the age limit for minors in 2014, and the Netherlands and Belgium allow it for psychiatric suffering.'],
      ['Pressure', 'A "right to die" quietly turns into a duty to think about dying. The elderly, disabled and poor feel it first. The answer to suffering is good palliative care, which in Spain still does not reach everyone who needs it, not a lethal injection.']
    ],
    defuse: 'Many people have watched someone they love die badly. Start there: "I\'m sorry. That must have been terrible." Grief first, argument later.',
    facts: [['Spain legalised euthanasia in 2021.', 'Ley Orgánica 3/2021, de regulación de la eutanasia'], ['Belgium extended euthanasia to minors without age limit in 2014.', 'Belgian law of 28 Feb 2014 amending the Euthanasia Act of 2002']],
    refs: ['Exodus 20:13', 'Psalm 31:15', 'Galatians 6:2', 'Job 1:21']
  },
  es: {
    q: 'Eutanasia: mi vida, mi decisión. Es compasión.',
    clarify: ['¿La razón principal es que cada uno decide sobre su vida, o que hay que evitar el sufrimiento?', 'Si es que cada uno decide, ¿por qué limitarla a los enfermos?'],
    assume: ['Que las salvaguardas se quedarán donde se fijan hoy.', 'Que la decisión está libre de presión familiar, económica o de sentirse una carga.', 'Que las únicas alternativas son sufrir o morir.'],
    flow: [
      ['you', 'Estoy de acuerdo en que nadie debería sufrir solo ni sin cuidados. ¿Puedo preguntarte por qué la apoyas?'],
      ['them', 'Es mi vida. Mi decisión.'],
      ['you', 'Entonces, ¿por qué solo para enfermos terminales? ¿Por qué no para un joven sano de 20 años que quiere morir?'],
      ['them', 'Porque podría mejorar.'],
      ['you', 'Entonces no se trata solo de decidir. Es un juicio de que algunas vidas no merecen vivirse. ¿Quién hace ese juicio?'],
      ['land', 'Compasión significa «padecer con»: quedarse, cuidar, aliviar el dolor. No eliminar a quien sufre.']
    ],
    answers: [
      ['Techo', 'Si el principio es la autonomía, ningún límite tiene sentido: cualquier adulto que desee morir debería recibir ayuda. Si el principio es el sufrimiento, el consentimiento deja de ser esencial. La mayoría de quienes la apoyan no aceptan ninguna de las dos conclusiones, lo que muestra que el principio es inestable. Donde hay leyes, los límites se han ampliado: Bélgica eliminó el límite de edad para menores en 2014, y Países Bajos y Bélgica la permiten por sufrimiento psiquiátrico.'],
      ['Presión', 'Un «derecho a morir» acaba convirtiéndose, sin que nadie lo diga, en el deber de planteárselo. Los mayores, los discapacitados y los pobres lo sienten primero. La respuesta al sufrimiento son unos buenos cuidados paliativos, que en España todavía no llegan a todos los que los necesitan, no una inyección letal.']
    ],
    defuse: 'Mucha gente ha visto morir mal a alguien querido. Empieza por ahí: «Lo siento. Debió de ser terrible». Primero el duelo, después el argumento.',
    facts: [['España legalizó la eutanasia en 2021.', 'Ley Orgánica 3/2021, de regulación de la eutanasia'], ['Bélgica extendió la eutanasia a menores sin límite de edad en 2014.', 'Ley belga del 28 feb 2014 que modifica la Ley de eutanasia de 2002']],
    refs: ['Éxodo 20:13', 'Salmo 31:15', 'Gálatas 6:2', 'Job 1:21']
  }
});

Q({ id: 'meaning-you-give', g: 'culture', heat: 1, moves: ['roof', 'clarify', 'mirror'],
  en: {
    q: 'Life has no built-in meaning. It means whatever you decide.',
    clarify: ['If you give your life meaning, can someone else decide yours means nothing?', 'Is a meaning you invent different from a game you make up?'],
    assume: ['That invented meaning can bear the weight of real suffering.', 'That we can live as if our choices matter while believing they do not.'],
    flow: [
      ['them', 'Life means whatever you decide.'],
      ['you', 'So if someone decides your life means nothing, are they wrong?'],
      ['them', 'For them, no. For me, yes.'],
      ['you', 'Then a torturer who finds meaning in cruelty has a meaningful life too?'],
      ['land', 'We cannot live as if meaning is made up. That hints it is real, and given.']
    ],
    answers: [
      ['Roof', 'If meaning is invented, it is like the rules of a game: binding only while you play. Bertrand Russell was honest about the result: life must be built "on the firm foundation of unyielding despair". Most people cannot live there. We act as if love, justice and sacrifice really matter.'],
      ['Given', 'Augustine: "You have made us for yourself, and our heart is restless until it rests in you." Meaning is not something we invent but something we receive: we were made by someone, for someone (Col 1:16).']
    ],
    refs: ['Ecclesiastes 1:2', 'Ecclesiastes 12:13', 'Colossians 1:16', 'John 10:10']
  },
  es: {
    q: 'La vida no tiene un sentido propio. Significa lo que tú decidas.',
    clarify: ['Si tú das sentido a tu vida, ¿otro puede decidir que la tuya no tiene ninguno?', '¿Un sentido inventado se diferencia de un juego que te inventas?'],
    assume: ['Que un sentido inventado puede soportar el peso de un sufrimiento real.', 'Que podemos vivir como si nuestras decisiones importaran creyendo que no importan.'],
    flow: [
      ['them', 'La vida significa lo que tú decidas.'],
      ['you', 'Entonces, si alguien decide que tu vida no significa nada, ¿se equivoca?'],
      ['them', 'Para él, no. Para mí, sí.'],
      ['you', '¿Entonces un torturador que encuentra sentido en la crueldad también tiene una vida con sentido?'],
      ['land', 'No podemos vivir como si el sentido fuera inventado. Eso indica que es real, y que es dado.']
    ],
    answers: [
      ['Techo', 'Si el sentido es inventado, es como las reglas de un juego: obligan solo mientras juegas. Bertrand Russell fue honesto con el resultado: hay que construir la vida «sobre el firme cimiento de una desesperación inquebrantable». Casi nadie puede vivir ahí. Actuamos como si el amor, la justicia y el sacrificio importaran de verdad.'],
      ['Dado', 'Agustín: «Nos hiciste, Señor, para ti, y nuestro corazón está inquieto hasta que descanse en ti». El sentido no es algo que inventamos sino algo que recibimos: fuimos hechos por alguien, para alguien (Col 1:16).']
    ],
    refs: ['Eclesiastés 1:2', 'Eclesiastés 12:13', 'Colosenses 1:16', 'Juan 10:10']
  }
});

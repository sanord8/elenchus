/* Answers by author: how famous thinkers answered the questions.
 * V(questionId, { by, book?, loc?, exact, en, es }). by = thinker id (library.js) or author id (core.js).
 * exact: true only for wording you can verify in the cited passage; otherwise paraphrase and set false.
 * To add an author: add them to QA.authors (core.js) or QA.thinkers, their books to books.js, then V() lines here. */

/* Thomas Aquinas, Summa Theologiae (Dominican Fathers translation) */
V('problem-of-evil', { by: 'aquinas', book: 'summa', loc: 'I, q. 2, a. 3, ad 1', exact: true,
  en: 'As Augustine says: "Since God is the highest good, He would not allow any evil to exist in His works, unless His omnipotence and goodness were such as to bring good even out of evil." This is part of the infinite goodness of God, that He should allow evil to exist, and out of it produce good.',
  es: 'Como dice Agustín: «Siendo Dios el sumo bien, no permitiría que hubiera mal alguno en sus obras si no fuera tan omnipotente y bueno que del mal sacara bien». Pertenece, pues, a la infinita bondad de Dios permitir que existan males para sacar de ellos bienes.' });
V('heavy-rock', { by: 'aquinas', book: 'summa', loc: 'I, q. 25, a. 3', exact: true,
  en: 'Whatever implies contradiction does not come within the scope of divine omnipotence, because it cannot have the aspect of possibility. Hence it is better to say that such things cannot be done, than that God cannot do them.',
  es: 'Lo que implica contradicción no cae bajo la omnipotencia divina, porque no puede tener razón de posible. Por eso es más exacto decir que tales cosas no pueden hacerse que decir que Dios no puede hacerlas.' });
V('who-made-god', { by: 'aquinas', book: 'summa', loc: { en: 'I, q. 2, a. 3 (second way)', es: 'I, q. 2, a. 3 (segunda vía)' }, exact: true,
  en: 'Now in efficient causes it is not possible to go on to infinity... Therefore it is necessary to admit a first efficient cause, to which everyone gives the name of God.',
  es: 'Ahora bien, en las causas eficientes no es posible proceder indefinidamente... Por tanto, es necesario admitir una causa eficiente primera, a la que todos llaman Dios.' });

/* Augustine */
V('no-absolute-truth', { by: 'augustine', book: 'city-of-god', loc: 'XI, 26', exact: false,
  en: 'Against the skeptics of his day, Augustine argued: even if I am mistaken, I exist, because someone who does not exist cannot be mistaken ("si fallor, sum"). Doubt itself proves that some things are certainly true.',
  es: 'Frente a los escépticos de su tiempo, Agustín argumentó: aunque me equivoque, existo, porque quien no existe no puede equivocarse («si fallor, sum»). La propia duda demuestra que algunas cosas son ciertamente verdad.' });
V('meaning-you-give', { by: 'augustine', book: 'confessions', loc: 'I, 1', exact: true,
  en: 'You have made us for yourself, and our heart is restless until it rests in you.',
  es: 'Nos hiciste, Señor, para ti, y nuestro corazón está inquieto hasta que descanse en ti.' });

/* C. S. Lewis */
V('jesus-never-claimed-god', { by: 'lewis', book: 'mere-christianity', loc: [2, 3], exact: true,
  en: 'I am trying here to prevent anyone saying the really foolish thing that people often say about Him: "I\'m ready to accept Jesus as a great moral teacher, but I don\'t accept His claim to be God." That is the one thing we must not say. A man who was merely a man and said the sort of things Jesus said would not be a great moral teacher.',
  es: 'Intento evitar que alguien diga la auténtica tontería que a menudo se dice de Él: «Estoy dispuesto a aceptar a Jesús como un gran maestro moral, pero no acepto que diga ser Dios». Eso es precisamente lo que no debemos decir. Un hombre que fuera solo un hombre y dijera las cosas que dijo Jesús no sería un gran maestro moral.' });
V('where-jesus-said-god', { by: 'lewis', book: 'mere-christianity', loc: [2, 3], exact: false,
  en: 'Lewis\'s trilemma: someone who claimed what Jesus claimed, forgiving sins against others and speaking as if He were the one chiefly offended, is either a madman, or something worse, or the Son of God, as he puts it (later summarised as "liar, lunatic or Lord"). "Great moral teacher" is the one option He did not leave open.',
  es: 'El trilema de Lewis: quien afirmó lo que Jesús afirmó, perdonando pecados cometidos contra otros y hablando como si Él fuera el principal ofendido, es un loco, o algo peor, o el Hijo de Dios, en sus palabras (resumido después como «mentiroso, loco o Señor»). «Gran maestro moral» es la única opción que no dejó abierta.' });
V('problem-of-evil', { by: 'lewis', book: 'mere-christianity', loc: [2, 1], exact: true,
  en: 'My argument against God was that the universe seemed so cruel and unjust. But how had I got this idea of just and unjust? A man does not call a line crooked unless he has some idea of a straight line.',
  es: 'Mi argumento contra Dios era que el universo parecía tan cruel e injusto. Pero ¿de dónde había sacado yo esa idea de justo e injusto? Nadie llama torcida a una línea si no tiene idea de una línea recta.' });
V('hell-loving-god', { by: 'lewis', book: 'problem-of-pain', loc: 8, exact: true,
  en: 'I willingly believe that the damned are, in one sense, successful, rebels to the end; that the doors of hell are locked on the inside.',
  es: 'Creo de buen grado que los condenados, en cierto sentido, logran lo que buscan, rebeldes hasta el final; que las puertas del infierno están cerradas por dentro.' });
V('faith-no-evidence', { by: 'lewis', book: 'mere-christianity', loc: [3, 11], exact: true,
  en: 'Faith, in the sense in which I am here using the word, is the art of holding on to things your reason has once accepted, in spite of your changing moods.',
  es: 'La fe, en el sentido en que uso aquí la palabra, es el arte de aferrarse a las cosas que tu razón ha aceptado una vez, a pesar de tus cambios de humor.' });
V('pagan-copycat', { by: 'lewis', book: 'god-in-the-dock', loc: { en: '"Myth Became Fact" (1944)', es: '«El mito se hizo realidad» (1944)' }, exact: true,
  en: 'The heart of Christianity is a myth which is also a fact.',
  es: 'El corazón del cristianismo es un mito que es también un hecho.' });
V('heavy-rock', { by: 'lewis', book: 'problem-of-pain', loc: 2, exact: true,
  en: 'Meaningless combinations of words do not suddenly acquire meaning simply because we prefix to them the two other words "God can".',
  es: 'Las combinaciones de palabras sin sentido no adquieren de repente sentido solo porque les antepongamos otras dos palabras: «Dios puede».' });
V('good-without-god', { by: 'lewis', book: 'mere-christianity', loc: { en: 'Book I, ch. 1-4', es: 'libro I, caps. 1-4' }, exact: false,
  en: 'Lewis starts from quarrels: people do not just say "I don\'t like that", they say "that\'s not fair". They appeal to a standard both sides are expected to know. That law of right and wrong is not ours to invent, and it points to a Mind behind the universe.',
  es: 'Lewis parte de las discusiones: la gente no dice solo «no me gusta», dice «eso no es justo». Apela a un criterio que se espera que ambos conozcan. Esa ley del bien y del mal no la inventamos nosotros, y apunta a una Mente detrás del universo.' });

/* G. K. Chesterton */
V('hypocrites', { by: 'chesterton', book: 'whats-wrong', loc: { en: 'Part I, ch. 5', es: 'parte I, cap. 5' }, exact: true,
  en: 'The Christian ideal has not been tried and found wanting. It has been found difficult; and left untried.',
  es: 'El ideal cristiano no ha sido probado y hallado deficiente. Ha sido hallado difícil, y se ha dejado sin probar.' });
V('love-is-love', { by: 'chesterton', book: 'the-thing', loc: { en: '"The Drift from Domesticity"', es: '«La deriva del hogar»' }, exact: false,
  en: 'Chesterton\'s fence: a reformer finds a fence across a road and, seeing no use for it, wants to clear it away. The wiser reformer answers that if he does not see the use of it, he certainly will not let him clear it away: let him go and think, and come back when he can say what it was for.',
  es: 'La valla de Chesterton: un reformista encuentra una valla que cruza un camino y, como no le ve utilidad, quiere quitarla. El reformista más sensato le responde que, si no le ve utilidad, desde luego no le dejará quitarla: que vaya y piense, y vuelva cuando sepa para qué servía.' });

/* William Lane Craig */
V('who-made-god', { by: 'craig', book: 'on-guard', exact: false,
  en: 'Craig\'s reply: the argument never says "everything has a cause", only "whatever begins to exist has a cause". God, being eternal, did not begin. And to recognise that an explanation is the best one, you do not need an explanation of the explanation.',
  es: 'La respuesta de Craig: el argumento nunca dice «todo tiene una causa», sino «todo lo que comienza a existir tiene una causa». Dios, que es eterno, no comenzó. Y para reconocer que una explicación es la mejor no hace falta tener una explicación de la explicación.' });
V('good-without-god', { by: 'craig', book: 'reasonable-faith', exact: false,
  en: 'Craig separates two questions. Can we be good without believing in God? Of course. Can there be objective good and evil if God does not exist? That is the real question, and he argues the answer is no.',
  es: 'Craig separa dos preguntas. ¿Podemos ser buenos sin creer en Dios? Por supuesto. ¿Puede haber bien y mal objetivos si Dios no existe? Esa es la verdadera pregunta, y él sostiene que la respuesta es no.' });
V('resurrection-impossible', { by: 'craig', book: 'reasonable-faith', loc: 8, exact: false,
  en: 'Craig rests the case on three facts most historians accept: the tomb was found empty, individuals and groups saw Jesus alive after His death, and the first disciples suddenly and sincerely came to believe He had risen. He argues no natural theory explains all three.',
  es: 'Craig apoya el caso en tres hechos que aceptan la mayoría de historiadores: la tumba se encontró vacía, personas y grupos vieron a Jesús vivo tras su muerte, y los primeros discípulos llegaron de repente y con sinceridad a creer que había resucitado. Sostiene que ninguna teoría natural explica los tres.' });

/* Alvin Plantinga */
V('problem-of-evil', { by: 'plantinga', book: 'god-freedom-evil', exact: false,
  en: 'Plantinga\'s free will defence: a world with creatures who freely choose good is more valuable than a world of robots. But God cannot cause free creatures to always do right; if He causes it, they are not free. So it is possible that God has a good reason to allow evil.',
  es: 'La defensa del libre albedrío de Plantinga: un mundo con criaturas que eligen libremente el bien vale más que un mundo de robots. Pero Dios no puede hacer que criaturas libres hagan siempre el bien; si lo causa Él, no son libres. Así que es posible que Dios tenga una buena razón para permitir el mal.' });

/* Ravi Zacharias */
V('problem-of-evil', { by: 'zacharias', exact: false,
  en: 'Zacharias\'s reply in many university talks: when you say there is evil, you assume there is good. When you say there is good, you assume a moral law to tell good from evil. A moral law implies a moral lawgiver, the very one the objection set out to remove.',
  es: 'La respuesta de Zacharias en muchas charlas universitarias: cuando dices que hay mal, supones que hay bien. Cuando dices que hay bien, supones una ley moral para distinguirlo del mal. Una ley moral implica un legislador moral, justo aquel a quien la objeción quería eliminar.' });
V('all-religions-same', { by: 'zacharias', exact: false,
  en: 'Zacharias liked to say that religions are not fundamentally the same and only superficially different, but superficially similar and fundamentally different. At the heart of each is a particular answer to who God is and what life is for.',
  es: 'A Zacharias le gustaba decir que las religiones no son fundamentalmente iguales y solo superficialmente distintas, sino superficialmente parecidas y fundamentalmente distintas. En el corazón de cada una hay una respuesta concreta a quién es Dios y para qué es la vida.' });

/* Timothy Keller */
V('hell-loving-god', { by: 'keller', book: 'reason-for-god', loc: 5, exact: true,
  en: 'Hell, then, is simply one\'s freely chosen identity apart from God on a trajectory into infinity.',
  es: 'El infierno, entonces, es sencillamente la identidad que uno ha elegido libremente lejos de Dios, en una trayectoria hacia el infinito.' });
V('all-religions-same', { by: 'keller', book: 'reason-for-god', loc: 1, exact: false,
  en: 'Keller on the blind men and the elephant: the story is told from the point of view of someone who sees the whole elephant. Saying "no religion sees the whole truth" is itself a claim to see the whole truth.',
  es: 'Keller sobre los ciegos y el elefante: la historia se cuenta desde el punto de vista de alguien que ve el elefante entero. Decir «ninguna religión ve toda la verdad» es ya pretender ver toda la verdad.' });

/* Greg Koukl */
V('abortion-choice', { by: 'koukl', book: 'precious-unborn', exact: false,
  en: 'Koukl\'s summary, often repeated: if the unborn is not a human being, no justification for abortion is necessary. But if the unborn is a human being, no justification for abortion is adequate. So everything turns on one question: what is it?',
  es: 'El resumen de Koukl, muy repetido: si el no nacido no es un ser humano, el aborto no necesita ninguna justificación. Pero si es un ser humano, ninguna justificación es suficiente. Así que todo depende de una pregunta: ¿qué es?' });

/* D. A. Carson */
V('intolerant', { by: 'carson', book: 'intolerance-tolerance', exact: false,
  en: 'Carson distinguishes the old tolerance, which accepted the right of others to hold views you think wrong, from the new tolerance, which says every view is equally valid. The new kind cannot tolerate anyone who disagrees with it, and so becomes intolerant.',
  es: 'Carson distingue la tolerancia antigua, que aceptaba el derecho de otros a sostener ideas que crees erróneas, de la nueva tolerancia, que dice que toda idea es igual de válida. La nueva no puede tolerar a quien discrepa de ella, y así se vuelve intolerante.' });

/* Gary Habermas, J. Warner Wallace */
V('resurrection-impossible', { by: 'habermas', book: 'case-resurrection', exact: false,
  en: 'Habermas uses only "minimal facts" accepted by most scholars, believing or skeptical: Jesus died by crucifixion; the disciples believed He appeared to them; Paul, a persecutor, was converted; James, a skeptic, was converted. He adds the empty tomb as a fifth fact, accepted by a smaller but clear majority. Then he asks which explanation fits them all.',
  es: 'Habermas usa solo «hechos mínimos» aceptados por la mayoría de especialistas, creyentes o escépticos: Jesús murió crucificado; los discípulos creyeron que se les apareció; Pablo, un perseguidor, se convirtió; Santiago, un escéptico, se convirtió. Añade la tumba vacía como quinto hecho, aceptado por una mayoría menor pero clara. Después pregunta qué explicación los abarca todos.' });
V('contradictions', { by: 'wallace', book: 'cold-case', exact: false,
  en: 'As a detective, Wallace learned that reliable witnesses never tell identical stories. Each notices different details. When accounts match word for word, he suspects collusion. The Gospels look like independent eyewitness accounts: different details, the same core.',
  es: 'Como detective, Wallace aprendió que los testigos fiables nunca cuentan historias idénticas. Cada uno se fija en detalles distintos. Cuando los relatos coinciden palabra por palabra, sospecha que se han puesto de acuerdo. Los Evangelios parecen relatos de testigos independientes: detalles distintos, el mismo núcleo.' });

/* John Lennox */
V('universe-from-nothing', { by: 'lennox', book: 'god-hawking', loc: { en: 'p. 32 (Lion, 2011)', es: 'p. 32 (Lion, 2011)' }, exact: true,
  en: 'Nonsense remains nonsense, even when talked by world-famous scientists.',
  es: 'Un sinsentido sigue siendo un sinsentido aunque lo digan científicos de fama mundial.' });
V('science-only', { by: 'lennox', book: 'gods-undertaker', exact: false,
  en: 'Lennox points out that "only science gives knowledge" is not a statement of science but a statement about science. It cannot be tested scientifically, so by its own rule it cannot be known.',
  es: 'Lennox señala que «solo la ciencia da conocimiento» no es una afirmación de la ciencia, sino sobre la ciencia. No se puede comprobar científicamente, así que, según su propia regla, no puede saberse.' });

/* Others */
V('god-of-gaps', { by: 'newton', loc: { en: 'Principia, General Scholium (1713)', es: 'Principia, Escolio general (1713)' }, exact: true,
  en: 'This most beautiful system of the sun, planets, and comets, could only proceed from the counsel and dominion of an intelligent and powerful Being.',
  es: 'Este bellísimo sistema del sol, los planetas y los cometas solo pudo proceder del consejo y dominio de un Ser inteligente y poderoso.' });
V('meaning-you-give', { by: 'schaeffer', book: 'god-who-is-there', exact: false,
  en: 'Schaeffer noticed that people who say there is no meaning still live as if there were: they love, protest injustice, hope. He called it the point of tension between what a person believes and how they must live, and he would gently press there.',
  es: 'Schaeffer observó que quienes dicen que no hay sentido siguen viviendo como si lo hubiera: aman, protestan contra la injusticia, esperan. Lo llamaba el punto de tensión entre lo que uno cree y cómo tiene que vivir, y presionaba con delicadeza ahí.' });
V('show-yourself', { by: 'pascal', book: 'pensees', exact: false,
  en: 'Pascal suggests God gives enough light for those who want to see and enough shadow for those who do not. He reveals Himself in a way that respects the will: clear enough to be found by seekers, hidden enough not to force those who would rather not.',
  es: 'Pascal sugiere que Dios da luz suficiente a quienes quieren ver y sombra suficiente a quienes no. Se revela de un modo que respeta la voluntad: lo bastante claro para que lo encuentren quienes buscan, lo bastante oculto para no forzar a quienes prefieren no hacerlo.' });
V('show-yourself', { by: 'calvin', book: 'institutes', loc: [1, 3], exact: false,
  en: 'Calvin argued that every human being has a built-in "sense of the divine" (sensus divinitatis). The problem is not that God has left no trace in us, but that we suppress what we already sense.',
  es: 'Calvino sostuvo que todo ser humano lleva dentro un «sentido de la divinidad» (sensus divinitatis). El problema no es que Dios no haya dejado huella en nosotros, sino que sofocamos lo que ya intuimos.' });
V('bible-slavery', { by: 'vitoria', book: 'relectio-indis', exact: false,
  en: 'Vitoria argued at Salamanca that the native peoples of the Americas were true owners of their lands and governments. Neither unbelief nor sin removes a person\'s rights under natural law, so conquest could not be justified on those grounds.',
  es: 'Vitoria defendió en Salamanca que los pueblos indígenas de América eran verdaderos dueños de sus tierras y gobiernos. Ni la infidelidad ni el pecado quitan a nadie sus derechos por ley natural, así que la conquista no podía justificarse por esos motivos.' });
V('sola-scriptura', { by: 'luther', loc: { en: 'Diet of Worms (1521)', es: 'Dieta de Worms (1521)' }, exact: false,
  en: 'Luther\'s reply at Worms, as reported: unless he was convinced by the testimony of Scripture or by clear reason, since popes and councils had erred and contradicted each other, his conscience was captive to the Word of God, and he could not recant.',
  es: 'La respuesta de Lutero en Worms, según las crónicas: a menos que le convencieran con el testimonio de la Escritura o con razones claras, puesto que papas y concilios se habían equivocado y contradicho, su conciencia estaba cautiva de la Palabra de Dios, y no podía retractarse.' });
V('morality-evolution', { by: 'plantinga', book: 'where-conflict', loc: 10, exact: false,
  en: 'Plantinga argues that if our minds were shaped only for survival, not for truth, we would have no reason to trust them, including when they tell us that naturalism and evolution are true. So naturalism, he argues, defeats itself.',
  es: 'Plantinga sostiene que si nuestra mente se formó solo para sobrevivir, y no para la verdad, no tendríamos motivo para fiarnos de ella, tampoco cuando nos dice que el naturalismo y la evolución son verdad. Así, sostiene, el naturalismo se refuta a sí mismo.' });

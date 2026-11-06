/* Wave 6: filling questions that had no other voices. Every book and claim here was checked against
   publisher pages, catalogues or reviews (Nov 2026). Where only a chapter topic could be confirmed,
   the book appears as reading, not as a voice. */

QA.authors.push(
  { id: 'mclaughlin', name: 'Rebecca McLaughlin', en: { role: 'Writer, PhD Cambridge' }, es: { role: 'Escritora, doctora por Cambridge' } },
  { id: 'ots', name: 'Michael Ots', en: { role: 'Evangelist to university students' }, es: { role: 'Evangelista entre universitarios' } },
  { id: 'mcdowell', name: 'Josh McDowell', years: '1939–', en: { role: 'Apologist; set out at college to refute Christianity' }, es: { role: 'Apologista; en la universidad quiso refutar el cristianismo' } },
  { id: 'sproul', name: 'R. C. Sproul', years: '1939–2017', en: { role: 'Theologian, Ligonier Ministries' }, es: { role: 'Teólogo, Ligonier Ministries' } },
  { id: 'zwingli', name: 'Huldrych Zwingli', years: '1484–1531', en: { role: 'Reformer, Zurich' }, es: { name: 'Ulrico Zuinglio', role: 'Reformador, Zúrich' } },
  { id: 'edwards', name: 'Jonathan Edwards', years: '1703–1758', en: { role: 'Pastor and theologian of the Great Awakening' }, es: { role: 'Pastor y teólogo del Gran Despertar' } },
  { id: 'basil', name: 'Basil of Caesarea', years: 'c. 330–379', en: { role: 'Bishop of Caesarea' }, es: { name: 'Basilio de Cesarea', role: 'Obispo de Cesarea' } },
  { id: 'metzger', name: 'Bruce M. Metzger', years: '1914–2007', en: { role: 'New Testament scholar, Princeton' }, es: { role: 'Especialista en Nuevo Testamento, Princeton' } },
  { id: 'qureshi', name: 'Nabeel Qureshi', years: '1983–2017', en: { role: 'Former Muslim, apologist' }, es: { role: 'Exmusulmán, apologista' } },
  { id: 'trueman', name: 'Carl R. Trueman', en: { role: 'Historian' }, es: { role: 'Historiador' } },
  { id: 'feser', name: 'Edward Feser', en: { role: 'Philosopher' }, es: { role: 'Filósofo' } },
  { id: 'allberry', name: 'Sam Allberry', en: { role: 'Pastor and writer' }, es: { role: 'Pastor y escritor' } },
  { id: 'klusendorf', name: 'Scott Klusendorf', en: { role: 'Pro-life apologist, Life Training Institute' }, es: { role: 'Apologista provida, Life Training Institute' } }
);

QA.books.push(
  { id: 'confronting-christianity', by: 'mclaughlin', year: 2019, en: 'Confronting Christianity: 12 Hard Questions for the World\'s Largest Religion', es: 'Confronting Christianity: 12 Hard Questions for the World\'s Largest Religion' },
  { id: 'secular-creed', by: 'mclaughlin', year: 2021, en: 'The Secular Creed', es: 'El credo secular' },
  { id: 'what-kind-of-god', by: 'ots', year: 2008, en: 'What Kind of God? Responses to 10 Popular Accusations', es: '¿Qué tipo de Dios…? Respuestas a 10 de las acusaciones más comunes' },
  { id: 'but-is-it-true', by: 'ots', year: 2016, en: 'But Is It True? Honest Responses to 10 Popular Objections to the Christian Faith', es: 'But Is It True?' },
  { id: 'gunning-for-god', by: 'lennox', year: 2011, en: 'Gunning for God: Why the New Atheists Are Missing the Target', es: 'Disparando contra Dios' },
  { id: 'evidence-verdict', by: 'mcdowell', year: 1972, en: 'Evidence That Demands a Verdict', es: 'Evidencia que exige un veredicto' },
  { id: 'more-than-carpenter', by: 'mcdowell', year: 1977, en: 'More Than a Carpenter', es: 'Más que un carpintero' },
  { id: 'holiness-of-god', by: 'sproul', year: 1985, en: 'The Holiness of God', es: 'La santidad de Dios' },
  { id: 'not-a-chance', by: 'sproul', year: 1994, en: 'Not a Chance: The Myth of Chance in Modern Science and Cosmology', es: 'Not a Chance' },
  { id: 'if-theres-god', by: 'sproul', year: 1974, en: 'If There\'s a God, Why Are There Atheists? (first titled The Psychology of Atheism)', es: 'If There\'s a God, Why Are There Atheists?' },
  { id: 'sixty-seven', by: 'zwingli', year: 1523, en: 'The Sixty-Seven Articles', es: 'Los sesenta y siete artículos' },
  { id: 'religious-affections', by: 'edwards', year: 1746, en: 'A Treatise Concerning Religious Affections', es: 'A Treatise Concerning Religious Affections' },
  { id: 'is-god-anti-gay', by: 'allberry', year: 2013, en: 'Is God Anti-Gay?', es: 'Is God Anti-Gay?' },
  { id: 'case-for-life', by: 'klusendorf', year: 2009, en: 'The Case for Life', es: 'The Case for Life' }
);

/* ---------- Skeptic ---------- */
V('one-god-further', { by: 'lennox', exact: false,
  ctx: { en: 'Reported from a talk at the London Evangelists\' Conference (Christian Today, "Ten quick responses to atheist claims").', es: 'Recogido de una charla en la London Evangelists\' Conference (Christian Today, «Ten quick responses to atheist claims»).' },
  en: 'Lennox answers that Zeus and Thor are not comparable with the God of the Bible. They are gods inside the world, part of its story; the God of Genesis is the Creator of the world itself. Rejecting the first kind tells you nothing about the second.',
  es: 'Lennox responde que Zeus y Thor no son comparables con el Dios de la Biblia. Son dioses dentro del mundo, parte de su historia; el Dios del Génesis es el Creador del mundo mismo. Rechazar lo primero no dice nada sobre lo segundo.' });
V('one-god-further', { by: 'feser', loc: { en: '"The \'one god further\' objection" (blog, 2011)', es: '«The \'one god further\' objection» (blog, 2011)' }, exact: false,
  en: 'Feser argues that the objection mixes two kinds of thing. Zeus and Thor would be beings alongside others; the God of classical theism is Being itself, pure actuality, the source of everything that exists. Crossing one more item off a list is not the same as denying the source of the list.',
  es: 'Feser sostiene que la objeción mezcla dos tipos de cosa. Zeus y Thor serían seres junto a otros; el Dios del teísmo clásico es el Ser mismo, acto puro, la fuente de todo lo que existe. Tachar un elemento más de una lista no es lo mismo que negar el origen de la lista.' });
V('spaghetti-monster', { by: 'craig', loc: { en: '"God and the Flying Spaghetti Monster" (Reasonable Faith, Q&A)', es: '«God and the Flying Spaghetti Monster» (Reasonable Faith, preguntas y respuestas)' }, exact: false,
  en: 'Craig points out that a spaghetti monster would be a physical, contingent thing, so it could not be the uncaused, immaterial cause of the universe that the arguments for God conclude to. The parody only works against an argument nobody is making.',
  es: 'Craig señala que un monstruo de espagueti sería algo físico y contingente, así que no podría ser la causa incausada e inmaterial del universo a la que llegan los argumentos sobre Dios. La parodia solo funciona contra un argumento que nadie defiende.' });
V('born-christian', { by: 'plantinga', loc: { en: '"Pluralism: A Defense of Religious Exclusivism" (1995)', es: '«Pluralism: A Defense of Religious Exclusivism» (1995)' }, exact: false,
  en: 'Plantinga turns the objection round. Had the pluralist been born in medieval France, he would very probably not be a pluralist either. If where you were born discredits a belief, it discredits his as well. Where a belief came from does not settle whether it is true.',
  es: 'Plantinga le da la vuelta a la objeción. Si el pluralista hubiera nacido en la Francia medieval, muy probablemente tampoco sería pluralista. Si el lugar de nacimiento desacredita una creencia, también desacredita la suya. De dónde viene una creencia no decide si es verdadera.' });
V('crutch', { by: 'sproul', book: 'if-theres-god', exact: false,
  en: 'Sproul looks at Freud, Marx, Feuerbach and Nietzsche, who explained belief away by its psychological or social roots, and shows that there are just as many psychological explanations for unbelief. Motives can be found on both sides; they do not tell us whether God exists.',
  es: 'Sproul examina a Freud, Marx, Feuerbach y Nietzsche, que explicaban la fe por sus raíces psicológicas o sociales, y muestra que hay otras tantas explicaciones psicológicas de la incredulidad. Hay motivos en ambos lados; no nos dicen si Dios existe.' });
V('universe-from-nothing', { by: 'sproul', book: 'not-a-chance', exact: false,
  en: 'Sproul argues that "chance" is a word for mathematical possibility, not a thing. It has no being, so it has no power to do anything, least of all to produce a universe. To say the universe arose "by chance" is to give a cause that is not there.',
  es: 'Sproul sostiene que «azar» es una palabra para la posibilidad matemática, no una cosa. No tiene ser, así que no tiene poder para hacer nada, y menos aún para producir un universo. Decir que el universo surgió «por azar» es dar una causa que no existe.' });

/* ---------- Culture ---------- */
V('christianity-western', { by: 'mclaughlin', book: 'confronting-christianity', loc: 2, exact: true,
  ctx: { en: 'From the chapter "Doesn\'t Christianity crush diversity?"', es: 'Del capítulo «¿No aplasta el cristianismo la diversidad?»' },
  en: 'Christianity is the most ethnically, culturally, socioeconomically, and racially diverse belief system in all of history.',
  es: 'El cristianismo es el sistema de creencias más diverso étnica, cultural, socioeconómica y racialmente de toda la historia.' });
V('jesus-silent-homosexuality', { by: 'mclaughlin', book: 'confronting-christianity', loc: 9, exact: false,
  ctx: { en: 'From the chapter "Isn\'t Christianity homophobic?"', es: 'Del capítulo «¿No es homófobo el cristianismo?»' },
  en: 'McLaughlin writes as someone who has experienced same-sex attraction all her life and is married to a man. She distinguishes attraction from action, holds that the Bible places sex within marriage between a man and a woman, and urges the church to honour deep same-sex friendship.',
  es: 'McLaughlin escribe como alguien que ha sentido atracción por personas de su mismo sexo toda la vida y está casada con un hombre. Distingue entre atracción y acción, sostiene que la Biblia sitúa el sexo dentro del matrimonio entre un hombre y una mujer, y anima a la iglesia a honrar la amistad profunda entre personas del mismo sexo.' });
V('jesus-silent-homosexuality', { by: 'allberry', book: 'is-god-anti-gay', exact: false,
  en: 'Allberry, a pastor who experiences same-sex attraction, argues that the Bible is not "anti-gay": it calls every person, whatever their desires, to follow Jesus, and that costs every disciple something. He writes as someone for whom faithfulness has meant staying single.',
  es: 'Allberry, pastor que siente atracción por personas de su mismo sexo, sostiene que la Biblia no es «antigay»: llama a toda persona, sean cuales sean sus deseos, a seguir a Jesús, y eso le cuesta algo a todo discípulo. Escribe como alguien para quien la fidelidad ha significado permanecer soltero.' });
V('love-is-love', { by: 'mclaughlin', book: 'secular-creed', exact: false,
  ctx: { en: 'From the chapter "Love is love".', es: 'Del capítulo «El amor es amor».' },
  en: 'McLaughlin answers the slogan with an older one: God is love. Christians agree that love matters supremely, but they learn what love is from Jesus, who laid down His life, and not from the strength of a desire.',
  es: 'McLaughlin responde al lema con otro más antiguo: Dios es amor. Los cristianos coinciden en que el amor importa por encima de todo, pero aprenden qué es el amor de Jesús, que dio su vida, y no de la fuerza de un deseo.' });
V('gender-identity', { by: 'trueman', book: 'modern-self', exact: false,
  en: 'Trueman opens with Caitlyn Jenner\'s statement "For all intents and purposes, I am a woman" and asks how such a sentence came to seem obviously true to so many. His answer is historical: over three centuries the West came to locate the real self in inner feeling, which he calls "expressive individualism", until the body became something to overrule.',
  es: 'Trueman empieza con la frase de Caitlyn Jenner «A todos los efectos, soy una mujer» y pregunta cómo llegó una frase así a parecer evidente a tantos. Su respuesta es histórica: durante tres siglos Occidente fue situando el verdadero yo en el sentimiento interior, lo que él llama «individualismo expresivo», hasta que el cuerpo se convirtió en algo que hay que corregir.' });
V('abortion-rape', { by: 'klusendorf', book: 'case-for-life', loc: { en: 'chapter on the hard cases', es: 'capítulo sobre los casos difíciles' }, exact: false,
  en: 'Klusendorf grants that rape is a horrific crime and that the woman deserves every support. Then he applies his test: would we allow a mother to kill a two-year-old who reminds her of the rapist? If not, and if the unborn is equally a human being, how the child was conceived does not change what the child is.',
  es: 'Klusendorf reconoce que la violación es un crimen horrible y que la mujer merece todo el apoyo. Después aplica su prueba: ¿permitiríamos a una madre matar a un niño de dos años que le recuerda al violador? Si no, y si el no nacido es igualmente un ser humano, cómo fue concebido no cambia lo que es.' });

/* ---------- Bible ---------- */
V('telephone-game', { by: 'mcdowell', book: 'evidence-verdict', exact: false,
  ctx: { en: 'McDowell began as a sceptic who set out at college to refute Christianity, and ended up convinced.', es: 'McDowell empezó como escéptico que en la universidad se propuso refutar el cristianismo, y acabó convencido.' },
  en: 'McDowell applies to the New Testament the "bibliographical test" used for any ancient text: how many manuscripts survive, and how close are they to the original? Caesar\'s Gallic Wars survives in about ten good manuscripts, the oldest some 900 years after Caesar. The New Testament survives in thousands, some within a few generations of the writing.',
  es: 'McDowell aplica al Nuevo Testamento la «prueba bibliográfica» que se usa con cualquier texto antiguo: ¿cuántos manuscritos se conservan y cuánto se acercan al original? La Guerra de las Galias de César se conserva en unos diez manuscritos buenos, el más antiguo unos 900 años posterior a César. El Nuevo Testamento se conserva en miles, algunos a pocas generaciones de su redacción.' });
V('ot-moral-monster', { by: 'sproul', book: 'holiness-of-god', loc: { en: 'ch. 6, "Holy Justice"', es: 'cap. 6, «La justicia santa»' }, exact: false,
  en: 'Sproul faces the hardest cases head on: Nadab and Abihu, Uzzah, the Canaanites. He argues these judgments were not caprice but justice against real sin, and that what should astonish us is not that a holy God judges, but that He shows mercy to anyone at all.',
  es: 'Sproul afronta los casos más duros sin rodeos: Nadab y Abiú, Uza, los cananeos. Sostiene que esos juicios no fueron capricho sino justicia contra un pecado real, y que lo que debería asombrarnos no es que un Dios santo juzgue, sino que tenga misericordia de alguien.' });
V('ot-moral-monster', { by: 'ots', book: 'what-kind-of-god', exact: false,
  en: 'Ots notes that most questions he is asked are not about whether God exists but about what He is like. After answering ten accusations against God\'s character, he turns the question round: what kind of person would reject a God so good?',
  es: 'Ots observa que la mayoría de las preguntas que le hacen no son sobre si Dios existe, sino sobre cómo es. Tras responder a diez acusaciones contra el carácter de Dios, da la vuelta a la pregunta: ¿qué clase de persona rechazaría a un Dios tan bueno?' });

/* ---------- Other faiths ---------- */
V('not-crucified', { by: 'qureshi', book: 'seeking-allah', exact: false,
  en: 'Raised a devout Muslim, Qureshi examined the historical evidence with a Christian friend and concluded that Jesus\' death on the cross was too well attested to deny. He saw what followed: if history favours the crucifixion, it sets the evidence against Qur\'an 4:157.',
  es: 'Criado como musulmán devoto, Qureshi examinó las pruebas históricas con un amigo cristiano y concluyó que la muerte de Jesús en la cruz estaba demasiado bien atestiguada para negarla. Vio lo que eso implicaba: si la historia respalda la crucifixión, las pruebas contradicen Corán 4:157.' });
V('jw-a-god', { by: 'metzger', loc: { en: '"The Jehovah\'s Witnesses and Jesus Christ", Theology Today (April 1953)', es: '«The Jehovah\'s Witnesses and Jesus Christ», Theology Today (abril de 1953)' }, exact: false,
  en: 'Metzger, one of the leading New Testament textual scholars of the century, called the New World Translation\'s "a god" in John 1:1 "a frightful mistranslation", arguing from the Greek that John is saying what the Word is: God.',
  es: 'Metzger, uno de los grandes especialistas en el texto del Nuevo Testamento del siglo, calificó el «un dios» de Juan 1:1 en la Traducción del Nuevo Mundo de «una traducción espantosamente errónea», argumentando desde el griego que Juan dice qué es el Verbo: Dios.' });
V('contradictions', { by: 'metzger', loc: { en: 'A Textual Commentary on the Greek New Testament (2nd ed., 1994), on John 1:18', es: 'A Textual Commentary on the Greek New Testament (2.ª ed., 1994), sobre Juan 1:18' }, exact: false,
  en: 'Metzger explains how the committee weighed the manuscripts of this verse. The oldest copies (P66, P75, Sinaiticus, Vaticanus) read μονογενὴς θεός, "the only God"; most later ones read "the only Son". A majority of the committee preferred μονογενὴς θεός, impressed by the weight of the external evidence and because it best explains how the other reading arose.',
  es: 'Metzger explica cómo sopesó el comité los manuscritos de este versículo. Las copias más antiguas (P66, P75, Sinaítico, Vaticano) leen μονογενὴς θεός, «el Dios unigénito»; la mayoría de las posteriores, «el Hijo unigénito». La mayoría del comité prefirió μονογενὴς θεός, impresionada por el peso de la evidencia externa y porque explica mejor cómo surgió la otra lectura.' });
V('jw-holy-spirit-force', { by: 'basil', loc: { en: 'On the Holy Spirit (c. 375)', es: 'Sobre el Espíritu Santo (c. 375)' }, exact: false,
  ctx: { en: 'The same question, already debated in the fourth century.', es: 'La misma pregunta, ya debatida en el siglo IV.' },
  en: 'Basil wrote to defend giving glory to the Spirit together with the Father and the Son. From the Spirit\'s names and works in Scripture, he argued, the Spirit is neither a creature nor an instrument, but shares the one divine glory.',
  es: 'Basilio escribió para defender que se dé gloria al Espíritu junto con el Padre y el Hijo. A partir de los nombres y las obras del Espíritu en la Escritura, sostuvo, el Espíritu no es criatura ni instrumento, sino que comparte la única gloria divina.' });
V('lds-burning-bosom', { by: 'edwards', book: 'religious-affections', loc: { en: 'Part II, sign 1', es: 'parte II, señal 1' }, exact: true,
  ctx: { en: 'Edwards defended heartfelt religion during a revival, and still warned that the strength of a feeling proves nothing by itself.', es: 'Edwards defendió una religión del corazón en pleno avivamiento, y aun así advirtió que la intensidad de un sentimiento no prueba nada por sí sola.' },
  en: 'It is no sign one way or the other, that religious affections are very great, or raised very high.',
  es: 'No es señal en un sentido ni en otro que los afectos religiosos sean muy grandes o se eleven muy alto.' });
V('lds-great-apostasy', { by: 'irenaeus', book: 'against-heresies', loc: 'III, 3', exact: false,
  ctx: { en: 'Written around 180, against groups who claimed a secret, truer gospel.', es: 'Escrito hacia el año 180, frente a grupos que decían tener un evangelio secreto y más verdadero.' },
  en: 'Irenaeus argued that the apostles\' teaching had been handed down openly in the churches they founded, and listed the bishops of Rome from the apostles to his own day to show it. The faith had not vanished; anyone could go and check it.',
  es: 'Ireneo sostuvo que la enseñanza de los apóstoles se había transmitido abiertamente en las iglesias que fundaron, y enumeró a los obispos de Roma desde los apóstoles hasta su época para demostrarlo. La fe no había desaparecido; cualquiera podía ir a comprobarlo.' });

/* ---------- Catholic friends ---------- */
V('pray-to-saints', { by: 'zwingli', book: 'sixty-seven', loc: { en: 'arts. 19-21', es: 'arts. 19-21' }, exact: false,
  ctx: { en: 'Zwingli did not stop praying for others or asking them to pray: article 21 says believers pray for one another, trusting that all is given through Christ.', es: 'Zuinglio no dejó de orar por otros ni de pedir oración: el artículo 21 dice que los creyentes oran unos por otros confiando en que todo se da por Cristo.' },
  en: 'Zwingli\'s articles state that Christ is the only mediator between God and us, and that since God gives us everything through Christ and in His name, we need no other intercessor beyond this life.',
  es: 'Los artículos de Zuinglio afirman que Cristo es el único mediador entre Dios y nosotros, y que, puesto que Dios nos da todo por medio de Cristo y en su nombre, no necesitamos otro intercesor más allá de esta vida.' });

/* ---------- Reading: books whose chapter topics were confirmed ---------- */
X('misogyny', { read: [['confronting-christianity', 8, '"Doesn\'t Christianity denigrate women?"', '«¿No denigra el cristianismo a la mujer?»']] });
X('bible-slavery', { read: [['confronting-christianity', 10, '"Doesn\'t the Bible condone slavery?"', '«¿No aprueba la Biblia la esclavitud?»']] });
X('problem-of-evil', { read: [['confronting-christianity', 11], ['what-kind-of-god', null, 'Chapter "What kind of God doesn\'t prevent suffering?"', 'Capítulo «¿Qué tipo de Dios no evita el sufrimiento?»']] });
X('hell-loving-god', { read: [['confronting-christianity', 12]] });
X('religion-wars', { read: [['confronting-christianity', 5, '"Doesn\'t religion cause violence?"', '«¿No causa violencia la religión?»'], ['gunning-for-god', 2, '"Is religion poisonous?"', '«¿Es venenosa la religión?»'], ['what-kind-of-god', 5, '"Crusades, inquisitions and car bombs"', '«Cruzadas, inquisiciones y coches bomba»']] });
X('only-way-arrogant', { read: [['confronting-christianity', 3], ['what-kind-of-god', 7, '"What kind of God allows only one way?"', '«¿Qué tipo de Dios permite un solo camino?»']] });
X('good-without-god', { read: [['confronting-christianity', 4], ['gunning-for-god', 4, '"Can we be good without God?"', '«¿Podemos ser buenos sin Dios?»']] });
X('church-vs-science', { read: [['confronting-christianity', 7, '"Hasn\'t science disproved Christianity?"', '«¿No ha refutado la ciencia el cristianismo?»'], ['gunning-for-god', 1]] });
X('christianity-western', { read: [['confronting-christianity', 2]] });
X('born-christian', { read: [['but-is-it-true', null, 'On whether faith is just a sociological construct.', 'Sobre si la fe es solo una construcción social.']] });
X('crutch', { read: [['but-is-it-true', null, 'On whether faith is a psychological crutch.', 'Sobre si la fe es una muleta psicológica.'], ['if-theres-god']] });
X('telephone-game', { read: [['but-is-it-true', null, 'A clear illustration of how manuscripts were copied.', 'Una ilustración clara de cómo se copiaban los manuscritos.'], ['evidence-verdict']] });
X('hypocrites', { read: [['what-kind-of-god', 6, '"What kind of God lets the church represent him?"', '«¿Qué tipo de Dios deja que la iglesia le represente?»']] });
X('sex-before-marriage', { read: [['what-kind-of-god', 8, '"What kind of God would limit my sexuality?"', '«¿Qué tipo de Dios limitaría mi sexualidad?»']] });
X('gender-identity', { read: [['secular-creed', null, 'Chapter "Transgender women are women".', 'Capítulo «Las mujeres trans son mujeres».']] });
X('love-is-love', { read: [['secular-creed']] });
X('jesus-silent-homosexuality', { read: [['is-god-anti-gay']] });
X('resurrection-impossible', { read: [['gunning-for-god', 8, '"Did Jesus rise from the dead?"', '«¿Resucitó Jesús?»']] });
X('extraordinary-claims', { read: [['gunning-for-god', 7, '"Are miracles pure fantasy?"', '«¿Son los milagros pura fantasía?»']] });
X('jesus-never-claimed-god', { read: [['more-than-carpenter']] });
X('universe-from-nothing', { read: [['not-a-chance']] });
X('ot-moral-monster', { read: [['holiness-of-god', 6]] });
X('lds-burning-bosom', { read: [['religious-affections', null, 'Part II: what are "no certain signs".', 'Parte II: lo que «no son señales seguras».']] });
X('abortion-rape', { read: [['case-for-life']] });

/* ---------- Second pass (Nov 2026): remaining gaps ---------- */
QA.authors.push({ id: 'packer', name: 'J. I. Packer', years: '1926–2020', en: { role: 'Theologian' }, es: { role: 'Teólogo' } });
QA.books.push(
  { id: 'fundamentalism-word', by: 'packer', year: 1958, en: '"Fundamentalism" and the Word of God', es: '"Fundamentalism" and the Word of God' },
  { id: 'no-god-but-one', by: 'qureshi', year: 2016, en: 'No God but One: Allah or Jesus?', es: 'No God but One: Allah or Jesus?' },
  { id: 'jesus-eyes-women', by: 'mclaughlin', year: 2022, en: 'Jesus Through the Eyes of Women', es: 'Jesus Through the Eyes of Women' }
);
V('dont-judge', { by: 'koukl', loc: { en: '"Does Jesus Say Not to Judge?" (Stand to Reason)', es: '«Does Jesus Say Not to Judge?» (Stand to Reason)' }, exact: false,
  en: 'Koukl calls Matthew 7:1 probably the most abused verse in the Bible. His point: the passage does not end there. Jesus goes on to the speck and the log, and tells us to take the log out "and then you will see clearly". He forbids hypocritical judging, not judging as such.',
  es: 'Koukl llama a Mateo 7:1 probablemente el versículo más maltratado de la Biblia. Su argumento: el pasaje no acaba ahí. Jesús sigue con la paja y la viga, y manda sacar la viga «y entonces verás bien». Prohíbe juzgar con hipocresía, no juzgar sin más.' });
V('atheism-lack-belief', { by: 'craig', loc: { en: '"The Definition That Will Not Die" (Reasonable Faith)', es: '«The Definition That Will Not Die» (Reasonable Faith)' }, exact: false,
  en: 'Craig argues that defining atheism as a mere "lack of belief" is a recent redefinition. It turns atheism from a view into a psychological state, so that even babies would count as atheists, and it spares the atheist from defending anything. Suspending judgment is agnosticism; atheism is the view that God does not exist, and that view needs reasons like any other.',
  es: 'Craig sostiene que definir el ateísmo como una simple «falta de creencia» es una redefinición reciente. Convierte el ateísmo de una postura en un estado psicológico, de modo que hasta los bebés serían ateos, y libra al ateo de tener que defender nada. Suspender el juicio es agnosticismo; el ateísmo es la postura de que Dios no existe, y esa postura necesita razones como cualquier otra.' });
V('church-money', { by: 'keller', book: 'counterfeit-gods', loc: 3, exact: false,
  en: 'Keller treats money as one of the great idols of our age, and one that is hard to see in ourselves. His example is Zacchaeus: once Jesus became his treasure, money lost its grip, and he gave away half of what he owned. The cure for greed is not a rule but a better treasure.',
  es: 'Keller trata el dinero como uno de los grandes ídolos de nuestro tiempo, y uno difícil de ver en uno mismo. Su ejemplo es Zaqueo: cuando Jesús se convirtió en su tesoro, el dinero perdió su poder sobre él, y dio la mitad de lo que tenía. El remedio de la codicia no es una norma sino un tesoro mejor.' });
V('written-by-men', { by: 'packer', book: 'fundamentalism-word', exact: false,
  en: 'Packer argues that "written by men" and "given by God" are not alternatives. God did not dictate mechanically; He prepared the human writers in His providence and, by the Spirit, so moved them through the normal use of their own gifts that what they wrote was what He wished to be written. The words are fully theirs and fully His.',
  es: 'Packer sostiene que «escrita por hombres» y «dada por Dios» no son alternativas. Dios no dictó mecánicamente; preparó a los escritores humanos en su providencia y, por el Espíritu, los movió por medio del uso normal de sus propios dones de modo que lo que escribieron fue lo que Él quería que se escribiera. Las palabras son plenamente suyas y plenamente de Dios.' });
V('quran-challenge', { by: 'qureshi', book: 'no-god-but-one', exact: false,
  en: 'Qureshi, who grew up reciting the Qur\'an, examines the five arguments he was taught for its divine origin: its literary excellence, fulfilled prophecy, scientific foreknowledge, numerical patterns and perfect preservation. He concludes that none of them holds up, and that literary beauty, even if granted, would not show that a book comes from God.',
  es: 'Qureshi, que creció recitando el Corán, examina los cinco argumentos que le enseñaron sobre su origen divino: su excelencia literaria, las profecías cumplidas, el conocimiento científico anticipado, los patrones numéricos y su conservación perfecta. Concluye que ninguno se sostiene, y que la belleza literaria, aun concedida, no demostraría que un libro viene de Dios.' });
V('bible-corrupted', { by: 'qureshi', book: 'no-god-but-one', exact: false,
  ctx: { en: 'On the mirror question: how was the Qur\'an\'s own text preserved?', es: 'Sobre la pregunta espejo: ¿cómo se conservó el texto del propio Corán?' },
  en: 'Qureshi recounts how the caliph Uthman (ruled 644-656) gathered the Qur\'an manuscripts, had the other copies burned and issued a standard text. In doing so, he argues, Uthman left historians no way to check whether today\'s Qur\'an goes back word for word to Muhammad.',
  es: 'Qureshi cuenta cómo el califa Uthmán (gobernó 644-656) reunió los manuscritos del Corán, mandó quemar las demás copias y difundió un texto oficial. Con ello, sostiene, Uthmán dejó a los historiadores sin forma de comprobar si el Corán actual se remonta palabra por palabra a Mahoma.' });
V('misogyny', { by: 'mclaughlin', book: 'confronting-christianity', loc: 8, exact: false,
  ctx: { en: 'From the chapter "Doesn\'t Christianity denigrate women?"', es: 'Del capítulo «¿No denigra el cristianismo a la mujer?»' },
  en: 'McLaughlin answers no: following Christ has empowered women, often in ways that were revolutionary in their culture. In a later book, Jesus Through the Eyes of Women (2022), she retells the Gospels through the women Jesus taught, healed and defended.',
  es: 'McLaughlin responde que no: seguir a Cristo ha dado fuerza a las mujeres, muchas veces de formas revolucionarias para su cultura. En un libro posterior, Jesus Through the Eyes of Women (2022), recorre los Evangelios a través de las mujeres a las que Jesús enseñó, sanó y defendió.' });
X('misogyny', { read: [['jesus-eyes-women']] });
V('church-gave-bible', { by: 'zwingli', loc: { en: '"Of the Clarity and Certainty of the Word of God" (1522)', es: '«De la claridad y certeza de la Palabra de Dios» (1522)' }, exact: false,
  en: 'In this sermon Zwingli argued that the Word of God is clear and certain in itself: the Spirit who gave it makes it understood. Its authority does not come from a council or a church approving it; the church is the one that hears it.',
  es: 'En este sermón Zuinglio sostuvo que la Palabra de Dios es clara y cierta por sí misma: el Espíritu que la dio la hace entender. Su autoridad no viene de que la apruebe un concilio o una iglesia; la iglesia es la que la escucha.' });
QA.authors.push(
  { id: 'franz', name: 'Raymond Franz', years: '1922–2010', en: { role: 'Former member of the Jehovah\'s Witnesses\' Governing Body' }, es: { role: 'Antiguo miembro del Cuerpo Gobernante de los testigos de Jehová' } },
  { id: 'rhodes', name: 'Ron Rhodes', en: { role: 'Apologist, Reasoning from the Scriptures Ministries' }, es: { role: 'Apologista, Reasoning from the Scriptures Ministries' } }
);
QA.books.push(
  { id: 'crisis-conscience', by: 'franz', year: 1983, en: 'Crisis of Conscience', es: 'Crisis de conciencia' },
  { id: 'angels-among-us', by: 'rhodes', year: 1994, en: 'Angels Among Us', es: 'Angels Among Us' }
);
V('jw-governing-body', { by: 'franz', book: 'crisis-conscience', exact: false,
  ctx: { en: 'A witness from inside: he sat on the Governing Body from 1971 to 1980.', es: 'Un testigo desde dentro: formó parte del Cuerpo Gobernante de 1971 a 1980.' },
  en: 'Franz describes how the Governing Body actually reached its decisions, including ones he came to see as arbitrary and without biblical basis, and how disagreeing with them, even from Scripture, was treated as disloyalty. He left convinced that a Christian\'s conscience answers to Christ and His word, not to an organisation.',
  es: 'Franz describe cómo tomaba sus decisiones realmente el Cuerpo Gobernante, incluidas algunas que llegó a ver como arbitrarias y sin base bíblica, y cómo discrepar de ellas, aun desde la Escritura, se trataba como deslealtad. Salió convencido de que la conciencia del cristiano responde ante Cristo y su palabra, no ante una organización.' });
V('jw-michael', { by: 'rhodes', book: 'angels-among-us', exact: false,
  en: 'Rhodes rests the case on Hebrews 1. "To which of the angels did God ever say, You are my Son?" (Heb 1:5): the expected answer is none. Jesus is the Son, so He is not an angel. And in verse 6 God commands all the angels to worship Him, with the same word used for worshipping God.',
  es: 'Rhodes apoya el argumento en Hebreos 1. «¿A cuál de los ángeles dijo Dios jamás: Mi Hijo eres tú?» (Heb 1:5): la respuesta esperada es a ninguno. Jesús es el Hijo, así que no es un ángel. Y en el versículo 6 Dios manda a todos los ángeles que le adoren, con la misma palabra que se usa para adorar a Dios.' });

/* Wave 3: the Bible & Jesus */
Q({ id: 'genesis-literal', g: 'bible', heat: 1, moves: ['clarify', 'facts', 'mirror'],
  en: {
    q: 'Do you really believe in a talking snake and a world made in six days?',
    clarify: ['Which part do you find hardest to believe?', 'Do you read a poem the same way as a news report?'],
    assume: ['That Christians must read every passage of Genesis as a modern scientific report.', 'That the Bible stands or falls with one reading of Genesis 1-3.', 'That Genesis mainly wants to explain how the world was made, rather than who made it and why.'],
    flow: [
      ['them', 'You believe in a talking snake and six-day creation?'],
      ['you', 'What do you think Genesis is trying to say?'],
      ['them', 'How the world was made.'],
      ['you', 'Christians have debated how literally to read those chapters since long before Darwin. What they agree on is the who and the why. Shall we start there?'],
      ['land', 'Genesis does not tell us how old the world is so much as whose it is.']
    ],
    answers: [
      ['Short', 'Christians read Genesis 1-3 in different ways, and did so long before modern science: Augustine argued in the fifth century that the "days" were not ordinary days. What all agree on is the core: one God made everything, made it good, made us in His image; we turned away, and evil is an intruder. Those claims you can test against life.'],
      ['Genre', 'Every reader decides how to read a text by its genre. Nobody thinks Jesus is a literal door (John 10:9). Genesis 1 is carefully patterned, like a hymn. The question is what the author meant to teach, using the clues in the text, not whether we can mock its most wooden reading.']
    ],
    comebacks: [
      ['You just pick and choose what is literal.', 'Every reader does, by genre, including you with the news and with poetry. The honest question is whether the clues are in the text, not in our convenience.'],
      ['A talking snake is ridiculous.', 'Is a talking snake harder for God than a universe from nothing? If God exists, the question is not whether He could, but what the text is saying. Many read the serpent as a real evil presence described in symbolic terms.']
    ],
    facts: [['Augustine argued that the creation "days" are not ordinary days.', 'Augustine, The Literal Meaning of Genesis, book IV (c. 415)']],
    refs: ['Genesis 1:1', 'Genesis 1:27', 'Genesis 3:1-15', 'Revelation 12:9']
  },
  es: {
    q: '¿De verdad crees en una serpiente que habla y en un mundo hecho en seis días?',
    clarify: ['¿Qué parte te cuesta más creer?', '¿Lees igual un poema que una noticia?'],
    assume: ['Que los cristianos deben leer cada pasaje del Génesis como un informe científico moderno.', 'Que la Biblia se sostiene o cae con una sola lectura de Génesis 1-3.', 'Que el Génesis quiere sobre todo explicar cómo se hizo el mundo, y no quién lo hizo y para qué.'],
    flow: [
      ['them', '¿Crees en una serpiente que habla y en una creación en seis días?'],
      ['you', '¿Qué crees que intenta decir el Génesis?'],
      ['them', 'Cómo se hizo el mundo.'],
      ['you', 'Los cristianos llevan debatiendo cómo leer esos capítulos desde mucho antes de Darwin. En lo que coinciden es en el quién y el porqué. ¿Empezamos por ahí?'],
      ['land', 'El Génesis no dice tanto cuántos años tiene el mundo como de quién es.']
    ],
    answers: [
      ['Breve', 'Los cristianos leen Génesis 1-3 de distintas maneras, y ya lo hacían mucho antes de la ciencia moderna: Agustín defendía en el siglo V que los «días» no eran días corrientes. Todos coinciden en lo esencial: un solo Dios lo hizo todo, lo hizo bueno, nos hizo a su imagen; nos apartamos, y el mal es un intruso. Esas afirmaciones puedes contrastarlas con la vida.'],
      ['Género', 'Todo lector decide cómo leer un texto según su género. Nadie piensa que Jesús sea una puerta literal (Jn 10:9). Génesis 1 tiene una estructura cuidada, como un himno. La cuestión es qué quería enseñar el autor, según las pistas del texto, no si podemos burlarnos de su lectura más rígida.']
    ],
    comebacks: [
      ['Escoges a tu gusto qué es literal.', 'Todo lector lo hace según el género, también tú con las noticias y con la poesía. La pregunta honesta es si las pistas están en el texto, no en nuestra conveniencia.'],
      ['Una serpiente que habla es ridículo.', '¿Es una serpiente que habla más difícil para Dios que un universo de la nada? Si Dios existe, la pregunta no es si podría, sino qué dice el texto. Muchos leen la serpiente como una presencia maligna real descrita con lenguaje simbólico.']
    ],
    facts: [['Agustín defendía que los «días» de la creación no son días corrientes.', 'Agustín, Del Génesis a la letra, libro IV (c. 415)']],
    refs: ['Génesis 1:1', 'Génesis 1:27', 'Génesis 3:1-15', 'Apocalipsis 12:9']
  },
  voices: [
    { by: 'augustine', book: 'genesis-letter', loc: 'I, 19', exact: false,
      en: 'Augustine warns that when a Christian talks nonsense about the earth, the heavens and nature to people who know these things well, it brings Scripture into contempt. Unbelievers then reject the books they think contain such errors, and with them the hope of the resurrection.',
      es: 'Agustín advierte que cuando un cristiano dice disparates sobre la tierra, el cielo y la naturaleza ante quienes conocen bien estas cosas, desacredita la Escritura. Los no creyentes rechazan entonces los libros que creen llenos de errores, y con ellos la esperanza de la resurrección.' }
  ],
  read: [['seven-days', null, 'How to read Genesis 1 without forcing a war with science.', 'Cómo leer Génesis 1 sin forzar una guerra con la ciencia.'], ['genesis-letter', 'I, 19'], ['reason-for-god', 7, '"You can\'t take the Bible literally."', '«No se puede tomar la Biblia al pie de la letra».']]
});

Q({ id: 'constantine-canon', g: 'bible', heat: 1, moves: ['facts', 'clarify'],
  en: {
    q: 'Constantine chose which books went into the Bible at the Council of Nicaea.',
    clarify: ['Where did you come across that?', 'What do you think the Council of Nicaea discussed?'],
    assume: ['That the canon was decided by a political decree.', 'That before Constantine Christians had no agreed Gospels.', 'That the excluded gospels were as early and as apostolic as the four.'],
    flow: [
      ['them', 'Constantine decided what went into the Bible at Nicaea.'],
      ['you', 'What do you think Nicaea discussed?'],
      ['them', 'Which books to keep and which to burn.'],
      ['you', 'Its records deal with whether Jesus is fully God, and the date of Easter. The four Gospels were already defended as the only ones around 180, before Constantine was born.'],
      ['land', 'The Church did not create the canon; it recognised the books that already carried the apostles\' voice.']
    ],
    answers: [
      ['Short', 'The Council of Nicaea (325) dealt with Arius\'s teaching that Jesus was a created being, and with the date of Easter. It did not vote on books. Around 180, Irenaeus already defended the four Gospels as the only ones. In 367 Athanasius listed the 27 New Testament books we have today.'],
      ['The test', 'The early church asked one main question of a book: does it come from the apostles or their close companions, and does it match what has been handed down? The four Gospels passed because they were early and were already read in churches everywhere. Later "gospels" were not.']
    ],
    comebacks: [
      ['Then why were the Gnostic gospels left out?', 'Because they were written later, mostly in the second and third centuries, had no real link to the apostles, and taught a different Jesus. They were not suppressed: they never had a place.'],
      ['The winners wrote history.', 'The four Gospels were already quoted as Scripture by Christians who were being persecuted, not winning, a century and a half before Constantine.']
    ],
    facts: [['Irenaeus argued around 180 that there are four Gospels and only four.', 'Irenaeus, Against Heresies III.11.8 (c. 180)'], ['Athanasius listed the 27 books of the New Testament in 367.', 'Athanasius, Festal Letter 39 (367)'], ['The Da Vinci Code popularised the Nicaea myth.', 'Dan Brown, The Da Vinci Code (2003), ch. 55']],
    refs: ['2 Peter 3:15-16', '1 Timothy 5:18', 'Luke 1:1-4']
  },
  es: {
    q: 'Constantino eligió qué libros entraban en la Biblia en el Concilio de Nicea.',
    clarify: ['¿Dónde lo has leído?', '¿Qué crees que se discutió en Nicea?'],
    assume: ['Que el canon se decidió por decreto político.', 'Que antes de Constantino los cristianos no tenían Evangelios reconocidos.', 'Que los evangelios excluidos eran tan antiguos y apostólicos como los cuatro.'],
    flow: [
      ['them', 'Constantino decidió en Nicea qué entraba en la Biblia.'],
      ['you', '¿Qué crees que se discutió en Nicea?'],
      ['them', 'Qué libros quedarse y cuáles quemar.'],
      ['you', 'Sus actas tratan de si Jesús es plenamente Dios y de la fecha de la Pascua. Los cuatro Evangelios ya se defendían como los únicos hacia el año 180, antes de que naciera Constantino.'],
      ['land', 'La Iglesia no creó el canon; reconoció los libros que ya llevaban la voz de los apóstoles.']
    ],
    answers: [
      ['Breve', 'El Concilio de Nicea (325) trató la enseñanza de Arrio, que decía que Jesús era un ser creado, y la fecha de la Pascua. No votó libros. Hacia el 180, Ireneo ya defendía los cuatro Evangelios como los únicos. En el 367, Atanasio enumeró los 27 libros del Nuevo Testamento que tenemos hoy.'],
      ['El criterio', 'La Iglesia primitiva hacía a un libro una pregunta principal: ¿viene de los apóstoles o de sus compañeros cercanos, y concuerda con lo que se ha transmitido? Los cuatro Evangelios la superaban porque eran antiguos y ya se leían en las iglesias de todas partes. Los «evangelios» posteriores, no.']
    ],
    comebacks: [
      ['Entonces, ¿por qué se dejaron fuera los evangelios gnósticos?', 'Porque se escribieron más tarde, sobre todo en los siglos II y III, no tenían un vínculo real con los apóstoles y enseñaban otro Jesús. No se suprimieron: nunca tuvieron un lugar.'],
      ['La historia la escriben los vencedores.', 'Los cuatro Evangelios ya los citaban como Escritura cristianos perseguidos, no vencedores, siglo y medio antes de Constantino.']
    ],
    facts: [['Ireneo defendió hacia el 180 que hay cuatro Evangelios, y solo cuatro.', 'Ireneo, Contra las herejías III.11.8 (c. 180)'], ['Atanasio enumeró los 27 libros del Nuevo Testamento en el 367.', 'Atanasio, Carta festal 39 (367)'], ['El código Da Vinci popularizó el mito de Nicea.', 'Dan Brown, El código Da Vinci (2003), cap. 55']],
    refs: ['2 Pedro 3:15-16', '1 Timoteo 5:18', 'Lucas 1:1-4']
  },
  voices: [
    { by: 'athanasius', loc: { en: 'Festal Letter 39 (367)', es: 'Carta festal 39 (367)' }, exact: true,
      en: 'These are fountains of salvation, that they who thirst may be satisfied with the living words they contain. In these alone is proclaimed the doctrine of godliness. Let no man add to these, neither let him take ought from these.',
      es: 'Estas son fuentes de salvación, para que el que tenga sed se sacie con las palabras vivas que contienen. Solo en ellas se proclama la doctrina de la piedad. Que nadie les añada nada, ni les quite nada.' }
  ],
  read: [['canon-bruce', null, 'How the books were recognised, century by century.', 'Cómo se reconocieron los libros, siglo a siglo.'], ['nt-documents']]
});

Q({ id: 'gospels-anonymous', g: 'bible', heat: 1, moves: ['facts', 'clarify'],
  en: {
    q: 'The Gospels are anonymous, written decades later by people who never met Jesus.',
    clarify: ['How many decades is "decades later"?', 'Who do you think wrote them, and why would they choose those names?'],
    assume: ['That if the author does not put his name in the text, we cannot know who wrote it.', 'That a few decades is too long for accurate memory.', 'That later Christians attached names at random.'],
    flow: [
      ['them', 'The Gospels are anonymous and late.'],
      ['you', 'How late do you think they are?'],
      ['them', 'Forty, fifty years after Jesus.'],
      ['you', 'That is within living memory. And if the names were invented, why pick Mark and Luke, who were not apostles?'],
      ['land', 'The Gospels are close to the events and carry the names of eyewitnesses and their companions.']
    ],
    answers: [
      ['Short', 'No manuscript that has a title attributes the Gospels to anyone but Matthew, Mark, Luke and John: no rival names exist. Around 110-130, Papias reported that Mark wrote down Peter\'s preaching. Forty years is within living memory, and many eyewitnesses were still alive to correct errors (1 Cor 15:6).'],
      ['Odd names', 'Forgers choose big names. The later apocryphal gospels borrowed Peter, Thomas, Philip, Mary. If Christians had invented authors, why choose Mark and Luke, minor figures who never followed Jesus, and Matthew, a despised tax collector? Modest names are a sign of genuine tradition.']
    ],
    comebacks: [
      ['Memories get distorted in decades.', 'You can tell me clearly what happened at the key events of your life thirty years ago, and so can your parents. The Gospels report the public events of a few years, told and retold in communities where witnesses were still alive.'],
      ['The earliest copies are much later.', 'Much earlier than for any other ancient biography. Our main sources for Alexander the Great were written around four centuries after his death; the Gospels within one lifetime of Jesus.']
    ],
    facts: [['Papias said Mark recorded what Peter remembered of Jesus.', 'Eusebius, Church History III.39.15, quoting Papias (c. 110-130)'], ['Our main biographies of Alexander (Arrian, Plutarch) date from about 400 years after his death.', 'Arrian, Anabasis (2nd c. AD); Plutarch, Life of Alexander (late 1st-early 2nd c. AD)']],
    refs: ['Luke 1:1-4', 'John 21:24', '1 Corinthians 15:6', '2 Peter 1:16']
  },
  es: {
    q: 'Los Evangelios son anónimos, escritos décadas después por gente que nunca conoció a Jesús.',
    clarify: ['¿Cuántas décadas son «décadas después»?', '¿Quién crees que los escribió, y por qué elegirían esos nombres?'],
    assume: ['Que, si el autor no pone su nombre en el texto, no podemos saber quién lo escribió.', 'Que unas décadas son demasiado para recordar con precisión.', 'Que los cristianos posteriores pusieron nombres al azar.'],
    flow: [
      ['them', 'Los Evangelios son anónimos y tardíos.'],
      ['you', '¿Cómo de tardíos crees que son?'],
      ['them', 'Cuarenta, cincuenta años después de Jesús.'],
      ['you', 'Eso está dentro de la memoria viva. Y si los nombres fueran inventados, ¿por qué elegir a Marcos y a Lucas, que no eran apóstoles?'],
      ['land', 'Los Evangelios están cerca de los hechos y llevan los nombres de testigos y de sus compañeros.']
    ],
    answers: [
      ['Breve', 'Ningún manuscrito con título atribuye los Evangelios a nadie que no sea Mateo, Marcos, Lucas y Juan: no existen nombres alternativos. Hacia el 110-130, Papías contaba que Marcos puso por escrito la predicación de Pedro. Cuarenta años están dentro de la memoria viva, y muchos testigos seguían vivos para corregir errores (1 Cor 15:6).'],
      ['Nombres raros', 'Los falsificadores eligen nombres grandes. Los evangelios apócrifos posteriores tomaron prestados a Pedro, Tomás, Felipe, María. Si los cristianos hubieran inventado autores, ¿por qué elegir a Marcos y a Lucas, figuras menores que nunca siguieron a Jesús, y a Mateo, un recaudador despreciado? Unos nombres modestos son señal de una tradición genuina.']
    ],
    comebacks: [
      ['Los recuerdos se deforman con las décadas.', 'Puedes contarme con claridad lo que pasó en los momentos clave de tu vida hace treinta años, y tus padres también. Los Evangelios relatan los hechos públicos de pocos años, contados una y otra vez en comunidades donde aún vivían testigos.'],
      ['Las copias más antiguas son muy posteriores.', 'Mucho más cercanas que las de cualquier otra biografía antigua. Nuestras fuentes principales sobre Alejandro Magno se escribieron unos cuatro siglos después de su muerte; los Evangelios, dentro de una sola vida desde Jesús.']
    ],
    facts: [['Papías dijo que Marcos recogió lo que Pedro recordaba de Jesús.', 'Eusebio, Historia eclesiástica III.39.15, citando a Papías (c. 110-130)'], ['Nuestras biografías principales de Alejandro (Arriano, Plutarco) son de unos 400 años después de su muerte.', 'Arriano, Anábasis (s. II d. C.); Plutarco, Vida de Alejandro (finales del s. I-principios del II d. C.)']],
    refs: ['Lucas 1:1-4', 'Juan 21:24', '1 Corintios 15:6', '2 Pedro 1:16']
  },
  voices: [
    { by: 'bauckham', book: 'eyewitnesses', exact: false,
      en: 'Bauckham shows that the personal names in the Gospels match, in frequency, the names actually used by Jews in first-century Palestine, which later inventors elsewhere would hardly have known. And the Gospels name many minor characters as if to say: ask them, they were there.',
      es: 'Bauckham muestra que los nombres propios de los Evangelios coinciden, en frecuencia, con los que usaban realmente los judíos de la Palestina del siglo I, algo que inventores posteriores de otros lugares difícilmente habrían sabido. Y los Evangelios nombran a muchos personajes secundarios como diciendo: preguntadles, ellos estaban allí.' }
  ],
  read: [['eyewitnesses', null, 'Named witnesses and name statistics.', 'Testigos con nombre y estadística de nombres.'], ['nt-documents'], ['cold-case']]
});

Q({ id: 'paul-invented', g: 'bible', heat: 1, moves: ['facts', 'clarify'],
  en: {
    q: 'Paul invented Christianity. Jesus was just a Jewish teacher.',
    clarify: ['Which of Paul\'s beliefs do you think Jesus did not hold?', 'Do you know when Paul wrote, and whom he met?'],
    assume: ['That the earliest Christians before Paul saw Jesus as a mere teacher.', 'That Paul worked alone, unchecked by the first apostles.', 'That the Gospels\' Jesus makes no claims about Himself.'],
    flow: [
      ['them', 'Paul invented Christianity.'],
      ['you', 'What do you think Paul added?'],
      ['them', 'That Jesus was divine and rose from the dead.'],
      ['you', 'Paul quotes a creed about the death and resurrection that he "received", and he checked his message with Peter and James. They agreed.'],
      ['land', 'Paul did not invent the faith; he received it, checked it with the eyewitnesses, and died for it.']
    ],
    answers: [
      ['Short', 'Paul\'s letters are our earliest Christian documents (c. 48-60), and they already quote older material. In 1 Corinthians 15:3-7 he passes on a creed he "received", which many scholars date to within a few years of the cross. He spent fifteen days with Peter and met James (Gal 1:18-19), and they recognised his gospel (Gal 2:9).'],
      ['Jesus first', 'Paul did not move the focus to Jesus; Jesus did. In Mark, our earliest Gospel, Jesus forgives sins (Mark 2:5-10), calls people to lose their life "for my sake" (Mark 8:35) and claims to be the Son of Man who will come on the clouds (Mark 14:62).']
    ],
    comebacks: [
      ['Paul never met the earthly Jesus.', 'True. That is why he went to those who did, and why the creed he passes on lists them by name, including Peter, James and "more than five hundred" witnesses (1 Cor 15:6).'],
      ['Jesus preached the kingdom; Paul preached Jesus.', 'Jesus put Himself at the centre of the kingdom. Paul followed His lead.']
    ],
    facts: [['Many critical scholars date the creed in 1 Corinthians 15:3-7 to within a few years of the crucifixion.', 'Gary Habermas, Michael Licona, The Case for the Resurrection of Jesus (2004)']],
    refs: ['1 Corinthians 15:3-8', 'Galatians 1:18-19', 'Galatians 2:2-9', 'Mark 2:5-10', 'Mark 14:61-62', 'Philippians 2:6-11']
  },
  es: {
    q: 'Pablo inventó el cristianismo. Jesús era solo un maestro judío.',
    clarify: ['¿Qué creencias de Pablo crees que Jesús no tenía?', '¿Sabes cuándo escribió Pablo, y con quién se reunió?'],
    assume: ['Que los primeros cristianos antes de Pablo veían a Jesús como un simple maestro.', 'Que Pablo trabajó solo, sin que los primeros apóstoles lo revisaran.', 'Que el Jesús de los Evangelios no afirma nada sobre sí mismo.'],
    flow: [
      ['them', 'Pablo inventó el cristianismo.'],
      ['you', '¿Qué crees que añadió Pablo?'],
      ['them', 'Que Jesús era divino y resucitó.'],
      ['you', 'Pablo cita un credo sobre la muerte y la resurrección que él «recibió», y contrastó su mensaje con Pedro y con Santiago. Estuvieron de acuerdo.'],
      ['land', 'Pablo no inventó la fe; la recibió, la contrastó con los testigos y murió por ella.']
    ],
    answers: [
      ['Breve', 'Las cartas de Pablo son los documentos cristianos más antiguos (c. 48-60), y ya citan material anterior. En 1 Corintios 15:3-7 transmite un credo que «recibió», que muchos especialistas fechan a pocos años de la cruz. Pasó quince días con Pedro y conoció a Santiago (Gál 1:18-19), y ellos reconocieron su evangelio (Gál 2:9).'],
      ['Jesús primero', 'Pablo no puso el foco en Jesús; lo hizo Jesús. En Marcos, nuestro Evangelio más antiguo, Jesús perdona pecados (Mc 2:5-10), llama a perder la vida «por causa de mí» (Mc 8:35) y afirma ser el Hijo del Hombre que vendrá en las nubes (Mc 14:62).']
    ],
    comebacks: [
      ['Pablo nunca conoció al Jesús terrenal.', 'Cierto. Por eso fue a quienes sí lo conocieron, y por eso el credo que transmite los nombra, entre ellos Pedro, Santiago y «más de quinientos» testigos (1 Cor 15:6).'],
      ['Jesús predicó el reino; Pablo predicó a Jesús.', 'Jesús se puso a sí mismo en el centro del reino. Pablo siguió su ejemplo.']
    ],
    facts: [['Muchos especialistas críticos fechan el credo de 1 Corintios 15:3-7 a pocos años de la crucifixión.', 'Gary Habermas, Michael Licona, The Case for the Resurrection of Jesus (2004)']],
    refs: ['1 Corintios 15:3-8', 'Gálatas 1:18-19', 'Gálatas 2:2-9', 'Marcos 2:5-10', 'Marcos 14:61-62', 'Filipenses 2:6-11']
  },
  voices: [
    { by: 'wright', book: 'paul-really-said', exact: false,
      en: 'Wright argues that Paul is best read as a first-century Jew announcing that Israel\'s God has kept His promises in Jesus the Messiah. Paul did not turn a Jewish teacher into a pagan god; he saw in Jesus the return of Israel\'s God in person.',
      es: 'Wright sostiene que Pablo se entiende mejor como un judío del siglo I que anuncia que el Dios de Israel ha cumplido sus promesas en Jesús el Mesías. Pablo no convirtió a un maestro judío en un dios pagano; vio en Jesús el regreso en persona del Dios de Israel.' }
  ],
  read: [['paul-really-said'], ['case-resurrection', null, 'The early creed of 1 Corinthians 15.', 'El credo temprano de 1 Corintios 15.']]
});

Q({ id: 'written-by-men', g: 'bible', heat: 1, moves: ['clarify', 'mirror'],
  en: {
    q: 'The Bible was written by men.',
    clarify: ['Did you expect it to be written by someone else?', 'What would a book from God look like, in your view?'],
    assume: ['That if humans wrote it, God cannot be its author.', 'That "written by men" means "unreliable".', 'That a message from God would have to bypass human language and personality.'],
    flow: [
      ['them', 'The Bible was written by men.'],
      ['you', 'Agreed. What follows from that?'],
      ['them', 'That it\'s not from God.'],
      ['you', 'Every book you trust was written by people too. If God wanted to speak to humans, how else would He do it?'],
      ['land', 'The Bible claims to be fully human and fully from God, like the One it is about.']
    ],
    answers: [
      ['Short', 'Yes, about forty authors over some fifteen centuries, with different styles and personalities. The Bible says so itself: "men spoke from God as they were carried along by the Holy Spirit" (2 Pet 1:21). Human authorship does not rule out divine authorship. The real question is whether these writers were reliable and whether God spoke through them.'],
      ['Mirror', 'A letter typed by a secretary is still the boss\'s letter. A song sung by a choir is still the composer\'s song. If God exists and wanted to speak to humans, using human language, history and writers is exactly what we would expect.']
    ],
    comebacks: [
      ['Men make mistakes.', 'They do. So test the Bible as you would any ancient source: manuscripts, archaeology, consistency, eyewitness claims. It holds up better than almost any other ancient text.'],
      ['It has been changed over and over.', 'We have over 5,800 Greek manuscripts of the New Testament. Comparing them lets scholars reconstruct the original with high confidence. Ask what specific change they have in mind.']
    ],
    refs: ['2 Peter 1:20-21', '2 Timothy 3:16', 'Luke 1:1-4', 'Jeremiah 1:9']
  },
  es: {
    q: 'La Biblia la escribieron hombres.',
    clarify: ['¿Esperabas que la escribiera otro?', '¿Cómo sería, para ti, un libro que viniera de Dios?'],
    assume: ['Que, si lo escribieron hombres, Dios no puede ser su autor.', 'Que «escrito por hombres» significa «poco fiable».', 'Que un mensaje de Dios tendría que saltarse el lenguaje y la personalidad humanos.'],
    flow: [
      ['them', 'La Biblia la escribieron hombres.'],
      ['you', 'De acuerdo. ¿Y qué se sigue de eso?'],
      ['them', 'Que no viene de Dios.'],
      ['you', 'Todos los libros en los que confías los escribieron personas. Si Dios quisiera hablar a los humanos, ¿cómo lo haría si no?'],
      ['land', 'La Biblia afirma ser plenamente humana y plenamente de Dios, como Aquel de quien habla.']
    ],
    answers: [
      ['Breve', 'Sí, unos cuarenta autores a lo largo de unos quince siglos, con estilos y personalidades distintos. La propia Biblia lo dice: «los santos hombres de Dios hablaron siendo inspirados por el Espíritu Santo» (2 Pe 1:21). La autoría humana no excluye la divina. La cuestión es si esos autores eran fiables y si Dios habló por medio de ellos.'],
      ['Espejo', 'Una carta mecanografiada por una secretaria sigue siendo la carta del jefe. Una canción cantada por un coro sigue siendo del compositor. Si Dios existe y quisiera hablar a los humanos, usar lenguaje, historia y escritores humanos es justo lo que esperaríamos.']
    ],
    comebacks: [
      ['Los hombres se equivocan.', 'Sí. Así que pon a prueba la Biblia como harías con cualquier fuente antigua: manuscritos, arqueología, coherencia, testimonios. Resiste mejor que casi cualquier otro texto antiguo.'],
      ['La han cambiado una y otra vez.', 'Tenemos más de 5.800 manuscritos griegos del Nuevo Testamento. Al compararlos, los especialistas reconstruyen el original con gran seguridad. Pregunta en qué cambio concreto está pensando.']
    ],
    refs: ['2 Pedro 1:20-21', '2 Timoteo 3:16', 'Lucas 1:1-4', 'Jeremías 1:9']
  },
  read: [['nt-documents'], ['reason-for-god', 7]]
});

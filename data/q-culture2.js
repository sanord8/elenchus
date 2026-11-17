/* Wave 3: culture & history */
Q({ id: 'inquisition', g: 'culture', heat: 2, moves: ['facts', 'mirror', 'clarify'],
  en: {
    q: 'What about the Inquisition? Look what Christians did.',
    clarify: ['What do you know about what happened, and how many people died?', 'Do you think it was what Jesus taught, or a betrayal of it?'],
    assume: ['That the Inquisition reflects Jesus\' teaching rather than contradicting it.', 'That the abuse of an idea proves the idea false.', 'That the popular numbers (millions) are accurate.'],
    flow: [
      ['them', 'What about the Inquisition? Look what Christians did.'],
      ['you', 'It was wrong. Can I ask: do you think it followed Jesus, or betrayed Him?'],
      ['them', 'It was done in His name.'],
      ['you', 'Many things are done in the name of freedom or science too. Do we judge an idea by its founder or by those who abused it?'],
      ['land', 'Jesus told Peter to put away his sword. The Inquisition did not follow Jesus; it disobeyed Him.']
    ],
    answers: [
      ['Short', 'It was wrong, and Christians should say so plainly. But notice the standard you are using: that it is wrong to coerce conscience and kill for belief. That standard comes from Jesus, who said "my kingdom is not of this world" (John 18:36) and rebuked the disciple who drew a sword. The best critique of the Inquisition is the Gospel.'],
      ['The facts', 'The real history is grim enough without inflating it. A study of about 44,000 Spanish cases from 1540 to 1700 found that around 1.8 % ended in execution in person. Historians estimate a few thousand executions over three and a half centuries, not millions. Every one was an injustice. But the "black legend" numbers are myth.']
    ],
    defuse: 'Do not defend the indefensible. Start by agreeing it was wrong; that lowers the guard. Then separate the founder from the abuse.',
    comebacks: [
      ['Religion always ends in violence.', 'The twentieth century tried societies without religion. The Soviet Union and Maoist China killed many millions. That does not prove atheism false, just as the Inquisition does not prove Christianity false. Abuse is a human problem. The question is which worldview condemns it from within.'],
      ['The Church only apologised centuries later.', 'True, and that is a fair criticism. But there were Christians who opposed it at the time, and many converts from Judaism, Christians too, suffered under it. The critique came from the Gospel itself.']
    ],
    facts: [['Of about 44,000 cases tried by the Spanish Inquisition in 1540-1700, around 1.8 % ended in execution in person.', 'Gustav Henningsen, Jaime Contreras, "Forty-four Thousand Cases of the Spanish Inquisition (1540-1700)", in The Inquisition in Early Modern Europe (1986)'], ['Most executions came in the first decades after 1478.', 'Henry Kamen, The Spanish Inquisition: A Historical Revision (1997)']],
    refs: ['John 18:36', 'Matthew 26:52', 'Luke 9:54-55', 'Matthew 5:44']
  },
  es: {
    q: '¿Y la Inquisición? Mira lo que hicieron los cristianos.',
    clarify: ['¿Qué sabes de lo que pasó, y de cuánta gente murió?', '¿Crees que era lo que enseñó Jesús, o una traición a ello?'],
    assume: ['Que la Inquisición refleja la enseñanza de Jesús en lugar de contradecirla.', 'Que el abuso de una idea demuestra que la idea es falsa.', 'Que las cifras populares (millones) son correctas.'],
    flow: [
      ['them', '¿Y la Inquisición? Mira lo que hicieron los cristianos.'],
      ['you', 'Estuvo mal. ¿Puedo preguntarte si crees que seguía a Jesús o que le traicionaba?'],
      ['them', 'Se hizo en su nombre.'],
      ['you', 'También se hacen muchas cosas en nombre de la libertad o de la ciencia. ¿Juzgamos una idea por su fundador o por quienes abusaron de ella?'],
      ['land', 'Jesús le dijo a Pedro que guardara la espada. La Inquisición no siguió a Jesús; le desobedeció.']
    ],
    answers: [
      ['Breve', 'Estuvo mal, y los cristianos debemos decirlo claramente. Pero fíjate en el criterio que usas: que está mal forzar la conciencia y matar por creencias. Ese criterio viene de Jesús, que dijo «mi reino no es de este mundo» (Jn 18:36) y reprendió al discípulo que sacó la espada. La mejor crítica de la Inquisición es el Evangelio.'],
      ['Los hechos', 'La historia real es bastante dura sin inflarla. Un estudio de unas 44.000 causas españolas entre 1540 y 1700 halló que en torno al 1,8 % acabó en ejecución en persona. Los historiadores estiman unos pocos miles de ejecuciones en tres siglos y medio, no millones. Cada una fue una injusticia. Pero las cifras de la «leyenda negra» son un mito.']
    ],
    defuse: 'No defiendas lo indefendible. Empieza reconociendo que estuvo mal; eso baja la guardia. Luego separa al fundador del abuso.',
    comebacks: [
      ['La religión siempre acaba en violencia.', 'El siglo XX probó sociedades sin religión. La Unión Soviética y la China de Mao mataron a muchos millones. Eso no demuestra que el ateísmo sea falso, igual que la Inquisición no demuestra que lo sea el cristianismo. El abuso es un problema humano. La pregunta es qué cosmovisión lo condena desde dentro.'],
      ['La Iglesia pidió perdón siglos después.', 'Cierto, y es una crítica justa. Pero ya entonces hubo cristianos que se opusieron, y muchos conversos del judaísmo, cristianos también, la sufrieron. La crítica salía del propio Evangelio.']
    ],
    facts: [['De unas 44.000 causas de la Inquisición española entre 1540 y 1700, en torno al 1,8 % acabó en ejecución en persona.', 'Gustav Henningsen, Jaime Contreras, «Forty-four Thousand Cases of the Spanish Inquisition (1540-1700)», en The Inquisition in Early Modern Europe (1986)'], ['La mayoría de las ejecuciones se concentró en las primeras décadas tras 1478.', 'Henry Kamen, La Inquisición española: una revisión histórica (1997)']],
    refs: ['Juan 18:36', 'Mateo 26:52', 'Lucas 9:54-55', 'Mateo 5:44']
  },
  read: [['kamen-inquisition', null, 'What the archives show, beyond the black legend.', 'Lo que muestran los archivos, más allá de la leyenda negra.'], ['reason-for-god', 4, '"The Church is responsible for so much injustice."', '«La Iglesia es responsable de muchas injusticias».'], ['dominion']]
});

Q({ id: 'church-vs-science', g: 'culture', heat: 1, moves: ['facts', 'clarify'],
  en: {
    q: 'The Church has always been against science. Look at Galileo.',
    clarify: ['What do you think happened to Galileo?', 'Can you name other cases, or is Galileo the main one?'],
    assume: ['That the Galileo affair was faith versus science, rather than a clash of science, politics and personalities.', 'That one case represents the whole history.', 'That science grew despite Christianity rather than within it.'],
    flow: [
      ['them', 'The Church has always been against science. Look at Galileo.'],
      ['you', 'What do you think happened to him?'],
      ['them', 'He was tortured for saying the Earth goes round the Sun.'],
      ['you', 'He was tried and put under house arrest, which was wrong. He was not tortured, and he died a believer. Shall we look at the rest of the story?'],
      ['land', 'Modern science was born mostly among believers who expected to find order because they believed in a Lawgiver.']
    ],
    answers: [
      ['Short', 'The Galileo trial (1633) was a real injustice. But it is the exception people remember because it is an exception. Universities were founded by the Church; Copernicus was a cleric; Kepler, Boyle, Newton, Pascal and Faraday were believers; Mendel, the father of genetics, was a friar; the Big Bang was first proposed by Georges Lemaître, a Catholic priest.'],
      ['The myth', 'The idea of permanent "warfare" between science and religion was popularised in the nineteenth century by John Draper and Andrew Dickson White. Historians of science today regard it as a myth. The real story is more interesting: conflict sometimes, cooperation far more often.']
    ],
    comebacks: [
      ['They burned Giordano Bruno.', 'They did, in 1600, and it was wrong. But he was condemned mainly for theological views (on the Trinity and Christ), not for astronomy. Burning anyone for beliefs contradicts the Gospel; it does not show that faith opposes science.'],
      ['Today\'s scientists are mostly atheists.', 'Many are, many are not. Francis Collins led the Human Genome Project; John Lennox is an Oxford mathematician. The question is not a headcount but whether the arguments hold.']
    ],
    facts: [['The "conflict thesis" came from 19th-century polemics and is rejected by historians of science.', 'Ronald L. Numbers (ed.), Galileo Goes to Jail and Other Myths about Science and Religion (2009)'], ['Georges Lemaître, a Catholic priest, first proposed an expanding universe from a "primeval atom".', 'G. Lemaître, Annales de la Société Scientifique de Bruxelles (1927); Nature (1931)']],
    refs: ['Psalm 111:2', 'Proverbs 25:2', 'Romans 1:20']
  },
  es: {
    q: 'La Iglesia siempre ha estado contra la ciencia. Mira a Galileo.',
    clarify: ['¿Qué crees que le pasó a Galileo?', '¿Puedes nombrar otros casos, o Galileo es el principal?'],
    assume: ['Que el caso Galileo fue fe contra ciencia, y no un choque de ciencia, política y personalidades.', 'Que un caso representa toda la historia.', 'Que la ciencia creció a pesar del cristianismo y no dentro de él.'],
    flow: [
      ['them', 'La Iglesia siempre ha estado contra la ciencia. Mira a Galileo.'],
      ['you', '¿Qué crees que le pasó?'],
      ['them', 'Lo torturaron por decir que la Tierra gira alrededor del Sol.'],
      ['you', 'Lo juzgaron y lo condenaron a arresto domiciliario, y estuvo mal. No lo torturaron, y murió creyente. ¿Miramos el resto de la historia?'],
      ['land', 'La ciencia moderna nació sobre todo entre creyentes que esperaban encontrar orden porque creían en un Legislador.']
    ],
    answers: [
      ['Breve', 'El juicio a Galileo (1633) fue una injusticia real. Pero se recuerda precisamente porque es una excepción. Las universidades las fundó la Iglesia; Copérnico era clérigo; Kepler, Boyle, Newton, Pascal y Faraday eran creyentes; Mendel, padre de la genética, era fraile; el Big Bang lo propuso primero Georges Lemaître, sacerdote católico.'],
      ['El mito', 'La idea de una «guerra» permanente entre ciencia y religión la popularizaron en el siglo XIX John Draper y Andrew Dickson White. Los historiadores de la ciencia hoy la consideran un mito. La historia real es más interesante: a veces conflicto, mucho más a menudo cooperación.']
    ],
    comebacks: [
      ['Quemaron a Giordano Bruno.', 'Lo hicieron, en 1600, y estuvo mal. Pero le condenaron sobre todo por ideas teológicas (sobre la Trinidad y Cristo), no por astronomía. Quemar a alguien por sus creencias contradice el Evangelio; no demuestra que la fe se oponga a la ciencia.'],
      ['Hoy los científicos son casi todos ateos.', 'Muchos lo son y muchos no. Francis Collins dirigió el Proyecto Genoma Humano; John Lennox es matemático en Oxford. La cuestión no es contar cabezas, sino si los argumentos se sostienen.']
    ],
    facts: [['La «tesis del conflicto» nace de polémicas del siglo XIX y los historiadores de la ciencia la rechazan.', 'Ronald L. Numbers (ed.), Galileo Goes to Jail and Other Myths about Science and Religion (2009)'], ['Georges Lemaître, sacerdote católico, propuso primero un universo en expansión a partir de un «átomo primigenio».', 'G. Lemaître, Annales de la Société Scientifique de Bruxelles (1927); Nature (1931)']],
    refs: ['Salmos 111:2', 'Proverbios 25:2', 'Romanos 1:20']
  },
  voices: [
    { by: 'galileo', loc: { en: 'Letter to the Grand Duchess Christina (1615)', es: 'Carta a la gran duquesa Cristina (1615)' }, exact: true,
      en: 'I would say here something that was heard from an ecclesiastic of the most eminent degree: "That the intention of the Holy Ghost is to teach us how one goes to heaven, not how heaven goes."',
      es: 'Diré aquí lo que oí a un eclesiástico de altísimo rango: «Que la intención del Espíritu Santo es enseñarnos cómo se va al cielo, y no cómo va el cielo».' }
  ],
  read: [['galileo-jail', null, 'Twenty-five myths, each by a specialist historian.', 'Veinticinco mitos, cada uno explicado por un historiador especialista.'], ['victory-reason'], ['gods-undertaker']]
});

Q({ id: 'true-for-you', g: 'culture', heat: 1, moves: ['clarify', 'suicide', 'mirror'],
  en: {
    q: 'That may be true for you, but not for me.',
    clarify: ['Do you mean it is true only for me, or simply that I believe it and you don\'t?', 'Is the statement "truth is relative" true for everyone?'],
    assume: ['That claims about God are like tastes in food.', 'That believing something makes it true for the believer.', 'That holding a view firmly is the same as being arrogant.'],
    flow: [
      ['them', 'That may be true for you, but not for me.'],
      ['you', 'Do you mean I believe it, or that it\'s true for me?'],
      ['them', 'Truth is different for everyone.'],
      ['you', 'Is that true for everyone, or just for you?'],
      ['land', 'Jesus either rose or He did not. That is not a taste; it is a fact we can look into together.']
    ],
    answers: [
      ['Short', 'Some things are true for me: that I like coffee. Others are true, full stop: that the Earth goes round the Sun. Whether Jesus rose from the dead is the second kind. If He did, He did for both of us; if He did not, my believing it does not make it so.'],
      ['Gentle', 'Usually "true for you" means "please don\'t push". That is fair, and I will not. But I care about you too much to pretend it is a matter of taste. Would you be willing to look at the reasons with me, and decide for yourself?']
    ],
    comebacks: [
      ['Who are you to say what is true?', 'Nobody special. I do not make anything true. I am saying it either is or is not, for both of us, and we can look at the evidence.'],
      ['Everyone has their own perspective, like the blind men and the elephant.', 'Notice who tells that story: someone who sees the whole elephant. The parable assumes there is a real elephant, and that the blind men are wrong about it.']
    ],
    refs: ['John 18:37-38', 'John 8:32', '1 Corinthians 15:14-17']
  },
  es: {
    q: 'Eso será verdad para ti, pero no para mí.',
    clarify: ['¿Quieres decir que es verdad solo para mí, o simplemente que yo lo creo y tú no?', 'La frase «la verdad es relativa», ¿es verdad para todos?'],
    assume: ['Que las afirmaciones sobre Dios son como los gustos en la comida.', 'Que creer algo lo hace verdad para el que lo cree.', 'Que sostener algo con firmeza es lo mismo que ser arrogante.'],
    flow: [
      ['them', 'Eso será verdad para ti, pero no para mí.'],
      ['you', '¿Quieres decir que yo lo creo, o que es verdad para mí?'],
      ['them', 'La verdad es distinta para cada uno.'],
      ['you', '¿Eso es verdad para todos, o solo para ti?'],
      ['land', 'Jesús resucitó o no resucitó. No es un gusto; es un hecho que podemos investigar juntos.']
    ],
    answers: [
      ['Breve', 'Algunas cosas son verdad para mí: que me gusta el café. Otras son verdad, sin más: que la Tierra gira alrededor del Sol. Si Jesús resucitó es del segundo tipo. Si resucitó, lo hizo para los dos; si no, que yo lo crea no lo hace verdad.'],
      ['Con tacto', 'Normalmente «verdad para ti» quiere decir «no me presiones». Es justo, y no lo haré. Pero me importas demasiado como para fingir que es cuestión de gustos. ¿Estarías dispuesto a mirar las razones conmigo y decidir por ti mismo?']
    ],
    comebacks: [
      ['¿Y quién eres tú para decir qué es verdad?', 'Nadie especial. Yo no hago que nada sea verdad. Digo que lo es o no lo es, para los dos, y que podemos mirar las pruebas.'],
      ['Cada uno tiene su perspectiva, como los ciegos y el elefante.', 'Fíjate en quién cuenta esa historia: alguien que ve el elefante entero. La parábola supone que hay un elefante real, y que los ciegos se equivocan sobre él.']
    ],
    refs: ['Juan 18:37-38', 'Juan 8:32', '1 Corintios 15:14-17']
  },
  voices: [
    { by: 'balmes', book: 'el-criterio', loc: 1, exact: true,
      en: 'Thinking well consists either in knowing the truth or in directing the understanding along the road that leads to it. Truth is the reality of things.',
      es: 'El pensar bien consiste o en conocer la verdad o en dirigir el entendimiento por el camino que conduce a ella. La verdad es la realidad de las cosas.' }
  ],
  read: [['el-criterio', 1], ['tactics', null, 'The "suicide" tactic: claims that defeat themselves.', 'La táctica del «suicidio»: afirmaciones que se refutan a sí mismas.'], ['reason-for-god', 1]]
});

Q({ id: 'religion-private', g: 'culture', heat: 2, moves: ['clarify', 'mirror', 'suicide'],
  en: {
    q: 'Religion should be private. Keep it out of politics and schools.',
    clarify: ['Do you mean the state should not have an official religion, or that believers should not bring their convictions to public life?', 'Is "religion should be private" itself a view about how to live?'],
    assume: ['That secular views are neutral and religious ones are not.', 'That laws can be made without any moral convictions.', 'That faith only concerns the inner life, not how we treat others.'],
    flow: [
      ['them', 'Religion should be private.'],
      ['you', 'Do you mean no state religion, or that believers should keep their convictions at home?'],
      ['them', 'That they shouldn\'t impose them on others.'],
      ['you', 'Agreed: no imposing. But was Martin Luther King wrong to argue from the Bible against segregation?'],
      ['land', 'Everyone brings a worldview to the public square. The question is not whether, but which one, argued how.']
    ],
    answers: [
      ['Short', 'I agree the state should not impose a religion, and the Spanish Constitution says so. But every law expresses some moral conviction, and every voter brings a worldview. Secularism is a worldview too. Asking Christians alone to leave theirs at home is not neutrality; it is a privilege for one view.'],
      ['Mirror', 'The abolition of the slave trade (Wilberforce) and the civil rights movement (King, a Baptist pastor) were driven by faith argued in public. Few people today wish those believers had kept their religion private. What we want is persuasion, not coercion, for everyone.']
    ],
    defuse: 'Start with real agreement: no one should be forced to believe, and the state should not run the church. That is a Christian conviction too.',
    comebacks: [
      ['You want to impose your religion.', 'I want to propose, not impose. Giving reasons and voting freely is how democracy works for everyone, including secular views.'],
      ['Laws should be based on reason, not faith.', 'Agreed that laws need public reasons, and Christians can give them. But where does reason alone get the equal dignity of every human being? Historically, that idea came from the claim that we are made in God\'s image.']
    ],
    facts: [['The Spanish Constitution says no faith will be the state religion, and that public authorities will cooperate with the Catholic Church and other confessions.', 'Constitución Española (1978), art. 16.3'], ['It guarantees parents\' right to religious and moral education in line with their convictions.', 'Constitución Española (1978), art. 27.3'], ['Martin Luther King argued from Scripture and natural law against segregation.', 'M. L. King Jr., Letter from Birmingham Jail (1963)']],
    refs: ['Matthew 5:13-16', 'Matthew 22:21', 'Jeremiah 29:7', 'Acts 5:29']
  },
  es: {
    q: 'La religión debe quedarse en lo privado. Fuera de la política y de los colegios.',
    clarify: ['¿Quieres decir que el Estado no debe tener religión oficial, o que los creyentes no deben llevar sus convicciones a la vida pública?', '«La religión debe ser privada», ¿no es también una idea sobre cómo vivir?'],
    assume: ['Que las posturas laicas son neutrales y las religiosas no.', 'Que se pueden hacer leyes sin ninguna convicción moral.', 'Que la fe solo afecta a la vida interior, no a cómo tratamos a los demás.'],
    flow: [
      ['them', 'La religión debe quedarse en lo privado.'],
      ['you', '¿Quieres decir que no haya religión de Estado, o que los creyentes dejen sus convicciones en casa?'],
      ['them', 'Que no se las impongan a los demás.'],
      ['you', 'De acuerdo: nada de imponer. Pero ¿se equivocó Martin Luther King al argumentar desde la Biblia contra la segregación?'],
      ['land', 'Todos llevamos una cosmovisión a la plaza pública. La pregunta no es si, sino cuál y cómo se argumenta.']
    ],
    answers: [
      ['Breve', 'Estoy de acuerdo en que el Estado no debe imponer una religión, y la Constitución lo dice. Pero toda ley expresa alguna convicción moral, y todo votante lleva una cosmovisión. El laicismo también es una cosmovisión. Pedir solo a los cristianos que dejen la suya en casa no es neutralidad; es un privilegio para una postura.'],
      ['Espejo', 'La abolición de la trata de esclavos (Wilberforce) y el movimiento por los derechos civiles (King, pastor bautista) nacieron de una fe argumentada en público. Pocos desearían hoy que esos creyentes se hubieran guardado su religión. Lo que queremos es persuasión, no coacción, para todos.']
    ],
    defuse: 'Empieza por un acuerdo real: nadie debe ser obligado a creer, y el Estado no debe dirigir la iglesia. Eso también es una convicción cristiana.',
    comebacks: [
      ['Lo que quieres es imponer tu religión.', 'Quiero proponer, no imponer. Dar razones y votar libremente es como funciona la democracia para todos, también para las posturas laicas.'],
      ['Las leyes deben basarse en la razón, no en la fe.', 'De acuerdo en que las leyes necesitan razones públicas, y los cristianos podemos darlas. Pero ¿de dónde saca la razón sola la igual dignidad de todo ser humano? Históricamente, esa idea nació de afirmar que somos imagen de Dios.']
    ],
    facts: [['La Constitución dice que ninguna confesión tendrá carácter estatal y que los poderes públicos cooperarán con la Iglesia católica y las demás confesiones.', 'Constitución Española (1978), art. 16.3'], ['Garantiza el derecho de los padres a una formación religiosa y moral acorde con sus convicciones.', 'Constitución Española (1978), art. 27.3'], ['Martin Luther King argumentó desde la Escritura y la ley natural contra la segregación.', 'M. L. King Jr., Carta desde la cárcel de Birmingham (1963)']],
    refs: ['Mateo 5:13-16', 'Mateo 22:21', 'Jeremías 29:7', 'Hechos 5:29']
  },
  voices: [
    { by: 'kuyper', book: 'sphere-sovereignty', loc: { en: 'inaugural address, Free University of Amsterdam, 20 Oct. 1880; tr. in J. D. Bratt (ed.), Abraham Kuyper: A Centennial Reader (1998), p. 488', es: 'discurso inaugural, Universidad Libre de Ámsterdam, 20 oct. 1880; trad. inglesa en J. D. Bratt (ed.), Abraham Kuyper: A Centennial Reader (1998), p. 488' }, exact: true,
      en: 'There is not a square inch in the whole domain of our human existence over which Christ, who is Sovereign over all, does not cry: "Mine!"',
      es: 'No hay un solo centímetro cuadrado en todo el ámbito de nuestra existencia humana sobre el que Cristo, que es soberano de todo, no clame: «¡Mío!».' }
  ],
  read: [['sphere-sovereignty', null, 'Faith in public life without a state church.', 'La fe en la vida pública sin iglesia de Estado.'], ['dominion', null, 'How Christian ideas shaped secular values.', 'Cómo las ideas cristianas moldearon los valores laicos.']]
});

Q({ id: 'just-animals', g: 'culture', heat: 1, moves: ['clarify', 'roof', 'ground'],
  en: {
    q: 'Humans are just animals.',
    clarify: ['What do you mean by "just"?', 'If we are just animals, are human rights real or a useful fiction?'],
    assume: ['That having a biology like the animals\' means being worth the same as them.', 'That, if this is true, human dignity still has a foundation.', 'That the person saying it lives as if it were true.'],
    flow: [
      ['them', 'Humans are just animals.'],
      ['you', 'We are animals, biologically. What does "just" add?'],
      ['them', 'That we\'re not special. No soul, no purpose.'],
      ['you', 'Then human rights are a useful fiction. Is it wrong, or just unusual, to treat a person like livestock?'],
      ['land', 'We are animals who ask whether we are just animals. That question is itself the difference.']
    ],
    answers: [
      ['Short', 'Biologically we are animals; the Bible agrees we are dust (Gen 2:7). The question is the word "just". No lion is guilty of murder, and no chimpanzee has written a constitution or a symphony. If we are only animals, dignity and rights are inventions. Almost nobody lives as if that were so.'],
      ['Roof', 'Follow it through. If humans have no special value, there is no principled reason to prefer a child to a pig. Some philosophers, such as Peter Singer, have accepted that conclusion. Most people find it monstrous, which suggests they do believe humans are more than animals.']
    ],
    comebacks: [
      ['We share most of our DNA with chimpanzees.', 'Yes. And no chimpanzee has judged a war crime, prayed, or asked whether it is just an animal. The difference that matters is not in the genes we share.'],
      ['Morality is just herd instinct.', 'Then your sense that cruelty is wrong is an instinct like any other, no truer than its opposite. Do you really believe that?']
    ],
    facts: [['Peter Singer has argued that newborn infants lack the moral status of persons.', 'Peter Singer, Practical Ethics (1979)']],
    refs: ['Genesis 1:26-27', 'Genesis 2:7', 'Psalm 8:3-6', 'James 3:9']
  },
  es: {
    q: 'Los humanos solo somos animales.',
    clarify: ['¿Qué quieres decir con «solo»?', 'Si solo somos animales, ¿los derechos humanos son reales o una ficción útil?'],
    assume: ['Que tener una biología parecida a la de los animales significa valer lo mismo que ellos.', 'Que, si eso es verdad, la dignidad humana sigue teniendo base.', 'Que quien lo dice vive como si fuera verdad.'],
    flow: [
      ['them', 'Los humanos solo somos animales.'],
      ['you', 'Somos animales, biológicamente. ¿Qué añade el «solo»?'],
      ['them', 'Que no somos especiales. Ni alma, ni propósito.'],
      ['you', 'Entonces los derechos humanos son una ficción útil. ¿Está mal, o solo es raro, tratar a una persona como ganado?'],
      ['land', 'Somos animales que se preguntan si solo son animales. Esa pregunta ya es la diferencia.']
    ],
    answers: [
      ['Breve', 'Biológicamente somos animales; la Biblia coincide en que somos polvo (Gn 2:7). La cuestión es la palabra «solo». Ningún león es culpable de asesinato, y ningún chimpancé ha escrito una constitución ni una sinfonía. Si solo somos animales, la dignidad y los derechos son invenciones. Casi nadie vive como si lo fueran.'],
      ['El techo', 'Llévalo hasta el final. Si los humanos no tienen un valor especial, no hay razón de principio para preferir un niño a un cerdo. Algunos filósofos, como Peter Singer, han aceptado esa conclusión. A casi todos nos parece monstruosa, lo que sugiere que sí creemos que somos más que animales.']
    ],
    comebacks: [
      ['Compartimos casi todo el ADN con los chimpancés.', 'Sí. Y ningún chimpancé ha juzgado un crimen de guerra, ha rezado ni se ha preguntado si solo es un animal. La diferencia que importa no está en los genes que compartimos.'],
      ['La moral es solo instinto de manada.', 'Entonces tu sensación de que la crueldad está mal es un instinto como cualquier otro, no más verdadero que su contrario. ¿De verdad lo crees?']
    ],
    facts: [['Peter Singer ha defendido que los recién nacidos no tienen el estatus moral de persona.', 'Peter Singer, Ética práctica (Practical Ethics, 1979)']],
    refs: ['Génesis 1:26-27', 'Génesis 2:7', 'Salmos 8:3-6', 'Santiago 3:9']
  },
  voices: [
    { by: 'chesterton', book: 'everlasting-man', loc: { en: 'Part I, ch. 1', es: 'parte I, cap. 1' }, exact: false,
      en: 'Chesterton looks at the prehistoric cave paintings and draws the opposite lesson from the one expected: the more we learn about early humans, the clearer it is that man is not simply a cleverer animal. Art, he says, is the signature of man.',
      es: 'Chesterton mira las pinturas rupestres y saca la lección contraria a la esperada: cuanto más sabemos de los primeros humanos, más claro está que el hombre no es simplemente un animal más listo. El arte, dice, es la firma del hombre.' }
  ],
  read: [['everlasting-man', { en: 'Part I, ch. 1', es: 'parte I, cap. 1' }, '"The Man in the Cave".', '«El hombre de la caverna».'], ['dominion']]
});

Q({ id: 'sex-before-marriage', g: 'culture', heat: 3, moves: ['clarify', 'mirror'],
  en: {
    q: 'If we love each other, why should we wait until marriage?',
    clarify: ['What do you think sex means between two people? What are they saying to each other?', 'What do you mean by love: a feeling, or a commitment?'],
    assume: ['That love is mainly a feeling.', 'That sex is only physical, without meaning beyond the moment.', 'That marriage is just a piece of paper.'],
    flow: [
      ['them', 'If we love each other, why wait?'],
      ['you', 'Good question. What do you think sex says between two people?'],
      ['them', 'That we love each other.'],
      ['you', 'Does it say "for now" or "for good"?'],
      ['fork', ['If "for good": then marriage simply says out loud, in public, what your bodies already say.', 'If "for now": then is it love, or a trial run?']],
      ['land', 'God is not against sex. He values it so much that He gives it a home: a promise.']
    ],
    answers: [
      ['Short', 'The Christian view of sex is not low but very high. Sex unites two whole persons: "the two will become one flesh" (Gen 2:24). Your body says "I give you all of me". Marriage is the promise that matches what the body says: all of me, for good. Without the promise, the body says something the heart has not committed to.'],
      ['Love', 'Feelings come and go; love in the Bible is a commitment that keeps its word (1 Cor 13:4-7). Waiting is not a sign of less love but of love that is willing to protect the other person, even from yourself.']
    ],
    defuse: 'Many people asking this already have a history. Do not make it about shame. Grace first: "there is therefore now no condemnation for those who are in Christ Jesus" (Rom 8:1). Then talk about what is best from here.',
    comebacks: [
      ['Marriage is just a piece of paper.', 'So is a mortgage, and nobody calls that meaningless. The paper records a public promise. What is hard about marriage is the promise, not the paper.'],
      ['We need to know if we are compatible first.', 'Sex is learned together, not tested like a car. The incompatibility that breaks couples is usually character, not technique.'],
      ['The Church is just against sex.', 'The Bible contains the Song of Songs. Christianity says sex is so good it needs a covenant to hold it.']
    ],
    refs: ['Genesis 2:24', '1 Corinthians 6:18-20', '1 Corinthians 13:4-7', 'Hebrews 13:4', 'Romans 8:1']
  },
  es: {
    q: 'Si nos queremos, ¿por qué tenemos que esperar al matrimonio?',
    clarify: ['¿Qué crees que significa el sexo entre dos personas? ¿Qué se están diciendo?', '¿Qué quieres decir con amor: un sentimiento o un compromiso?'],
    assume: ['Que el amor es sobre todo un sentimiento.', 'Que el sexo es solo físico, sin significado más allá del momento.', 'Que el matrimonio es solo un papel.'],
    flow: [
      ['them', 'Si nos queremos, ¿por qué esperar?'],
      ['you', 'Buena pregunta. ¿Qué crees que dice el sexo entre dos personas?'],
      ['them', 'Que nos queremos.'],
      ['you', '¿Dice «por ahora» o «para siempre»?'],
      ['fork', ['Si dice «para siempre»: entonces el matrimonio solo dice en voz alta, en público, lo que vuestros cuerpos ya dicen.', 'Si dice «por ahora»: entonces, ¿es amor o un periodo de prueba?']],
      ['land', 'Dios no está en contra del sexo. Lo valora tanto que le da un hogar: una promesa.']
    ],
    answers: [
      ['Breve', 'La visión cristiana del sexo no es baja, sino muy alta. El sexo une a dos personas enteras: «serán una sola carne» (Gn 2:24). Tu cuerpo dice «te doy todo de mí». El matrimonio es la promesa que corresponde a lo que dice el cuerpo: todo de mí, para siempre. Sin la promesa, el cuerpo dice algo con lo que el corazón no se ha comprometido.'],
      ['El amor', 'Los sentimientos vienen y van; el amor en la Biblia es un compromiso que cumple su palabra (1 Cor 13:4-7). Esperar no es señal de menos amor, sino de un amor dispuesto a proteger al otro, incluso de uno mismo.']
    ],
    defuse: 'Muchos de los que preguntan esto ya tienen una historia. No lo conviertas en vergüenza. Primero la gracia: «ahora, pues, ninguna condenación hay para los que están en Cristo Jesús» (Rom 8:1). Después habla de lo mejor a partir de ahora.',
    comebacks: [
      ['El matrimonio es solo un papel.', 'Una hipoteca también, y nadie dice que no signifique nada. El papel recoge una promesa pública. Lo difícil del matrimonio es la promesa, no el papel.'],
      ['Primero tenemos que saber si somos compatibles.', 'El sexo se aprende juntos; no se prueba como un coche. La incompatibilidad que rompe parejas suele ser de carácter, no de técnica.'],
      ['La Iglesia está en contra del sexo.', 'La Biblia contiene el Cantar de los Cantares. El cristianismo dice que el sexo es tan bueno que necesita un pacto que lo sostenga.']
    ],
    refs: ['Génesis 2:24', '1 Corintios 6:18-20', '1 Corintios 13:4-7', 'Hebreos 13:4', 'Romanos 8:1']
  },
  voices: [
    { by: 'keller', book: 'meaning-of-marriage', exact: false,
      en: 'Keller argues that sex is God\'s appointed way for two people to say to each other with their bodies "I belong completely, permanently and exclusively to you". Used inside marriage, it renews the covenant; used outside it, the body says something the life has not promised.',
      es: 'Keller sostiene que el sexo es la forma que Dios ha dado para que dos personas se digan con el cuerpo «te pertenezco por completo, para siempre y en exclusiva». Dentro del matrimonio renueva el pacto; fuera de él, el cuerpo dice algo que la vida no ha prometido.' }
  ],
  read: [['meaning-of-marriage'], ['mere-christianity', [3, 5], '"Sexual Morality".', '«La moral sexual».']]
});

Q({ id: 'rules-no-fun', g: 'culture', heat: 1, moves: ['clarify', 'mirror', 'roof'],
  en: {
    q: 'Christianity is just a list of rules. It takes all the fun out of life.',
    clarify: ['Which rules are you thinking of?', 'What would a life with no rules at all look like?'],
    assume: ['That freedom means the absence of limits.', 'That Christianity is mainly about rules rather than a person.', 'That what we enjoy now is the best joy available.'],
    flow: [
      ['them', 'Christianity is just rules. No fun.'],
      ['you', 'Which rules are you thinking of?'],
      ['them', 'No sex, no partying, no this, no that.'],
      ['you', 'Is a fish freer out of the water? Or does freedom depend on living the way you were made?'],
      ['land', 'Behind every "no" in the Bible is a bigger "yes". Christianity is not rules but a Person who gives life.']
    ],
    answers: [
      ['Short', 'If Christianity were mainly rules, you would be right to be bored. But its centre is a Person who says "I came that they may have life and have it abundantly" (John 10:10). The rules are like the banks of a river: without them, you do not get a freer river, you get a swamp.'],
      ['Mirror', 'Football has rules, music has scales, a language has grammar. Nobody says rules take the fun out of football: they make the game possible. A fish "freed" from water dies. Freedom is not the absence of limits but the right limits.']
    ],
    comebacks: [
      ['But you can\'t do what you want.', 'Neither can anyone. Everyone serves something: success, approval, pleasure. Jesus says the question is which master sets you free (John 8:34-36).'],
      ['Christians are the most boring people I know.', 'Some are, sadly. But judge the music by the composer, not by the worst performers. And ask yourself if you have met many who were truly joyful. They exist.']
    ],
    refs: ['John 10:10', 'John 8:34-36', 'Psalm 16:11', 'Galatians 5:1', 'Matthew 11:28-30']
  },
  es: {
    q: 'El cristianismo es solo una lista de normas. Le quita la gracia a la vida.',
    clarify: ['¿En qué normas estás pensando?', '¿Cómo sería una vida sin ninguna norma?'],
    assume: ['Que la libertad es ausencia de límites.', 'Que el cristianismo trata sobre todo de normas y no de una persona.', 'Que lo que disfrutamos ahora es la mayor alegría posible.'],
    flow: [
      ['them', 'El cristianismo son solo normas. Ninguna gracia.'],
      ['you', '¿En qué normas estás pensando?'],
      ['them', 'No al sexo, no a la fiesta, no a esto, no a lo otro.'],
      ['you', '¿Es más libre un pez fuera del agua? ¿O la libertad depende de vivir como fuiste hecho?'],
      ['land', 'Detrás de cada «no» de la Biblia hay un «sí» más grande. El cristianismo no son normas, sino una Persona que da vida.']
    ],
    answers: [
      ['Breve', 'Si el cristianismo fuera sobre todo normas, tendrías razón en aburrirte. Pero su centro es una Persona que dice «yo he venido para que tengan vida, y para que la tengan en abundancia» (Jn 10:10). Las normas son como las orillas de un río: sin ellas no hay un río más libre, hay un pantano.'],
      ['Espejo', 'El fútbol tiene reglas, la música escalas, un idioma gramática. Nadie dice que las reglas le quiten la gracia al fútbol: hacen posible el juego. Un pez «liberado» del agua muere. La libertad no es ausencia de límites, sino los límites adecuados.']
    ],
    comebacks: [
      ['Pero no puedes hacer lo que quieras.', 'Nadie puede. Todos servimos a algo: el éxito, la aprobación, el placer. Jesús dice que la cuestión es qué amo te hace libre (Jn 8:34-36).'],
      ['Los cristianos son la gente más aburrida que conozco.', 'Algunos lo son, por desgracia. Pero juzga la música por el compositor, no por los peores intérpretes. Y pregúntate si has conocido a muchos verdaderamente alegres. Existen.']
    ],
    refs: ['Juan 10:10', 'Juan 8:34-36', 'Salmos 16:11', 'Gálatas 5:1', 'Mateo 11:28-30']
  },
  voices: [
    { by: 'lewis', book: 'weight-of-glory', loc: { en: 'sermon "The Weight of Glory", Oxford, 8 June 1941, opening paragraphs', es: 'sermón «El peso de la gloria», Oxford, 8 de junio de 1941, párrafos iniciales' }, exact: true,
      en: 'We are half-hearted creatures, fooling about with drink and sex and ambition when infinite joy is offered us, like an ignorant child who wants to go on making mud pies in a slum because he cannot imagine what is meant by the offer of a holiday at the sea. We are far too easily pleased.',
      es: 'Somos criaturas tibias, que juegan con la bebida, el sexo y la ambición cuando se nos ofrece una alegría infinita, como un niño ignorante que quiere seguir haciendo pasteles de barro en un barrio miserable porque no puede imaginar qué significa que le ofrezcan unas vacaciones en el mar. Nos conformamos con demasiado poco.' },
    { by: 'chesterton', book: 'orthodoxy', loc: 9, exact: false,
      en: 'Chesterton\'s image: children playing on a grassy plateau on top of a high cliff. While there was a wall round the edge, they played freely all over it. When the walls were removed, they huddled in the middle, afraid. Doctrine is the wall that makes play possible.',
      es: 'La imagen de Chesterton: unos niños juegan en una meseta de hierba sobre un acantilado. Mientras había un muro en el borde, jugaban libres por todas partes. Cuando quitaron los muros, se apiñaron en el centro, con miedo. La doctrina es el muro que hace posible el juego.' }
  ],
  read: [['weight-of-glory'], ['orthodoxy', 9, '"Authority and the Adventurer".', '«La autoridad y el aventurero».'], ['reason-for-god', 3, '"Christianity is a straitjacket."', '«El cristianismo es una camisa de fuerza».']]
});

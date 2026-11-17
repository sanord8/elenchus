/* Wave 11 (2026-11-17): Spain first. Questions a Spanish evangelical hears at work, at home and at
   school, plus gaps in the Catholic, JW, LDS, skeptic, Bible, spiritual and doubts groups.
   Facts checked on the web (FEREDE / Observatorio del Pluralismo Religioso; Defensor del Pueblo 2023;
   Watch Tower history). Catholic entries: evangelical view, as a family conversation. */

QA.authors.push(
  { id: 'bunyan', name: 'John Bunyan', years: '1628–1688', en: { role: 'Baptist preacher and writer' }, es: { role: 'Predicador bautista y escritor' } },
  { id: 'spurgeon', name: 'Charles H. Spurgeon', years: '1834–1892', en: { role: 'Baptist preacher, London' }, es: { role: 'Predicador bautista, Londres' } }
);
QA.books.push(
  { id: 'ninety-five-theses', by: 'luther', year: 1517, en: 'The Ninety-Five Theses', es: 'Las 95 tesis' },
  { id: 'small-catechism', by: 'luther', year: 1529, en: 'Small Catechism', es: 'Catecismo menor' },
  { id: 'magnificat-luther', by: 'luther', year: 1521, en: 'The Magnificat', es: 'El Magníficat' },
  { id: 'letters-to-malcolm', by: 'lewis', year: 1964, en: 'Letters to Malcolm: Chiefly on Prayer', es: 'Si Dios no escuchase: cartas a Malcolm' },
  { id: 'grace-abounding', by: 'bunyan', year: 1666, en: 'Grace Abounding to the Chief of Sinners', es: 'Gracia abundante para el mayor de los pecadores' },
  { id: 'lectures-students', by: 'spurgeon', year: 1875, en: 'Lectures to My Students', es: 'Discursos a mis estudiantes' }
);

/* ================= Spain ================= */

Q({ id: 'evangelicals-sect', g: 'culture', heat: 2, moves: ['clarify', 'facts', 'mirror'],
  en: {
    q: 'You evangelicals are a sect.',
    clarify: ['What do you mean by "sect"?', 'What would a group have to do for you to call it a sect?'],
    assume: ['That anything that is not the Catholic Church is a sect.', 'That evangelicals are a recent and foreign group in Spain.', 'That being a minority means being dangerous.'],
    flow: [
      ['them', 'You evangelicals are a sect.'],
      ['you', 'What do you mean by "sect"?'],
      ['fork', ['If "a small group": the first Christians were a small group too (Acts 24:5).', 'If "a group that controls people": that is a fair concern. Which signs do you see in us?']],
      ['you', 'Did you know the Spanish Bible most people quote, the Reina-Valera, was translated by Spanish Protestants in the 16th century?'],
      ['land', 'We are not a new sect. We believe the same creeds as the first Christians, and we have been in Spain for five centuries.']
    ],
    answers: [
      ['Short', 'We confess the same creeds as Catholics and Orthodox: one God, Father, Son and Holy Spirit; Jesus truly God and truly man, crucified and risen. That is the core of Christianity. What we stress is that salvation is a gift received by faith in Christ, and that Scripture is the final authority. Since 1992 Spain has had a cooperation agreement with evangelical churches.'],
      ['History', 'Evangelicals are not new in Spain. In the 16th century there were Protestant groups in Seville and Valladolid; many were burned or fled. Casiodoro de Reina translated the whole Bible into Spanish (1569), and Cipriano de Valera revised it (1602). Today there are more than 4,000 evangelical places of worship in Spain.']
    ],
    defuse: 'Do not take offence. Many people only know evangelicals from television. Invite them to come and see a service, and ask what they have heard.',
    comebacks: [
      ['But you broke away from the true Church.', 'The Reformers wanted to reform the Church by Scripture, not to found a new religion. We can talk about who was right; the point is that we hold the same faith in Christ.'],
      ['Sects take your money and your freedom.', 'That is a real danger in any group. Test us: our finances, our leaders and our teaching are open. You can leave whenever you like.']
    ],
    facts: [['Evangelical churches are the largest religious minority in Spain, with more than 4,400 places of worship.', 'Observatorio del Pluralismo Religioso en España; FEREDE annual report 2023-2024'],
      ['Spain signed a cooperation agreement with the Federation of Evangelical Religious Entities (FEREDE) in 1992.', 'Ley 24/1992, de 10 de noviembre'],
      ['Casiodoro de Reina, a former monk from Seville, published the first complete Spanish Bible in 1569 (the "Bear Bible"); Cipriano de Valera revised it in 1602.', 'Biblia del Oso (Basel, 1569); Valera revision (Amsterdam, 1602)']],
    refs: ['Acts 24:5', 'Acts 24:14', 'Ephesians 4:4-6', '1 Corinthians 15:3-4']
  },
  es: {
    q: 'Los evangélicos sois una secta.',
    clarify: ['¿Qué entiendes por «secta»?', '¿Qué tendría que hacer un grupo para que tú lo llamaras secta?'],
    assume: ['Que todo lo que no es la Iglesia católica es una secta.', 'Que los evangélicos son un grupo reciente y extranjero en España.', 'Que ser minoría significa ser peligroso.'],
    flow: [
      ['them', 'Los evangélicos sois una secta.'],
      ['you', '¿Qué entiendes por «secta»?'],
      ['fork', ['Si es «un grupo pequeño»: los primeros cristianos también lo eran (Hch 24:5).', 'Si es «un grupo que controla a la gente»: es una preocupación justa. ¿Qué señales ves en nosotros?']],
      ['you', '¿Sabías que la Biblia en español que más se cita, la Reina-Valera, la tradujeron protestantes españoles en el siglo XVI?'],
      ['land', 'No somos una secta nueva. Creemos los mismos credos que los primeros cristianos, y llevamos cinco siglos en España.']
    ],
    answers: [
      ['Breve', 'Confesamos los mismos credos que católicos y ortodoxos: un solo Dios, Padre, Hijo y Espíritu Santo; Jesús, verdadero Dios y verdadero hombre, crucificado y resucitado. Ese es el centro del cristianismo. Lo que subrayamos es que la salvación es un regalo que se recibe por la fe en Cristo, y que la Escritura es la autoridad final. Desde 1992 España tiene un acuerdo de cooperación con las iglesias evangélicas.'],
      ['Historia', 'Los evangélicos no son nuevos en España. En el siglo XVI hubo grupos protestantes en Sevilla y Valladolid; muchos murieron en la hoguera o huyeron. Casiodoro de Reina tradujo la Biblia entera al español (1569) y Cipriano de Valera la revisó (1602). Hoy hay en España más de 4.000 lugares de culto evangélicos.']
    ],
    defuse: 'No te ofendas. Mucha gente solo conoce a los evangélicos por la televisión. Invítale a venir a un culto y pregúntale qué ha oído.',
    comebacks: [
      ['Pero os separasteis de la verdadera Iglesia.', 'Los reformadores querían reformar la Iglesia con la Escritura, no fundar otra religión. Podemos hablar de quién tenía razón; lo importante es que tenemos la misma fe en Cristo.'],
      ['Las sectas te quitan el dinero y la libertad.', 'Es un peligro real en cualquier grupo. Ponnos a prueba: nuestras cuentas, nuestros líderes y nuestra enseñanza están a la vista. Puedes irte cuando quieras.']
    ],
    facts: [['Las iglesias evangélicas son la mayor minoría religiosa de España, con más de 4.400 lugares de culto.', 'Observatorio del Pluralismo Religioso en España; memoria anual de FEREDE 2023-2024'],
      ['España firmó un acuerdo de cooperación con la Federación de Entidades Religiosas Evangélicas de España (FEREDE) en 1992.', 'Ley 24/1992, de 10 de noviembre'],
      ['Casiodoro de Reina, antiguo monje sevillano, publicó la primera Biblia completa en español en 1569 (la «Biblia del Oso»); Cipriano de Valera la revisó en 1602.', 'Biblia del Oso (Basilea, 1569); revisión de Valera (Ámsterdam, 1602)']],
    refs: ['Hechos 24:5', 'Hechos 24:14', 'Efesios 4:4-6', '1 Corintios 15:3-4']
  },
  read: [['freedom-christian', null, 'What the Reformation was about, in Luther\'s own words.', 'De qué iba la Reforma, en palabras del propio Lutero.']]
});

Q({ id: 'nominal-catholic', g: 'catholic', heat: 1, moves: ['clarify', 'bridge'],
  en: {
    q: 'I\'m Catholic, but not practising.',
    clarify: ['What does being Catholic mean to you?', 'What do you believe about Jesus?'],
    assume: ['That being baptised as a baby is enough.', 'That faith is a family custom rather than a personal trust.', 'That evangelicals want you to change labels.'],
    flow: [
      ['them', 'I\'m Catholic, but not practising.'],
      ['you', 'What does being Catholic mean to you?'],
      ['them', 'I was baptised, I had my first communion… but I don\'t really go.'],
      ['you', 'And what do you think about Jesus himself? Not the Church, Him.'],
      ['land', 'The question is not which label you have, but whether you know Jesus.']
    ],
    answers: [
      ['Short', 'I am not asking you to change labels. Many Catholics would say the same thing I do: faith is not a custom you inherit, but a personal trust in Jesus. A baptism certificate in a drawer cannot replace knowing Him. Jesus said eternal life is to know God and the one He sent (John 17:3).'],
      ['Common ground', 'Your own Church teaches that faith must be personal and lived, not only received as a child. On this, Catholics and evangelicals agree. So the real question for both of us is the same: do you trust Jesus today?']
    ],
    comebacks: [
      ['I\'m a good person, that\'s what counts.', 'Being good matters. But Christianity is not good advice; it is good news about what Jesus did for people who are not good enough.'],
      ['Religion is for my grandmother.', 'Maybe your grandmother knew something. Have you ever asked her why she believes?']
    ],
    facts: [['In Spain, most people still call themselves Catholic, but a minority practise regularly.', 'Centro de Investigaciones Sociológicas (CIS), monthly barometer, question on religiosity']],
    refs: ['John 17:3', 'John 3:3', 'Romans 10:9', 'Revelation 3:20']
  },
  es: {
    q: 'Soy católico, pero no practicante.',
    clarify: ['¿Qué significa para ti ser católico?', '¿Qué crees tú sobre Jesús?'],
    assume: ['Que basta con haber sido bautizado de bebé.', 'Que la fe es una costumbre de familia y no una confianza personal.', 'Que los evangélicos quieren que cambies de etiqueta.'],
    flow: [
      ['them', 'Soy católico, pero no practicante.'],
      ['you', '¿Qué significa para ti ser católico?'],
      ['them', 'Me bautizaron, hice la comunión… pero no voy mucho.'],
      ['you', '¿Y qué piensas de Jesús mismo? No de la Iglesia: de Él.'],
      ['land', 'La pregunta no es qué etiqueta tienes, sino si conoces a Jesús.']
    ],
    answers: [
      ['Breve', 'No te pido que cambies de etiqueta. Muchos católicos dirían lo mismo que yo: la fe no es una costumbre que se hereda, sino una confianza personal en Jesús. Un certificado de bautismo en un cajón no sustituye a conocerle. Jesús dijo que la vida eterna es conocer a Dios y a quien Él envió (Jn 17:3).'],
      ['Terreno común', 'Tu propia Iglesia enseña que la fe tiene que ser personal y vivida, no solo recibida de niño. En esto católicos y evangélicos estamos de acuerdo. Así que la pregunta de verdad es la misma para los dos: ¿confías hoy en Jesús?']
    ],
    comebacks: [
      ['Yo soy buena persona, eso es lo que cuenta.', 'Ser bueno importa. Pero el cristianismo no es un buen consejo; es una buena noticia sobre lo que hizo Jesús por gente que no es lo bastante buena.'],
      ['La religión es cosa de mi abuela.', 'Quizá tu abuela sabía algo. ¿Le has preguntado alguna vez por qué cree?']
    ],
    facts: [['En España, la mayoría de la gente aún se declara católica, pero solo una minoría practica con regularidad.', 'Centro de Investigaciones Sociológicas (CIS), barómetro mensual, pregunta sobre religiosidad']],
    refs: ['Juan 17:3', 'Juan 3:3', 'Romanos 10:9', 'Apocalipsis 3:20']
  },
  see: ['good-person-heaven', 'spiritual-not-religious'],
  read: [['mere-christianity', [4, 1], 'Making and begetting: what being a Christian means.', 'Hacer y engendrar: qué significa ser cristiano.']]
});

Q({ id: 'church-franco', g: 'culture', heat: 2, moves: ['clarify', 'facts'],
  en: {
    q: 'The Church supported Franco. Why should I listen to Christians?',
    clarify: ['Which church do you mean, and which Christians?', 'If some Christians did wrong, does that tell us whether Jesus was right?'],
    assume: ['That all Spanish Christians were on Franco\'s side.', 'That the failures of a church prove its faith false.', 'That Christianity needs the support of the state.'],
    flow: [
      ['them', 'The Church supported Franco.'],
      ['you', 'Much of the Catholic hierarchy did, yes. Do you know what happened to Spanish Protestants under Franco?'],
      ['them', 'No.'],
      ['you', 'They could not worship in public or put up signs. Many were fined, and some were jailed. Faith imposed by the state hurt them too.'],
      ['land', 'Jesus never needed a dictator. His kingdom is not of this world.']
    ],
    answers: [
      ['Short', 'It is true that the Catholic hierarchy largely supported Franco, and that the regime made Catholicism the state religion. Admit it plainly. But that was a betrayal of Jesus, who refused worldly power (John 18:36). Spanish evangelicals suffered under that same alliance: their worship was restricted to private buildings until religious freedom came.'],
      ['Freedom', 'Christianity grew fastest in its first three centuries, when it had no state behind it and was often persecuted. Faith cannot be forced; it has to be freely received. That is why many Christians today defend religious freedom for everyone.']
    ],
    defuse: 'This may be a family wound: grandparents on one side or the other. Ask before you argue. Do not defend what was wrong.',
    comebacks: [
      ['The Church only cares about power.', 'Some church leaders have. Jesus warned against exactly that (Mark 10:42-45). Judge the Church by Him, not the other way round.'],
      ['Religion always ends up with the powerful.', 'Then look at the early church, at slaves and women who believed with nothing to gain. And look at Spanish Protestants, who had everything to lose.']
    ],
    facts: [['Franco\'s Fuero de los Españoles allowed only Catholic ceremonies and public displays; other faiths could be practised only in private.', 'Fuero de los Españoles (1945), art. 6'],
      ['The 1978 Constitution declares that "no religion shall have a state character".', 'Constitución Española (1978), art. 16.3'],
      ['The Catholic Church itself affirmed religious freedom at the Second Vatican Council.', 'Second Vatican Council, Dignitatis Humanae (1965)']],
    refs: ['John 18:36', 'Mark 10:42-45', 'Matthew 22:21', 'Acts 5:29']
  },
  es: {
    q: 'La Iglesia apoyó a Franco. ¿Por qué debería escuchar a los cristianos?',
    clarify: ['¿Qué iglesia y qué cristianos quieres decir?', 'Si algunos cristianos hicieron mal, ¿eso nos dice si Jesús tenía razón?'],
    assume: ['Que todos los cristianos españoles estaban del lado de Franco.', 'Que los fallos de una iglesia demuestran que su fe es falsa.', 'Que el cristianismo necesita el apoyo del Estado.'],
    flow: [
      ['them', 'La Iglesia apoyó a Franco.'],
      ['you', 'Gran parte de la jerarquía católica, sí. ¿Sabes qué les pasó a los protestantes españoles con Franco?'],
      ['them', 'No.'],
      ['you', 'No podían celebrar cultos en público ni poner carteles. A muchos los multaron, y a algunos los encarcelaron. La fe impuesta por el Estado también les hizo daño a ellos.'],
      ['land', 'Jesús nunca necesitó a un dictador. Su reino no es de este mundo.']
    ],
    answers: [
      ['Breve', 'Es verdad que la jerarquía católica apoyó en gran parte a Franco, y que el régimen hizo del catolicismo la religión del Estado. Reconócelo sin rodeos. Pero eso fue una traición a Jesús, que rechazó el poder de este mundo (Jn 18:36). Los evangélicos españoles sufrieron esa misma alianza: solo podían reunirse en privado hasta que llegó la libertad religiosa.'],
      ['Libertad', 'El cristianismo creció más rápido en sus tres primeros siglos, cuando no tenía ningún Estado detrás y a menudo era perseguido. La fe no se puede imponer; hay que recibirla libremente. Por eso muchos cristianos defienden hoy la libertad religiosa para todos.']
    ],
    defuse: 'Puede ser una herida familiar: abuelos de un lado o del otro. Pregunta antes de discutir. No defiendas lo que estuvo mal.',
    comebacks: [
      ['A la Iglesia solo le interesa el poder.', 'A algunos líderes sí. Jesús advirtió justo contra eso (Mc 10:42-45). Juzga a la Iglesia por Él, no al revés.'],
      ['La religión siempre acaba con los poderosos.', 'Entonces mira a la iglesia primitiva: esclavos y mujeres que creyeron sin nada que ganar. Y mira a los protestantes españoles, que tenían todo que perder.']
    ],
    facts: [['El Fuero de los Españoles de Franco solo permitía ceremonias y manifestaciones externas católicas; las demás confesiones solo podían practicarse en privado.', 'Fuero de los Españoles (1945), art. 6'],
      ['La Constitución de 1978 declara que «ninguna confesión tendrá carácter estatal».', 'Constitución Española (1978), art. 16.3'],
      ['La propia Iglesia católica afirmó la libertad religiosa en el Concilio Vaticano II.', 'Concilio Vaticano II, Dignitatis Humanae (1965)']],
    refs: ['Juan 18:36', 'Marcos 10:42-45', 'Mateo 22:21', 'Hechos 5:29']
  },
  see: ['inquisition', 'religion-private', 'hypocrites']
});

Q({ id: 'church-abuse', g: 'culture', heat: 3, moves: ['clarify', 'facts', 'ground'],
  en: {
    q: 'After all the abuse in the Church, how can you defend it?',
    clarify: ['Are you asking for yourself, or for someone close to you?', 'What do you think Jesus would say about it?'],
    assume: ['That Christians want to hide or excuse abuse.', 'That abuse is a problem of the Church only.', 'That the crimes of some leaders show that Jesus is not who He said.'],
    flow: [
      ['them', 'After all the abuse in the Church, how can you defend it?'],
      ['you', 'I don\'t defend it. It is horrific. Has it touched you or someone you know?'],
      ['fork', ['If yes: listen. Ask what they need. The argument can wait.', 'If no: agree on what is true, then talk about Jesus.']],
      ['you', 'Do you know what Jesus said about anyone who harms a child?'],
      ['land', 'Abuse is not what Jesus taught. It is what He condemned most severely.']
    ],
    answers: [
      ['Short', 'Abuse in the Church is a grave evil, and covering it up was another. Victims must be heard, believed and helped, and crimes reported to the police. Jesus said that whoever causes a little one to stumble would be better off thrown into the sea with a millstone round his neck (Matt 18:6). The abusers betrayed Him.'],
      ['All churches', 'This is not only a Catholic problem. Abuse has happened in evangelical churches, schools, sports clubs and, most of all, families. Every church needs clear rules: two adults with children, training, and reporting to the authorities. Defending victims is not an attack on the faith; it is obeying Jesus.']
    ],
    defuse: 'If the person is a victim, this is not a debate. Believe them, thank them for telling you, and help them reach support. Never ask them to forgive quickly or to keep quiet for the sake of the Church.',
    comebacks: [
      ['Then the whole Church is rotten.', 'Many in it are. But the standard by which we call it rotten, that the weak must be protected, comes from Jesus Himself.'],
      ['God should have stopped it.', 'That is a real cry; the Psalms are full of it. God will judge these crimes, and no one will hide behind a collar (Luke 12:2-3).']
    ],
    facts: [['In October 2023 Spain\'s Ombudsman published a report on sexual abuse in the Catholic Church, with the testimonies of 487 victims.', 'Defensor del Pueblo, Informe sobre los abusos sexuales en el ámbito de la Iglesia católica (27 Oct. 2023)'],
      ['In the survey for that report (GAD3, 8,013 adults), 0.6 % said they had been abused by a priest or religious, and 11.7 % said they had suffered sexual abuse before 18 in any setting.', 'Defensor del Pueblo (2023), survey by GAD3']],
    refs: ['Matthew 18:6', 'Luke 17:1-2', 'Luke 12:2-3', 'Romans 13:3-4', 'Psalm 10']
  },
  es: {
    q: 'Después de todos los abusos en la Iglesia, ¿cómo puedes defenderla?',
    clarify: ['¿Lo preguntas por ti o por alguien cercano?', '¿Qué crees que diría Jesús sobre esto?'],
    assume: ['Que los cristianos quieren ocultar o excusar los abusos.', 'Que los abusos son un problema solo de la Iglesia.', 'Que los crímenes de algunos líderes demuestran que Jesús no es quien dijo ser.'],
    flow: [
      ['them', 'Después de todos los abusos en la Iglesia, ¿cómo puedes defenderla?'],
      ['you', 'No los defiendo. Es horrible. ¿Te ha tocado a ti o a alguien que conoces?'],
      ['fork', ['Si es que sí: escucha. Pregunta qué necesita. La discusión puede esperar.', 'Si es que no: poneos de acuerdo en lo que es verdad y luego habla de Jesús.']],
      ['you', '¿Sabes lo que dijo Jesús sobre quien hace daño a un niño?'],
      ['land', 'Los abusos no son lo que Jesús enseñó. Son lo que condenó con más dureza.']
    ],
    answers: [
      ['Breve', 'Los abusos en la Iglesia son un mal gravísimo, y encubrirlos fue otro. Hay que escuchar a las víctimas, creerlas, ayudarlas y denunciar los delitos a la policía. Jesús dijo que a quien haga tropezar a uno de estos pequeños más le valdría que lo hundieran en el mar con una piedra de molino al cuello (Mt 18:6). Los abusadores le traicionaron a Él.'],
      ['Todas las iglesias', 'No es solo un problema católico. Ha habido abusos en iglesias evangélicas, colegios, clubes deportivos y, sobre todo, en familias. Toda iglesia necesita normas claras: dos adultos con los niños, formación y denuncia a las autoridades. Defender a las víctimas no es atacar la fe; es obedecer a Jesús.']
    ],
    defuse: 'Si la persona es una víctima, esto no es un debate. Créela, agradécele que te lo cuente y ayúdala a encontrar apoyo. Nunca le pidas que perdone deprisa ni que calle por el bien de la Iglesia.',
    comebacks: [
      ['Entonces toda la Iglesia está podrida.', 'Mucho en ella lo está. Pero el criterio con el que la llamamos podrida, que hay que proteger al débil, viene del propio Jesús.'],
      ['Dios debería haberlo impedido.', 'Es un grito real; los Salmos están llenos de él. Dios juzgará estos crímenes, y nadie se esconderá detrás de un alzacuellos (Lc 12:2-3).']
    ],
    facts: [['En octubre de 2023 el Defensor del Pueblo publicó un informe sobre los abusos sexuales en la Iglesia católica, con los testimonios de 487 víctimas.', 'Defensor del Pueblo, Informe sobre los abusos sexuales en el ámbito de la Iglesia católica (27 oct. 2023)'],
      ['En la encuesta de ese informe (GAD3, 8.013 adultos), el 0,6 % dijo haber sufrido abusos de un sacerdote o religioso, y el 11,7 % dijo haber sufrido abusos sexuales antes de los 18 años en cualquier ámbito.', 'Defensor del Pueblo (2023), encuesta de GAD3']],
    refs: ['Mateo 18:6', 'Lucas 17:1-2', 'Lucas 12:2-3', 'Romanos 13:3-4', 'Salmos 10']
  },
  see: ['hypocrites', 'problem-of-evil']
});

/* ================= Catholic ================= */

Q({ id: 'purgatory', g: 'catholic', heat: 1, moves: ['clarify', 'facts'],
  en: {
    q: 'Why don\'t you believe in purgatory? Nobody is pure enough to go straight to heaven.',
    clarify: ['What do you think purgatory is for?', 'What did Jesus\' death do with our sins?'],
    assume: ['That Christ\'s sacrifice leaves part of the debt for us to pay.', 'That we must be made pure by our own suffering.', 'That evangelicals think Christians are already perfect.'],
    flow: [
      ['them', 'Nobody is pure enough to go straight to heaven.'],
      ['you', 'I agree. So how does anyone become pure enough?'],
      ['them', 'In purgatory, after death.'],
      ['you', 'What did Jesus tell the thief on the cross: "Today you will be with me in paradise", or "after you are purified"?'],
      ['land', 'Christ\'s cross does not pay most of our debt. It pays all of it.']
    ],
    answers: [
      ['Short', 'We agree that no one is pure enough by himself. The question is how we are made pure. Hebrews says that "by a single offering he has perfected for all time those who are being sanctified" (Heb 10:14). Paul says that to be away from the body is to be at home with the Lord (2 Cor 5:8). And Jesus told the thief: "Today you will be with me in paradise" (Luke 23:43).'],
      ['Change', 'Evangelicals do believe that God will finish changing us. But Scripture places that final change at Christ\'s coming, as a gift, "in the twinkling of an eye" (1 Cor 15:52; 1 John 3:2), not as a period of purifying suffering we must pay.']
    ],
    comebacks: [
      ['But 2 Maccabees 12 prays for the dead.', 'That book is not in the Hebrew Bible that Jesus and the apostles used. Even taken as history, it shows a Jewish practice, not the doctrine of purgatory.'],
      ['1 Corinthians 3:15 says some are saved "as through fire".', 'Read the context: it is about the work of church leaders being tested on the last day, not about souls being purified for years.']
    ],
    facts: [['The Catholic Church teaches that those who die in God\'s grace but still imperfectly purified undergo purification after death.', 'Catechism of the Catholic Church (1992), §1030-1032; Council of Trent, Decree on Purgatory (1563)']],
    refs: ['Hebrews 10:14', 'Luke 23:43', '2 Corinthians 5:8', 'Romans 8:1', '1 John 1:7', '1 John 3:2']
  },
  es: {
    q: '¿Por qué no crees en el purgatorio? Nadie es tan puro como para ir directo al cielo.',
    clarify: ['¿Para qué crees que sirve el purgatorio?', '¿Qué hizo la muerte de Jesús con nuestros pecados?'],
    assume: ['Que el sacrificio de Cristo deja parte de la deuda para que la paguemos nosotros.', 'Que tenemos que purificarnos con nuestro propio sufrimiento.', 'Que los evangélicos creen que los cristianos ya son perfectos.'],
    flow: [
      ['them', 'Nadie es tan puro como para ir directo al cielo.'],
      ['you', 'Estoy de acuerdo. Entonces, ¿cómo llega alguien a ser lo bastante puro?'],
      ['them', 'En el purgatorio, después de morir.'],
      ['you', '¿Qué le dijo Jesús al ladrón en la cruz: «Hoy estarás conmigo en el paraíso», o «cuando te hayas purificado»?'],
      ['land', 'La cruz de Cristo no paga casi toda nuestra deuda. La paga entera.']
    ],
    answers: [
      ['Breve', 'Estamos de acuerdo en que nadie es lo bastante puro por sí mismo. La pregunta es cómo se nos purifica. Hebreos dice que «con una sola ofrenda hizo perfectos para siempre a los santificados» (Heb 10:14). Pablo dice que estar ausentes del cuerpo es estar presentes con el Señor (2 Cor 5:8). Y Jesús le dijo al ladrón: «Hoy estarás conmigo en el paraíso» (Lc 23:43).'],
      ['Cambio', 'Los evangélicos sí creemos que Dios terminará de transformarnos. Pero la Escritura sitúa ese cambio final en la venida de Cristo, como un regalo, «en un abrir y cerrar de ojos» (1 Cor 15:52; 1 Jn 3:2), no como un tiempo de sufrimiento purificador que tengamos que pagar.']
    ],
    comebacks: [
      ['Pero 2 Macabeos 12 ora por los muertos.', 'Ese libro no está en la Biblia hebrea que usaban Jesús y los apóstoles. Aun tomado como historia, muestra una práctica judía, no la doctrina del purgatorio.'],
      ['1 Corintios 3:15 dice que algunos se salvan «así como por fuego».', 'Lee el contexto: habla de que la obra de los líderes de la iglesia será probada el último día, no de almas que se purifican durante años.']
    ],
    facts: [['La Iglesia católica enseña que quienes mueren en gracia de Dios pero aún imperfectamente purificados pasan por una purificación después de la muerte.', 'Catecismo de la Iglesia Católica (1992), §1030-1032; Concilio de Trento, Decreto sobre el purgatorio (1563)']],
    refs: ['Hebreos 10:14', 'Lucas 23:43', '2 Corintios 5:8', 'Romanos 8:1', '1 Juan 1:7', '1 Juan 3:2']
  },
  voices: [
    { by: 'luther', book: 'ninety-five-theses', loc: { en: 'thesis 27', es: 'tesis 27' }, exact: false,
      ctx: { en: 'In 1517 Luther still believed in purgatory. His protest was against selling its remission.', es: 'En 1517 Lutero todavía creía en el purgatorio. Protestaba contra que se vendiera su remisión.' },
      en: 'Luther attacked the preachers who said that as soon as the coin rings in the money chest, a soul flies out of purgatory. He called it a merely human doctrine.',
      es: 'Lutero atacó a los predicadores que decían que, en cuanto suena la moneda en el cofre, un alma sale volando del purgatorio. Lo llamó doctrina meramente humana.' },
    { by: 'lewis', book: 'letters-to-malcolm', loc: 20, exact: false,
      ctx: { en: 'Lewis, an Anglican, is an honest counterweight here: he believed in a form of purgatory.', es: 'Lewis, anglicano, es aquí un contrapeso honesto: creía en una forma de purgatorio.' },
      en: 'Lewis said he believed in purgatory, but not in the late-medieval doctrine, which he thought the Reformers had good reasons to question. He pictured it as cleansing the soul wants, not a penalty that pays for sin.',
      es: 'Lewis decía creer en el purgatorio, pero no en la doctrina de la Baja Edad Media, que en su opinión los reformadores tenían buenas razones para cuestionar. Lo imaginaba como una limpieza que el alma desea, no como una pena que paga el pecado.' }
  ],
  see: ['grace-unfair', 'assurance']
});

Q({ id: 'confession-priest', g: 'catholic', heat: 1, moves: ['clarify', 'facts'],
  en: {
    q: 'Why don\'t you confess to a priest? Jesus gave the apostles power to forgive sins.',
    clarify: ['What do you think John 20:23 gives the apostles?', 'Who can forgive sins, in the end?'],
    assume: ['That forgiveness must pass through a priest.', 'That evangelicals never confess their sins to anyone but God.', 'That John 20:23 describes the later practice of private confession.'],
    flow: [
      ['them', 'Jesus gave the apostles power to forgive sins.'],
      ['you', 'He did send them to announce forgiveness. How did the apostles use it in Acts?'],
      ['them', 'I\'m not sure.'],
      ['you', 'They preached repentance and faith, and forgiveness in Jesus\' name. Did anyone in Acts confess privately to an apostle?'],
      ['land', 'Every Christian can go straight to God through Christ, our one high priest. And confessing to a brother can help too.']
    ],
    answers: [
      ['Short', 'In John 20:23 Jesus sends the apostles to announce forgiveness to those who repent, and to warn those who do not. In Acts we see them doing it by preaching the gospel (Acts 2:38; 10:43). The New Testament never mentions confessing to a priest. It says "if we confess our sins, he is faithful and just to forgive us" (1 John 1:9), and that we have one high priest, Jesus (Heb 4:14-16).'],
      ['Confess to one another', 'Evangelicals do believe in confessing to other people: "confess your sins to one another and pray for one another" (Jas 5:16). Telling a mature Christian can bring great relief. The difference is that any believer can hear it, and that the forgiveness comes from God, not from a ritual.']
    ],
    comebacks: [
      ['Then you can sin and just tell God sorry.', 'True repentance means turning from sin, not a quick word. That is equally true in a confessional.'],
      ['It is good to hear "you are forgiven" from someone.', 'I agree. A brother or a pastor can say it to you with the words of Scripture: "There is now no condemnation for those who are in Christ Jesus" (Rom 8:1).']
    ],
    facts: [['The Catholic Church teaches that bishops and priests exercise the ministry of reconciliation in the sacrament of penance.', 'Catechism of the Catholic Church (1992), §1461; Council of Trent, session XIV (1551)'],
      ['Luther\'s Small Catechism keeps private confession to a pastor as a help, while teaching that forgiveness comes from God.', 'Martin Luther, Small Catechism (1529), section on confession']],
    refs: ['John 20:21-23', 'Acts 2:38', 'Acts 10:43', '1 John 1:9', 'James 5:16', 'Hebrews 4:14-16']
  },
  es: {
    q: '¿Por qué no te confiesas con un sacerdote? Jesús dio a los apóstoles poder para perdonar pecados.',
    clarify: ['¿Qué crees que da Juan 20:23 a los apóstoles?', 'Al final, ¿quién puede perdonar pecados?'],
    assume: ['Que el perdón tiene que pasar por un sacerdote.', 'Que los evangélicos nunca confiesan sus pecados a nadie más que a Dios.', 'Que Juan 20:23 describe la confesión privada que se practicó después.'],
    flow: [
      ['them', 'Jesús dio a los apóstoles poder para perdonar pecados.'],
      ['you', 'Sí, los envió a anunciar el perdón. ¿Cómo lo usaron los apóstoles en Hechos?'],
      ['them', 'No estoy seguro.'],
      ['you', 'Predicaban el arrepentimiento y la fe, y el perdón en el nombre de Jesús. ¿Alguien en Hechos se confiesa en privado con un apóstol?'],
      ['land', 'Todo cristiano puede ir directamente a Dios por medio de Cristo, nuestro único sumo sacerdote. Y confesarse con un hermano también puede ayudar.']
    ],
    answers: [
      ['Breve', 'En Juan 20:23 Jesús envía a los apóstoles a anunciar el perdón a quienes se arrepienten y a advertir a quienes no. En Hechos los vemos hacerlo predicando el evangelio (Hch 2:38; 10:43). El Nuevo Testamento nunca menciona confesarse con un sacerdote. Dice: «Si confesamos nuestros pecados, él es fiel y justo para perdonar» (1 Jn 1:9), y que tenemos un solo sumo sacerdote, Jesús (Heb 4:14-16).'],
      ['Confesaos unos a otros', 'Los evangélicos sí creemos en confesarnos con otras personas: «Confesaos vuestras ofensas unos a otros, y orad unos por otros» (Stg 5:16). Contárselo a un cristiano maduro puede dar mucho alivio. La diferencia es que cualquier creyente puede escucharlo, y que el perdón viene de Dios, no de un rito.']
    ],
    comebacks: [
      ['Entonces puedes pecar y decirle a Dios «perdón» sin más.', 'El arrepentimiento de verdad es apartarse del pecado, no decir una palabra deprisa. Y eso vale igual en un confesionario.'],
      ['Es bueno oír de alguien «estás perdonado».', 'Estoy de acuerdo. Un hermano o un pastor puede decírtelo con palabras de la Escritura: «Ninguna condenación hay para los que están en Cristo Jesús» (Rom 8:1).']
    ],
    facts: [['La Iglesia católica enseña que los obispos y presbíteros ejercen el ministerio de la reconciliación en el sacramento de la penitencia.', 'Catecismo de la Iglesia Católica (1992), §1461; Concilio de Trento, sesión XIV (1551)'],
      ['El Catecismo menor de Lutero mantiene la confesión privada ante un pastor como ayuda, y enseña que el perdón viene de Dios.', 'Martín Lutero, Catecismo menor (1529), sección sobre la confesión']],
    refs: ['Juan 20:21-23', 'Hechos 2:38', 'Hechos 10:43', '1 Juan 1:9', 'Santiago 5:16', 'Hebreos 4:14-16']
  },
  voices: [
    { by: 'luther', book: 'small-catechism', exact: false,
      en: 'Luther kept private confession in his Small Catechism: you confess your sins to the pastor, and then receive absolution as from God Himself. He did not make it compulsory.',
      es: 'Lutero mantuvo la confesión privada en su Catecismo menor: confiesas tus pecados al pastor y recibes la absolución como del mismo Dios. No la hizo obligatoria.' }
  ],
  see: ['pray-to-saints', 'assurance']
});

Q({ id: 'mary-honour', g: 'catholic', heat: 2, moves: ['clarify', 'bridge'],
  en: {
    q: 'You evangelicals don\'t respect the Virgin Mary.',
    clarify: ['What would respecting Mary look like to you?', 'What did Mary herself ask people to do?'],
    assume: ['That not praying to Mary means not honouring her.', 'That evangelicals think Mary was an ordinary woman with nothing special.', 'That honouring Mary and pointing to Christ are opposites.'],
    flow: [
      ['them', 'You don\'t respect the Virgin Mary.'],
      ['you', 'I call her blessed, as she said all generations would. What would respecting her look like to you?'],
      ['them', 'Praying to her, asking for her help.'],
      ['you', 'What did Mary herself say at Cana? "Do whatever he tells you."'],
      ['land', 'The best way to honour Mary is to do what she said: follow her Son.']
    ],
    answers: [
      ['Short', 'We do honour Mary. She is the mother of the Lord (Luke 1:43), "blessed among women" (Luke 1:42), a woman of faith who said "let it be to me according to your word" (Luke 1:38). She herself said that all generations would call her blessed (Luke 1:48). What we do not do is pray to her, because she always points away from herself: "Do whatever he tells you" (John 2:5).'],
      ['Saviour', 'Mary called God "my Saviour" (Luke 1:47). She needed the same grace we need. Honouring her is following her example of trust, not making her a second mediator.']
    ],
    defuse: 'For many Spaniards, Mary is tied to their mother, their town and their fiesta. Speak of her with warmth. Start with what you share, not with dogma.',
    comebacks: [
      ['Jesus gave her to us as our mother (John 19:26-27).', 'He entrusted her to John, and John took her into his home. It is a beautiful act of care. It does not tell us to pray to her.'],
      ['She is the Mother of God.', 'Yes, the Council of Ephesus (431) called her Theotokos, "God-bearer", to confess that her Son is truly God. Evangelicals accept that. It is a statement about Jesus.']
    ],
    facts: [['The Council of Ephesus (431) called Mary Theotokos, "God-bearer", to affirm that Jesus is one person, truly God.', 'Council of Ephesus (431)'],
      ['The Immaculate Conception (1854) and the Assumption (1950) were defined as dogmas in modern times.', 'Pius IX, Ineffabilis Deus (1854); Pius XII, Munificentissimus Deus (1950)']],
    refs: ['Luke 1:38', 'Luke 1:42-48', 'John 2:5', 'John 19:26-27', '1 Timothy 2:5']
  },
  es: {
    q: 'Los evangélicos no respetáis a la Virgen María.',
    clarify: ['¿Cómo sería para ti respetar a María?', '¿Qué pidió la propia María a la gente?'],
    assume: ['Que no orar a María es no honrarla.', 'Que los evangélicos creen que María fue una mujer corriente sin nada especial.', 'Que honrar a María y señalar a Cristo son cosas opuestas.'],
    flow: [
      ['them', 'No respetáis a la Virgen.'],
      ['you', 'Yo la llamo bienaventurada, como ella dijo que harían todas las generaciones. ¿Cómo sería para ti respetarla?'],
      ['them', 'Rezarle, pedirle ayuda.'],
      ['you', '¿Qué dijo María en Caná? «Haced todo lo que os dijere».'],
      ['land', 'La mejor manera de honrar a María es hacer lo que ella dijo: seguir a su Hijo.']
    ],
    answers: [
      ['Breve', 'Sí honramos a María. Es la madre del Señor (Lc 1:43), «bendita entre las mujeres» (Lc 1:42), una mujer de fe que dijo «hágase conmigo conforme a tu palabra» (Lc 1:38). Ella misma dijo que todas las generaciones la llamarían bienaventurada (Lc 1:48). Lo que no hacemos es orarle, porque ella siempre señala fuera de sí misma: «Haced todo lo que os dijere» (Jn 2:5).'],
      ['Salvador', 'María llamó a Dios «mi Salvador» (Lc 1:47). Necesitaba la misma gracia que nosotros. Honrarla es seguir su ejemplo de confianza, no convertirla en una segunda mediadora.']
    ],
    defuse: 'Para muchos españoles, la Virgen está unida a su madre, a su pueblo y a sus fiestas. Habla de ella con cariño. Empieza por lo que compartís, no por los dogmas.',
    comebacks: [
      ['Jesús nos la dio como madre (Jn 19:26-27).', 'Se la confió a Juan, y Juan la recibió en su casa. Es un gesto precioso de cuidado. No nos dice que le oremos.'],
      ['Es la Madre de Dios.', 'Sí: el Concilio de Éfeso (431) la llamó Theotokos, «la que dio a luz a Dios», para confesar que su Hijo es verdadero Dios. Los evangélicos lo aceptamos. Es una afirmación sobre Jesús.']
    ],
    facts: [['El Concilio de Éfeso (431) llamó a María Theotokos, «la que dio a luz a Dios», para afirmar que Jesús es una sola persona, verdadero Dios.', 'Concilio de Éfeso (431)'],
      ['La Inmaculada Concepción (1854) y la Asunción (1950) se definieron como dogmas en tiempos modernos.', 'Pío IX, Ineffabilis Deus (1854); Pío XII, Munificentissimus Deus (1950)']],
    refs: ['Lucas 1:38', 'Lucas 1:42-48', 'Juan 2:5', 'Juan 19:26-27', '1 Timoteo 2:5']
  },
  voices: [
    { by: 'luther', book: 'magnificat-luther', exact: false,
      en: 'Luther wrote a whole commentary on Mary\'s song, praising her humility. For him, Mary\'s greatness is that she gives all the glory to God and none to herself.',
      es: 'Lutero escribió un comentario entero sobre el cántico de María, alabando su humildad. Para él, la grandeza de María está en que da toda la gloria a Dios y ninguna a sí misma.' }
  ],
  see: ['pray-to-saints']
});

/* ================= Jehovah's Witnesses ================= */

Q({ id: 'jw-blood', g: 'jw', heat: 3, moves: ['clarify', 'facts'],
  en: {
    q: 'The Bible forbids blood. That\'s why I would never accept a transfusion.',
    clarify: ['Which verses do you have in mind?', 'Do those verses talk about eating blood or about medicine?'],
    assume: ['That a transfusion is the same as eating blood.', 'That the rule is worth more than the life it was meant to honour.', 'That the organisation\'s position has never changed.'],
    flow: [
      ['them', 'The Bible forbids blood.'],
      ['you', 'Which verses do you mean?'],
      ['them', 'Acts 15: "abstain from blood".'],
      ['you', 'In those verses blood is about food. Is receiving a transfusion the same as eating?'],
      ['land', 'God gave the law about blood to honour life, not to cost a life.']
    ],
    answers: [
      ['Short', 'The verses forbid eating blood (Gen 9:4; Lev 17:10-14; Acts 15:20, 29). The reason given is that "the life is in the blood": blood stands for life, which belongs to God. A transfusion is not food; it is giving life from one person to another. Jesus taught that God\'s laws serve life: "Is it lawful on the Sabbath to save life or to kill?" (Mark 3:4).'],
      ['Changes', 'The ban on transfusions was announced in 1945, and from 1961 a Witness who accepted one could be expelled. Since then the rules on which blood "fractions" are allowed have changed several times. If it were God\'s clear command, why has it kept moving?']
    ],
    defuse: 'This can be a matter of life and death for someone they love. Speak gently and do not mock. Many Witnesses are frightened of losing family and friends if they disagree.',
    comebacks: [
      ['Bloodless medicine is just as good.', 'Bloodless techniques are a real gift and doctors use them more and more. But sometimes there is no alternative, and then a person dies for a rule.'],
      ['Obeying God is worth more than this life.', 'Yes, if God commanded it. That is exactly the question: did He command this?']
    ],
    facts: [['The Watch Tower Society announced its ban on blood transfusions in 1945; from 1961, accepting one could lead to expulsion.', 'The Watchtower, 1 July 1945; The Watchtower, 15 January 1961']],
    refs: ['Genesis 9:4', 'Leviticus 17:10-14', 'Acts 15:20', 'Acts 15:29', 'Mark 3:4', 'John 15:13']
  },
  es: {
    q: 'La Biblia prohíbe la sangre. Por eso nunca aceptaría una transfusión.',
    clarify: ['¿Qué versículos tienes en mente?', '¿Esos versículos hablan de comer sangre o de medicina?'],
    assume: ['Que una transfusión es lo mismo que comer sangre.', 'Que la norma vale más que la vida que quería honrar.', 'Que la postura de la organización nunca ha cambiado.'],
    flow: [
      ['them', 'La Biblia prohíbe la sangre.'],
      ['you', '¿Qué versículos quieres decir?'],
      ['them', 'Hechos 15: «que os abstengáis de sangre».'],
      ['you', 'En esos versículos la sangre tiene que ver con la comida. ¿Recibir una transfusión es lo mismo que comer?'],
      ['land', 'Dios dio la ley sobre la sangre para honrar la vida, no para costar una vida.']
    ],
    answers: [
      ['Breve', 'Los versículos prohíben comer sangre (Gn 9:4; Lv 17:10-14; Hch 15:20, 29). La razón que dan es que «la vida de la carne en la sangre está»: la sangre representa la vida, que pertenece a Dios. Una transfusión no es comida; es dar vida de una persona a otra. Jesús enseñó que las leyes de Dios están al servicio de la vida: «¿Es lícito en los días de reposo… salvar la vida, o quitarla?» (Mc 3:4).'],
      ['Cambios', 'La prohibición de las transfusiones se anunció en 1945, y desde 1961 un Testigo que aceptaba una podía ser expulsado. Desde entonces las normas sobre qué «fracciones» de sangre se permiten han cambiado varias veces. Si fuera un mandato claro de Dios, ¿por qué se ha movido tanto?']
    ],
    defuse: 'Puede ser cuestión de vida o muerte para alguien a quien quiere. Habla con suavidad y no te burles. Muchos Testigos tienen miedo de perder a su familia y amigos si discrepan.',
    comebacks: [
      ['La medicina sin sangre es igual de buena.', 'Las técnicas sin sangre son un avance real y los médicos las usan cada vez más. Pero a veces no hay alternativa, y entonces una persona muere por una norma.'],
      ['Obedecer a Dios vale más que esta vida.', 'Sí, si Dios lo mandó. Esa es justo la pregunta: ¿lo mandó Él?']
    ],
    facts: [['La Sociedad Watch Tower anunció su prohibición de las transfusiones en 1945; desde 1961, aceptar una podía llevar a la expulsión.', 'La Atalaya, 1 de julio de 1945; La Atalaya, 15 de enero de 1961']],
    refs: ['Génesis 9:4', 'Levítico 17:10-14', 'Hechos 15:20', 'Hechos 15:29', 'Marcos 3:4', 'Juan 15:13']
  },
  see: ['jw-governing-body'],
  read: [['kingdom-cults', null, 'The chapter on Jehovah\'s Witnesses.', 'El capítulo sobre los Testigos de Jehová.']]
});

Q({ id: 'jw-1914', g: 'jw', heat: 1, moves: ['clarify', 'facts'],
  en: {
    q: 'Jesus began to rule invisibly in 1914. The world\'s troubles since then prove it.',
    clarify: ['Where in the Bible does the date 1914 appear?', 'What did the organisation expect to happen in 1914 before it arrived?'],
    assume: ['That 1914 can be calculated from the Bible.', 'That wars and earthquakes prove a specific date.', 'That the organisation has always taught the same about 1914.'],
    flow: [
      ['them', 'Jesus began to rule in 1914.'],
      ['you', 'Where does the Bible give that date?'],
      ['them', 'It comes from a calculation in Daniel 4.'],
      ['you', 'Before 1914, what did the Watch Tower say would happen that year? Did it happen?'],
      ['land', 'Jesus said no one knows the day or the hour. A date that keeps changing meaning is not a prophecy fulfilled.']
    ],
    answers: [
      ['Short', 'The Bible never mentions 1914. The date comes from a long calculation based on Daniel 4, with 607 BC as the starting point, a year most historians put the fall of Jerusalem at 587 or 586 BC. Jesus warned: "concerning that day and hour no one knows" (Matt 24:36), and said His coming would be visible, like lightning (Matt 24:27).'],
      ['Test', 'Before 1914, Russell taught that the present world order would be overthrown in that year. When it was not, the meaning of the date was changed to an invisible rule. Deuteronomy gives the test for a prophet: if the word does not come true, the Lord has not spoken it (Deut 18:21-22).']
    ],
    comebacks: [
      ['The world got worse after 1914, as Jesus said.', 'Jesus said wars and earthquakes would come, but "the end is not yet" (Matt 24:6). They have marked every century.'],
      ['The Governing Body has refined its understanding.', 'Growing in understanding is fine. But announcing dates in God\'s name that then fail is what Deuteronomy 18 warns about.']
    ],
    facts: [['Russell\'s The Time Is at Hand (1889) taught that the present world order would be overthrown in 1914.', 'C. T. Russell, Studies in the Scriptures, vol. 2, The Time Is at Hand (1889)'],
      ['In 1995 the Watchtower changed its teaching that the generation alive in 1914 would see the end.', 'The Watchtower, 1 November 1995'],
      ['Historians date the Babylonian destruction of Jerusalem to 587 or 586 BC, not 607 BC.', 'Standard chronologies of the ancient Near East, based on Babylonian records']],
    refs: ['Matthew 24:6', 'Matthew 24:27', 'Matthew 24:36', 'Acts 1:7', 'Deuteronomy 18:21-22']
  },
  es: {
    q: 'Jesús empezó a reinar de forma invisible en 1914. Los problemas del mundo desde entonces lo demuestran.',
    clarify: ['¿Dónde aparece en la Biblia la fecha 1914?', '¿Qué esperaba la organización que pasara en 1914 antes de que llegara?'],
    assume: ['Que 1914 se puede calcular a partir de la Biblia.', 'Que las guerras y los terremotos demuestran una fecha concreta.', 'Que la organización siempre ha enseñado lo mismo sobre 1914.'],
    flow: [
      ['them', 'Jesús empezó a reinar en 1914.'],
      ['you', '¿Dónde da la Biblia esa fecha?'],
      ['them', 'Sale de un cálculo de Daniel 4.'],
      ['you', 'Antes de 1914, ¿qué decía la Watch Tower que pasaría ese año? ¿Pasó?'],
      ['land', 'Jesús dijo que nadie sabe el día ni la hora. Una fecha que cambia de significado no es una profecía cumplida.']
    ],
    answers: [
      ['Breve', 'La Biblia nunca menciona 1914. La fecha sale de un cálculo largo basado en Daniel 4, que empieza en el año 607 a. C., cuando la mayoría de los historiadores sitúan la caída de Jerusalén en el 587 o 586 a. C. Jesús advirtió: «del día y la hora nadie sabe» (Mt 24:36), y dijo que su venida sería visible, como el relámpago (Mt 24:27).'],
      ['La prueba', 'Antes de 1914, Russell enseñaba que ese año sería derribado el orden mundial. Como no ocurrió, se cambió el significado de la fecha por un reinado invisible. Deuteronomio da la prueba de un profeta: si lo que dice no se cumple, no es palabra del Señor (Dt 18:21-22).']
    ],
    comebacks: [
      ['El mundo empeoró después de 1914, como dijo Jesús.', 'Jesús dijo que vendrían guerras y terremotos, «pero aún no es el fin» (Mt 24:6). Los ha habido en todos los siglos.'],
      ['El Cuerpo Gobernante ha afinado su comprensión.', 'Crecer en comprensión está bien. Pero anunciar fechas en nombre de Dios que luego fallan es justo lo que advierte Deuteronomio 18.']
    ],
    facts: [['El libro de Russell The Time Is at Hand (1889) enseñaba que el orden mundial sería derribado en 1914.', 'C. T. Russell, Studies in the Scriptures, vol. 2, The Time Is at Hand (1889)'],
      ['En 1995 La Atalaya cambió su enseñanza de que la generación que vivía en 1914 vería el fin.', 'La Atalaya, 1 de noviembre de 1995'],
      ['Los historiadores fechan la destrucción babilónica de Jerusalén en el 587 o 586 a. C., no en el 607 a. C.', 'Cronologías habituales del antiguo Oriente Próximo, basadas en registros babilónicos']],
    refs: ['Mateo 24:6', 'Mateo 24:27', 'Mateo 24:36', 'Hechos 1:7', 'Deuteronomio 18:21-22']
  },
  voices: [
    { by: 'franz', book: 'crisis-conscience', exact: false,
      en: 'Franz, who served on the Governing Body, describes from the inside how the organisation built and rebuilt its dates, including 1914 and 1975, and how hard it was to question them.',
      es: 'Franz, que fue miembro del Cuerpo Gobernante, describe desde dentro cómo la organización construyó y reconstruyó sus fechas, entre ellas 1914 y 1975, y lo difícil que era cuestionarlas.' }
  ],
  see: ['jw-governing-body', 'prophecy-after-fact']
});

/* ================= Latter-day Saints ================= */

Q({ id: 'lds-baptism-dead', g: 'lds', heat: 1, moves: ['clarify', 'facts'],
  en: {
    q: 'We baptise for the dead so they can accept the gospel. Paul mentions it in 1 Corinthians 15:29.',
    clarify: ['What is Paul arguing about in 1 Corinthians 15?', 'Does Paul say "we" baptise for the dead, or "they"?'],
    assume: ['That one unclear verse can be the basis for a whole practice.', 'That people can be saved after death by a ritual done for them.', 'That Paul approved of the practice he mentions.'],
    flow: [
      ['them', 'Paul mentions baptism for the dead.'],
      ['you', 'He does mention it, once. What is his argument in that chapter?'],
      ['them', 'The resurrection.'],
      ['you', 'Right. He says: if there is no resurrection, why do people do this? Does he say who "they" are, or tell the church to do it?'],
      ['land', 'One verse that Paul uses as an argument is not a command. Salvation is received by each person\'s own faith, in this life.']
    ],
    answers: [
      ['Short', 'In 1 Corinthians 15 Paul is defending the resurrection. In verse 29 he refers to a practice some people had, "those who are baptised on behalf of the dead", to show it would be pointless without a resurrection. He does not say "we", does not explain it, and never commands it. Nowhere else does Scripture mention it.'],
      ['Faith', 'The New Testament links baptism to each person\'s own repentance and faith (Acts 2:38; Mark 16:16). Hebrews says "it is appointed for man to die once, and after that comes judgment" (Heb 9:27). No one can believe for someone else.']
    ],
    comebacks: [
      ['It is unfair that people who never heard are lost.', 'That is a real concern. But God judges fairly, by the light each person had (Rom 2:12-16). He does not need a proxy ritual to be just.'],
      ['Early Christians practised it.', 'A few later groups did, and church leaders of the time rejected it. Paul\'s single mention describes it; it does not approve it.']
    ],
    facts: [['Latter-day Saint temples perform baptisms by proxy for deceased people.', 'Doctrine and Covenants 128'],
      ['The phrase "baptised on behalf of the dead" appears once in the Bible.', '1 Corinthians 15:29']],
    refs: ['1 Corinthians 15:29', 'Acts 2:38', 'Hebrews 9:27', 'Romans 2:12-16', 'Luke 16:26']
  },
  es: {
    q: 'Bautizamos por los muertos para que puedan aceptar el evangelio. Pablo lo menciona en 1 Corintios 15:29.',
    clarify: ['¿Qué está defendiendo Pablo en 1 Corintios 15?', '¿Pablo dice que «nosotros» nos bautizamos por los muertos, o que «ellos» lo hacen?'],
    assume: ['Que un versículo poco claro puede fundar toda una práctica.', 'Que alguien se puede salvar después de morir por un rito que hacen por él.', 'Que Pablo aprobaba la práctica que menciona.'],
    flow: [
      ['them', 'Pablo menciona el bautismo por los muertos.'],
      ['you', 'Lo menciona, una vez. ¿Qué está defendiendo en ese capítulo?'],
      ['them', 'La resurrección.'],
      ['you', 'Eso es. Dice: si no hay resurrección, ¿por qué hace la gente esto? ¿Dice quiénes son «ellos», o manda a la iglesia hacerlo?'],
      ['land', 'Un versículo que Pablo usa como argumento no es un mandato. La salvación se recibe por la fe de cada uno, en esta vida.']
    ],
    answers: [
      ['Breve', 'En 1 Corintios 15 Pablo defiende la resurrección. En el versículo 29 menciona una práctica de algunos, «los que se bautizan por los muertos», para mostrar que no tendría sentido sin resurrección. No dice «nosotros», no la explica y nunca la manda. Ningún otro pasaje de la Escritura la menciona.'],
      ['Fe', 'El Nuevo Testamento une el bautismo al arrepentimiento y la fe de cada persona (Hch 2:38; Mc 16:16). Hebreos dice: «Está establecido para los hombres que mueran una sola vez, y después de esto el juicio» (Heb 9:27). Nadie puede creer por otro.']
    ],
    comebacks: [
      ['Es injusto que se pierdan los que nunca oyeron.', 'Es una preocupación real. Pero Dios juzga con justicia, según la luz que cada uno tuvo (Rom 2:12-16). No necesita un rito en nombre de otro para ser justo.'],
      ['Los primeros cristianos lo practicaban.', 'Algunos grupos posteriores lo hicieron, y los líderes de la iglesia de entonces lo rechazaron. La única mención de Pablo lo describe; no lo aprueba.']
    ],
    facts: [['En los templos de los Santos de los Últimos Días se hacen bautismos en nombre de personas fallecidas.', 'Doctrina y Convenios 128'],
      ['La expresión «bautizarse por los muertos» aparece una sola vez en la Biblia.', '1 Corintios 15:29']],
    refs: ['1 Corintios 15:29', 'Hechos 2:38', 'Hebreos 9:27', 'Romanos 2:12-16', 'Lucas 16:26']
  },
  see: ['never-heard', 'lds-great-apostasy'],
  read: [['kingdom-cults', null, 'The chapter on Mormonism.', 'El capítulo sobre el mormonismo.']]
});

/* ================= Skeptic ================= */

Q({ id: 'multiverse', g: 'skeptic', heat: 1, moves: ['clarify', 'burden'],
  en: {
    q: 'Fine-tuning proves nothing. There are infinite universes, and we live in the one that works.',
    clarify: ['What evidence do we have that other universes exist?', 'What would produce all those universes?'],
    assume: ['That the multiverse is an observation, not a hypothesis.', 'That a universe-making mechanism would need no fine-tuning of its own.', 'That believing in unseen universes is more scientific than believing in God.'],
    flow: [
      ['them', 'There are infinite universes. We are in the lucky one.'],
      ['you', 'How do we know the other universes exist?'],
      ['them', 'Some cosmological models predict them.'],
      ['you', 'And what produces the universes? Does that mechanism need its own laws and settings?'],
      ['land', 'The multiverse moves the question back one step. It does not answer it.']
    ],
    answers: [
      ['Short', 'The multiverse has never been observed. It may be true, but it is a hypothesis, not a finding. And a machine that produces universes would itself need precise laws and conditions. So we are back to the same question: why is there a reality, finely set up, that produces life at all?'],
      ['Fair play', 'If it is reasonable to believe in countless unseen universes to explain fine-tuning, it cannot be unreasonable in principle to consider one unseen Mind. The question is which explanation fits the evidence better.']
    ],
    comebacks: [
      ['But God is also unobservable.', 'Agreed. So the question is not "seen or unseen" but which explanation is better. Theism explains more with less.'],
      ['Science will find evidence eventually.', 'Perhaps. Until it does, neither of us should speak as if it had.']
    ],
    facts: [['Roger Penrose estimated that the odds of our universe\'s low-entropy starting state arising by chance are about 1 in 10^(10^123).', 'Roger Penrose, The Emperor\'s New Mind (1989), ch. 7']],
    refs: ['Psalm 19:1', 'Romans 1:20', 'Isaiah 45:18']
  },
  es: {
    q: 'El ajuste fino no demuestra nada. Hay infinitos universos y vivimos en el que funciona.',
    clarify: ['¿Qué pruebas tenemos de que existan otros universos?', '¿Qué produciría todos esos universos?'],
    assume: ['Que el multiverso es algo observado, no una hipótesis.', 'Que un mecanismo que fabrica universos no necesitaría a su vez un ajuste fino.', 'Que creer en universos que nadie ha visto es más científico que creer en Dios.'],
    flow: [
      ['them', 'Hay infinitos universos. Estamos en el que ha tenido suerte.'],
      ['you', '¿Cómo sabemos que existen los otros universos?'],
      ['them', 'Algunos modelos cosmológicos los predicen.'],
      ['you', '¿Y qué produce los universos? ¿Ese mecanismo no necesita sus propias leyes y ajustes?'],
      ['land', 'El multiverso retrasa la pregunta un paso. No la responde.']
    ],
    answers: [
      ['Breve', 'Nadie ha observado el multiverso. Puede que exista, pero es una hipótesis, no un descubrimiento. Y una máquina que produjera universos necesitaría a su vez leyes y condiciones precisas. Así que volvemos a la misma pregunta: ¿por qué existe una realidad, ajustada con precisión, que produce vida?'],
      ['Juego limpio', 'Si es razonable creer en incontables universos invisibles para explicar el ajuste fino, en principio no puede ser irracional considerar una Mente invisible. La pregunta es qué explicación encaja mejor con las pruebas.']
    ],
    comebacks: [
      ['Pero a Dios tampoco se le puede observar.', 'De acuerdo. Así que la pregunta no es «visible o invisible», sino qué explicación es mejor. El teísmo explica más con menos.'],
      ['La ciencia acabará encontrando pruebas.', 'Quizá. Hasta entonces, ninguno de los dos debería hablar como si ya las hubiera encontrado.']
    ],
    facts: [['Roger Penrose calculó que la probabilidad de que el estado inicial de baja entropía de nuestro universo surgiera por azar es de 1 entre 10^(10^123).', 'Roger Penrose, La nueva mente del emperador (1989), cap. 7']],
    refs: ['Salmos 19:1', 'Romanos 1:20', 'Isaías 45:18']
  },
  voices: [
    { by: 'craig', book: 'reasonable-faith', loc: 4, exact: false,
      en: 'Craig argues that there is no independent evidence for a multiverse, and that the mechanisms proposed to generate many universes would themselves need to be finely tuned.',
      es: 'Craig sostiene que no hay pruebas independientes del multiverso, y que los mecanismos propuestos para generar muchos universos tendrían que estar a su vez finamente ajustados.' }
  ],
  see: ['universe-from-nothing', 'god-of-gaps']
});

Q({ id: 'soul-brain', g: 'skeptic', heat: 1, moves: ['clarify', 'roof'],
  en: {
    q: 'There is no soul. You are just your brain.',
    clarify: ['What do you mean by "just"?', 'When you think about a sunset, is your thought the same thing as electrical activity?'],
    assume: ['That because the mind depends on the brain, it is nothing but the brain.', 'That science has explained conscious experience.', 'That if we are only brains, our reasoning can still be trusted.'],
    flow: [
      ['them', 'You are just your brain.'],
      ['you', 'The mind clearly depends on the brain. But is a thought the same thing as the neurons firing?'],
      ['them', 'Yes, it\'s all chemistry.'],
      ['you', 'Then when you reason that this is true, is it reasoning, or just chemistry that happened that way?'],
      ['land', 'If we are only chemistry, even the claim "we are only chemistry" loses its grounds.']
    ],
    answers: [
      ['Short', 'The brain and the mind are closely linked: damage the brain and the mind is affected. Christians agree. But "linked" is not the same as "identical". Philosophers still call conscious experience the "hard problem": why does all that brain activity feel like anything from the inside? Science describes the brain well; it has not explained the "I" that experiences.'],
      ['Reason', 'If every thought is only the result of physical causes, then what makes a belief true is not the reasons for it. That undermines the very argument that we are only brains.']
    ],
    comebacks: [
      ['Brain scans show where thoughts happen.', 'They show where activity happens when we think. That is correlation, which Christians expect, not proof that the thought is nothing more.'],
      ['The soul is an old superstition.', 'The question is not how old an idea is, but whether it is true. Many philosophers today defend some form of dualism.']
    ],
    facts: [['The difficulty of explaining why brain processes are accompanied by conscious experience is known in philosophy as "the hard problem of consciousness".', 'David Chalmers, "Facing Up to the Problem of Consciousness", Journal of Consciousness Studies 2 (1995)']],
    refs: ['Genesis 2:7', 'Matthew 10:28', '2 Corinthians 5:8', 'Ecclesiastes 12:7']
  },
  es: {
    q: 'El alma no existe. Solo eres tu cerebro.',
    clarify: ['¿Qué quieres decir con «solo»?', 'Cuando piensas en una puesta de sol, ¿tu pensamiento es lo mismo que una actividad eléctrica?'],
    assume: ['Que, como la mente depende del cerebro, no es nada más que el cerebro.', 'Que la ciencia ya ha explicado la experiencia consciente.', 'Que, si solo somos cerebros, todavía podemos fiarnos de nuestro razonamiento.'],
    flow: [
      ['them', 'Solo eres tu cerebro.'],
      ['you', 'Está claro que la mente depende del cerebro. Pero ¿un pensamiento es lo mismo que unas neuronas que se activan?'],
      ['them', 'Sí, todo es química.'],
      ['you', 'Entonces, cuando razonas que eso es verdad, ¿es razonamiento, o solo química que salió así?'],
      ['land', 'Si solo somos química, hasta la frase «solo somos química» se queda sin fundamento.']
    ],
    answers: [
      ['Breve', 'El cerebro y la mente están muy unidos: si se daña el cerebro, la mente lo nota. Los cristianos estamos de acuerdo. Pero «unidos» no es lo mismo que «idénticos». Los filósofos siguen llamando a la experiencia consciente «el problema difícil»: ¿por qué toda esa actividad cerebral se vive desde dentro como algo? La ciencia describe muy bien el cerebro; no ha explicado el «yo» que lo vive.'],
      ['Razón', 'Si cada pensamiento es solo el resultado de causas físicas, lo que hace que una creencia sea verdadera no son las razones que la apoyan. Eso socava el propio argumento de que solo somos cerebros.']
    ],
    comebacks: [
      ['Los escáneres cerebrales muestran dónde ocurren los pensamientos.', 'Muestran dónde hay actividad cuando pensamos. Eso es una correlación, que los cristianos esperamos, no una prueba de que el pensamiento no sea nada más.'],
      ['El alma es una superstición antigua.', 'La pregunta no es lo antigua que es una idea, sino si es verdad. Muchos filósofos actuales defienden alguna forma de dualismo.']
    ],
    facts: [['La dificultad de explicar por qué los procesos cerebrales van acompañados de experiencia consciente se conoce en filosofía como «el problema difícil de la conciencia».', 'David Chalmers, «Facing Up to the Problem of Consciousness», Journal of Consciousness Studies 2 (1995)']],
    refs: ['Génesis 2:7', 'Mateo 10:28', '2 Corintios 5:8', 'Eclesiastés 12:7']
  },
  see: ['free-will-illusion', 'just-animals', 'morality-evolution'],
  read: [['miracles', 3, '"The Cardinal Difficulty of Naturalism".', '«La dificultad capital del naturalismo».']]
});

/* ================= Bible ================= */

Q({ id: 'exodus-archaeology', g: 'bible', heat: 1, moves: ['clarify', 'facts'],
  en: {
    q: 'Archaeology shows the Exodus never happened.',
    clarify: ['What evidence would you expect a group of nomads in the desert to leave?', 'What does archaeology tell us about Israel outside the Bible?'],
    assume: ['That, in a desert, finding no evidence proves that nothing happened.', 'That Egypt would have recorded a humiliating defeat.', 'That there is no archaeological evidence for early Israel at all.'],
    flow: [
      ['them', 'There is no evidence for the Exodus.'],
      ['you', 'What evidence would you expect from people living in tents in the Sinai 3,000 years ago?'],
      ['them', 'Something, at least.'],
      ['you', 'Fair. Did you know that an Egyptian monument from about 1208 BC already names "Israel" as a people in Canaan?'],
      ['land', 'The silence of the desert is not proof that nothing happened.']
    ],
    answers: [
      ['Short', 'It is true that there is no direct archaeological trace of the Exodus. But nomads in tents leave very little, and Egyptian records almost never mention defeats. What we do have: Semitic slaves in Egypt, Egyptian names among the Israelites (Moses, Phinehas), and an Egyptian stele that names Israel as a people in Canaan around 1208 BC.'],
      ['Honest', 'Scholars debate the date and the numbers. But "we have not found it" is different from "it did not happen". The Hittites were once known almost only from the Bible, until their capital and archives were excavated from 1906.']
    ],
    comebacks: [
      ['Two million people would leave traces.', 'The Hebrew word often translated "thousand" (eleph) can also mean a clan or a military unit. Scholars debate the numbers; that is a question about the size, not about whether it happened.'],
      ['Most archaeologists are sceptical.', 'Many are. Others, such as Kenneth Kitchen and James Hoffmeier, argue the story fits Egyptian conditions well. The evidence is debated, not settled.']
    ],
    facts: [['The Merneptah Stele (c. 1208 BC) mentions "Israel" as a people in Canaan, the oldest reference outside the Bible.', 'Merneptah Stele, Egyptian Museum, Cairo'],
      ['An Egyptian papyrus lists household servants with Semitic names, including Shiphrah, the name of a Hebrew midwife in Exodus 1:15.', 'Brooklyn Papyrus 35.1446 (c. 1740 BC), Brooklyn Museum'],
      ['Scholars who argue the Exodus account fits its Egyptian setting.', 'James K. Hoffmeier, Israel in Egypt (1997); Kenneth A. Kitchen, On the Reliability of the Old Testament (2003)']],
    refs: ['Exodus 1:11', 'Exodus 1:15', 'Exodus 12:37-41', 'Deuteronomy 26:5-8']
  },
  es: {
    q: 'La arqueología demuestra que el Éxodo nunca ocurrió.',
    clarify: ['¿Qué pruebas esperarías que dejara un grupo de nómadas en el desierto?', '¿Qué nos dice la arqueología sobre Israel fuera de la Biblia?'],
    assume: ['Que, en un desierto, no encontrar pruebas demuestra que no pasó nada.', 'Que Egipto habría dejado por escrito una derrota humillante.', 'Que no hay ninguna prueba arqueológica del Israel antiguo.'],
    flow: [
      ['them', 'No hay pruebas del Éxodo.'],
      ['you', '¿Qué pruebas esperarías de gente que vivía en tiendas en el Sinaí hace 3.000 años?'],
      ['them', 'Algo, por lo menos.'],
      ['you', 'Es justo. ¿Sabías que un monumento egipcio de hacia el 1208 a. C. ya nombra a «Israel» como un pueblo en Canaán?'],
      ['land', 'El silencio del desierto no demuestra que no pasara nada.']
    ],
    answers: [
      ['Breve', 'Es verdad que no hay un rastro arqueológico directo del Éxodo. Pero los nómadas que viven en tiendas dejan muy poco, y los registros egipcios casi nunca mencionan derrotas. Lo que sí tenemos: esclavos semitas en Egipto, nombres egipcios entre los israelitas (Moisés, Finees) y una estela egipcia que nombra a Israel como pueblo en Canaán hacia el 1208 a. C.'],
      ['Con honestidad', 'Los expertos discuten la fecha y las cifras. Pero «no lo hemos encontrado» no es lo mismo que «no ocurrió». De los hititas apenas se sabía nada fuera de la Biblia hasta que se excavaron su capital y sus archivos, a partir de 1906.']
    ],
    comebacks: [
      ['Dos millones de personas dejarían rastro.', 'La palabra hebrea que suele traducirse «mil» (eleph) también puede significar un clan o una unidad militar. Los expertos discuten las cifras; eso es una pregunta sobre el tamaño, no sobre si ocurrió.'],
      ['La mayoría de los arqueólogos son escépticos.', 'Muchos lo son. Otros, como Kenneth Kitchen y James Hoffmeier, sostienen que el relato encaja bien con el Egipto de la época. Las pruebas se discuten; no está zanjado.']
    ],
    facts: [['La estela de Merneptah (h. 1208 a. C.) menciona a «Israel» como un pueblo en Canaán: es la referencia más antigua fuera de la Biblia.', 'Estela de Merneptah, Museo Egipcio, El Cairo'],
      ['Un papiro egipcio enumera sirvientes domésticos con nombres semitas, entre ellos Sifra, el nombre de una partera hebrea en Éxodo 1:15.', 'Papiro Brooklyn 35.1446 (h. 1740 a. C.), Museo de Brooklyn'],
      ['Estudiosos que sostienen que el relato del Éxodo encaja con su contexto egipcio.', 'James K. Hoffmeier, Israel in Egypt (1997); Kenneth A. Kitchen, On the Reliability of the Old Testament (2003)']],
    refs: ['Éxodo 1:11', 'Éxodo 1:15', 'Éxodo 12:37-41', 'Deuteronomio 26:5-8']
  },
  see: ['old-book', 'lds-archaeology', 'jesus-myth']
});

/* ================= Spiritual ================= */

Q({ id: 'buddhism-no-god', g: 'spiritual', heat: 1, moves: ['clarify', 'bridge'],
  en: {
    q: 'I like Buddhism. You don\'t need a God, just a path to peace.',
    clarify: ['What draws you to Buddhism: meditation, the ethics, or the idea that there is no God?', 'What do you think causes suffering, and what ends it?'],
    assume: ['That all paths lead to the same peace.', 'That peace is the same as being forgiven.', 'That the self is something to escape rather than something to be redeemed.'],
    flow: [
      ['them', 'You don\'t need a God, just a path to peace.'],
      ['you', 'What draws you to it?'],
      ['them', 'The calm. No guilt, no judgment.'],
      ['you', 'The Buddha said the cause of suffering is craving. Jesus said it is sin against a holy God, and that He came to forgive it. If Jesus is right, would peace without forgiveness be enough?'],
      ['land', 'Buddhism offers a path. Jesus says He is the path, and that He walks it to you.']
    ],
    answers: [
      ['Short', 'There is much to admire in the Buddha\'s honesty about suffering and his call to compassion. But the two diagnoses differ. For the Buddha, suffering comes from craving, and the way out is a path you walk. For Jesus, the deepest problem is that we are estranged from a personal God, and the way back is a gift: "Come to me, all who labour and are heavy laden, and I will give you rest" (Matt 11:28).'],
      ['Self', 'In much Buddhist teaching, the self is not ultimately real (anattā). In Christianity, you are a person God loves, and you will be made new, not dissolved.']
    ],
    comebacks: [
      ['Christianity is full of guilt.', 'It is honest about guilt so that it can take it away. "There is now no condemnation for those who are in Christ Jesus" (Rom 8:1).'],
      ['I can meditate and be Christian.', 'Christians have prayed in silence for centuries. The question is who you are silent before: an empty space, or a Father who hears.']
    ],
    facts: [['The Buddha taught the Four Noble Truths: suffering, its cause (craving), its end, and the path to its end.', 'Dhammacakkappavattana Sutta (Saṃyutta Nikāya 56.11)'],
      ['When asked whether the world is eternal, or about life after death, the Buddha declined to answer, comparing such questions to a man shot with an arrow who refuses treatment until he knows who shot it.', 'Cūḷamālukya Sutta (Majjhima Nikāya 63)']],
    refs: ['Matthew 11:28-30', 'John 14:6', 'Romans 8:1', '2 Corinthians 5:17']
  },
  es: {
    q: 'Me gusta el budismo. No hace falta un Dios, solo un camino hacia la paz.',
    clarify: ['¿Qué te atrae del budismo: la meditación, la ética o la idea de que no hay Dios?', '¿Qué crees que causa el sufrimiento, y qué le pone fin?'],
    assume: ['Que todos los caminos llevan a la misma paz.', 'Que tener paz es lo mismo que ser perdonado.', 'Que del «yo» hay que escapar, en vez de ser redimido.'],
    flow: [
      ['them', 'No hace falta un Dios, solo un camino hacia la paz.'],
      ['you', '¿Qué te atrae?'],
      ['them', 'La calma. Sin culpa, sin juicio.'],
      ['you', 'Buda dijo que la causa del sufrimiento es el deseo. Jesús dijo que es el pecado contra un Dios santo, y que vino a perdonarlo. Si Jesús tiene razón, ¿bastaría con paz sin perdón?'],
      ['land', 'El budismo ofrece un camino. Jesús dice que Él es el camino, y que lo recorre hasta ti.']
    ],
    answers: [
      ['Breve', 'Hay mucho que admirar en la honestidad de Buda sobre el sufrimiento y en su llamada a la compasión. Pero los dos diagnósticos son distintos. Para Buda, el sufrimiento viene del deseo, y la salida es un camino que recorres tú. Para Jesús, el problema más hondo es que estamos lejos de un Dios personal, y la vuelta es un regalo: «Venid a mí todos los que estáis trabajados y cargados, y yo os haré descansar» (Mt 11:28).'],
      ['El yo', 'En gran parte de la enseñanza budista, el yo no es real en último término (anattā). En el cristianismo eres una persona a quien Dios ama, y serás hecho nuevo, no disuelto.']
    ],
    comebacks: [
      ['El cristianismo está lleno de culpa.', 'Es sincero sobre la culpa para poder quitarla. «Ninguna condenación hay para los que están en Cristo Jesús» (Rom 8:1).'],
      ['Puedo meditar y ser cristiano.', 'Los cristianos llevan siglos orando en silencio. La pregunta es ante quién guardas silencio: ante un vacío, o ante un Padre que escucha.']
    ],
    facts: [['Buda enseñó las Cuatro Nobles Verdades: el sufrimiento, su causa (el deseo), su fin y el camino hacia su fin.', 'Dhammacakkappavattana Sutta (Saṃyutta Nikāya 56.11)'],
      ['Cuando le preguntaban si el mundo es eterno o qué hay tras la muerte, Buda no respondía, y comparaba esas preguntas con un hombre herido por una flecha que no deja que lo curen hasta saber quién la disparó.', 'Cūḷamālukya Sutta (Majjhima Nikāya 63)']],
    refs: ['Mateo 11:28-30', 'Juan 14:6', 'Romanos 8:1', '2 Corintios 5:17']
  },
  see: ['reincarnation', 'spiritual-not-religious', 'all-religions-same']
});

/* ================= Believers' doubts ================= */

Q({ id: 'unpardonable-sin', g: 'doubts', heat: 2, moves: ['clarify', 'facts'],
  en: {
    q: 'I\'m afraid I have committed the unforgivable sin.',
    clarify: ['What makes you think you have?', 'If you had hardened your heart against God, would you be worried about it?'],
    assume: ['That one bad thought or word can put you beyond forgiveness.', 'That the unforgivable sin is something a person commits by accident.', 'That feeling guilty means God has rejected you.'],
    flow: [
      ['them', 'I think I have committed the unforgivable sin.'],
      ['you', 'Thank you for telling me. What happened?'],
      ['them', 'I had a terrible thought about the Holy Spirit.'],
      ['you', 'In Mark 3 Jesus was speaking to people who saw His work and called it the devil\'s. Does your heart want God, or reject Him?'],
      ['land', 'The fact that you are afraid of having lost God shows that you have not turned your back on Him.']
    ],
    answers: [
      ['Short', 'Jesus said this to religious leaders who saw Him free people by God\'s Spirit and said He did it by the devil (Mark 3:22-30). It is a settled, deliberate rejection of the Spirit\'s witness to Christ, not a passing thought or a moment of doubt. Jesus also said: "whoever comes to me I will never cast out" (John 6:37).'],
      ['Pastoral', 'This fear is common, especially in sensitive or anxious people. If the worry keeps coming back however much you pray, talk to a pastor, and consider whether anxiety or obsessive thoughts are part of it. A doctor or psychologist can help with that.']
    ],
    defuse: 'Do not brush the fear aside. Take it seriously, and speak with great gentleness. If they seem tormented or desperate, help them talk to someone today.',
    comebacks: [
      ['But I have thought it many times.', 'Unwanted thoughts that horrify you are not the same as a heart that rejects God. The horror itself shows where your heart is.'],
      ['Hebrews 6 says some cannot be restored.', 'Hebrews 6 speaks of people who fall away and hold Christ up to contempt. You are doing the opposite: you are afraid of losing Him.']
    ],
    facts: [['Jesus spoke of blasphemy against the Spirit "because they were saying, \'He has an unclean spirit\'".', 'Mark 3:28-30']],
    refs: ['Mark 3:22-30', 'Matthew 12:31-32', 'John 6:37', '1 John 1:9', 'Romans 8:38-39']
  },
  es: {
    q: 'Tengo miedo de haber cometido el pecado imperdonable.',
    clarify: ['¿Qué te hace pensar que lo has cometido?', 'Si hubieras endurecido tu corazón contra Dios, ¿te preocuparía?'],
    assume: ['Que un mal pensamiento o una mala palabra pueden dejarte fuera del perdón.', 'Que el pecado imperdonable es algo que se comete sin querer.', 'Que sentirse culpable significa que Dios te ha rechazado.'],
    flow: [
      ['them', 'Creo que he cometido el pecado imperdonable.'],
      ['you', 'Gracias por contármelo. ¿Qué ha pasado?'],
      ['them', 'Tuve un pensamiento horrible sobre el Espíritu Santo.'],
      ['you', 'En Marcos 3 Jesús hablaba a gente que veía su obra y decía que era del diablo. ¿Tu corazón quiere a Dios, o lo rechaza?'],
      ['land', 'El hecho de que tengas miedo de haber perdido a Dios demuestra que no le has dado la espalda.']
    ],
    answers: [
      ['Breve', 'Jesús lo dijo a líderes religiosos que le veían liberar a la gente por el Espíritu de Dios y decían que lo hacía por el diablo (Mc 3:22-30). Es un rechazo firme y deliberado del testimonio del Espíritu sobre Cristo, no un pensamiento pasajero ni un momento de duda. Jesús también dijo: «al que a mí viene, no le echo fuera» (Jn 6:37).'],
      ['Como pastor', 'Este miedo es frecuente, sobre todo en personas sensibles o ansiosas. Si la preocupación vuelve una y otra vez por mucho que ores, habla con un pastor, y piensa si la ansiedad o los pensamientos obsesivos tienen algo que ver. Un médico o un psicólogo pueden ayudarte con eso.']
    ],
    defuse: 'No le quites importancia al miedo. Tómalo en serio y habla con mucha suavidad. Si parece atormentado o desesperado, ayúdale a hablar hoy mismo con alguien.',
    comebacks: [
      ['Pero lo he pensado muchas veces.', 'Los pensamientos que no quieres y que te horrorizan no son lo mismo que un corazón que rechaza a Dios. El propio horror muestra dónde está tu corazón.'],
      ['Hebreos 6 dice que algunos no pueden ser restaurados.', 'Hebreos 6 habla de quienes se apartan y exponen a Cristo a la burla. Tú haces lo contrario: tienes miedo de perderle.']
    ],
    facts: [['Jesús habló de la blasfemia contra el Espíritu «porque ellos habían dicho: Tiene espíritu inmundo».', 'Marcos 3:28-30']],
    refs: ['Marcos 3:22-30', 'Mateo 12:31-32', 'Juan 6:37', '1 Juan 1:9', 'Romanos 8:38-39']
  },
  voices: [
    { by: 'bunyan', book: 'grace-abounding', exact: false,
      en: 'Bunyan describes years of terror that he had sold Christ and committed the unpardonable sin. What brought him peace, he writes, was a promise of Scripture: "him that cometh to me I will in no wise cast out" (John 6:37).',
      es: 'Bunyan describe años de terror por creer que había vendido a Cristo y cometido el pecado imperdonable. Lo que le dio paz, cuenta, fue una promesa de la Escritura: «al que a mí viene, no le echo fuera» (Jn 6:37).' }
  ],
  see: ['assurance', 'doubts-real-christian']
});

Q({ id: 'depression-faith', g: 'doubts', heat: 3, moves: ['clarify', 'facts'],
  en: {
    q: 'If I were a real Christian, I wouldn\'t be depressed.',
    clarify: ['How long have you been feeling like this?', 'Have you been able to talk to anyone, a friend or a doctor?'],
    assume: ['That depression is a lack of faith.', 'That strong believers do not suffer from mental illness.', 'That asking for medical help means not trusting God.'],
    flow: [
      ['them', 'If I were a real Christian, I wouldn\'t be depressed.'],
      ['you', 'Thank you for telling me. How long have you felt like this?'],
      ['them', 'Months. I feel nothing, and I feel guilty for it.'],
      ['you', 'Did you know Elijah, after his greatest victory, asked God to let him die? God gave him food and sleep first.'],
      ['land', 'Depression is not a verdict on your faith. It is an illness, and God cares for the whole of you.']
    ],
    answers: [
      ['Short', 'Depression is an illness, not a sin and not proof that your faith is fake. Faithful people in the Bible felt deep darkness: Elijah asked to die (1 Kings 19:4); Psalm 88 ends in darkness; Jesus said "my soul is very sorrowful, even to death" (Matt 26:38). Seeing a doctor is not a lack of faith, any more than for a broken leg.'],
      ['Care', 'Look at how God treated Elijah: sleep, food, rest, and then a gentle word (1 Kings 19:5-13). Care for your body, tell people you trust, get professional help, and keep praying honestly, even if the words are few.']
    ],
    defuse: 'If they mention wanting to die or harming themselves, stop the conversation and help them get help now. In Spain, call 024 (suicide line, 24 hours) or 112 in an emergency. Stay with them.',
    comebacks: [
      ['Christians should be joyful.', 'Joy in Scripture sits alongside tears (2 Cor 6:10). The Psalms are full of lament. God does not ask you to fake it.'],
      ['I should just pray more.', 'Pray, yes. And God often answers through doctors, medicine and friends. Luke was a doctor (Col 4:14).']
    ],
    facts: [['Spain\'s 024 line offers free, confidential support 24 hours a day for people with suicidal thoughts and their families.', 'Ministerio de Sanidad, Línea 024 (since 2022)'],
      ['Spurgeon, one of the best-known preachers of the 19th century, wrote openly about his own periods of depression.', 'C. H. Spurgeon, Lectures to My Students (1875), "The Minister\'s Fainting Fits"']],
    refs: ['1 Kings 19:4-8', 'Psalm 88', 'Psalm 42:5', 'Matthew 26:38', '2 Corinthians 1:8-10', 'Matthew 11:28']
  },
  es: {
    q: 'Si fuera un cristiano de verdad, no estaría deprimido.',
    clarify: ['¿Cuánto tiempo llevas sintiéndote así?', '¿Has podido hablar con alguien, un amigo o un médico?'],
    assume: ['Que la depresión es falta de fe.', 'Que los creyentes fuertes no sufren enfermedades mentales.', 'Que pedir ayuda médica es no confiar en Dios.'],
    flow: [
      ['them', 'Si fuera un cristiano de verdad, no estaría deprimido.'],
      ['you', 'Gracias por contármelo. ¿Cuánto tiempo llevas así?'],
      ['them', 'Meses. No siento nada, y me siento culpable por ello.'],
      ['you', '¿Sabías que Elías, después de su mayor victoria, pidió a Dios morirse? Dios primero le dio comida y sueño.'],
      ['land', 'La depresión no es un veredicto sobre tu fe. Es una enfermedad, y Dios cuida de ti entero.']
    ],
    answers: [
      ['Breve', 'La depresión es una enfermedad, no un pecado ni la prueba de que tu fe sea falsa. Personas fieles de la Biblia sintieron una oscuridad profunda: Elías pidió morir (1 Re 19:4); el Salmo 88 termina a oscuras; Jesús dijo: «Mi alma está muy triste, hasta la muerte» (Mt 26:38). Ir al médico no es falta de fe, igual que no lo es con una pierna rota.'],
      ['Cuidado', 'Mira cómo trató Dios a Elías: sueño, comida, descanso y luego una palabra suave (1 Re 19:5-13). Cuida tu cuerpo, cuéntaselo a gente de confianza, busca ayuda profesional y sigue orando con sinceridad, aunque sea con pocas palabras.']
    ],
    defuse: 'Si menciona que quiere morir o hacerse daño, para la conversación y ayúdale a buscar ayuda ya. En España, llama al 024 (línea de atención a la conducta suicida, 24 horas) o al 112 en una emergencia. Quédate con él o con ella.',
    comebacks: [
      ['Los cristianos deberían estar alegres.', 'En la Escritura la alegría convive con las lágrimas (2 Cor 6:10). Los Salmos están llenos de lamentos. Dios no te pide que finjas.'],
      ['Solo tengo que orar más.', 'Ora, sí. Y Dios a menudo responde a través de médicos, medicinas y amigos. Lucas era médico (Col 4:14).']
    ],
    facts: [['La línea 024 de España ofrece atención gratuita y confidencial las 24 horas a personas con pensamientos suicidas y a sus familias.', 'Ministerio de Sanidad, Línea 024 (desde 2022)'],
      ['Spurgeon, uno de los predicadores más conocidos del siglo XIX, escribió abiertamente sobre sus propias épocas de depresión.', 'C. H. Spurgeon, Discursos a mis estudiantes (1875), cap. «The Minister\'s Fainting Fits»']],
    refs: ['1 Reyes 19:4-8', 'Salmos 88', 'Salmos 42:5', 'Mateo 26:38', '2 Corintios 1:8-10', 'Mateo 11:28']
  },
  voices: [
    { by: 'spurgeon', book: 'lectures-students', exact: false,
      en: 'Spurgeon told his students that even faithful ministers go through times of deep depression, and that it often comes after great effort or before a great blessing. He spoke from experience, not from theory.',
      es: 'Spurgeon decía a sus estudiantes que hasta los ministros fieles pasan por épocas de depresión profunda, y que a menudo llegan después de un gran esfuerzo o antes de una gran bendición. Hablaba por experiencia, no por teoría.' }
  ],
  see: ['god-silent', 'doubts-real-christian']
});

Q({ id: 'friends-deconstructing', g: 'doubts', heat: 2, moves: ['clarify', 'bridge'],
  en: {
    q: 'My friends are leaving the faith. Maybe they\'re right.',
    clarify: ['What reasons are they giving?', 'Is it the arguments that worry you, or losing them?'],
    assume: ['That people leave the faith mainly because of better arguments.', 'That if many people leave, the faith must be false.', 'That asking hard questions leads away from God.'],
    flow: [
      ['them', 'My friends are leaving the faith. Maybe they\'re right.'],
      ['you', 'That hurts. What reasons are they giving?'],
      ['fork', ['If arguments: let us look at them one by one. Christianity can be examined.', 'If hurt by a church: that is real, and it is a reason to grieve, not proof that Jesus is false.']],
      ['you', 'Do you want to look at those questions together, honestly?'],
      ['land', 'Questions are not the enemy of faith. Leaving them unasked is.']
    ],
    answers: [
      ['Short', 'People leave the faith for many reasons: unanswered questions, hurt in a church, a moral change, or simply drifting. Each needs a different response. If it is arguments, look at them honestly; Christianity has strong answers. If it is hurt, the hurt is real, but it tells us about the people, not about whether Jesus rose.'],
      ['Stay close', 'Do not cut them off. Stay a friend, listen, and keep your own questions in the open with someone mature. Jesus described seed that falls on different soils (Mark 4); He also left ninety-nine sheep to look for one (Luke 15:4).']
    ],
    defuse: 'Do not panic or preach. Your friend needs a friend more than a debater. Pray for them, and ask before you argue.',
    comebacks: [
      ['They say they are finally free.', 'Some feel relief from a harsh church, which is understandable. Freedom from bad religion is different from freedom from God.'],
      ['Smart people deconstruct.', 'Many brilliant people have examined the faith and stayed, or come to it. Intelligence is on both sides; the question is the evidence.']
    ],
    facts: [['Jesus\' parable of the sower describes people who receive the word with joy but fall away when trouble comes.', 'Mark 4:16-17']],
    refs: ['Mark 4:1-20', 'Luke 15:4-7', 'Jude 22', '1 Peter 3:15', '2 Timothy 2:24-25']
  },
  es: {
    q: 'Mis amigos están dejando la fe. Quizá tengan razón.',
    clarify: ['¿Qué razones dan?', '¿Te preocupan los argumentos, o perderlos a ellos?'],
    assume: ['Que la gente deja la fe sobre todo porque encuentra mejores argumentos.', 'Que, si se va mucha gente, la fe tiene que ser falsa.', 'Que hacer preguntas difíciles aleja de Dios.'],
    flow: [
      ['them', 'Mis amigos están dejando la fe. Quizá tengan razón.'],
      ['you', 'Eso duele. ¿Qué razones dan?'],
      ['fork', ['Si son argumentos: mirémoslos uno a uno. El cristianismo se puede examinar.', 'Si les ha hecho daño una iglesia: es real, y es motivo para dolerse, no prueba de que Jesús sea falso.']],
      ['you', '¿Quieres que miremos esas preguntas juntos, con sinceridad?'],
      ['land', 'Las preguntas no son enemigas de la fe. Lo es dejarlas sin hacer.']
    ],
    answers: [
      ['Breve', 'La gente deja la fe por muchos motivos: preguntas sin responder, heridas en una iglesia, un cambio moral o simplemente ir alejándose. Cada uno necesita una respuesta distinta. Si son argumentos, míralos con honestidad; el cristianismo tiene respuestas sólidas. Si es una herida, la herida es real, pero habla de las personas, no de si Jesús resucitó.'],
      ['Sigue cerca', 'No cortes con ellos. Sigue siendo su amigo, escucha y comparte tus propias preguntas con alguien maduro. Jesús habló de semilla que cae en distintas tierras (Mc 4); también dejó noventa y nueve ovejas para buscar una (Lc 15:4).']
    ],
    defuse: 'No te asustes ni sermonees. Tu amigo necesita más un amigo que un polemista. Ora por él y pregunta antes de discutir.',
    comebacks: [
      ['Dicen que por fin son libres.', 'Algunos sienten alivio al salir de una iglesia dura, y se entiende. Librarse de una mala religión no es lo mismo que librarse de Dios.'],
      ['La gente lista deconstruye.', 'Mucha gente brillante ha examinado la fe y se ha quedado, o ha llegado a ella. Hay inteligencia en los dos lados; la pregunta son las pruebas.']
    ],
    facts: [['La parábola del sembrador describe a quienes reciben la palabra con gozo pero se apartan cuando llega la prueba.', 'Marcos 4:16-17']],
    refs: ['Marcos 4:1-20', 'Lucas 15:4-7', 'Judas 22', '1 Pedro 3:15', '2 Timoteo 2:24-25']
  },
  see: ['doubts-real-christian', 'hypocrites', 'religion-anti-intellectual'],
  read: [['reason-for-god', { en: 'Introduction', es: 'Introducción' }, 'Doubting your doubts.', 'Dudar de tus dudas.']]
});

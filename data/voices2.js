/* Wave 5: more voices, nearby-question voices (ctx), and related-question links (see).
   Rule: exact:true only for wording that is well attested (translations of Latin/French/Greek are faithful renderings).
   Anything else is reported speech. ctx = a framing line, e.g. when the author answered a nearby question. */

QA.authors.push(
  { id: 'anselm', name: 'Anselm of Canterbury', years: '1033–1109', en: { role: 'Archbishop of Canterbury and philosopher' }, es: { name: 'Anselmo de Canterbury', role: 'Arzobispo de Canterbury y filósofo' } },
  { id: 'irenaeus', name: 'Irenaeus of Lyon', years: 'c. 130–c. 202', en: { role: 'Bishop of Lyon' }, es: { name: 'Ireneo de Lyon', role: 'Obispo de Lyon' } },
  { id: 'gregorynyssa', name: 'Gregory of Nyssa', years: 'c. 335–c. 395', en: { role: 'Bishop and theologian' }, es: { name: 'Gregorio de Nisa', role: 'Obispo y teólogo' } },
  { id: 'didache', name: 'Didache', years: 'c. 50–120', en: { role: 'Early Christian manual, author unknown' }, es: { name: 'Didaché', role: 'Manual cristiano primitivo, de autor desconocido' } },
  { id: 'juancruz', name: 'John of the Cross', years: '1542–1591', en: { role: 'Carmelite friar and poet' }, es: { name: 'Juan de la Cruz', role: 'Fraile carmelita y poeta' } },
  { id: 'dostoevsky', name: 'Fyodor Dostoevsky', years: '1821–1881', en: { role: 'Russian novelist, Orthodox Christian' }, es: { name: 'Fiódor Dostoievski', role: 'Novelista ruso, cristiano ortodoxo' } },
  { id: 'bonhoeffer', name: 'Dietrich Bonhoeffer', years: '1906–1945', en: { role: 'German pastor, executed by the Nazis' }, es: { role: 'Pastor alemán, ejecutado por los nazis' } },
  { id: 'camus', name: 'Albert Camus', years: '1913–1960', en: { role: 'Novelist and philosopher, not a believer' }, es: { role: 'Novelista y filósofo, no creyente' } },
  { id: 'sartre', name: 'Jean-Paul Sartre', years: '1905–1980', en: { role: 'Philosopher, atheist' }, es: { role: 'Filósofo, ateo' } },
  { id: 'einstein', name: 'Albert Einstein', years: '1879–1955', en: { role: 'Physicist; did not believe in a personal God' }, es: { role: 'Físico; no creía en un Dios personal' } }
);

QA.books.push(
  { id: 'enchiridion', by: 'augustine', year: 'c. 421', en: 'Enchiridion on Faith, Hope and Love', es: 'Enquiridión: manual de fe, esperanza y caridad' },
  { id: 'homilies-1john', by: 'augustine', year: 'c. 407', en: 'Homilies on the First Epistle of John', es: 'Homilías sobre la Primera Carta de Juan' },
  { id: 'de-trinitate', by: 'augustine', year: 'c. 400–420', en: 'On the Trinity', es: 'La Trinidad' },
  { id: 'on-incarnation', by: 'athanasius', year: 'c. 318–337', en: 'On the Incarnation', es: 'La encarnación del Verbo' },
  { id: 'proslogion', by: 'anselm', year: 1078, en: 'Proslogion', es: 'Proslogion' },
  { id: 'against-heresies', by: 'irenaeus', year: 'c. 180', en: 'Against Heresies', es: 'Contra las herejías' },
  { id: 'dark-night', by: 'juancruz', year: 'c. 1584', en: 'The Dark Night', es: 'Noche oscura' },
  { id: 'karamazov', by: 'dostoevsky', year: 1880, en: 'The Brothers Karamazov', es: 'Los hermanos Karamázov' },
  { id: 'cost-discipleship', by: 'bonhoeffer', year: 1937, en: 'The Cost of Discipleship', es: 'El precio de la gracia' },
  { id: 'sisyphus', by: 'camus', year: 1942, en: 'The Myth of Sisyphus', es: 'El mito de Sísifo' },
  { id: 'existentialism', by: 'sartre', year: 1946, en: 'Existentialism Is a Humanism', es: 'El existencialismo es un humanismo' },
  { id: 'christian-reflections', by: 'lewis', year: 1967, en: 'Christian Reflections', es: 'Christian Reflections' },
  { id: 'warranted', by: 'plantinga', year: 2000, en: 'Warranted Christian Belief', es: 'Warranted Christian Belief' }
);

/* ---------- Augustine ---------- */
V('who-made-god', { by: 'augustine', book: 'confessions', loc: 'XI, 12-13', exact: false,
  ctx: { en: 'On a nearby question: what was God doing before He made the world?', es: 'Sobre una pregunta cercana: ¿qué hacía Dios antes de crear el mundo?' },
  en: 'Augustine records a joking answer, that God was preparing hell for people who pry into such things, and refuses to give it. His serious answer: time is itself part of creation. There was no "before" in which God sat waiting, because God made time along with the world.',
  es: 'Agustín recoge una respuesta en broma, que Dios estaba preparando el infierno para los que husmean en estas cosas, y se niega a darla. Su respuesta seria: el tiempo forma parte de la creación. No hubo un «antes» en el que Dios estuviera esperando, porque Dios hizo el tiempo junto con el mundo.' });
V('sex-before-marriage', { by: 'augustine', book: 'confessions', loc: 'VIII, 7', exact: true,
  ctx: { en: 'Looking back on his youth, Augustine quotes his own prayer. He knows the struggle from inside.', es: 'Recordando su juventud, Agustín cita su propia oración. Conoce la lucha desde dentro.' },
  en: 'Give me chastity and continence, but not yet.',
  es: 'Dame castidad y continencia, pero no todavía.' });
V('rules-no-fun', { by: 'augustine', book: 'homilies-1john', loc: { en: 'Homily 7, 8', es: 'homilía 7, 8' }, exact: true,
  ctx: { en: 'Often quoted as a licence for anything. In context he means that love for God shapes everything else, including the correction a loving father gives.', es: 'Se cita a menudo como permiso para todo. En su contexto significa que el amor a Dios da forma a todo lo demás, incluida la corrección que da un padre que ama.' },
  en: 'Love, and do what you will.',
  es: 'Ama y haz lo que quieras.' });
V('good-person-heaven', { by: 'augustine', book: 'confessions', loc: 'X, 29', exact: true,
  ctx: { en: 'A prayer, not a rule. Pelagius, who thought we could obey God by our own strength, objected to it.', es: 'Una oración, no una norma. Pelagio, que creía que podíamos obedecer a Dios con nuestras propias fuerzas, se opuso a ella.' },
  en: 'Give what you command, and command what you will.',
  es: 'Da lo que mandas, y manda lo que quieras.' });
V('natural-evil', { by: 'augustine', book: 'enchiridion', loc: 11, exact: false,
  en: 'Augustine argues that evil is not a thing God created but a lack of good, as disease and wounds are an absence of health. And God, being supremely good, would not allow any evil in His works unless He were so powerful and good as to bring good even out of evil.',
  es: 'Agustín sostiene que el mal no es una cosa creada por Dios sino una falta de bien, como la enfermedad y las heridas son ausencia de salud. Y Dios, siendo sumamente bueno, no permitiría mal alguno en sus obras si no fuera tan poderoso y bueno como para sacar bien incluso del mal.' });
V('inquisition', { by: 'augustine', loc: { en: 'Letter 93 (c. 408)', es: 'Carta 93 (c. 408)' }, exact: false,
  ctx: { en: 'An honest note: even Augustine was part of the problem.', es: 'Una nota honesta: incluso Agustín fue parte del problema.' },
  en: 'Late in life Augustine came to approve of the Roman state using force against the Donatists, a rival Christian group, and read Jesus\' words "compel them to come in" (Luke 14:23) as support. Later defenders of religious coercion appealed to him. Christians today, Catholic and Protestant, reject that reading.',
  es: 'Al final de su vida Agustín llegó a aprobar que el Estado romano usara la fuerza contra los donatistas, un grupo cristiano rival, y leyó las palabras de Jesús «fuérzalos a entrar» (Lc 14:23) como apoyo. Más tarde, los defensores de la coacción religiosa apelaron a él. Los cristianos de hoy, católicos y protestantes, rechazan esa lectura.' });
V('trinity-math', { by: 'augustine', book: 'de-trinitate', loc: { en: 'Book X', es: 'libro X' }, exact: false,
  en: 'Augustine looks for faint images of the Trinity in the human mind: memory, understanding and will are three, yet one mind and one life. He insists these are only analogies. In a sermon he put the limit plainly: if you have understood it, what you have understood is not God.',
  es: 'Agustín busca imágenes tenues de la Trinidad en la mente humana: memoria, entendimiento y voluntad son tres, y sin embargo una sola mente y una sola vida. Insiste en que son solo analogías. En un sermón lo dijo claramente: si lo has comprendido, lo que has comprendido no es Dios.' });

/* ---------- Aquinas ---------- */
V('church-vs-science', { by: 'aquinas', book: 'summa', loc: 'I, q. 1, a. 8, ad 2', exact: true,
  ctx: { en: 'On how faith and reason relate. Because of this, Aquinas uses philosophy and natural knowledge inside theology.', es: 'Sobre cómo se relacionan la fe y la razón. Por eso Tomás usa la filosofía y el conocimiento natural dentro de la teología.' },
  en: 'Grace does not destroy nature, but perfects it.',
  es: 'La gracia no destruye la naturaleza, sino que la perfecciona.' });
V('good-without-god', { by: 'aquinas', book: 'summa', loc: 'I-II, q. 94, a. 2', exact: true,
  ctx: { en: 'The first precept of the natural law. Aquinas holds that every person knows it by reason, believer or not; that is exactly why it points to a Lawgiver.', es: 'El primer precepto de la ley natural. Tomás sostiene que toda persona lo conoce por la razón, crea o no; precisamente por eso apunta a un Legislador.' },
  en: 'Good is to be done and pursued, and evil is to be avoided.',
  es: 'Hay que hacer y buscar el bien, y evitar el mal.' });
V('euthanasia', { by: 'aquinas', book: 'summa', loc: 'II-II, q. 64, a. 5', exact: false,
  ctx: { en: 'On a nearby question: whether it is lawful to take one\'s own life.', es: 'Sobre una pregunta cercana: si es lícito quitarse la propia vida.' },
  en: 'Aquinas gives three reasons against it: it goes against the natural love each person has for his own life; it wounds the community each person belongs to; and life is God\'s gift, so it is His to give and to take.',
  es: 'Tomás da tres razones en contra: va contra el amor natural que cada uno tiene a su propia vida; hiere a la comunidad a la que cada persona pertenece; y la vida es un don de Dios, a quien corresponde darla y quitarla.' });
V('religion-wars', { by: 'aquinas', book: 'summa', loc: 'II-II, q. 40, a. 1', exact: false,
  ctx: { en: 'On a nearby question: when, if ever, is a war just?', es: 'Sobre una pregunta cercana: ¿cuándo, si acaso, es justa una guerra?' },
  en: 'Aquinas sets three conditions for a just war: it must be waged by legitimate public authority, not by private individuals; it must have a just cause; and those who wage it must have a right intention, to promote good and avoid evil.',
  es: 'Tomás pone tres condiciones para una guerra justa: debe declararla la autoridad pública legítima, no particulares; debe tener una causa justa; y quienes la hacen deben tener recta intención, promover el bien y evitar el mal.' });
V('natural-evil', { by: 'aquinas', book: 'summa', loc: 'I, q. 48, a. 2, ad 3', exact: false,
  en: 'Aquinas notes that many goods would disappear if God allowed no defect at all in nature: fire does not arise unless something is consumed, and the lion does not live unless the ass is killed. A world of living, changing things includes loss.',
  es: 'Tomás señala que desaparecerían muchos bienes si Dios no permitiera ningún defecto en la naturaleza: no hay fuego sin que algo se consuma, ni vive el león si no muere el asno. Un mundo de seres vivos y cambiantes incluye pérdidas.' });
V('meaning-you-give', { by: 'aquinas', book: 'summa', loc: 'I-II, q. 2', exact: false,
  ctx: { en: 'On a nearby question: what does happiness consist in?', es: 'Sobre una pregunta cercana: ¿en qué consiste la felicidad?' },
  en: 'Aquinas goes through wealth, honour, fame, power, bodily health and pleasure, and shows that none of them can be our final happiness. Only the universal good, found in God alone, can fully satisfy the human will.',
  es: 'Tomás repasa la riqueza, el honor, la fama, el poder, la salud del cuerpo y el placer, y muestra que ninguno puede ser nuestra felicidad última. Solo el bien universal, que se halla únicamente en Dios, puede saciar del todo la voluntad humana.' });

/* ---------- Early Church ---------- */
V('lds-god-was-man', { by: 'athanasius', book: 'on-incarnation', loc: 54, exact: true,
  ctx: { en: 'Christians have long spoken of "deification". But Athanasius means sharing in God\'s life by grace, through Christ. He never taught that God was once a man, nor that we become gods alongside Him.', es: 'Los cristianos hablan desde antiguo de «divinización». Pero Atanasio se refiere a participar de la vida de Dios por gracia, por medio de Cristo. Nunca enseñó que Dios fuera antes un hombre, ni que lleguemos a ser dioses junto a Él.' },
  en: 'He was made man that we might be made God.',
  es: 'Él se hizo hombre para que nosotros fuésemos hechos dios.' });
V('jw-a-god', { by: 'athanasius', loc: { en: 'Orations against the Arians', es: 'Discursos contra los arrianos' }, exact: false,
  ctx: { en: 'The same debate, fifteen centuries earlier.', es: 'El mismo debate, quince siglos antes.' },
  en: 'Arius taught that the Son was the first and greatest creature: "there was when he was not". Athanasius answered that if the Son were a creature, worshipping Him would be idolatry, and He could not join us to God, since only one who is truly God can do that. The Council of Nicaea (325) confessed the Son to be of one substance with the Father.',
  es: 'Arrio enseñaba que el Hijo era la primera y mayor de las criaturas: «hubo un tiempo en que no existía». Atanasio respondió que, si el Hijo fuera una criatura, adorarle sería idolatría y no podría unirnos a Dios, porque solo quien es verdaderamente Dios puede hacerlo. El Concilio de Nicea (325) confesó que el Hijo es de la misma sustancia que el Padre.' });
V('rules-no-fun', { by: 'irenaeus', book: 'against-heresies', loc: 'IV, 20, 7', exact: true,
  en: 'The glory of God is a living man; and the life of man consists in beholding God.',
  es: 'La gloria de Dios es el hombre viviente, y la vida del hombre es la visión de Dios.' });
V('bible-slavery', { by: 'gregorynyssa', loc: { en: 'Homilies on Ecclesiastes, 4 (on Eccl 2:7)', es: 'Homilías sobre el Eclesiastés, 4 (sobre Ecl 2:7)' }, exact: false,
  en: 'Preaching on Ecclesiastes 2:7, Gregory attacked owning slaves itself, not just cruelty to them. What price, he asked, could buy a person made in the image of God? Historians count it among the very few outright condemnations of slavery in the ancient world.',
  es: 'Predicando sobre Eclesiastés 2:7, Gregorio atacó la posesión de esclavos en sí misma, no solo el maltrato. ¿Qué precio, preguntaba, puede comprar a una persona hecha a imagen de Dios? Los historiadores la cuentan entre las poquísimas condenas directas de la esclavitud en el mundo antiguo.' });
V('abortion-choice', { by: 'didache', loc: '2, 2', exact: true,
  ctx: { en: 'One of the oldest Christian texts outside the New Testament, against practices common in the Roman world.', es: 'Uno de los textos cristianos más antiguos fuera del Nuevo Testamento, frente a prácticas comunes en el mundo romano.' },
  en: 'You shall not murder a child by abortion, nor kill one that has been born.',
  es: 'No matarás al niño por medio del aborto, ni darás muerte al recién nacido.' });
V('faith-no-evidence', { by: 'anselm', book: 'proslogion', loc: 1, exact: true,
  ctx: { en: 'For Anselm faith is where thinking starts, not where it stops. He first called the book "Faith seeking understanding".', es: 'Para Anselmo la fe es donde empieza el pensar, no donde termina. Primero tituló el libro «La fe que busca entender».' },
  en: 'For I do not seek to understand in order to believe, but I believe in order to understand.',
  es: 'Pues no busco entender para creer, sino que creo para entender.' });

/* ---------- Spanish mystics ---------- */
V('god-silent', { by: 'juancruz', book: 'dark-night', exact: false,
  en: 'John of the Cross describes a "dark night" in which God takes away the felt sweetness of prayer. It is not abandonment but a cure: the soul learns to love God for Himself, and not for the consolations He gives.',
  es: 'Juan de la Cruz describe una «noche oscura» en la que Dios retira el gusto sensible de la oración. No es abandono sino cura: el alma aprende a amar a Dios por Él mismo, y no por los consuelos que da.' });

/* ---------- Lewis ---------- */
V('sex-before-marriage', { by: 'lewis', book: 'mere-christianity', loc: [3, 5], exact: true,
  en: 'Chastity is the most unpopular of the Christian virtues. There is no getting away from it: the old Christian rule is, "Either marriage, with complete faithfulness to your partner, or else total abstinence."',
  es: 'La castidad es la menos popular de las virtudes cristianas. No hay forma de esquivarlo: la vieja regla cristiana es «o matrimonio, con fidelidad completa a tu pareja, o abstinencia total».' });
V('hypocrites', { by: 'lewis', book: 'mere-christianity', loc: [4, 10], exact: false,
  en: 'Lewis says the fair comparison is not between a Christian and someone else, but between that person and what they would be without Christ. A bad-tempered believer may be far kinder than he would otherwise have been; a naturally pleasant unbeliever still needs to be remade, not merely to be nice.',
  es: 'Lewis dice que la comparación justa no es entre un cristiano y otra persona, sino entre esa persona y lo que sería sin Cristo. Un creyente de mal carácter puede ser mucho más amable de lo que habría sido; un no creyente agradable por naturaleza sigue necesitando ser rehecho, no solo ser simpático.' });
V('jesus-myth', { by: 'lewis', book: 'christian-reflections', loc: { en: '"Modern Theology and Biblical Criticism"', es: '«Teología moderna y crítica bíblica»' }, exact: true,
  ctx: { en: 'A professor of literature on whether the Gospels read like legend.', es: 'Un profesor de literatura sobre si los Evangelios se leen como una leyenda.' },
  en: 'I have been reading poems, romances, vision-literature, legends, myths all my life. I know what they are like. I know that not one of them is like this.',
  es: 'Llevo toda la vida leyendo poemas, novelas de caballerías, literatura de visiones, leyendas y mitos. Sé cómo son. Sé que ninguno de ellos se parece a esto.' });
V('just-animals', { by: 'lewis', book: 'weight-of-glory', loc: { en: 'sermon "The Weight of Glory", Oxford, 8 June 1941, closing paragraphs', es: 'sermón «El peso de la gloria», Oxford, 8 de junio de 1941, párrafos finales' }, exact: true,
  en: 'There are no ordinary people. You have never talked to a mere mortal.',
  es: 'No hay gente corriente. Nunca has hablado con un simple mortal.' });
V('crutch', { by: 'lewis', book: 'god-in-the-dock', loc: { en: '"Answers to Questions on Christianity" (1944)', es: '«Respuestas a preguntas sobre el cristianismo» (1944)' }, exact: true,
  en: 'I didn\'t go to religion to make me happy. I always knew a bottle of Port would do that. If you want a religion to make you feel really comfortable, I certainly don\'t recommend Christianity.',
  es: 'No acudí a la religión para ser feliz. Siempre supe que una botella de oporto lo conseguiría. Si quieres una religión que te haga sentir realmente cómodo, desde luego no te recomiendo el cristianismo.' });

/* ---------- Chesterton, Pascal ---------- */
V('no-absolute-truth', { by: 'chesterton', book: 'orthodoxy', loc: 3, exact: false,
  en: 'Chesterton saw that the modern sceptic doubts everything, including the reason he doubts with. He called the chapter "The Suicide of Thought": a mind that attacks its own authority ends up unable to say anything at all.',
  es: 'Chesterton vio que el escéptico moderno duda de todo, incluida la razón con la que duda. Tituló el capítulo «El suicidio del pensamiento»: una mente que ataca su propia autoridad acaba sin poder decir nada.' });
V('old-book', { by: 'chesterton', book: 'orthodoxy', loc: 4, exact: true,
  en: 'Tradition means giving votes to the most obscure of all classes, our ancestors. It is the democracy of the dead.',
  es: 'La tradición significa dar el voto a la más oscura de todas las clases, nuestros antepasados. Es la democracia de los muertos.' });
V('indifferent', { by: 'pascal', book: 'pensees', loc: 'fr. 136 (Lafuma)', exact: true,
  ctx: { en: 'From his notes on "diversion": we keep busy so as not to think about death, ourselves and God.', es: 'De sus notas sobre la «diversión»: nos mantenemos ocupados para no pensar en la muerte, en nosotros mismos ni en Dios.' },
  en: 'All the unhappiness of men comes from one single thing: not knowing how to stay quietly in a room.',
  es: 'Toda la desdicha de los hombres viene de una sola cosa: no saber quedarse tranquilos en una habitación.' });
V('spiritual-not-religious', { by: 'pascal', book: 'pensees', loc: 'fr. 148 (Lafuma)', exact: false,
  en: 'Pascal argues that everyone seeks happiness and no one finds it in the things they try, because the infinite emptiness in us can be filled only by something infinite and unchanging, that is, by God Himself. The popular line about a "God-shaped hole" is a later summary, not his wording.',
  es: 'Pascal sostiene que todos buscan la felicidad y nadie la encuentra en lo que prueba, porque el vacío infinito que hay en nosotros solo puede llenarlo algo infinito e inmutable, es decir, Dios mismo. La frase popular del «hueco con forma de Dios» es un resumen posterior, no sus palabras.' });

/* ---------- Modern voices ---------- */
V('grace-unfair', { by: 'bonhoeffer', book: 'cost-discipleship', loc: 1, exact: true,
  ctx: { en: 'The other side of free grace: it is free, but it is not cheap.', es: 'La otra cara de la gracia gratuita: es gratis, pero no es barata.' },
  en: 'Cheap grace is the preaching of forgiveness without requiring repentance, baptism without church discipline, Communion without confession, absolution without personal confession. Cheap grace is grace without discipleship, grace without the cross, grace without Jesus Christ, living and incarnate.',
  es: 'La gracia barata es la predicación del perdón sin arrepentimiento, el bautismo sin disciplina eclesial, la comunión sin confesión, la absolución sin confesión personal. La gracia barata es gracia sin seguimiento, gracia sin cruz, gracia sin Jesucristo vivo y encarnado.' });
V('good-without-god', { by: 'dostoevsky', book: 'karamazov', exact: false,
  ctx: { en: 'A famous line that is not in the book.', es: 'Una frase famosa que no está en el libro.' },
  en: '"If God does not exist, everything is permitted" is not a sentence Dostoevsky wrote, but the idea runs through the novel: Ivan argues that without God and immortality there is no ground for virtue, and Smerdyakov takes him at his word and kills. Dostoevsky shows where the idea leads rather than arguing it.',
  es: '«Si Dios no existe, todo está permitido» no es una frase que escribiera Dostoievski, pero la idea recorre la novela: Iván sostiene que sin Dios ni inmortalidad no hay fundamento para la virtud, y Smerdiakov le toma la palabra y mata. Dostoievski muestra adónde lleva la idea en vez de argumentarla.' });
V('problem-of-evil', { by: 'dostoevsky', book: 'karamazov', loc: { en: 'Book V, ch. 4 ("Rebellion"); Book VI', es: 'libro V, cap. 4 («La rebelión»); libro VI' }, exact: false,
  en: 'Dostoevsky, a believer, gave the strongest case against God to Ivan Karamazov: no future harmony could be worth the tears of one tortured child, so Ivan "returns his ticket". Dostoevsky answered not with an argument but with lives: the elder Zosima and Alyosha, who meet suffering with love.',
  es: 'Dostoievski, creyente, puso el argumento más fuerte contra Dios en boca de Iván Karamázov: ninguna armonía futura vale las lágrimas de un solo niño torturado, así que Iván «devuelve su entrada». Dostoievski no respondió con un argumento sino con vidas: el stárets Zósima y Aliosha, que responden al sufrimiento con amor.' });
V('meaning-you-give', { by: 'camus', book: 'sisyphus', loc: { en: 'opening line', es: 'primera línea' }, exact: true,
  ctx: { en: 'An honest atheist takes the question seriously. His answer was defiance: "One must imagine Sisyphus happy." Christians agree the question is serious; they deny that defiance is the answer.', es: 'Un ateo honesto se toma en serio la pregunta. Su respuesta fue el desafío: «Hay que imaginarse a Sísifo feliz». Los cristianos coinciden en que la pregunta es seria; niegan que el desafío sea la respuesta.' },
  en: 'There is but one truly serious philosophical problem, and that is suicide.',
  es: 'No hay más que un problema filosófico verdaderamente serio: el suicidio.' });
V('meaning-you-give', { by: 'sartre', book: 'existentialism', exact: false,
  ctx: { en: 'The view behind this question, at its strongest.', es: 'La idea que hay detrás de esta pregunta, en su forma más sólida.' },
  en: 'Sartre argued that "existence precedes essence": there is no God to design human nature, so we first exist and then define ourselves by what we choose. He did not call this comfortable. He said we are "condemned to be free".',
  es: 'Sartre sostuvo que «la existencia precede a la esencia»: no hay Dios que diseñe la naturaleza humana, así que primero existimos y luego nos definimos por lo que elegimos. No lo llamó cómodo. Dijo que estamos «condenados a ser libres».' });
V('church-vs-science', { by: 'einstein', loc: { en: '"Science and Religion" (1941)', es: '«Ciencia y religión» (1941)' }, exact: true,
  ctx: { en: 'Einstein did not believe in a personal God; by "religion" he meant awe and a faith that the world is rational. Quote him on compatibility, not as a Christian.', es: 'Einstein no creía en un Dios personal; por «religión» entendía asombro y una fe en que el mundo es racional. Cítalo sobre la compatibilidad, no como cristiano.' },
  en: 'Science without religion is lame, religion without science is blind.',
  es: 'La ciencia sin religión está coja; la religión sin ciencia, ciega.' });
V('faith-no-evidence', { by: 'plantinga', book: 'warranted', exact: false,
  en: 'Plantinga argues that belief in God can be rational without being inferred from arguments, as belief in other minds or in the past is. And if God exists, it is likely He made us able to know Him directly. So whether faith is rational cannot be settled without asking whether it is true.',
  es: 'Plantinga sostiene que creer en Dios puede ser racional sin deducirse de argumentos, como lo es creer en otras mentes o en el pasado. Y si Dios existe, es probable que nos hiciera capaces de conocerle directamente. Así que no se puede decidir si la fe es racional sin preguntar si es verdadera.' });

/* ---------- Related questions (shown both ways) ---------- */
[
  ['no-absolute-truth', ['true-for-you', 'intolerant', 'dont-judge']],
  ['faith-no-evidence', ['science-only', 'doubts-real-christian', 'crutch', 'extraordinary-claims']],
  ['science-only', ['church-vs-science', 'god-of-gaps', 'evolution-disproves']],
  ['who-made-god', ['universe-from-nothing', 'spaghetti-monster']],
  ['problem-of-evil', ['natural-evil', 'god-silent', 'hell-loving-god', 'good-without-god']],
  ['one-god-further', ['atheism-lack-belief', 'spaghetti-monster', 'all-religions-same']],
  ['born-christian', ['all-religions-same', 'crutch', 'christianity-western']],
  ['religion-wars', ['inquisition', 'christianity-western']],
  ['heavy-rock', ['trinity-math']],
  ['good-without-god', ['morality-evolution', 'good-person-heaven']],
  ['dont-judge', ['hypocrites', 'intolerant']],
  ['intolerant', ['true-for-you', 'only-way-arrogant', 'religion-private']],
  ['abortion-choice', ['abortion-rape', 'euthanasia', 'just-animals']],
  ['gender-identity', ['love-is-love', 'just-animals']],
  ['love-is-love', ['jesus-silent-homosexuality', 'sex-before-marriage']],
  ['jesus-silent-homosexuality', ['written-by-men']],
  ['misogyny', ['bible-slavery', 'ot-moral-monster']],
  ['hell-loving-god', ['never-heard', 'grace-unfair']],
  ['hypocrites', ['church-money', 'inquisition']],
  ['telephone-game', ['bible-corrupted', 'constantine-canon', 'gospels-anonymous']],
  ['jesus-myth', ['pagan-copycat', 'gospels-anonymous']],
  ['contradictions', ['gospels-anonymous', 'written-by-men', 'telephone-game']],
  ['bible-slavery', ['ot-moral-monster', 'christianity-western']],
  ['all-religions-same', ['only-way-arrogant', 'never-heard', 'reincarnation']],
  ['jesus-never-claimed-god', ['where-jesus-said-god', 'paul-invented', 'jw-a-god']],
  ['resurrection-impossible', ['extraordinary-claims', 'paul-invented', 'not-crucified']],
  ['bible-corrupted', ['muhammad-foretold', 'quran-challenge']],
  ['trinity-math', ['jw-holy-spirit-force', 'jw-a-god', 'lds-god-was-man']],
  ['jw-a-god', ['jw-michael']],
  ['jw-governing-body', ['lds-great-apostasy']],
  ['lds-burning-bosom', ['lds-archaeology']],
  ['sola-scriptura', ['church-gave-bible', 'peter-rock']],
  ['show-yourself', ['god-silent', 'extraordinary-claims']],
  ['crutch', ['prayer-useless']],
  ['universe-from-nothing', ['god-of-gaps']],
  ['meaning-you-give', ['indifferent', 'spiritual-not-religious', 'just-animals']],
  ['euthanasia', ['just-animals']],
  ['assurance', ['good-person-heaven', 'james-faith-works']],
  ['doubts-real-christian', ['god-silent', 'assurance']],
  ['old-book', ['written-by-men', 'genesis-literal']],
  ['genesis-literal', ['evolution-disproves']],
  ['rules-no-fun', ['sex-before-marriage']],
  ['grace-unfair', ['good-person-heaven']]
].forEach(function (p) { X(p[0], { see: p[1] }); });

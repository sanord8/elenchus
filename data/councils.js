/* Councils and defining events. Same two-layer rule as traditions: `decided` states what the council itself decided;
 * `tension` lists points that are argued about today, stated so that each side would recognise its position.
 * year < 0 = BC. accepted = tradition ids that receive it as authoritative. kind: council | synod | event. */
QA.councils = [];
function CO(o) { QA.councils.push(o); }

CO({ id: 'jerusalem', kind: 'council', year: 49, place: 'Jerusalem', trad: 'christianity', accepted: ['catholic', 'orthodox', 'protestant', 'lds', 'jw'], src: 'Acts 15',
  en: { name: 'Council of Jerusalem', sum: 'The apostles and elders decide whether Gentile believers must be circumcised and keep the law of Moses.',
    decided: ['Gentiles are saved by grace without circumcision (Acts 15:11, 19).', 'They are asked to avoid idol food, blood, strangled meat and sexual immorality.'],
    tension: ['Whether this was a binding council or a local decision is read differently by Catholics and Protestants.'] },
  es: { name: 'Concilio de Jerusalén', sum: 'Los apóstoles y ancianos deciden si los creyentes gentiles deben circuncidarse y guardar la ley de Moisés.',
    decided: ['Los gentiles se salvan por gracia sin circuncisión (Hechos 15:11, 19).', 'Se les pide abstenerse de lo sacrificado a ídolos, de sangre, de lo ahogado y de inmoralidad sexual.'],
    tension: ['Católicos y protestantes leen de forma distinta si fue un concilio vinculante o una decisión local.'] },
  qs: ['paul-invented', 'grace-unfair'] });

CO({ id: 'nicaea-1', kind: 'council', year: 325, place: 'Nicaea', trad: 'christianity', accepted: ['catholic', 'orthodox', 'protestant'], src: 'Creed of Nicaea (325)',
  en: { name: 'First Council of Nicaea', sum: 'Called by Emperor Constantine to answer Arius, who taught that the Son was created.',
    decided: ['The Son is "of one substance" (homoousios) with the Father, begotten, not made.', 'Arius\'s teaching is condemned; rules on the date of Easter.'],
    tension: ['Nicaea did not choose the books of the Bible; that is a popular myth.', "Jehovah's Witnesses and Latter-day Saints see Nicaea as a departure from original Christianity."] },
  es: { name: 'Primer Concilio de Nicea', sum: 'Convocado por el emperador Constantino para responder a Arrio, que enseñaba que el Hijo era creado.',
    decided: ['El Hijo es «de la misma sustancia» (homoousios) que el Padre, engendrado, no creado.', 'Se condena la enseñanza de Arrio; normas sobre la fecha de la Pascua.'],
    tension: ['Nicea no eligió los libros de la Biblia; es un mito popular.', 'Testigos de Jehová y Santos de los Últimos Días ven Nicea como un desvío del cristianismo original.'] },
  qs: ['constantine-canon', 'jw-a-god', 'lds-great-apostasy', 'trinity-math'] });

CO({ id: 'constantinople-1', kind: 'council', year: 381, place: 'Constantinople', trad: 'christianity', accepted: ['catholic', 'orthodox', 'protestant'], src: 'Nicene-Constantinopolitan Creed',
  en: { name: 'First Council of Constantinople', sum: 'Completes the Nicene Creed, especially on the Holy Spirit.',
    decided: ['The Holy Spirit is "the Lord, the giver of life", worshipped and glorified with the Father and the Son.'],
    tension: ['The West later added "and the Son" (filioque) to the creed; the Orthodox reject the addition.'] },
  es: { name: 'Primer Concilio de Constantinopla', sum: 'Completa el credo niceno, sobre todo acerca del Espíritu Santo.',
    decided: ['El Espíritu Santo es «Señor y dador de vida», adorado y glorificado con el Padre y el Hijo.'],
    tension: ['Occidente añadió después «y del Hijo» (filioque) al credo; los ortodoxos rechazan el añadido.'] },
  qs: ['jw-holy-spirit-force'] });

CO({ id: 'ephesus', kind: 'council', year: 431, place: 'Ephesus', trad: 'christianity', accepted: ['catholic', 'orthodox', 'protestant'], src: 'Council of Ephesus, Formula of Reunion (433)',
  en: { name: 'Council of Ephesus', sum: 'Against Nestorius, who would not call Mary Theotokos ("God-bearer").',
    decided: ['Christ is one person; Mary may be called Theotokos because the one she bore is God.'],
    tension: ['The title protected a claim about Christ; later Marian devotion built on it, which Protestants question.', 'The Church of the East did not accept the council.'] },
  es: { name: 'Concilio de Éfeso', sum: 'Contra Nestorio, que no quería llamar a María Theotokos («Madre de Dios»).',
    decided: ['Cristo es una sola persona; María puede llamarse Theotokos porque el que dio a luz es Dios.'],
    tension: ['El título protegía una afirmación sobre Cristo; la devoción mariana posterior se apoyó en él, y eso lo cuestionan los protestantes.', 'La Iglesia del Oriente no aceptó el concilio.'] },
  qs: ['pray-to-saints'] });

CO({ id: 'chalcedon', kind: 'council', year: 451, place: 'Chalcedon', trad: 'christianity', accepted: ['catholic', 'orthodox', 'protestant'], src: 'Chalcedonian Definition',
  en: { name: 'Council of Chalcedon', sum: 'Defines how Christ is both God and man.',
    decided: ['One person in two natures, "without confusion, without change, without division, without separation".'],
    tension: ['The Oriental Orthodox (Coptic, Armenian, Ethiopian) did not accept the wording; recent dialogues suggest the difference is largely verbal.'] },
  es: { name: 'Concilio de Calcedonia', sum: 'Define cómo Cristo es a la vez Dios y hombre.',
    decided: ['Una persona en dos naturalezas, «sin confusión, sin cambio, sin división, sin separación».'],
    tension: ['Los ortodoxos orientales (coptos, armenios, etíopes) no aceptaron la fórmula; diálogos recientes sugieren que la diferencia es sobre todo verbal.'] },
  qs: ['jesus-never-claimed-god', 'jw-michael'] });

CO({ id: 'nicaea-2', kind: 'council', year: 787, place: 'Nicaea', trad: 'christianity', accepted: ['catholic', 'orthodox'], src: 'Second Council of Nicaea, Definition',
  en: { name: 'Second Council of Nicaea', sum: 'Ends the first iconoclast period.',
    decided: ['Icons may be venerated (honour), distinguished from worship, which belongs to God alone.'],
    tension: ['Most Protestants do not receive it, reading the second commandment as forbidding religious images in worship.'] },
  es: { name: 'Segundo Concilio de Nicea', sum: 'Pone fin al primer periodo iconoclasta.',
    decided: ['Los iconos pueden venerarse (honor), distinto de la adoración, que solo corresponde a Dios.'],
    tension: ['La mayoría de los protestantes no lo recibe y entiende que el segundo mandamiento prohíbe imágenes religiosas en el culto.'] },
  qs: ['pray-to-saints'] });

CO({ id: 'lateran-4', kind: 'council', year: 1215, place: 'Rome', trad: 'christianity', accepted: ['catholic'], src: 'Lateran IV, constitution 1',
  en: { name: 'Fourth Lateran Council', sum: 'The great medieval reforming council under Innocent III.',
    decided: ['There is one universal church of the faithful, outside which no one at all is saved.', 'Uses the word "transubstantiation" for the Eucharist; requires annual confession and communion.'],
    tension: ['"No salvation outside the Church" is stated here and again at Florence (1442); Catholics today read it alongside Vatican II.'] },
  es: { name: 'Cuarto Concilio de Letrán', sum: 'El gran concilio reformador medieval, bajo Inocencio III.',
    decided: ['Hay una sola iglesia universal de los fieles, fuera de la cual nadie en absoluto se salva.', 'Usa la palabra «transustanciación» para la Eucaristía; exige confesión y comunión anuales.'],
    tension: ['«Fuera de la Iglesia no hay salvación» se afirma aquí y de nuevo en Florencia (1442); los católicos hoy lo leen junto al Vaticano II.'] },
  qs: ['never-heard', 'only-way-arrogant'] });

CO({ id: 'florence', kind: 'council', year: 1438, end: 1445, place: 'Ferrara and Florence', trad: 'christianity', accepted: ['catholic'], src: 'Bull Cantate Domino (1442)',
  en: { name: 'Council of Florence', sum: 'An attempt to reunite the Latin and Greek churches; the union collapsed in the East.',
    decided: ['Defines purgatory and the seven sacraments; the Greek delegates accept the filioque.', 'Cantate Domino (1442): those outside the Catholic Church, pagans, Jews, heretics and schismatics, cannot share eternal life unless they are joined to it before death.'],
    tension: ['How this fits with Vatican II\'s teaching that those who without fault do not know the gospel can be saved.'] },
  es: { name: 'Concilio de Florencia', sum: 'Intento de reunir las iglesias latina y griega; la unión fracasó en Oriente.',
    decided: ['Define el purgatorio y los siete sacramentos; los delegados griegos aceptan el filioque.', 'Cantate Domino (1442): quienes están fuera de la Iglesia católica, paganos, judíos, herejes y cismáticos, no pueden participar de la vida eterna si no se unen a ella antes de morir.'],
    tension: ['Cómo encaja con la enseñanza del Vaticano II de que quienes sin culpa no conocen el evangelio pueden salvarse.'] },
  qs: ['never-heard'] });

CO({ id: 'trent', kind: 'council', year: 1545, end: 1563, place: 'Trent', trad: 'christianity', accepted: ['catholic'], src: 'Council of Trent, sessions IV, VI, XIII',
  en: { name: 'Council of Trent', sum: 'The Catholic response to the Reformation.',
    decided: ['Fixes the canon including the deuterocanonical books; Scripture and tradition received with equal reverence (session IV).', 'Justification: grace is infused and the believer cooperates; condemns the view that one is justified by faith alone (session VI, canon 9).', 'The Mass is a true sacrifice; transubstantiation reaffirmed (sessions XIII, XXII).'],
    tension: ['Its anathemas on justification are the core of the Catholic-Protestant divide.', 'The 1999 Joint Declaration (Lutheran World Federation and the Catholic Church) states that the mutual condemnations do not apply to the other\'s teaching as presented there; many evangelicals are not persuaded.'] },
  es: { name: 'Concilio de Trento', sum: 'La respuesta católica a la Reforma.',
    decided: ['Fija el canon con los libros deuterocanónicos; Escritura y tradición recibidas con igual reverencia (sesión IV).', 'Justificación: la gracia se infunde y el creyente coopera; condena la idea de que uno se justifica solo por la fe (sesión VI, canon 9).', 'La misa es verdadero sacrificio; se reafirma la transustanciación (sesiones XIII, XXII).'],
    tension: ['Sus anatemas sobre la justificación son el centro de la división entre católicos y protestantes.', 'La Declaración conjunta de 1999 (Federación Luterana Mundial e Iglesia católica) afirma que las condenas mutuas no alcanzan a la enseñanza del otro tal como allí se expone; muchos evangélicos no quedan convencidos.'] },
  qs: ['james-faith-works', 'sola-scriptura', 'church-gave-bible', 'grace-unfair'] });

CO({ id: 'dort', kind: 'synod', year: 1618, end: 1619, place: 'Dordrecht', trad: 'christianity', accepted: ['protestant'], src: 'Canons of Dort',
  en: { name: 'Synod of Dort', sum: 'Reformed churches answer the Remonstrants (followers of Arminius).',
    decided: ['Five heads of doctrine on election, atonement, depravity, grace and perseverance, later summarised as "TULIP".'],
    tension: ['Calvinists and Arminians still debate election and free will inside evangelical churches.'] },
  es: { name: 'Sínodo de Dort', sum: 'Las iglesias reformadas responden a los remonstrantes (seguidores de Arminio).',
    decided: ['Cinco puntos de doctrina sobre elección, expiación, depravación, gracia y perseverancia, resumidos después como «TULIP».'],
    tension: ['Calvinistas y arminianos siguen debatiendo la elección y el libre albedrío dentro de las iglesias evangélicas.'] },
  qs: ['assurance', 'grace-unfair'] });

CO({ id: 'westminster', kind: 'synod', year: 1643, end: 1653, place: 'London', trad: 'christianity', accepted: ['protestant'], src: 'Westminster Confession of Faith (1646)',
  en: { name: 'Westminster Assembly', sum: 'English and Scottish divines draft a confession and catechisms for the British churches.',
    decided: ['Scripture as the only infallible rule; justification by faith alone; the Shorter Catechism ("man\'s chief end is to glorify God, and to enjoy him for ever").'],
    tension: ['Its view of church and state is not held by Baptists and most free churches.'] },
  es: { name: 'Asamblea de Westminster', sum: 'Teólogos ingleses y escoceses redactan una confesión y catecismos para las iglesias británicas.',
    decided: ['La Escritura como única regla infalible; justificación solo por la fe; el Catecismo Menor («el fin principal del hombre es glorificar a Dios y gozar de él para siempre»).'],
    tension: ['Su visión de la relación entre iglesia y Estado no la comparten los bautistas ni la mayoría de las iglesias libres.'] },
  qs: ['sola-scriptura', 'meaning-you-give'] });

CO({ id: 'vatican-1', kind: 'council', year: 1869, end: 1870, place: 'Rome', trad: 'christianity', accepted: ['catholic'], src: 'Pastor Aeternus (1870)',
  en: { name: 'First Vatican Council', sum: 'Interrupted by the capture of Rome; it defined the authority of the pope.',
    decided: ['Papal primacy of jurisdiction; papal infallibility when he defines faith or morals ex cathedra.'],
    tension: ['A group of Catholics left over it (the Old Catholics); Orthodox and Protestants reject it.'] },
  es: { name: 'Concilio Vaticano I', sum: 'Interrumpido por la toma de Roma; definió la autoridad del papa.',
    decided: ['Primado de jurisdicción del papa; infalibilidad papal cuando define fe o costumbres ex cathedra.'],
    tension: ['Un grupo de católicos se separó por ello (los viejos católicos); ortodoxos y protestantes lo rechazan.'] },
  qs: ['peter-rock'] });

CO({ id: 'vatican-2', kind: 'council', year: 1962, end: 1965, place: 'Rome', trad: 'christianity', accepted: ['catholic'], src: 'Lumen Gentium 8, 16; Dei Verbum; Nostra Aetate',
  en: { name: 'Second Vatican Council', sum: 'Renewal of the Catholic Church: liturgy, Scripture, ecumenism and other religions.',
    decided: ['Mass in local languages; Scripture encouraged for all.', 'The church of Christ "subsists in" the Catholic Church; elements of truth exist outside it (Lumen Gentium 8).', 'Those who without fault do not know the gospel but seek God sincerely may be saved (Lumen Gentium 16).'],
    tension: ['Traditionalist Catholics argue it breaks with Florence; most Catholics read it as development.', 'Evangelicals welcome the place given to Scripture but note that Trent was not revoked.'] },
  es: { name: 'Concilio Vaticano II', sum: 'Renovación de la Iglesia católica: liturgia, Escritura, ecumenismo y otras religiones.',
    decided: ['Misa en lenguas locales; se anima a todos a leer la Escritura.', 'La iglesia de Cristo «subsiste en» la Iglesia católica; hay elementos de verdad fuera de ella (Lumen Gentium 8).', 'Quienes sin culpa no conocen el evangelio pero buscan a Dios con sinceridad pueden salvarse (Lumen Gentium 16).'],
    tension: ['Los católicos tradicionalistas sostienen que rompe con Florencia; la mayoría lo lee como desarrollo.', 'Los evangélicos celebran el lugar dado a la Escritura, pero señalan que Trento no se revocó.'] },
  qs: ['never-heard', 'all-religions-same', 'sola-scriptura'] });

CO({ id: 'yavneh', kind: 'event', year: 70, end: 100, place: 'Yavneh (Jamnia)', trad: 'judaism', accepted: ['judaism'], src: 'Mishnah, Yadayim 3:5',
  en: { name: 'The rabbis at Yavneh', sum: 'After the Temple fell (AD 70), Yohanan ben Zakkai and the sages rebuild Jewish life around Torah, prayer and the rabbis.',
    decided: ['Rabbinic leadership replaces the Temple priesthood; discussions on books such as the Song of Songs and Ecclesiastes.'],
    tension: ['The "Council of Jamnia" that closed the Hebrew canon is a 19th-century theory most scholars now doubt.'] },
  es: { name: 'Los rabinos de Yavne', sum: 'Tras la caída del Templo (70 d. C.), Yohanán ben Zakai y los sabios reconstruyen la vida judía en torno a la Torá, la oración y los rabinos.',
    decided: ['El liderazgo rabínico sustituye al sacerdocio del Templo; debates sobre libros como el Cantar de los Cantares y Eclesiastés.'],
    tension: ['El «Concilio de Jamnia» que habría cerrado el canon hebreo es una teoría del siglo XIX que hoy la mayoría de los especialistas pone en duda.'] },
  qs: ['church-gave-bible', 'constantine-canon'] });

CO({ id: 'saqifa', kind: 'event', year: 632, place: 'Medina', trad: 'islam', accepted: ['islam'], src: 'al-Tabari, History',
  en: { name: 'Saqifa and the succession', sum: 'On Muhammad\'s death, leaders in Medina choose Abu Bakr as the first caliph.',
    decided: ['Abu Bakr becomes caliph; the community is led by elected successors.'],
    tension: ['Shia Muslims hold that Muhammad had designated Ali at Ghadir Khumm; this is the root of the Sunni-Shia division.'] },
  es: { name: 'Saqifa y la sucesión', sum: 'A la muerte de Mahoma, los líderes de Medina eligen a Abu Bakr como primer califa.',
    decided: ['Abu Bakr es califa; la comunidad la dirigen sucesores elegidos.'],
    tension: ['Los chiíes sostienen que Mahoma había designado a Alí en Gadir Jum; es la raíz de la división entre suníes y chiíes.'] },
  qs: [] });

CO({ id: 'mihna', kind: 'event', year: 833, end: 848, place: 'Baghdad', trad: 'islam', accepted: [], src: 'al-Tabari, History',
  en: { name: 'The Mihna', sum: 'Caliph al-Ma\'mun requires scholars to profess that the Qur\'an is created; Ahmad ibn Hanbal refuses and is flogged.',
    decided: ['The policy is abandoned under al-Mutawakkil; Sunni orthodoxy holds that the Qur\'an is the uncreated speech of God.'],
    tension: ['If God\'s speech is eternal alongside him, how is that different from the Christian Word (John 1:1)? A fruitful question in conversation.'] },
  es: { name: 'La Mihna', sum: 'El califa al-Mamún exige a los ulemas confesar que el Corán es creado; Ahmad ibn Hanbal se niega y es azotado.',
    decided: ['Con al-Mutawakkil se abandona la política; la ortodoxia suní sostiene que el Corán es palabra increada de Dios.'],
    tension: ['Si la palabra de Dios es eterna junto a él, ¿en qué se diferencia del Verbo cristiano (Juan 1:1)? Una buena pregunta para conversar.'] },
  qs: ['trinity-math', 'quran-challenge'] });

CO({ id: 'buddhist-1', kind: 'council', year: -400, place: 'Rajagaha', trad: 'buddhism', accepted: ['buddhism'], src: 'Vinaya, Cullavagga 11',
  en: { name: 'First Buddhist Council', sum: 'Held soon after the Buddha\'s death (traditionally) to recite his teaching. The date is uncertain.',
    decided: ['Upali recites the monastic rules (Vinaya), Ananda the discourses (Sutta).'],
    tension: ['Historians debate how much of the account is later tradition.'] },
  es: { name: 'Primer concilio budista', sum: 'Celebrado, según la tradición, poco después de la muerte del Buda para recitar su enseñanza. La fecha es incierta.',
    decided: ['Upali recita las reglas monásticas (Vinaya) y Ananda los discursos (Sutta).'],
    tension: ['Los historiadores discuten cuánto del relato es tradición posterior.'] },
  qs: [] });

CO({ id: 'buddhist-2', kind: 'council', year: -350, place: 'Vesali', trad: 'buddhism', accepted: ['buddhism'], src: 'Vinaya, Cullavagga 12',
  en: { name: 'Second Buddhist Council', sum: 'About a century later, monks dispute ten points of monastic discipline, including handling money.',
    decided: ['The ten practices are rejected.'],
    tension: ['Traditions link it to the first great schism (Sthaviras and Mahasanghikas); accounts differ.'] },
  es: { name: 'Segundo concilio budista', sum: 'Un siglo después, los monjes discuten diez puntos de disciplina monástica, entre ellos manejar dinero.',
    decided: ['Se rechazan las diez prácticas.'],
    tension: ['Las tradiciones lo relacionan con el primer gran cisma (sthaviras y mahasanghikas); los relatos difieren.'] },
  qs: [] });

CO({ id: 'buddhist-3', kind: 'council', year: -250, place: 'Pataliputra', trad: 'buddhism', accepted: ['buddhism'], src: 'Mahavamsa 5',
  en: { name: 'Third Buddhist Council', sum: 'Under Emperor Ashoka, according to the Theravada tradition, led by Moggaliputta Tissa.',
    decided: ['The Kathavatthu refutes dissenting views; missions are sent abroad, including to Sri Lanka.'],
    tension: ['Known only from Theravada sources; other schools do not record it.'] },
  es: { name: 'Tercer concilio budista', sum: 'Bajo el emperador Asoka, según la tradición theravada, presidido por Moggaliputta Tissa.',
    decided: ['El Kathavatthu refuta las opiniones disidentes; se envían misiones al extranjero, entre ellas a Sri Lanka.'],
    tension: ['Solo lo recogen fuentes theravada; otras escuelas no lo registran.'] },
  qs: [] });

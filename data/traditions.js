/* Traditions: religions, families and denominations.
 * Two layers (see .claude/skills/tactica-qa/SKILL.md, "Traditions and councils"):
 *   teach = what the tradition teaches, in its own terms, with a primary source a member would accept.
 *   push  = where evangelical Christians push back; always labelled as such in the UI.
 * teach.<axis> = [tagEn, tagEs, textEn, textEs, source]. Tags are short; equal tags mean "same on this axis" in Compare. */
QA.axes = [
  { id: 'god', en: 'God', es: 'Dios' },
  { id: 'jesus', en: 'Jesus', es: 'Jesús' },
  { id: 'scripture', en: 'Scripture', es: 'Escritura' },
  { id: 'authority', en: 'Authority', es: 'Autoridad' },
  { id: 'salvation', en: 'Salvation', es: 'Salvación' },
  { id: 'afterlife', en: 'After death', es: 'Tras la muerte' },
  { id: 'practice', en: 'Practice', es: 'Práctica' }
];
QA.traditions = [];
function TR(o) { QA.traditions.push(o); }

TR({ id: 'christianity', kind: 'family', sym: 'cross', origin: 'c. 30',
  en: { name: 'Christianity', sum: 'Followers of Jesus of Nazareth, confessed as the risen Christ and Son of God. About a third of the world.' },
  es: { name: 'Cristianismo', sum: 'Seguidores de Jesús de Nazaret, confesado como el Cristo resucitado e Hijo de Dios. Alrededor de un tercio del mundo.' },
  teach: {
    god: ['Trinity', 'Trinidad', 'One God in three persons: Father, Son and Holy Spirit.', 'Un solo Dios en tres personas: Padre, Hijo y Espíritu Santo.', 'Nicene-Constantinopolitan Creed (381)'],
    jesus: ['God incarnate', 'Dios encarnado', 'Fully God and fully man, crucified and risen.', 'Plenamente Dios y plenamente hombre, crucificado y resucitado.', 'Council of Chalcedon (451)'],
    scripture: ['Bible', 'Biblia', 'Old and New Testaments, inspired by God.', 'Antiguo y Nuevo Testamento, inspirados por Dios.', '2 Timothy 3:16'],
    afterlife: ['Resurrection', 'Resurrección', 'Bodily resurrection and final judgment; eternal life with God or separation from him.', 'Resurrección del cuerpo y juicio final; vida eterna con Dios o separación de él.', "Apostles' Creed"]
  } });

TR({ id: 'catholic', parent: 'christianity', kind: 'church', sym: 'keys', origin: 'c. 30', g: 'catholic',
  en: { name: 'Roman Catholic Church', sum: 'The church in communion with the Bishop of Rome. The largest Christian body, and the historic church of Spain.' },
  es: { name: 'Iglesia católica', sum: 'La iglesia en comunión con el obispo de Roma. La mayor comunidad cristiana y la iglesia histórica de España.' },
  teach: {
    scripture: ['Bible + Tradition', 'Biblia + Tradición', 'Scripture (73 books, with the deuterocanonicals) and Sacred Tradition form one deposit of faith, interpreted by the Magisterium.', 'La Escritura (73 libros, con los deuterocanónicos) y la Sagrada Tradición forman un solo depósito de la fe, interpretado por el Magisterio.', 'Dei Verbum 9-10; CCC 80-85'],
    authority: ['Pope and bishops', 'Papa y obispos', 'The pope, successor of Peter, and the bishops in communion with him teach with Christ\'s authority.', 'El papa, sucesor de Pedro, y los obispos en comunión con él enseñan con la autoridad de Cristo.', 'CCC 880-892; Vatican I, Pastor Aeternus'],
    salvation: ['Grace, faith, sacraments', 'Gracia, fe, sacramentos', 'Justification is God\'s gift, received in baptism; grace makes the believer truly righteous and he cooperates with it. Mortal sin can lose it.', 'La justificación es don de Dios, recibido en el bautismo; la gracia hace al creyente realmente justo y este coopera con ella. El pecado mortal puede perderla.', 'CCC 1987-2005; Trent, session VI'],
    afterlife: ['Heaven, purgatory, hell', 'Cielo, purgatorio, infierno', 'Those who die in grace but still imperfectly purified undergo purification (purgatory) before heaven.', 'Quienes mueren en gracia pero aún no del todo purificados pasan por una purificación (purgatorio) antes del cielo.', 'CCC 1030-1037'],
    practice: ['Seven sacraments', 'Siete sacramentos', 'The Mass is the centre: the Eucharist is the real presence of Christ (transubstantiation). Veneration of Mary and the saints.', 'La misa es el centro: la Eucaristía es presencia real de Cristo (transustanciación). Veneración de María y los santos.', 'CCC 1113, 1376, 971']
  },
  push: [
    { en: 'Scripture alone is the final authority over tradition and councils.', es: 'Solo la Escritura es autoridad final sobre tradiciones y concilios.', qs: ['sola-scriptura', 'church-gave-bible'] },
    { en: 'Justification is by faith alone, a righteousness counted to us, not infused.', es: 'La justificación es solo por la fe, una justicia atribuida, no infundida.', qs: ['james-faith-works', 'grace-unfair'] },
    { en: 'Prayer goes to God through Christ, the one mediator (1 Timothy 2:5).', es: 'La oración va a Dios por medio de Cristo, el único mediador (1 Timoteo 2:5).', qs: ['pray-to-saints'] },
    { en: 'The "rock" of Matthew 16 does not establish a line of popes.', es: 'La «roca» de Mateo 16 no establece una línea de papas.', qs: ['peter-rock'] }
  ] });

TR({ id: 'orthodox', parent: 'christianity', kind: 'church', sym: 'cross-orthodox', origin: 'c. 30',
  en: { name: 'Eastern Orthodox Church', sum: 'A communion of self-governing churches (Constantinople, Moscow, Greece, Romania…) that keep the faith of the seven ecumenical councils.' },
  es: { name: 'Iglesia ortodoxa', sum: 'Comunión de iglesias autocéfalas (Constantinopla, Moscú, Grecia, Rumanía…) que guardan la fe de los siete concilios ecuménicos.' },
  teach: {
    god: ['Trinity (no filioque)', 'Trinidad (sin filioque)', 'The Spirit proceeds from the Father; the Western addition "and the Son" is rejected.', 'El Espíritu procede del Padre; se rechaza el añadido occidental «y del Hijo».', 'Nicene Creed (381), original text'],
    scripture: ['Within Tradition', 'Dentro de la Tradición', 'Scripture is the heart of Holy Tradition, read with the Fathers and the liturgy. The Old Testament follows the Septuagint.', 'La Escritura es el corazón de la Santa Tradición, leída con los Padres y la liturgia. El Antiguo Testamento sigue la Septuaginta.', 'Timothy Ware, The Orthodox Church'],
    authority: ['Councils and bishops', 'Concilios y obispos', 'Ecumenical councils and the agreement of the bishops; no bishop has universal jurisdiction.', 'Los concilios ecuménicos y el acuerdo de los obispos; ningún obispo tiene jurisdicción universal.', 'Timothy Ware, The Orthodox Church'],
    salvation: ['Theosis', 'Theosis', 'Salvation is union with God, becoming by grace what God is by nature, with human freedom cooperating (synergy).', 'La salvación es unión con Dios: llegar a ser por gracia lo que Dios es por naturaleza, con la libertad humana cooperando (sinergia).', '2 Peter 1:4; Athanasius, On the Incarnation 54'],
    afterlife: ['Heaven and hell; prayer for the dead', 'Cielo e infierno; oración por difuntos', 'Prayer for the departed is practised; the Latin doctrine of purgatory is not accepted.', 'Se ora por los difuntos; no se acepta la doctrina latina del purgatorio.', 'Timothy Ware, The Orthodox Church'],
    practice: ['Liturgy and icons', 'Liturgia e iconos', 'The Divine Liturgy, seven mysteries (sacraments), veneration of icons.', 'La Divina Liturgia, siete misterios (sacramentos), veneración de iconos.', 'Second Council of Nicaea (787)']
  },
  push: [
    { en: 'Councils and Fathers are valuable but fallible; Scripture judges them.', es: 'Concilios y Padres son valiosos pero falibles; la Escritura los juzga.', qs: ['sola-scriptura'] },
    { en: 'Salvation rests on Christ\'s finished work received by faith, not on a process of synergy.', es: 'La salvación descansa en la obra acabada de Cristo recibida por fe, no en un proceso de sinergia.', qs: ['grace-unfair', 'assurance'] }
  ] });

TR({ id: 'oriental-orthodox', parent: 'christianity', kind: 'church', sym: 'cross-coptic', origin: '451 (separation)',
  en: { name: 'Oriental Orthodox Churches', sum: 'Coptic, Armenian, Ethiopian, Eritrean, Syriac and Malankara churches, which did not accept the Council of Chalcedon.' },
  es: { name: 'Iglesias ortodoxas orientales', sum: 'Iglesias copta, armenia, etíope, eritrea, siríaca y malankar, que no aceptaron el Concilio de Calcedonia.' },
  teach: {
    jesus: ['One incarnate nature', 'Una naturaleza encarnada', 'Christ is fully God and fully man in "one incarnate nature of God the Word", without mixture or confusion.', 'Cristo es plenamente Dios y plenamente hombre en «una sola naturaleza encarnada de Dios Verbo», sin mezcla ni confusión.', 'Cyril of Alexandria; Agreed Statement, Anba Bishoy (1989)'],
    authority: ['Three councils', 'Tres concilios', 'Receive the first three ecumenical councils (Nicaea, Constantinople, Ephesus) and their own patriarchs.', 'Reciben los tres primeros concilios ecuménicos (Nicea, Constantinopla, Éfeso) y a sus propios patriarcas.', ''],
    practice: ['Ancient liturgies', 'Liturgias antiguas', 'Ancient liturgies (Coptic, Armenian, Ge\'ez, Syriac), long fasts, seven mysteries.', 'Liturgias antiguas (copta, armenia, ge\'ez, siríaca), ayunos largos, siete misterios.', '']
  },
  push: [] });

TR({ id: 'protestant', parent: 'christianity', kind: 'family', sym: 'open-book', origin: '1517',
  en: { name: 'Protestant and evangelical churches', sum: 'Churches shaped by the Reformation: Lutheran, Reformed, Anglican, Baptist, Methodist, Pentecostal and independent evangelical. This site writes from here.' },
  es: { name: 'Iglesias protestantes y evangélicas', sum: 'Iglesias nacidas de la Reforma: luteranas, reformadas, anglicanas, bautistas, metodistas, pentecostales y evangélicas independientes. Esta web se escribe desde aquí.' },
  teach: {
    scripture: ['Scripture alone', 'Solo la Escritura', 'The 66 books are the only infallible rule of faith; tradition is valued but subject to Scripture.', 'Los 66 libros son la única regla infalible de fe; la tradición se valora pero queda sujeta a la Escritura.', 'Westminster Confession I; Augsburg Confession'],
    authority: ['Scripture over the church', 'La Escritura sobre la iglesia', 'Pastors and synods teach under Scripture; every believer may read it.', 'Pastores y sínodos enseñan bajo la Escritura; todo creyente puede leerla.', 'Westminster Confession XXXI.4'],
    salvation: ['Grace through faith', 'Gracia por medio de la fe', 'Justified by grace alone through faith alone in Christ alone; good works are the fruit, not the root.', 'Justificados solo por gracia, solo por medio de la fe, solo en Cristo; las buenas obras son fruto, no raíz.', 'Ephesians 2:8-10; Westminster Confession XI'],
    afterlife: ['Heaven or hell', 'Cielo o infierno', 'Believers go to be with Christ at death and await the resurrection; there is no purgatory.', 'El creyente va a estar con Cristo al morir y espera la resurrección; no hay purgatorio.', 'Philippians 1:23; Westminster Confession XXXII'],
    practice: ['Word and two ordinances', 'Palabra y dos ordenanzas', 'Preaching of the Word; baptism and the Lord\'s Supper; personal conversion and discipleship.', 'Predicación de la Palabra; bautismo y Cena del Señor; conversión personal y discipulado.', 'Lausanne Covenant (1974)']
  },
  push: [] });

TR({ id: 'lds', parent: 'christianity', kind: 'church', sym: 'trumpet', origin: '1830', g: 'lds',
  en: { name: 'The Church of Jesus Christ of Latter-day Saints', sum: 'Founded by Joseph Smith in New York in 1830. Members see it as the restoration of the original church. Often called Mormons.' },
  es: { name: 'La Iglesia de Jesucristo de los Santos de los Últimos Días', sum: 'Fundada por José Smith en Nueva York en 1830. Sus miembros la ven como la restauración de la iglesia original. A menudo llamados mormones.' },
  teach: {
    god: ['Godhead of three beings', 'Trinidad de tres seres', 'The Father, the Son and the Holy Ghost are three distinct beings, one in purpose. The Father has a glorified body of flesh and bones.', 'El Padre, el Hijo y el Espíritu Santo son tres seres distintos, uno en propósito. El Padre tiene un cuerpo glorificado de carne y huesos.', 'Doctrine and Covenants 130:22'],
    jesus: ['Firstborn Son, Savior', 'Hijo primogénito, Salvador', 'Jesus is the firstborn spirit child of the Father, Jehovah of the Old Testament, and the Savior whose Atonement makes salvation possible.', 'Jesús es el primogénito de los hijos en espíritu del Padre, el Jehová del Antiguo Testamento y el Salvador cuya Expiación hace posible la salvación.', 'Gospel Principles, ch. 2-3'],
    scripture: ['Bible + three more', 'Biblia y tres más', 'The Bible "as far as it is translated correctly", the Book of Mormon, Doctrine and Covenants, and Pearl of Great Price.', 'La Biblia «hasta donde esté traducida correctamente», el Libro de Mormón, Doctrina y Convenios, y la Perla de Gran Precio.', 'Articles of Faith 8'],
    authority: ['Living prophet', 'Profeta viviente', 'Priesthood authority was restored to Joseph Smith; a living prophet and twelve apostles lead the church today.', 'La autoridad del sacerdocio fue restaurada a José Smith; hoy dirigen la iglesia un profeta viviente y doce apóstoles.', 'Articles of Faith 5-6'],
    salvation: ['Atonement + ordinances', 'Expiación + ordenanzas', 'Through Christ\'s Atonement all are resurrected; exaltation requires faith, repentance, baptism, the gift of the Holy Ghost, temple covenants and enduring to the end.', 'Por la Expiación de Cristo todos resucitan; la exaltación requiere fe, arrepentimiento, bautismo, el don del Espíritu Santo, convenios del templo y perseverar hasta el fin.', 'Articles of Faith 3-4; 2 Nephi 25:23'],
    afterlife: ['Three degrees of glory', 'Tres grados de gloria', 'Almost all inherit a kingdom of glory (celestial, terrestrial, telestial); exaltation in the celestial kingdom with God.', 'Casi todos heredan un reino de gloria (celestial, terrestre, telestial); la exaltación, en el reino celestial con Dios.', 'Doctrine and Covenants 76'],
    practice: ['Temple and mission', 'Templo y misión', 'Sunday sacrament meeting, temple ordinances (including for the dead), the Word of Wisdom, missionary service.', 'Reunión sacramental dominical, ordenanzas del templo (también por los muertos), la Palabra de Sabiduría, el servicio misional.', 'Doctrine and Covenants 89; 128']
  },
  push: [
    { en: 'There is one God by nature, not exalted beings (Isaiah 43:10; 44:8).', es: 'Hay un solo Dios por naturaleza, no seres exaltados (Isaías 43:10; 44:8).', qs: ['lds-god-was-man'] },
    { en: 'A feeling cannot settle a historical claim.', es: 'Un sentimiento no puede zanjar una afirmación histórica.', qs: ['lds-burning-bosom'] },
    { en: 'Jesus promised the church would not fail (Matthew 16:18); no total apostasy.', es: 'Jesús prometió que la iglesia no caería (Mateo 16:18); no hubo apostasía total.', qs: ['lds-great-apostasy'] },
    { en: 'Book of Mormon peoples and places lack archaeological support.', es: 'Los pueblos y lugares del Libro de Mormón carecen de apoyo arqueológico.', qs: ['lds-archaeology'] }
  ] });

TR({ id: 'jw', parent: 'christianity', kind: 'church', sym: 'tower', origin: '1870s', g: 'jw',
  en: { name: "Jehovah's Witnesses", sum: 'Grew from Charles Taze Russell\'s Bible Student movement (1870s); led today by the Governing Body from Warwick, New York.' },
  es: { name: 'Testigos de Jehová', sum: 'Nacen del movimiento de Estudiantes de la Biblia de Charles Taze Russell (década de 1870); hoy los dirige el Cuerpo Gobernante desde Warwick, Nueva York.' },
  teach: {
    god: ['Jehovah alone', 'Solo Jehová', 'Jehovah is the only true God; the Trinity is rejected. The holy spirit is God\'s active force, not a person.', 'Jehová es el único Dios verdadero; se rechaza la Trinidad. El espíritu santo es la fuerza activa de Dios, no una persona.', 'What Can the Bible Teach Us? (2015)'],
    jesus: ['First creation', 'Primera creación', 'Jesus is God\'s Son, his first creation, identified with Michael the archangel; he died on a stake and was raised as a spirit.', 'Jesús es el Hijo de Dios, su primera creación, identificado con el arcángel Miguel; murió en un madero y resucitó como espíritu.', 'What Can the Bible Teach Us?, ch. 4'],
    scripture: ['Bible (NWT)', 'Biblia (TNM)', 'The Bible, read in the New World Translation.', 'La Biblia, leída en la Traducción del Nuevo Mundo.', 'New World Translation (2013)'],
    authority: ['Governing Body', 'Cuerpo Gobernante', 'The Governing Body is "the faithful and discreet slave" that gives spiritual food (Matthew 24:45).', 'El Cuerpo Gobernante es «el esclavo fiel y prudente» que da alimento espiritual (Mateo 24:45).', 'The Watchtower, 15 July 2013'],
    salvation: ['Faith and obedience', 'Fe y obediencia', 'Faith in Christ\'s ransom plus obedience and loyalty to Jehovah\'s organisation; 144,000 rule in heaven, a great crowd lives forever on a paradise earth.', 'Fe en el rescate de Cristo más obediencia y lealtad a la organización de Jehová; 144.000 gobiernan en el cielo y una gran muchedumbre vive para siempre en una tierra paradisíaca.', 'Revelation 7:4, 9; What Can the Bible Teach Us?'],
    afterlife: ['No immortal soul', 'Sin alma inmortal', 'The dead are unconscious; there is no hellfire. The wicked are destroyed for ever.', 'Los muertos están inconscientes; no hay fuego del infierno. Los malvados son destruidos para siempre.', 'Ecclesiastes 9:5; What Can the Bible Teach Us?'],
    practice: ['Preaching and neutrality', 'Predicación y neutralidad', 'House-to-house preaching, the annual Memorial, no blood transfusions, no birthdays or national holidays, political neutrality.', 'Predicación de casa en casa, la Conmemoración anual, rechazo de transfusiones, sin cumpleaños ni fiestas nacionales, neutralidad política.', 'jw.org, "Frequently asked questions"']
  },
  push: [
    { en: 'The New Testament calls Jesus God (John 1:1; 20:28; Titus 2:13).', es: 'El Nuevo Testamento llama Dios a Jesús (Juan 1:1; 20:28; Tito 2:13).', qs: ['jw-a-god', 'jesus-never-claimed-god', 'jw-michael'] },
    { en: 'The Spirit speaks, teaches and can be grieved: a person (Acts 13:2; Ephesians 4:30).', es: 'El Espíritu habla, enseña y puede ser entristecido: es persona (Hechos 13:2; Efesios 4:30).', qs: ['jw-holy-spirit-force'] },
    { en: 'No group of men stands between the believer and Christ.', es: 'Ningún grupo de hombres se interpone entre el creyente y Cristo.', qs: ['jw-governing-body'] }
  ] });

TR({ id: 'judaism', kind: 'religion', sym: 'star-david', origin: 'c. 1800 BC (Abraham)',
  en: { name: 'Judaism', sum: 'The faith of the people of Israel, living by the covenant at Sinai. Movements include Orthodox, Conservative and Reform.' },
  es: { name: 'Judaísmo', sum: 'La fe del pueblo de Israel, que vive según la alianza del Sinaí. Corrientes: ortodoxa, conservadora y reformista.' },
  teach: {
    god: ['One God', 'Un solo Dios', '"Hear, O Israel: the LORD our God, the LORD is one." God is one, without parts or partners.', '«Escucha, Israel: el SEÑOR nuestro Dios, el SEÑOR uno es». Dios es uno, sin partes ni socios.', 'Deuteronomy 6:4; Maimonides, 13 Principles 1-3'],
    jesus: ['Not the Messiah', 'No es el Mesías', 'Jesus did not fulfil the messianic promises (peace, a rebuilt Temple, the ingathering of Israel); he is not divine.', 'Jesús no cumplió las promesas mesiánicas (paz, Templo reconstruido, reunión de Israel); no es divino.', 'Maimonides, Mishneh Torah, Kings 11'],
    scripture: ['Tanakh + Oral Torah', 'Tanaj + Torá oral', 'The Hebrew Bible (Torah, Prophets, Writings), with the Oral Torah written in the Mishnah and Talmud.', 'La Biblia hebrea (Torá, Profetas, Escritos), con la Torá oral recogida en la Mishná y el Talmud.', 'Mishnah, Avot 1:1'],
    authority: ['Rabbis and halakha', 'Rabinos y halajá', 'Jewish law (halakha) as interpreted by rabbinic tradition; Reform Judaism treats it as non-binding.', 'La ley judía (halajá) según la interpreta la tradición rabínica; el judaísmo reformista no la considera vinculante.', 'Shulchan Aruch'],
    salvation: ['Covenant and repentance', 'Alianza y arrepentimiento', 'Life with God through the covenant, the commandments and repentance (teshuvah); the righteous of the nations have a share in the world to come.', 'Vida con Dios por la alianza, los mandamientos y el arrepentimiento (teshuvá); los justos de las naciones tienen parte en el mundo venidero.', 'Tosefta Sanhedrin 13:2; Maimonides, Repentance 3:5'],
    afterlife: ['World to come', 'Mundo venidero', 'Belief in the world to come and the resurrection of the dead; views on details vary widely.', 'Creencia en el mundo venidero y la resurrección de los muertos; las opiniones sobre los detalles varían mucho.', 'Maimonides, 13 Principles 13; Daniel 12:2'],
    practice: ['Shabbat and mitzvot', 'Shabat y mitsvot', 'Sabbath, kosher food, festivals (Passover, Yom Kippur), prayer and Torah study.', 'El sábado, la comida kosher, las fiestas (Pésaj, Yom Kipur), la oración y el estudio de la Torá.', 'Exodus 20:8; Leviticus 11']
  },
  push: [
    { en: 'Jesus fits the suffering servant and the timing of Daniel 9; the Messiah was to come before the Temple fell.', es: 'Jesús encaja con el siervo sufriente y con la cronología de Daniel 9: el Mesías debía venir antes de caer el Templo.', qs: [] },
    { en: 'The resurrection is the public evidence that Jesus is who he claimed to be.', es: 'La resurrección es la prueba pública de que Jesús es quien dijo ser.', qs: ['resurrection-impossible'] }
  ] });

TR({ id: 'islam', kind: 'religion', sym: 'crescent', origin: '610', g: 'islam',
  symNote: { en: 'Many Muslims do not accept the crescent as a symbol of Islam; it is used here only as a common marker.', es: 'Muchos musulmanes no aceptan la media luna como símbolo del islam; aquí solo se usa como marca habitual.' },
  en: { name: 'Islam', sum: 'Submission to God as revealed to Muhammad (d. 632). Two main branches: Sunni (about 85-90%) and Shia.' },
  es: { name: 'Islam', sum: 'Sumisión a Dios según la revelación a Mahoma (m. 632). Dos ramas principales: suníes (alrededor del 85-90 %) y chiíes.' },
  teach: {
    god: ['Tawhid', 'Tawhid', 'God (Allah) is absolutely one: he does not beget nor is he begotten, and nothing is comparable to him.', 'Dios (Alá) es absolutamente uno: no engendra ni es engendrado, y nada se le compara.', "Qur'an 112"],
    jesus: ['Prophet, not God', 'Profeta, no Dios', 'Isa is a great prophet and the Messiah, born of a virgin, a word from God; he is not God\'s son and was not crucified.', 'Isa es un gran profeta y el Mesías, nacido de una virgen, una palabra de Dios; no es hijo de Dios y no fue crucificado.', "Qur'an 4:157; 4:171; 5:116"],
    scripture: ["Qur'an", 'Corán', "The Qur'an is God's final revelation, given to Muhammad. The Torah and Gospel were earlier revelations. The Hadith record the Prophet's practice.", 'El Corán es la revelación final de Dios, dada a Mahoma. La Torá y el Evangelio fueron revelaciones anteriores. Los hadices recogen la práctica del Profeta.', "Qur'an 5:46-48"],
    authority: ["Qur'an and Sunnah", 'Corán y Sunna', "Qur'an and the Prophet's example, read by the scholars. Shia Muslims also follow the Imams of Muhammad's family.", 'El Corán y el ejemplo del Profeta, leídos por los ulemas. Los chiíes siguen además a los imanes de la familia de Mahoma.', "Qur'an 4:59"],
    salvation: ['Faith and deeds', 'Fe y obras', "Belief in God and righteous deeds, weighed on the Day of Judgment; God's mercy is decisive.", 'Creer en Dios y hacer obras justas, que se pesan el Día del Juicio; la misericordia de Dios es decisiva.', "Qur'an 7:8-9; 23:102-103"],
    afterlife: ['Judgment, paradise, hell', 'Juicio, paraíso, infierno', 'Resurrection and judgment; paradise (Jannah) or hell (Jahannam).', 'Resurrección y juicio; paraíso (Yanna) o infierno (Yahannam).', "Qur'an 99; 101"],
    practice: ['Five pillars', 'Cinco pilares', 'The confession of faith, five daily prayers, almsgiving, the Ramadan fast, pilgrimage to Mecca.', 'La profesión de fe, las cinco oraciones diarias, la limosna, el ayuno de Ramadán, la peregrinación a La Meca.', 'Sahih al-Bukhari 8']
  },
  push: [
    { en: "The Qur'an affirms the Torah and Gospel; we have manuscripts from before Muhammad that match ours.", es: 'El Corán reconoce la Torá y el Evangelio; tenemos manuscritos anteriores a Mahoma que coinciden con los nuestros.', qs: ['bible-corrupted'] },
    { en: 'The crucifixion is among the best-attested facts of ancient history.', es: 'La crucifixión es uno de los hechos mejor atestiguados de la historia antigua.', qs: ['not-crucified'] },
    { en: 'The Trinity is one being, three persons, not three gods.', es: 'La Trinidad es un ser y tres personas, no tres dioses.', qs: ['trinity-math', 'where-jesus-said-god'] },
    { en: 'Assurance: no scale of deeds can settle our debt; grace can.', es: 'Seguridad: ninguna balanza de obras salda nuestra deuda; la gracia sí.', qs: ['good-person-heaven'] }
  ] });

TR({ id: 'hinduism', kind: 'religion', sym: 'om', origin: 'c. 1500 BC (Vedas)',
  en: { name: 'Hinduism', sum: 'A family of traditions from the Indian subcontinent (Sanatana Dharma). Very diverse: Vaishnava, Shaiva, Shakta, Advaita and others.' },
  es: { name: 'Hinduismo', sum: 'Familia de tradiciones del subcontinente indio (Sanatana Dharma). Muy diversa: vaisnavas, shivaístas, shaktas, advaita y otras.' },
  teach: {
    god: ['Brahman, many forms', 'Brahman, muchas formas', 'Ultimate reality is Brahman; the many gods are its forms or servants. Some schools are non-dual (Advaita), others devotional to a personal God (Vishnu, Shiva).', 'La realidad última es Brahman; los muchos dioses son sus formas o servidores. Unas escuelas son no dualistas (Advaita), otras devotas de un Dios personal (Visnú, Shiva).', 'Chandogya Upanishad 6.8.7; Bhagavad Gita 10'],
    jesus: ['A holy teacher', 'Un maestro santo', 'No official view; many Hindus honour Jesus as a holy man or one divine manifestation among others.', 'No hay una postura oficial; muchos hindúes honran a Jesús como hombre santo o como una manifestación divina entre otras.', 'Swami Vivekananda, "Christ the Messenger" (1900)'],
    scripture: ['Vedas and Gita', 'Vedas y Gita', 'The Vedas and Upanishads (shruti, "heard"); the epics and the Bhagavad Gita (smriti, "remembered").', 'Los Vedas y Upanishads (shruti, «lo oído»); las epopeyas y la Bhagavad Gita (smriti, «lo recordado»).', 'Bhagavad Gita'],
    authority: ['Gurus and lineages', 'Gurús y linajes', 'Teachers within lineages (sampradayas); no single central authority.', 'Maestros dentro de linajes (sampradayas); sin una autoridad central.', ''],
    salvation: ['Moksha', 'Moksha', 'Liberation from the cycle of rebirth by knowledge, devotion or selfless action.', 'Liberación del ciclo de renacimientos por el conocimiento, la devoción o la acción desinteresada.', 'Bhagavad Gita 2-12'],
    afterlife: ['Reincarnation', 'Reencarnación', 'The self (atman) is reborn according to its karma until liberation.', 'El ser (atman) renace según su karma hasta la liberación.', 'Bhagavad Gita 2:22'],
    practice: ['Puja and dharma', 'Puja y dharma', 'Worship at home and temple, festivals (Diwali, Holi), pilgrimage, duties according to one\'s stage of life.', 'Culto en casa y en el templo, fiestas (Diwali, Holi), peregrinación, deberes según la etapa de la vida.', '']
  },
  push: [
    { en: 'Karma has no forgiveness; grace does.', es: 'El karma no perdona; la gracia sí.', qs: ['reincarnation', 'grace-unfair'] },
    { en: 'Not all paths can be true when they contradict each other on God and salvation.', es: 'No todos los caminos pueden ser verdad si se contradicen sobre Dios y la salvación.', qs: ['all-religions-same', 'only-way-arrogant'] }
  ] });

TR({ id: 'buddhism', kind: 'religion', sym: 'wheel', origin: 'c. 5th century BC',
  en: { name: 'Buddhism', sum: 'The path taught by Siddhartha Gautama, the Buddha. Main schools: Theravada, Mahayana (including Zen) and Vajrayana.' },
  es: { name: 'Budismo', sum: 'El camino que enseñó Siddhartha Gautama, el Buda. Escuelas principales: theravada, mahayana (con el zen) y vajrayana.' },
  teach: {
    god: ['No creator God', 'Sin Dios creador', 'No creator God is needed; gods may exist but are impermanent beings within the cycle.', 'No hace falta un Dios creador; puede haber dioses, pero son seres impermanentes dentro del ciclo.', 'Brahmajala Sutta (DN 1)'],
    jesus: ['A wise teacher', 'Un maestro sabio', 'No official view; some Buddhists see Jesus as an enlightened or compassionate teacher.', 'No hay postura oficial; algunos budistas ven a Jesús como un maestro iluminado o compasivo.', ''],
    scripture: ['Pali Canon, sutras', 'Canon pali, sutras', 'The Pali Canon (Theravada); Mahayana adds sutras such as the Lotus and Heart sutras.', 'El canon pali (theravada); el mahayana añade sutras como el del Loto o el del Corazón.', 'Tipitaka'],
    authority: ['Dharma and sangha', 'Dharma y sangha', 'The Buddha\'s teaching (dharma) and the community (sangha); one tests it by practice.', 'La enseñanza del Buda (dharma) y la comunidad (sangha); se comprueba con la práctica.', 'Kalama Sutta (AN 3.65)'],
    salvation: ['Nirvana', 'Nirvana', 'Suffering comes from craving; it ends by following the Noble Eightfold Path to nirvana.', 'El sufrimiento nace del deseo; termina siguiendo el Noble Óctuple Sendero hasta el nirvana.', 'Dhammacakkappavattana Sutta (SN 56.11)'],
    afterlife: ['Rebirth, no self', 'Renacimiento, sin yo', 'Rebirth driven by karma, without a permanent self (anatta), until nirvana.', 'Renacimiento impulsado por el karma, sin un yo permanente (anatta), hasta el nirvana.', 'Anattalakkhana Sutta (SN 22.59)'],
    practice: ['Meditation and precepts', 'Meditación y preceptos', 'Refuge in the Buddha, dharma and sangha; five precepts; meditation.', 'Refugio en el Buda, el dharma y la sangha; cinco preceptos; meditación.', '']
  },
  push: [
    { en: 'If there is no self, who is liberated, and who is responsible?', es: 'Si no hay un yo, ¿quién se libera y quién es responsable?', qs: ['reincarnation'] },
    { en: 'Something cannot come from nothing: the universe points to a cause.', es: 'Algo no puede salir de la nada: el universo apunta a una causa.', qs: ['who-made-god', 'universe-from-nothing'] }
  ] });

TR({ id: 'secular', kind: 'worldview', sym: 'atom', origin: '18th century (modern form)',
  en: { name: 'Secular humanism and atheism', sum: 'Life without God or religion, guided by reason, science and human values. In Spain, the largest group after Catholics.' },
  es: { name: 'Humanismo secular y ateísmo', sum: 'La vida sin Dios ni religión, guiada por la razón, la ciencia y los valores humanos. En España, el mayor grupo tras los católicos.' },
  teach: {
    god: ['No God', 'Sin Dios', 'There is no good evidence for God; nature is all there is (or all we can know).', 'No hay buenas pruebas de Dios; la naturaleza es todo lo que hay (o todo lo que podemos conocer).', 'Humanist Manifesto III (2003)'],
    jesus: ['A man, if historical', 'Un hombre, si existió', 'Most scholars accept a historical Jesus as a Jewish teacher; a minority doubt he existed.', 'La mayoría de los historiadores acepta un Jesús histórico como maestro judío; una minoría duda que existiera.', 'Bart Ehrman, Did Jesus Exist? (2012)'],
    scripture: ['None', 'Ninguna', 'No sacred text; knowledge comes from reason and the sciences.', 'Ningún texto sagrado; el conocimiento viene de la razón y las ciencias.', 'Humanist Manifesto III'],
    authority: ['Reason and evidence', 'Razón y evidencia', 'Reason, evidence and conscience.', 'La razón, la evidencia y la conciencia.', 'Humanist Manifesto III'],
    salvation: ['Human flourishing', 'Florecimiento humano', 'No salvation is needed; the aim is a good life and a better world.', 'No hace falta salvación; el objetivo es una buena vida y un mundo mejor.', 'Humanist Manifesto III'],
    afterlife: ['None', 'Ninguna', 'Death is the end of the person.', 'La muerte es el final de la persona.', ''],
    practice: ['Ethics without religion', 'Ética sin religión', 'Moral life, science, art and community without worship.', 'Vida moral, ciencia, arte y comunidad sin culto.', '']
  },
  push: [
    { en: 'Where do objective good, reason and human rights come from in a purely natural world?', es: '¿De dónde vienen el bien objetivo, la razón y los derechos humanos en un mundo puramente natural?', qs: ['good-without-god', 'morality-evolution', 'just-animals'] },
    { en: 'Lack of belief is still a claim about the world once it is defended.', es: 'La falta de creencia sigue siendo una afirmación sobre el mundo cuando se defiende.', qs: ['atheism-lack-belief', 'science-only'] },
    { en: 'Meaning you invent is not meaning you discover.', es: 'El sentido que inventas no es un sentido que descubras.', qs: ['meaning-you-give'] }
  ] });

/* ---------- Wave 2: denominations and more religions. Children state only what differs from their parent. ---------- */
TR({ id: 'jewish-orthodox', parent: 'judaism', kind: 'branch', sym: 'menorah', origin: '19th century (as a named movement)',
  en: { name: 'Orthodox Judaism', sum: 'Holds that the written and oral Torah were given by God at Sinai and that halakha is binding and unchanging. Includes Modern Orthodox and Haredi Jews. Most synagogues in Spain are Orthodox, largely Sephardi.' },
  es: { name: 'Judaísmo ortodoxo', sum: 'Sostiene que la Torá escrita y la oral fueron dadas por Dios en el Sinaí y que la halajá es vinculante e inmutable. Incluye a ortodoxos modernos y jaredíes. La mayoría de las sinagogas de España son ortodoxas, en gran parte sefardíes.' },
  teach: {
    scripture: ['Torah from heaven', 'Torá del cielo', 'The whole Torah, written and oral, was given by God to Moses and will not be changed.', 'Toda la Torá, escrita y oral, fue dada por Dios a Moisés y no será cambiada.', 'Maimonides, 13 Principles 8-9'],
    authority: ['Binding halakha', 'Halajá vinculante', 'Jewish law is binding, decided by recognised rabbinic authorities on the basis of the Talmud and the codes.', 'La ley judía es vinculante y la deciden autoridades rabínicas reconocidas a partir del Talmud y de los códigos.', 'Shulchan Aruch'],
    practice: ['Full observance', 'Observancia plena', 'Strict Shabbat and kashrut, daily prayer, separate seating in the synagogue; rabbis are men.', 'Shabat y kashrut estrictos, oración diaria, asientos separados en la sinagoga; los rabinos son hombres.', '']
  },
  push: [] });

TR({ id: 'jewish-conservative', parent: 'judaism', kind: 'branch', sym: 'scroll', origin: '19th century (Germany)',
  en: { name: 'Conservative (Masorti) Judaism', sum: 'Holds that halakha is binding but has always developed through history. Known as Masorti outside North America.' },
  es: { name: 'Judaísmo conservador (masortí)', sum: 'Sostiene que la halajá es vinculante, pero que siempre se ha desarrollado a lo largo de la historia. Fuera de Norteamérica se llama masortí.' },
  teach: {
    scripture: ['Revelation in history', 'Revelación en la historia', 'The Torah records an encounter with God; members hold a range of views on how divine and human authorship combine.', 'La Torá recoge un encuentro con Dios; sus miembros tienen distintas opiniones sobre cómo se combinan autoría divina y humana.', 'Emet Ve-Emunah (1988)'],
    authority: ['Halakha that develops', 'Halajá que se desarrolla', 'Jewish law is binding; its rabbis interpret it for new circumstances through a law committee.', 'La ley judía es vinculante; sus rabinos la interpretan ante circunstancias nuevas mediante un comité jurídico.', 'Emet Ve-Emunah (1988); Rabbinical Assembly, Committee on Jewish Law and Standards'],
    practice: ['Observant, mostly egalitarian', 'Observante, mayoritariamente igualitario', 'Shabbat, kashrut and Hebrew liturgy; most congregations are egalitarian and ordain women as rabbis.', 'Shabat, kashrut y liturgia en hebreo; la mayoría de las congregaciones son igualitarias y ordenan rabinas.', '']
  },
  push: [] });

TR({ id: 'jewish-reform', parent: 'judaism', kind: 'branch', sym: 'candles', origin: '1818 (Hamburg)',
  en: { name: 'Reform Judaism', sum: 'Began in early nineteenth-century Germany. Treats tradition as a guide rather than binding law. The largest movement in the United States.' },
  es: { name: 'Judaísmo reformista', sum: 'Nació en Alemania a comienzos del siglo XIX. Trata la tradición como guía, no como ley vinculante. Es la corriente más numerosa en Estados Unidos.' },
  teach: {
    scripture: ['Progressive revelation', 'Revelación progresiva', 'The Torah is a human response to God, written over time; revelation continues.', 'La Torá es una respuesta humana a Dios, escrita a lo largo del tiempo; la revelación continúa.', 'Statement of Principles for Reform Judaism (1999)'],
    authority: ['Informed choice', 'Elección informada', 'Each Jew chooses which commandments to observe, informed by study of the tradition; its moral laws bind, its ceremonies need not.', 'Cada judío elige qué mandamientos observa, tras estudiar la tradición; sus leyes morales obligan, sus ceremonias no necesariamente.', 'Pittsburgh Platform (1885); Statement of Principles (1999)'],
    afterlife: ['The soul is immortal', 'El alma es inmortal', 'The classic platform affirmed the immortality of the soul and rejected bodily resurrection; many today keep both open.', 'La plataforma clásica afirmó la inmortalidad del alma y rechazó la resurrección corporal; hoy muchos dejan abiertas ambas.', 'Pittsburgh Platform (1885)'],
    practice: ['Egalitarian worship', 'Culto igualitario', 'Worship in Hebrew and the local language, men and women together; women and men ordained as rabbis.', 'Culto en hebreo y en la lengua local, hombres y mujeres juntos; se ordenan rabinos y rabinas.', '']
  },
  push: [] });

TR({ id: 'lutheran', parent: 'protestant', kind: 'church', sym: 'rose', origin: '1517',
  en: { name: 'Lutheran churches', sum: 'Churches that follow Martin Luther\'s Reformation and the Book of Concord. Strong in Germany and Scandinavia.' },
  es: { name: 'Iglesias luteranas', sum: 'Iglesias que siguen la Reforma de Martín Lutero y el Libro de Concordia. Fuertes en Alemania y Escandinavia.' },
  teach: {
    authority: ['Scripture + Book of Concord', 'Escritura + Libro de Concordia', 'Scripture is the only rule; the Lutheran confessions (Book of Concord, 1580) are accepted as its faithful exposition.', 'La Escritura es la única regla; las confesiones luteranas (Libro de Concordia, 1580) se aceptan como su fiel exposición.', 'Book of Concord (1580)'],
    practice: ['Real presence', 'Presencia real', 'Christ\'s body and blood are truly present "in, with and under" the bread and wine; infant baptism is a means of grace.', 'El cuerpo y la sangre de Cristo están verdaderamente presentes «en, con y bajo» el pan y el vino; el bautismo de niños es medio de gracia.', 'Augsburg Confession IX-X; Small Catechism']
  },
  push: [] });

TR({ id: 'reformed', parent: 'protestant', kind: 'church', sym: 'bush', origin: '1520s (Zurich, Geneva)',
  en: { name: 'Reformed and Presbyterian churches', sum: 'Churches shaped by Zwingli, Calvin and Knox; governed by elders. Includes Presbyterians and many Reformed Baptists in doctrine.' },
  es: { name: 'Iglesias reformadas y presbiterianas', sum: 'Iglesias marcadas por Zuinglio, Calvino y Knox; gobernadas por ancianos. Incluye a los presbiterianos y, en doctrina, a muchos bautistas reformados.' },
  teach: {
    salvation: ['Sovereign grace', 'Gracia soberana', 'By grace through faith alone; God freely chose his people in Christ before creation, and those he saves he keeps.', 'Por gracia, solo por medio de la fe; Dios eligió libremente a su pueblo en Cristo antes de la creación, y a quienes salva los guarda.', 'Canons of Dort; Westminster Confession III, XVII'],
    authority: ['Elders and presbyteries', 'Ancianos y presbiterios', 'Scripture alone, taught through elders, presbyteries and confessions (Westminster, Heidelberg, Belgic).', 'Solo la Escritura, enseñada por ancianos, presbiterios y confesiones (Westminster, Heidelberg, Belga).', 'Westminster Confession XXXI'],
    practice: ['Spiritual presence', 'Presencia espiritual', 'Christ is spiritually present in the Supper to faith; infants of believers are baptised as a covenant sign.', 'Cristo está espiritualmente presente en la Cena para la fe; los hijos de creyentes se bautizan como señal del pacto.', 'Westminster Confession XXVIII-XXIX']
  },
  push: [] });

TR({ id: 'anglican', parent: 'protestant', kind: 'church', sym: 'mitre', origin: '1534',
  en: { name: 'Anglican churches', sum: 'The Church of England and the churches in communion with it. In Spain, the Iglesia Española Reformada Episcopal.' },
  es: { name: 'Iglesias anglicanas', sum: 'La Iglesia de Inglaterra y las iglesias en comunión con ella. En España, la Iglesia Española Reformada Episcopal.' },
  teach: {
    authority: ['Scripture, creeds, bishops', 'Escritura, credos, obispos', 'Scripture contains all things necessary to salvation; the creeds are received, and the church is led by bishops.', 'La Escritura contiene todo lo necesario para la salvación; se reciben los credos y la iglesia la dirigen obispos.', 'Thirty-Nine Articles VI, VIII (1571)'],
    practice: ['Common prayer', 'Oración común', 'Liturgical worship from the Book of Common Prayer; two sacraments, baptism and the Lord\'s Supper.', 'Culto litúrgico según el Libro de Oración Común; dos sacramentos, el bautismo y la Cena del Señor.', 'Thirty-Nine Articles XXV; Book of Common Prayer (1662)']
  },
  push: [] });

TR({ id: 'baptist', parent: 'protestant', kind: 'church', sym: 'water', origin: '1609',
  en: { name: 'Baptist churches', sum: 'Churches that baptise believers only and govern themselves congregationally.' },
  es: { name: 'Iglesias bautistas', sum: 'Iglesias que solo bautizan a creyentes y se gobiernan de forma congregacional.' },
  teach: {
    authority: ['Local church', 'Iglesia local', 'Scripture alone; each congregation governs itself under Christ. Strong defenders of religious liberty.', 'Solo la Escritura; cada congregación se gobierna bajo Cristo. Firmes defensores de la libertad religiosa.', 'Second London Confession (1689) XXVI'],
    practice: ['Believer\'s baptism', 'Bautismo de creyentes', 'Baptism by immersion of those who profess faith; the Lord\'s Supper as a memorial ordinance.', 'Bautismo por inmersión de quienes profesan fe; la Cena del Señor como ordenanza conmemorativa.', 'Second London Confession (1689) XXIX-XXX']
  },
  push: [] });

TR({ id: 'pentecostal', parent: 'protestant', kind: 'church', sym: 'dove', origin: '1906 (Azusa Street)',
  en: { name: 'Pentecostal churches', sum: 'The fastest-growing Christian family worldwide. In Spain, the Iglesia Evangélica Filadelfia, strong among the Roma, is Pentecostal.' },
  es: { name: 'Iglesias pentecostales', sum: 'La familia cristiana que más crece en el mundo. En España, la Iglesia Evangélica Filadelfia, muy presente entre el pueblo gitano, es pentecostal.' },
  teach: {
    salvation: ['Grace through faith', 'Gracia por medio de la fe', 'Saved by grace through faith; believers should also seek the baptism in the Holy Spirit, a distinct empowering experience.', 'Salvos por gracia mediante la fe; el creyente debe buscar además el bautismo en el Espíritu Santo, una experiencia distinta de poder.', 'Assemblies of God, Statement of Fundamental Truths 5, 7'],
    practice: ['Gifts of the Spirit', 'Dones del Espíritu', 'Lively worship, prayer for healing; speaking in tongues as the initial sign of Spirit baptism (classic Pentecostals).', 'Culto vivo, oración por sanidad; hablar en lenguas como señal inicial del bautismo en el Espíritu (pentecostales clásicos).', 'Acts 2:4; Statement of Fundamental Truths 8']
  },
  push: [] });

TR({ id: 'sunni', parent: 'islam', kind: 'branch', sym: 'crescent', origin: '632',
  en: { name: 'Sunni Islam', sum: 'The majority of Muslims: "people of the Sunnah and the community", who accept the first four caliphs.' },
  es: { name: 'Islam suní', sum: 'La mayoría de los musulmanes: «gente de la Sunna y de la comunidad», que aceptan a los cuatro primeros califas.' },
  teach: {
    authority: ['Sunnah and consensus', 'Sunna y consenso', 'Qur\'an, the Prophet\'s Sunnah, the consensus of scholars and analogy, worked out in four schools of law (Hanafi, Maliki, Shafi\'i, Hanbali).', 'Corán, Sunna del Profeta, consenso de los ulemas y analogía, desarrollados en cuatro escuelas jurídicas (hanafí, malikí, shafií, hanbalí).', "al-Shafi'i, al-Risala"]
  },
  push: [] });

TR({ id: 'shia', parent: 'islam', kind: 'branch', sym: 'crescent', origin: '632 (succession dispute)',
  en: { name: 'Shia Islam', sum: 'About a tenth of Muslims, mainly in Iran, Iraq and Lebanon: the "party of Ali". Most are Twelvers.' },
  es: { name: 'Islam chií', sum: 'Alrededor de una décima parte de los musulmanes, sobre todo en Irán, Irak y Líbano: el «partido de Alí». La mayoría son duodecimanos.' },
  teach: {
    authority: ['The Imams', 'Los imanes', 'Authority passed to Ali and his descendants, the Imams; the twelfth is hidden and will return as the Mahdi. Senior scholars guide in his absence.', 'La autoridad pasó a Alí y a sus descendientes, los imanes; el duodécimo está oculto y volverá como el Mahdi. En su ausencia guían los grandes ulemas.', 'Twelver Shia creed'],
    practice: ['Ashura', 'Ashura', 'The five pillars, plus mourning the martyrdom of Husayn at Karbala (680) on Ashura.', 'Los cinco pilares y, además, el duelo por el martirio de Husayn en Kerbala (680) el día de Ashura.', '']
  },
  push: [] });

TR({ id: 'sikhism', kind: 'religion', sym: 'khanda', origin: '1469 (Guru Nanak)',
  en: { name: 'Sikhism', sum: 'Founded by Guru Nanak in the Punjab and shaped by nine Gurus after him. About 25 million followers.' },
  es: { name: 'Sijismo', sum: 'Fundado por el gurú Nanak en el Punyab y formado por nueve gurús después de él. Unos 25 millones de fieles.' },
  teach: {
    god: ['One God', 'Un solo Dios', 'Ik Onkar: there is one God, the true Name, creator, without fear or hatred, timeless, beyond birth.', 'Ik Onkar: hay un solo Dios, el verdadero Nombre, creador, sin miedo ni odio, eterno, más allá del nacimiento.', 'Guru Granth Sahib, Mul Mantar'],
    jesus: ['A holy man', 'Un hombre santo', 'No official view; Jesus is respected as a holy man.', 'No hay una postura oficial; se respeta a Jesús como hombre santo.', ''],
    scripture: ['Guru Granth Sahib', 'Gurú Granth Sahib', 'The Guru Granth Sahib is the eternal, living Guru.', 'El Gurú Granth Sahib es el gurú eterno y vivo.', 'Guru Granth Sahib'],
    authority: ['Scripture and community', 'Escritura y comunidad', 'The Guru Granth Sahib and the Khalsa community (Panth).', 'El Gurú Granth Sahib y la comunidad Khalsa (Panth).', ''],
    salvation: ['Union with God', 'Unión con Dios', 'Liberation from rebirth by God\'s grace, remembering the Name and living truthfully.', 'Liberación del renacimiento por la gracia de Dios, recordando el Nombre y viviendo con verdad.', 'Guru Granth Sahib'],
    afterlife: ['Rebirth until union', 'Renacer hasta la unión', 'The soul is reborn according to its deeds until it merges with God.', 'El alma renace según sus actos hasta fundirse con Dios.', ''],
    practice: ['Gurdwara and langar', 'Gurdwara y langar', 'Worship at the gurdwara, the free communal kitchen (langar), service; initiated Sikhs keep the five Ks.', 'Culto en el gurdwara, la cocina comunitaria gratuita (langar), el servicio; los iniciados llevan las cinco K.', '']
  },
  push: [
    { en: 'If God is one and personal, grace is a gift, not earned by cycles of lives.', es: 'Si Dios es uno y personal, la gracia es un regalo, no algo que se gana a lo largo de vidas.', qs: ['reincarnation', 'grace-unfair'] },
    { en: 'Jesus claimed more than a holy man would.', es: 'Jesús afirmó más de lo que afirmaría un hombre santo.', qs: ['jesus-never-claimed-god', 'all-religions-same'] }
  ] });

TR({ id: 'bahai', kind: 'religion', sym: 'star-nine', origin: '1863 (Bahá\'u\'lláh)',
  en: { name: "Bahá'í Faith", sum: "Founded by Bahá'u'lláh in nineteenth-century Persia. Teaches the unity of God, of religion and of humanity." },
  es: { name: "Fe bahá'í", sum: "Fundada por Bahá'u'lláh en la Persia del siglo XIX. Enseña la unidad de Dios, de la religión y de la humanidad." },
  teach: {
    god: ['One unknowable God', 'Un Dios incognoscible', 'One God, unknowable in essence, made known through his Manifestations.', 'Un solo Dios, incognoscible en su esencia, que se da a conocer por medio de sus Manifestaciones.', "Bahá'u'lláh, Kitáb-i-Íqán"],
    jesus: ['A Manifestation', 'Una Manifestación', 'Jesus is one Manifestation of God, with Moses, Muhammad, the Báb and Bahá\'u\'lláh, the latest.', 'Jesús es una Manifestación de Dios, junto a Moisés, Mahoma, el Báb y Bahá\'u\'lláh, la más reciente.', "Bahá'u'lláh, Kitáb-i-Íqán"],
    scripture: ["Bahá'í writings", "Escritos bahá'ís", "The writings of the Báb, Bahá'u'lláh and 'Abdu'l-Bahá, including the Kitáb-i-Aqdas.", "Los escritos del Báb, Bahá'u'lláh y 'Abdu'l-Bahá, entre ellos el Kitáb-i-Aqdas.", "Kitáb-i-Aqdas"],
    authority: ['Universal House of Justice', 'Casa Universal de Justicia', "An elected Universal House of Justice in Haifa; no clergy.", 'Una Casa Universal de Justicia elegida, con sede en Haifa; sin clero.', 'Kitáb-i-Aqdas'],
    salvation: ['Spiritual growth', 'Crecimiento espiritual', 'Recognising the Manifestation for this age and following his laws; the soul grows toward God.', 'Reconocer a la Manifestación de esta época y seguir sus leyes; el alma crece hacia Dios.', 'Kitáb-i-Aqdas'],
    afterlife: ['Progress in worlds of God', 'Progreso en los mundos de Dios', 'The soul continues to progress after death; heaven and hell are nearness to or distance from God.', 'El alma sigue progresando tras la muerte; cielo e infierno son cercanía o lejanía de Dios.', ''],
    practice: ['Prayer, fast, unity', 'Oración, ayuno, unidad', 'Daily obligatory prayer, a nineteen-day fast, service, and the unity of humankind.', 'Oración obligatoria diaria, un ayuno de diecinueve días, servicio y la unidad de la humanidad.', 'Kitáb-i-Aqdas']
  },
  push: [
    { en: 'Religions that contradict each other on who Jesus is cannot all be revelations of one God.', es: 'Religiones que se contradicen sobre quién es Jesús no pueden ser todas revelación del mismo Dios.', qs: ['all-religions-same', 'only-way-arrogant'] },
    { en: 'The resurrection is presented as a historical fact, not a symbol.', es: 'La resurrección se presenta como hecho histórico, no como símbolo.', qs: ['resurrection-impossible'] }
  ] });

TR({ id: 'adventist', parent: 'christianity', kind: 'church', sym: 'bush', origin: '1863',
  en: { name: 'Seventh-day Adventists', sum: 'A Protestant church shaped by the expectation of Christ\'s soon return, the seventh-day Sabbath, health teaching and the writings of Ellen G. White.' },
  es: { name: 'Iglesia Adventista del Séptimo Día', sum: 'Iglesia protestante marcada por la espera del pronto regreso de Cristo, el sábado como día de reposo, la enseñanza sobre la salud y los escritos de Elena G. de White.' },
  teach: {
    god: ['Trinity', 'Trinidad', 'One God in three persons: Father, Son and Holy Spirit.', 'Un solo Dios en tres personas: Padre, Hijo y Espíritu Santo.', 'Adventist Fundamental Beliefs, #2'],
    jesus: ['God incarnate', 'Dios encarnado', 'Fully God and fully man; His death, resurrection and High-Priestly ministry in the heavenly sanctuary are central.', 'Plenamente Dios y plenamente hombre; su muerte, su resurrección y su ministerio como Sumo Sacerdote en el santuario celestial son centrales.', 'Adventist Fundamental Beliefs, #4, #24'],
    scripture: ['Bible + Ellen G. White', 'Biblia + Elena G. de White', 'The Bible is the only creed. Ellen G. White received the gift of prophecy; her writings are a lesser light that points to the greater light of Scripture.', 'La Biblia es el único credo. Elena G. de White recibió el don de profecía; sus escritos son una luz menor que señala a la luz mayor de la Escritura.', 'Adventist Fundamental Beliefs, #1, #18'],
    authority: ['General Conference', 'Asociación General', 'A worldwide representative body; local conferences and the General Conference guide the church.', 'Un cuerpo representativo mundial; las asociaciones locales y la Asociación General guían a la iglesia.', 'Adventist Fundamental Beliefs, #14'],
    salvation: ['Grace + investigative judgment', 'Gracia + juicio investigador', 'Saved by grace through faith. Since 1844 Christ has been examining the books in the heavenly sanctuary, vindicating His people before His return.', 'Salvos por gracia mediante la fe. Desde 1844 Cristo examina los libros en el santuario celestial, vindicando a su pueblo antes de su regreso.', 'Adventist Fundamental Beliefs, #10, #24'],
    afterlife: ['Soul sleep, no eternal torment', 'Sueño del alma, sin tormento eterno', 'The dead sleep unconscious until the resurrection; the wicked are finally destroyed, not tormented forever.', 'Los muertos duermen inconscientes hasta la resurrección; los impíos son finalmente destruidos, no atormentados para siempre.', 'Adventist Fundamental Beliefs, #26, #27'],
    practice: ['Seventh-day Sabbath', 'Sábado, el séptimo día', 'The Sabbath (Saturday) is God\'s perpetual sign of creation and redemption; a health message of temperance and clean living accompanies it.', 'El sábado es la señal perpetua de la creación y la redención; lo acompaña un mensaje de salud de templanza y vida limpia.', 'Adventist Fundamental Beliefs, #20, #22']
  },
  push: [
    { en: 'The New Testament does not bind gentile believers to the seventh-day Sabbath: "let no one judge you" over sabbaths (Col 2:16-17).', es: 'El Nuevo Testamento no ata a los creyentes gentiles al sábado: «nadie os juzgue» por los sábados (Col 2:16-17).', qs: ['why-not-torah'] },
    { en: 'Christ\'s work was finished at the cross; Hebrews pictures Him seated, not engaged in a judgment begun in 1844 (Heb 10:12-14).', es: 'La obra de Cristo quedó consumada en la cruz; Hebreos lo presenta sentado, no inmerso en un juicio iniciado en 1844 (Heb 10:12-14).', qs: ['assurance'] },
    { en: 'Scripture pictures the dead with Christ now, not sleeping (2 Cor 5:8; Phil 1:23).', es: 'La Escritura presenta a los muertos con Cristo ya, no dormidos (2 Cor 5:8; Flp 1:23).', qs: [] },
    { en: 'Prophets are tested by Scripture, and no writer can stand above it (1 Thess 5:20-21).', es: 'A los profetas se les examina por la Escritura, y ningún escritor puede estar por encima de ella (1 Ts 5:20-21).', qs: ['sola-scriptura'] }
  ] });

TR({ id: 'messianic', parent: 'christianity', kind: 'church', sym: 'menorah', origin: 'c. 1970',
  en: { name: 'Messianic Judaism', sum: 'Jewish believers in Yeshua (Jesus) who keep a Jewish way of life: Shabbat, kosher and the feasts, while confessing Yeshua as the Messiah of Israel.' },
  es: { name: 'Judaísmo mesiánico', sum: 'Creyentes judíos en Yeshúa (Jesús) que mantienen un modo de vida judío —shabat, kosher y las fiestas— confesando a Yeshúa como el Mesías de Israel.' },
  symNote: { en: 'Most Jewish bodies do not recognise Messianic Judaism as Judaism, holding that faith in Jesus is incompatible with it.', es: 'La mayoría de las instituciones judías no reconocen el judaísmo mesiánico como judaísmo, pues consideran la fe en Jesús incompatible con él.' },
  teach: {
    god: ['Trinity', 'Trinidad', 'One God in three persons, confessed through Jewish vocabulary and worship.', 'Un solo Dios en tres personas, confesado con vocabulario y culto judíos.', 'UMJC Statement of Faith'],
    jesus: ['Messiah Yeshua', 'Mesías Yeshúa', 'Yeshua (Jesus) is the Messiah of Israel and God incarnate, fully God and fully man.', 'Yeshúa (Jesús) es el Mesías de Israel y Dios encarnado, plenamente Dios y plenamente hombre.', 'UMJC Statement of Faith'],
    scripture: ['Tanakh + New Testament', 'Tanaj + Nuevo Testamento', 'The Hebrew Scriptures and the New Testament together, treasuring Jewish readings and translations.', 'La Escritura hebrea y el Nuevo Testamento juntos, valorando las lecturas y traducciones judías.', 'UMJC Statement of Faith'],
    authority: ['Congregations and rabbis', 'Congregaciones y rabinos', 'Local congregations and their rabbis guide community life; the movement has no single central body.', 'Las congregaciones locales y sus rabinos guían la vida comunitaria; el movimiento no tiene un único cuerpo central.', 'UMJC Statement of Faith'],
    salvation: ['Grace through Yeshua', 'Gracia por Yeshúa', 'Salvation is by grace through faith in Yeshua, for Jews and gentiles alike; Torah observance expresses Jewish life, not salvation.', 'La salvación es por gracia mediante la fe en Yeshúa, tanto para judíos como para gentiles; la observancia de la Torá expresa la vida judía, no la salvación.', 'UMJC Statement of Faith'],
    afterlife: ['Resurrection', 'Resurrección', 'Bodily resurrection and life in the world to come, in continuity with Jewish hope.', 'Resurrección del cuerpo y vida en el mundo venidero, en continuidad con la esperanza judía.', 'UMJC Statement of Faith'],
    practice: ['Torah as identity', 'La Torá como identidad', 'Shabbat, kosher and the feasts are kept as the God-given shape of Jewish life; Yeshua\'s coming reframes them for Jewish believers but does not cancel them.', 'El shabat, lo kosher y las fiestas se guardan como forma de vida judía dada por Dios; la venida de Yeshúa la reencuadra para los creyentes judíos pero no la cancela.', 'UMJC Statement of Faith']
  },
  push: [
    { en: 'Gentile believers are not bound by Torah; Acts 15 and Galatians settled that before "Messianic" was a movement.', es: 'Los creyentes gentiles no están atados a la Torá; Hechos 15 y Gálatas lo resolvieron antes de que «mesiánico» fuera un movimiento.', qs: ['why-not-torah'] },
    { en: 'Keeping kosher and the feasts can be honoured as culture, but requiring them of gentiles contradicts Galatians 2:14.', es: 'Lo kosher y las fiestas pueden honrarse como cultura, pero exigirlas a los gentiles contradice Gálatas 2:14.', qs: ['why-not-torah'] }
  ] });

/* Glossary of original-language terms. Links out only (no bundled texts).
 * lang: grc (Greek), hbo (Hebrew), ar (Arabic), la (Latin), pi (Pali), sa (Sanskrit).
 * strong: 'G3056' / 'H2617' → Blue Letter Bible lexicon (numbers checked against the lexicon's own page titles).
 * refs: where the term appears or is defined. qs/trads: cross-links. */
QA.glossary = [];
function GL(o) { QA.glossary.push(o); }

GL({ id: 'logos', lang: 'grc', term: 'λόγος', tr: 'logos', strong: 'G3056', refs: ['John 1:1', 'John 1:14'], qs: ['jw-a-god', 'jesus-never-claimed-god'],
  en: { gloss: 'word, reason', note: 'John calls Jesus the Logos who was with God and was God, then became flesh.' },
  es: { gloss: 'palabra, razón', note: 'Juan llama a Jesús el Logos que estaba con Dios y era Dios, y se hizo carne.' } });
GL({ id: 'theos', lang: 'grc', term: 'θεός', tr: 'theos', strong: 'G2316', refs: ['John 1:1', 'John 20:28', 'Titus 2:13'], qs: ['jw-a-god'],
  en: { gloss: 'God, a god', note: 'In John 1:1c it has no article; Greek grammar does not make that "a god".' },
  es: { gloss: 'Dios, un dios', note: 'En Juan 1:1c va sin artículo; la gramática griega no lo convierte en «un dios».' } });
GL({ id: 'kyrios', lang: 'grc', term: 'κύριος', tr: 'kyrios', strong: 'G2962', refs: ['Romans 10:9', 'Philippians 2:11'], qs: ['jesus-never-claimed-god'],
  en: { gloss: 'Lord', note: 'The word the Septuagint uses for the divine name; the New Testament applies it to Jesus.' },
  es: { gloss: 'Señor', note: 'La palabra con que la Septuaginta traduce el nombre divino; el Nuevo Testamento la aplica a Jesús.' } });
GL({ id: 'monogenes', lang: 'grc', term: 'μονογενής', tr: 'monogenēs', strong: 'G3439', refs: ['John 1:18', 'John 3:16'], qs: ['jw-michael', 'contradictions'],
  en: { gloss: 'only, unique', note: 'Means "one of a kind" rather than "first created".' },
  es: { gloss: 'único', note: 'Significa «único en su especie», no «el primero creado».' } });
GL({ id: 'hamartia', lang: 'grc', term: 'ἁμαρτία', tr: 'hamartia', strong: 'G266', refs: ['Romans 3:23', 'John 1:29'], qs: ['good-person-heaven', 'grace-unfair'],
  en: { gloss: 'sin, missing the mark', note: 'An archery word: falling short of the target. Jesus is "the Lamb of God who takes away the sin of the world".' },
  es: { gloss: 'pecado, errar el blanco', note: 'Palabra de tiro con arco: quedarse corto del blanco. Jesús es «el Cordero de Dios que quita el pecado del mundo».' } });
GL({ id: 'dikaiosyne', lang: 'grc', term: 'δικαιοσύνη', tr: 'dikaiosynē', strong: 'G1343', refs: ['Romans 1:17', 'Romans 3:21-22'], qs: ['james-faith-works', 'good-person-heaven'],
  en: { gloss: 'righteousness, justice', note: 'One word for both: God\'s own justice, and the right standing He gives as a gift.' },
  es: { gloss: 'justicia', note: 'Una sola palabra para las dos cosas: la justicia de Dios y la posición justa que Él regala.' } });
GL({ id: 'pleroo', lang: 'grc', term: 'πληρόω', tr: 'plēroō', strong: 'G4137', refs: ['Matthew 5:17'], qs: ['prophecy-after-fact', 'why-not-torah'],
  en: { gloss: 'to fulfil, fill up', note: 'Jesus came to "fulfil" the Law and the prophets: fill their meaning to the brim, not cancel it.' },
  es: { gloss: 'cumplir, llenar hasta el borde', note: 'Jesús vino a «cumplir» la Ley y los profetas: llenar su sentido hasta el borde, no cancelarlo.' } });
GL({ id: 'gehenna', lang: 'grc', term: 'γέεννα', tr: 'gehenna', strong: 'G1067', refs: ['Mark 9:43', 'Matthew 5:22'], qs: ['hell-invention', 'hell-loving-god'],
  en: { gloss: 'hell, valley of Hinnom', note: 'The valley of Hinnom beside Jerusalem, where children were once sacrificed (Jer 7:31). Jesus uses it as an image of final judgment. The common idea that it was a burning rubbish dump is a medieval explanation, not an ancient one.' },
  es: { gloss: 'infierno, valle de Hinom', note: 'El valle de Hinom, junto a Jerusalén, donde en otro tiempo se sacrificaban niños (Jer 7:31). Jesús lo usa como imagen del juicio final. La idea de que era un vertedero en llamas es una explicación medieval, no antigua.' } });
GL({ id: 'pneuma', lang: 'grc', term: 'πνεῦμα', tr: 'pneuma', strong: 'G4151', refs: ['John 14:26', 'Acts 13:2'], qs: ['jw-holy-spirit-force'],
  en: { gloss: 'spirit, wind, breath', note: 'Grammatically neuter, yet John uses the masculine "he" (ekeinos) for the Spirit in John 14-16.' },
  es: { gloss: 'espíritu, viento, aliento', note: 'Gramaticalmente neutro, pero Juan usa el masculino «él» (ekeinos) para el Espíritu en Juan 14-16.' } });
GL({ id: 'parakletos', lang: 'grc', term: 'παράκλητος', tr: 'paraklētos', strong: 'G3875', refs: ['John 14:16', '1 John 2:1'], qs: ['jw-holy-spirit-force', 'muhammad-foretold'],
  en: { gloss: 'helper, advocate', note: 'Jesus promises "another" helper who will be "in you" and is sent in his name.' },
  es: { gloss: 'consolador, abogado', note: 'Jesús promete «otro» consolador que estará «en vosotros» y es enviado en su nombre.' } });
GL({ id: 'pistis', lang: 'grc', term: 'πίστις', tr: 'pistis', strong: 'G4102', refs: ['Hebrews 11:1', 'Ephesians 2:8'], qs: ['faith-no-evidence'],
  en: { gloss: 'faith, trust, faithfulness', note: 'Trust based on what is known, not a leap in the dark.' },
  es: { gloss: 'fe, confianza, fidelidad', note: 'Confianza basada en lo que se conoce, no un salto en el vacío.' } });
GL({ id: 'charis', lang: 'grc', term: 'χάρις', tr: 'charis', strong: 'G5485', refs: ['Ephesians 2:8', 'Romans 3:24'], qs: ['grace-unfair', 'good-person-heaven'],
  en: { gloss: 'grace, favour', note: 'A gift that is not owed.' },
  es: { gloss: 'gracia, favor', note: 'Un regalo que no se debe.' } });
GL({ id: 'dikaioo', lang: 'grc', term: 'δικαιόω', tr: 'dikaioō', strong: 'G1344', refs: ['Romans 3:28', 'Romans 4:5', 'James 2:24'], qs: ['james-faith-works'],
  en: { gloss: 'to justify, declare righteous', note: 'A legal word; Paul and James use it of standing before God and of showing faith before others.' },
  es: { gloss: 'justificar, declarar justo', note: 'Palabra jurídica; Pablo y Santiago la usan para la posición ante Dios y para mostrar la fe ante otros.' } });
GL({ id: 'metanoia', lang: 'grc', term: 'μετάνοια', tr: 'metanoia', strong: 'G3341', refs: ['Acts 2:38', 'Luke 15:7'], qs: ['assurance'],
  en: { gloss: 'repentance, change of mind', note: 'A turning of mind and life toward God.' },
  es: { gloss: 'arrepentimiento, cambio de mente', note: 'Un giro de la mente y la vida hacia Dios.' } });
GL({ id: 'ekklesia', lang: 'grc', term: 'ἐκκλησία', tr: 'ekklēsia', strong: 'G1577', refs: ['Matthew 16:18'], qs: ['peter-rock', 'hypocrites'],
  en: { gloss: 'assembly, church', note: 'Those called out and gathered, not a building.' },
  es: { gloss: 'asamblea, iglesia', note: 'Los llamados y reunidos, no un edificio.' } });
GL({ id: 'petros', lang: 'grc', term: 'Πέτρος / πέτρα', tr: 'Petros / petra', strong: 'G4074', refs: ['Matthew 16:18'], qs: ['peter-rock'],
  en: { gloss: 'Peter / rock', note: 'A wordplay; whether the rock is Peter, his confession or Christ is the debate.' },
  es: { gloss: 'Pedro / roca', note: 'Un juego de palabras; el debate es si la roca es Pedro, su confesión o Cristo.' } });
GL({ id: 'hilasterion', lang: 'grc', term: 'ἱλαστήριον', tr: 'hilastērion', strong: 'G2435', refs: ['Romans 3:25', 'Hebrews 9:5'], qs: ['grace-unfair'],
  en: { gloss: 'propitiation, mercy seat', note: 'The lid of the ark where atoning blood was sprinkled; Paul applies it to Christ.' },
  es: { gloss: 'propiciación, propiciatorio', note: 'La tapa del arca donde se rociaba la sangre de la expiación; Pablo la aplica a Cristo.' } });
GL({ id: 'homoousios', lang: 'grc', term: 'ὁμοούσιος', tr: 'homoousios', refs: ['Creed of Nicaea (325)'], qs: ['trinity-math'], trads: ['christianity'],
  en: { gloss: 'of the same substance', note: 'The Nicene word for the Son\'s relation to the Father; not in the Bible, but chosen to say what John 1:1 says.' },
  es: { gloss: 'de la misma sustancia', note: 'La palabra de Nicea para la relación del Hijo con el Padre; no está en la Biblia, pero se eligió para decir lo que dice Juan 1:1.' } });
GL({ id: 'theotokos', lang: 'grc', term: 'Θεοτόκος', tr: 'Theotokos', refs: ['Council of Ephesus (431)'], qs: ['pray-to-saints', 'mary-honour'], trads: ['catholic', 'orthodox'],
  en: { gloss: 'God-bearer', note: 'A statement about Jesus (he is God from conception) before it is a statement about Mary.' },
  es: { gloss: 'Madre de Dios, la que da a luz a Dios', note: 'Una afirmación sobre Jesús (es Dios desde la concepción) antes que sobre María.' } });

GL({ id: 'yhwh', lang: 'hbo', term: 'יהוה', tr: 'YHWH', strong: 'H3068', refs: ['Exodus 3:14-15'], qs: ['jw-a-god'],
  en: { gloss: 'the LORD (the divine name)', note: 'Pronunciation uncertain (Yahweh); Jews read Adonai. "Jehovah" is a later hybrid form.' },
  es: { gloss: 'el SEÑOR (el nombre divino)', note: 'Pronunciación incierta (Yahvé); los judíos leen Adonai. «Jehová» es una forma híbrida posterior.' } });
GL({ id: 'elohim', lang: 'hbo', term: 'אֱלֹהִים', tr: 'ʾelōhîm', strong: 'H430', refs: ['Genesis 1:1', 'Psalm 82:6'], qs: ['trinity-math', 'lds-god-was-man'],
  en: { gloss: 'God, gods', note: 'Plural in form, used with singular verbs for the one God.' },
  es: { gloss: 'Dios, dioses', note: 'Plural en la forma, usado con verbos en singular para el único Dios.' } });
GL({ id: 'echad', lang: 'hbo', term: 'אֶחָד', tr: 'ʾeḥāḏ', strong: 'H259', refs: ['Deuteronomy 6:4', 'Genesis 2:24'], qs: ['trinity-math'],
  en: { gloss: 'one', note: 'Used of God in the Shema and of husband and wife becoming "one flesh".' },
  es: { gloss: 'uno', note: 'Se usa para Dios en el Shemá y para marido y mujer que llegan a ser «una sola carne».' } });
GL({ id: 'hesed', lang: 'hbo', term: 'חֶסֶד', tr: 'ḥeseḏ', strong: 'H2617', refs: ['Exodus 34:6', 'Lamentations 3:22'], qs: ['ot-moral-monster'],
  en: { gloss: 'steadfast love, loyal kindness', note: 'Covenant love that does not let go.' },
  es: { gloss: 'misericordia, amor leal', note: 'Amor de alianza que no suelta.' } });
GL({ id: 'shalom', lang: 'hbo', term: 'שָׁלוֹם', tr: 'šālôm', strong: 'H7965', refs: ['Numbers 6:26', 'Isaiah 9:6'], qs: ['meaning-you-give'],
  en: { gloss: 'peace, wholeness', note: 'More than no conflict: everything as it should be.' },
  es: { gloss: 'paz, plenitud', note: 'Más que ausencia de conflicto: todo como debe ser.' } });
GL({ id: 'nephesh', lang: 'hbo', term: 'נֶפֶשׁ', tr: 'nep̄eš', strong: 'H5315', refs: ['Genesis 2:7'], qs: ['reincarnation', 'just-animals'],
  en: { gloss: 'living being, soul, life', note: 'The whole living person; often cited by Jehovah\'s Witnesses against an immortal soul.' },
  es: { gloss: 'ser viviente, alma, vida', note: 'La persona viva entera; los Testigos de Jehová la citan contra un alma inmortal.' } });
GL({ id: 'mashiach', lang: 'hbo', term: 'מָשִׁיחַ', tr: 'māšîaḥ', strong: 'H4899', refs: ['Psalm 2:2', 'Daniel 9:25-26'], qs: ['jesus-myth'], trads: ['judaism'],
  en: { gloss: 'anointed one, Messiah', note: 'Greek Christos. Daniel 9 places the anointed one before the city and sanctuary are destroyed.' },
  es: { gloss: 'ungido, Mesías', note: 'En griego Christos. Daniel 9 sitúa al ungido antes de que sean destruidos la ciudad y el santuario.' } });
GL({ id: 'torah', lang: 'hbo', term: 'תּוֹרָה', tr: 'tôrâ', strong: 'H8451', refs: ['Psalm 19:7'], qs: ['ot-moral-monster'], trads: ['judaism'],
  en: { gloss: 'instruction, law', note: 'Teaching more than legal code; also the five books of Moses.' },
  es: { gloss: 'instrucción, ley', note: 'Enseñanza más que código legal; también los cinco libros de Moisés.' } });

GL({ id: 'tawhid', lang: 'ar', term: 'توحيد', tr: 'tawḥīd', refs: ["Qur'an 112"], qs: ['trinity-math'], trads: ['islam'],
  en: { gloss: 'oneness of God', note: 'The centre of Islamic faith. The Trinity is heard as a denial of it.' },
  es: { gloss: 'unicidad de Dios', note: 'El centro de la fe islámica. La Trinidad se entiende como su negación.' } });
GL({ id: 'shirk', lang: 'ar', term: 'شرك', tr: 'shirk', refs: ["Qur'an 4:48"], qs: ['trinity-math', 'where-jesus-said-god'], trads: ['islam'],
  en: { gloss: 'associating partners with God', note: 'The gravest sin in Islam; why calling Jesus God sounds blasphemous to Muslims.' },
  es: { gloss: 'asociar a otros con Dios', note: 'El pecado más grave en el islam; por eso llamar Dios a Jesús les suena a blasfemia.' } });
GL({ id: 'tahrif', lang: 'ar', term: 'تحريف', tr: 'taḥrīf', refs: ["Qur'an 2:75", "Qur'an 4:46"], qs: ['bible-corrupted'], trads: ['islam'],
  en: { gloss: 'distortion (of scripture)', note: 'Whether the Qur\'an means distorting the text or its meaning is debated among Muslims themselves.' },
  es: { gloss: 'tergiversación (de la Escritura)', note: 'Los propios musulmanes debaten si el Corán habla de alterar el texto o su sentido.' } });
GL({ id: 'injil', lang: 'ar', term: 'إنجيل', tr: 'Injīl', refs: ["Qur'an 5:46-47"], qs: ['bible-corrupted'], trads: ['islam'],
  en: { gloss: 'the Gospel', note: 'The revelation given to Jesus, which the Qur\'an tells Christians to judge by.' },
  es: { gloss: 'el Evangelio', note: 'La revelación dada a Jesús, según la cual el Corán manda juzgar a los cristianos.' } });
GL({ id: 'isa', lang: 'ar', term: 'عيسى', tr: 'ʿĪsā', refs: ["Qur'an 3:45", "Qur'an 4:171"], qs: ['not-crucified', 'where-jesus-said-god'], trads: ['islam'],
  en: { gloss: 'Jesus', note: 'Called Messiah, word from God and spirit from him in the Qur\'an.' },
  es: { gloss: 'Jesús', note: 'El Corán lo llama Mesías, palabra de Dios y espíritu procedente de él.' } });
GL({ id: 'shubbiha', lang: 'ar', term: 'شُبِّهَ لَهُمْ', tr: 'shubbiha lahum', refs: ["Qur'an 4:157"], qs: ['not-crucified'], trads: ['islam'],
  en: { gloss: '"it was made to appear so to them"', note: 'The phrase behind the claim that Jesus was not crucified; its meaning is debated.' },
  es: { gloss: '«así les pareció»', note: 'La expresión en la que se basa la idea de que Jesús no fue crucificado; su sentido se discute.' } });

GL({ id: 'sola-scriptura', lang: 'la', term: 'sola Scriptura', tr: 'sola Scriptura', refs: ['2 Timothy 3:16-17'], qs: ['sola-scriptura'], trads: ['protestant'],
  en: { gloss: 'Scripture alone', note: 'Scripture is the final authority, not the only one.' },
  es: { gloss: 'solo la Escritura', note: 'La Escritura es la autoridad final, no la única.' } });
GL({ id: 'sola-fide', lang: 'la', term: 'sola fide', tr: 'sola fide', refs: ['Romans 3:28', 'Galatians 2:16'], qs: ['james-faith-works'], trads: ['protestant'],
  en: { gloss: 'faith alone', note: 'We are justified by faith alone, but the faith that justifies is never alone.' },
  es: { gloss: 'solo por la fe', note: 'Somos justificados solo por la fe, pero la fe que justifica nunca está sola.' } });
GL({ id: 'filioque', lang: 'la', term: 'filioque', tr: 'filioque', refs: ['John 15:26'], qs: [], trads: ['orthodox', 'catholic'],
  en: { gloss: '"and the Son"', note: 'Western addition to the creed about the Spirit\'s procession; a key East-West dispute.' },
  es: { gloss: '«y del Hijo»', note: 'Añadido occidental al credo sobre la procedencia del Espíritu; disputa clave entre Oriente y Occidente.' } });

GL({ id: 'karma', lang: 'sa', term: 'कर्म', tr: 'karma', refs: ['Bhagavad Gita 3'], qs: ['reincarnation'], trads: ['hinduism', 'buddhism'],
  en: { gloss: 'action and its consequence', note: 'Every act bears fruit in this or a future life.' },
  es: { gloss: 'acción y su consecuencia', note: 'Todo acto da fruto en esta vida o en otra.' } });
GL({ id: 'moksha', lang: 'sa', term: 'मोक्ष', tr: 'mokṣa', refs: ['Bhagavad Gita 18'], qs: ['reincarnation', 'all-religions-same'], trads: ['hinduism'],
  en: { gloss: 'liberation', note: 'Release from the cycle of rebirth.' },
  es: { gloss: 'liberación', note: 'Salida del ciclo de renacimientos.' } });
GL({ id: 'nibbana', lang: 'pi', term: 'nibbāna', tr: 'nibbāna (nirvāṇa)', refs: ['SN 56.11'], qs: ['reincarnation', 'buddhism-no-god'], trads: ['buddhism'],
  en: { gloss: 'extinguishing', note: 'The end of craving and of rebirth.' },
  es: { gloss: 'extinción', note: 'El fin del deseo y del renacimiento.' } });
GL({ id: 'anatta', lang: 'pi', term: 'anattā', tr: 'anattā', refs: ['SN 22.59'], qs: ['reincarnation', 'buddhism-no-god'], trads: ['buddhism'],
  en: { gloss: 'not-self', note: 'No permanent self underlies the person.' },
  es: { gloss: 'no-yo', note: 'No hay un yo permanente debajo de la persona.' } });

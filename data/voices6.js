/* Wave 11 voices (2026-11-17): questions that had none. Exact quotes only where the wording and place
   are certain (Lewis, Tertullian, Camus, Didache); everything else is reported speech (exact: false).
   Attributions checked on the web: Boyarin ch. 4 title; Geisler & Saleeb on Deut 18; Archer on
   2 Chr 22:2 and Luke 2:2. */

QA.authors.push(
  { id: 'tertullian', name: 'Tertullian', years: 'c. 160–c. 220', en: { role: 'Church Father, Carthage' }, es: { name: 'Tertuliano', role: 'Padre de la Iglesia, Cartago' } },
  { id: 'geisler', name: 'Norman Geisler', years: '1932–2019', en: { role: 'Philosopher and apologist' }, es: { role: 'Filósofo y apologista' } }
);

QA.books.push(
  { id: 'against-praxeas', by: 'tertullian', year: 213, en: 'Against Praxeas', es: 'Contra Práxeas' },
  { id: 'jesus-victory', by: 'wright', year: 1996, en: 'Jesus and the Victory of God', es: 'Jesus and the Victory of God' }
);

/* ---------- Oneness ---------- */
V('jesus-is-the-father', { by: 'tertullian', book: 'against-praxeas', loc: 1, exact: true,
  ctx: { en: 'Around 213, on Praxeas, who taught that the Father Himself was born and suffered.', es: 'Hacia el año 213, sobre Práxeas, que enseñaba que el Padre mismo nació y padeció.' },
  en: 'He put to flight the Paraclete, and he crucified the Father.',
  es: 'Puso en fuga al Paráclito y crucificó al Padre.' });

V('baptism-jesus-name', { by: 'didache', loc: '7, 1', exact: true,
  ctx: { en: 'A church manual from the late first or early second century.', es: 'Un manual de iglesia de finales del siglo I o principios del II.' },
  en: 'Baptize into the name of the Father and of the Son and of the Holy Spirit, in living water.',
  es: 'Bautizad en el nombre del Padre y del Hijo y del Espíritu Santo, en agua viva.' });

/* ---------- Jewish friends ---------- */
V('isaiah-53-israel', { by: 'boyarin', book: 'jewish-gospels', loc: 4, exact: false,
  ctx: { en: 'Boyarin is a Jewish scholar of the Talmud, not a Christian.', es: 'Boyarin es un estudioso judío del Talmud, no es cristiano.' },
  en: 'Boyarin argues that a suffering Messiah was not a Christian invention. Jewish interpreters before and after Jesus read Isaiah 53 and Daniel 7 as speaking of the Messiah, and the first followers of Jesus read them with the same Jewish methods.',
  es: 'Boyarin sostiene que un Mesías que sufre no fue un invento cristiano. Intérpretes judíos, antes y después de Jesús, leyeron Isaías 53 y Daniel 7 como textos sobre el Mesías, y los primeros seguidores de Jesús los leyeron con esos mismos métodos judíos.' });

V('why-not-torah', { by: 'boyarin', book: 'jewish-gospels', loc: 3, exact: false,
  ctx: { en: 'Boyarin is a Jewish scholar, not a Christian. His chapter is called "Jesus Kept Kosher".', es: 'Boyarin es un estudioso judío, no es cristiano. Su capítulo se titula «Jesús comía kosher».' },
  en: 'Boyarin reads Mark 7 as a dispute among Jews about purity, not as Jesus abolishing the food laws. On his reading, Jesus Himself kept the Torah.',
  es: 'Boyarin lee Marcos 7 como una discusión entre judíos sobre la pureza, no como si Jesús aboliera las leyes sobre alimentos. Según su lectura, Jesús mismo guardaba la Torá.' });

/* ---------- Islam ---------- */
V('muhammad-foretold', { by: 'geisler', book: 'answering-islam', exact: false,
  en: 'Geisler and Saleeb argue that "from among your brothers" in Deuteronomy 18 means fellow Israelites, not Ishmaelites. And Jesus Himself says who the Helper is: the Holy Spirit (John 14:26).',
  es: 'Geisler y Saleeb sostienen que «de entre tus hermanos», en Deuteronomio 18, significa otros israelitas, no ismaelitas. Y Jesús mismo dice quién es el Consolador: el Espíritu Santo (Jn 14:26).' });

V('muhammad-best-example', { by: 'qureshi', book: 'seeking-allah', exact: false,
  ctx: { en: 'Qureshi was raised a devout Ahmadi Muslim and became a Christian as a student.', es: 'Qureshi creció como musulmán ahmadí devoto y se hizo cristiano siendo estudiante.' },
  en: 'Qureshi tells how, as a devout Muslim, he studied the earliest sources on Muhammad\'s life in order to defend him, and how some of what he found there troubled him.',
  es: 'Qureshi cuenta que, siendo un musulmán devoto, estudió las fuentes más antiguas sobre la vida de Mahoma para defenderlo, y cómo parte de lo que encontró allí le inquietó.' });

/* ---------- Bible and difficulties ---------- */
V('ahaziah-age', { by: 'archer', book: 'archer-difficulties', exact: false,
  en: 'Archer argues that 22 is the right number and 42 a copyist\'s slip. Ahaziah\'s father died at 40 (2 Kings 8:17), so his son cannot have been 42. Some Greek and Syriac copies of Chronicles also read 22.',
  es: 'Archer sostiene que 22 es la cifra correcta y 42 un desliz de copista. El padre de Ocozías murió a los 40 años (2 Re 8:17), así que su hijo no podía tener 42. Algunas copias griegas y siríacas de Crónicas también dicen 22.' });

V('census-quirinius', { by: 'archer', book: 'archer-difficulties', exact: false,
  en: 'Archer treats Luke 2:2 as a hard case, not a proven error. He suggests that Quirinius, a senior Roman official in the region, may have been in charge of an earlier census before he became governor of Syria.',
  es: 'Archer trata Lucas 2:2 como un caso difícil, no como un error demostrado. Sugiere que Quirinio, un alto cargo romano en la región, pudo encargarse de un censo anterior, antes de ser gobernador de Siria.' });

V('bible-facts-wrong', { by: 'archer', book: 'archer-difficulties', exact: false,
  en: 'Archer\'s method is to read each alleged error in its own setting: what the writer was saying, and how people of that time classified, counted and described things. Only then can we say whether it is an error.',
  es: 'El método de Archer es leer cada supuesto error en su contexto: qué quería decir el autor y cómo clasificaba, contaba y describía las cosas la gente de su época. Solo entonces se puede decir si es un error.' });

V('prophecy-after-fact', { by: 'archer', book: 'archer-difficulties', exact: false,
  en: 'Archer defends an early date for Daniel. He also argues that even on the late date (around 165 BC), Daniel\'s fourth kingdom fits Rome best, and Rome\'s rule came after that date.',
  es: 'Archer defiende una fecha temprana para Daniel. También sostiene que, incluso aceptando la fecha tardía (hacia el 165 a. C.), el cuarto reino de Daniel encaja mejor con Roma, y el dominio de Roma llegó después de esa fecha.' });

V('mark-ending', { by: 'metzger', book: 'text-new-testament', exact: false,
  en: 'Metzger shows that the two oldest complete Greek Bibles, Codex Sinaiticus and Codex Vaticanus, end Mark at 16:8. He treats verses 9-20 as a later addition, and says so openly.',
  es: 'Metzger muestra que las dos Biblias griegas completas más antiguas, el Códice Sinaítico y el Códice Vaticano, terminan Marcos en 16:8. Considera los versículos 9-20 un añadido posterior, y lo dice abiertamente.' });

V('comma-johanneum', { by: 'metzger', book: 'text-new-testament', exact: false,
  en: 'Metzger notes that the words about the Father, the Word and the Spirit in 1 John 5:7 are missing from the early Greek manuscripts. They are found in only a handful of late ones, and entered the printed Greek text through Erasmus\'s third edition (1522).',
  es: 'Metzger señala que las palabras sobre el Padre, el Verbo y el Espíritu de 1 Juan 5:7 no están en los manuscritos griegos antiguos. Solo aparecen en unos pocos manuscritos tardíos, y entraron en el texto griego impreso con la tercera edición de Erasmo (1522).' });

/* ---------- Skeptic ---------- */
V('free-will-illusion', { by: 'lewis', book: 'miracles', loc: 3, exact: false,
  ctx: { en: 'On a nearby question: can we trust reasoning if it is fully caused by non-rational processes?', es: 'Sobre una pregunta cercana: ¿podemos fiarnos del razonamiento si lo causan del todo procesos no racionales?' },
  en: 'Lewis argues that if every thought is fully caused by blind physical processes, we have no reason to trust any thought, including the thought that this is so.',
  es: 'Lewis sostiene que, si cada pensamiento lo causan del todo procesos físicos ciegos, no tenemos motivos para fiarnos de ningún pensamiento, tampoco del que dice eso.' });

V('nihilism-fine', { by: 'camus', book: 'sisyphus', loc: { en: 'last line', es: 'última frase' }, exact: true,
  ctx: { en: 'Camus was not a Christian. He states the view at its strongest: life has no meaning, and we must live anyway.', es: 'Camus no era cristiano. Expone la postura en su forma más fuerte: la vida no tiene sentido y hay que vivirla de todos modos.' },
  en: 'One must imagine Sisyphus happy.',
  es: 'Hay que imaginarse a Sísifo feliz.' });

V('nihilism-fine', { by: 'craig', book: 'reasonable-faith', loc: 2, exact: false,
  en: 'In "The Absurdity of Life without God", Craig argues that without God there is no ultimate meaning, value or purpose, and that no one can live both happily and consistently on that view.',
  es: 'En «El absurdo de la vida sin Dios», Craig sostiene que sin Dios no hay sentido, valor ni propósito últimos, y que nadie puede vivir a la vez feliz y de forma coherente con esa visión.' });

/* ---------- Progressive ---------- */
V('hell-invention', { by: 'lewis', book: 'great-divorce', loc: 9, exact: true,
  en: 'There are only two kinds of people in the end: those who say to God, "Thy will be done," and those to whom God says, in the end, "Thy will be done." All that are in Hell, choose it.',
  es: 'Al final solo hay dos clases de personas: las que dicen a Dios «Hágase tu voluntad» y aquellas a las que Dios dice, al final, «Hágase tu voluntad». Todos los que están en el infierno lo eligen.' });

V('jesus-social-revolutionary', { by: 'wright', book: 'jesus-victory', exact: false,
  en: 'Wright argues that Jesus\' message about the kingdom was deeply political, but He redefined the revolution: not violence against Rome, but the way of the cross. And He acted as if, in Him, Israel\'s God was returning to His people.',
  es: 'Wright sostiene que el mensaje de Jesús sobre el reino era profundamente político, pero que Jesús cambió el sentido de la revolución: no violencia contra Roma, sino el camino de la cruz. Y actuó como si, en Él, el Dios de Israel volviera a su pueblo.' });

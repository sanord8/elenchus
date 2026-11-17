/* Group: bible */
Q({ id: 'telephone-game', g: 'bible', heat: 1, moves: ['facts', 'clarify'],
  en: {
    q: 'The Bible has been translated and changed so many times, we can\'t know what it said.',
    clarify: ['How do you think a Bible translation is made? Is it translated from another translation?', 'Which changes do you have in mind?'],
    assume: ['That each translation is made from the previous one (like the telephone game).', 'That all the copies come down in one single line, one after another.', 'That we have no early manuscripts.'],
    flow: [
      ['them', 'It\'s been changed over centuries, like the telephone game.'],
      ['you', 'In the telephone game, how many lines are there? And can you check the first person?'],
      ['them', 'One line. No.'],
      ['you', 'With the New Testament there are thousands of lines, and early copies to check against.'],
      ['land', 'Modern Bibles are translated from Greek and Hebrew manuscripts, not from earlier translations.']
    ],
    answers: [
      ['Facts', 'There are more than 5,800 Greek manuscripts of the New Testament, some from the 2nd century, plus thousands in Latin, Syriac and Coptic. Most ancient works survive in a handful of copies made centuries later. Comparing many independent copies lets scholars reconstruct the original text with high confidence. Most variants are spelling or word order.'],
      ['Old Testament', 'The Dead Sea Scrolls (found 1947) included a complete Isaiah scroll from about 125 BC, a thousand years older than the previous oldest copy. The text is substantially the same.'],
      ['Translation', 'Your Bible is not a translation of a translation. Translators work directly from the Hebrew and Greek, so every new version starts again from the source.'],
      ['Variants', 'Copies differ because they were copied by hand, so variants are expected. They number in the hundreds of thousands, but the great majority are spelling and word order; very few affect the meaning, and none changes a core Christian teaching. Bart Ehrman, the most famous critic of the text, concedes exactly this in Misquoting Jesus.']
    ],
    facts: [['More than 5,800 catalogued Greek NT manuscripts.', 'Institute for New Testament Textual Research (INTF), Münster'], ['Great Isaiah Scroll (1QIsa-a), c. 125 BC.', 'Israel Museum, Shrine of the Book'], ['The variants run into the hundreds of thousands; the great majority are spelling or word order.', 'B. Ehrman, Misquoting Jesus (2005)']],
    refs: ['Isaiah 40:8', 'Matthew 24:35', '2 Peter 1:16-21']
  },
  es: {
    q: 'La Biblia se ha traducido y cambiado tantas veces que no podemos saber qué decía.',
    clarify: ['¿Cómo crees que se hace una traducción de la Biblia? ¿Se traduce de otra traducción?', '¿En qué cambios piensas?'],
    assume: ['Que cada traducción se hace a partir de la anterior (como el «teléfono escacharrado»).', 'Que todas las copias vienen de una sola línea, una detrás de otra.', 'Que no tenemos manuscritos antiguos.'],
    flow: [
      ['them', 'Se ha ido cambiando durante siglos, como el teléfono escacharrado.'],
      ['you', 'En el teléfono escacharrado, ¿cuántas filas hay? ¿Puedes comprobar lo que dijo el primero?'],
      ['them', 'Una fila. No.'],
      ['you', 'Con el Nuevo Testamento hay miles de filas, y copias antiguas para comprobar.'],
      ['land', 'Las Biblias modernas se traducen de manuscritos griegos y hebreos, no de traducciones anteriores.']
    ],
    answers: [
      ['Hechos', 'Hay más de 5.800 manuscritos griegos del Nuevo Testamento, algunos del siglo II, además de miles en latín, siríaco y copto. La mayoría de las obras antiguas sobreviven en un puñado de copias hechas siglos después. Comparar muchas copias independientes permite reconstruir el texto original con gran seguridad. La mayoría de las variantes son de ortografía u orden de palabras.'],
      ['Antiguo Testamento', 'Los manuscritos del mar Muerto (hallados en 1947) incluían un rollo completo de Isaías de hacia el 125 a. C., mil años más antiguo que la copia más antigua conocida hasta entonces. El texto es sustancialmente el mismo.'],
      ['Traducción', 'Tu Biblia no es una traducción de otra traducción. Los traductores trabajan directamente con el hebreo y el griego, así que cada versión nueva vuelve a la fuente.'],
      ['Variantes', 'Las copias difieren porque se copiaban a mano, así que las variantes son esperables. Se cuentan por cientos de miles, pero la gran mayoría son de ortografía y de orden de palabras; muy pocas afectan al sentido, y ninguna cambia una enseñanza cristiana central. Bart Ehrman, el crítico más famoso del texto, lo concede en Misquoting Jesus.']
    ],
    facts: [['Más de 5.800 manuscritos griegos del NT catalogados.', 'Institut für Neutestamentliche Textforschung (INTF), Münster'], ['Gran rollo de Isaías (1QIsa-a), c. 125 a. C.', 'Museo de Israel, Santuario del Libro'], ['Las variantes se cuentan por cientos de miles; la gran mayoría son de ortografía u orden de palabras.', 'B. Ehrman, Misquoting Jesus (2005)']],
    refs: ['Isaías 40:8', 'Mateo 24:35', '2 Pedro 1:16-21']
  }
});

Q({ id: 'jesus-myth', g: 'bible', heat: 1, moves: ['facts', 'burden'],
  en: {
    q: 'Jesus never existed.',
    clarify: ['Where did you hear that?', 'Which historians hold that view?'],
    assume: ['That the New Testament documents are not historical sources.', 'That there are no non-Christian references to Jesus.', 'That historians are divided on whether Jesus existed.'],
    flow: [
      ['them', 'Jesus never existed.'],
      ['you', 'How did you come to that conclusion?'],
      ['them', 'There\'s no evidence outside the Bible.'],
      ['you', 'What about Tacitus and Josephus? And why exclude the Bible\'s 27 documents?'],
      ['land', 'Virtually all historians, including skeptics, agree Jesus existed. The debate is about who He was.']
    ],
    answers: [
      ['Facts', 'The Roman historian Tacitus (c. AD 116) writes that "Christus" was executed under Pontius Pilate in Tiberius\'s reign. The Jewish historian Josephus mentions "James, the brother of Jesus who was called Christ". The New Testament itself is a collection of first-century sources, not one book.'],
      ['Scholars', 'Bart Ehrman, an agnostic New Testament scholar and a well-known critic of Christianity, wrote a whole book defending the historical existence of Jesus. The "myth" view has almost no support among specialists, believing or not.']
    ],
    facts: [['Tacitus on Christus executed under Pilate.', 'Tacitus, Annals 15.44 (c. AD 116)'], ['"James, the brother of Jesus who was called Christ."', 'Josephus, Antiquities 20.200 (c. AD 93)'], ['An agnostic scholar\'s defence of Jesus\'s existence.', 'B. Ehrman, Did Jesus Exist? (2012)'], ['A non-believing historian\'s full-length defence of Jesus\'s existence.', 'M. Casey, Jesus of Nazareth: An Independent Historian\'s Account (2010)']],
    refs: ['Luke 1:1-4', '1 Corinthians 15:3-8', '2 Peter 1:16']
  },
  es: {
    q: 'Jesús nunca existió.',
    clarify: ['¿Dónde lo has oído?', '¿Qué historiadores defienden eso?'],
    assume: ['Que los documentos del Nuevo Testamento no son fuentes históricas.', 'Que no hay referencias no cristianas a Jesús.', 'Que los historiadores están divididos sobre si Jesús existió.'],
    flow: [
      ['them', 'Jesús nunca existió.'],
      ['you', '¿Cómo has llegado a esa conclusión?'],
      ['them', 'No hay pruebas fuera de la Biblia.'],
      ['you', '¿Y Tácito y Josefo? ¿Y por qué excluir los 27 documentos de la Biblia?'],
      ['land', 'Casi todos los historiadores, incluidos los escépticos, aceptan que Jesús existió. El debate es sobre quién era.']
    ],
    answers: [
      ['Hechos', 'El historiador romano Tácito (c. 116 d. C.) escribe que «Cristo» fue ejecutado bajo Poncio Pilato en el reinado de Tiberio. El historiador judío Josefo menciona a «Santiago, hermano de Jesús, llamado el Cristo». El Nuevo Testamento es una colección de fuentes del siglo I, no un solo libro.'],
      ['Expertos', 'Bart Ehrman, especialista agnóstico en el Nuevo Testamento y conocido crítico del cristianismo, escribió un libro entero defendiendo la existencia histórica de Jesús. La tesis del «mito» apenas tiene apoyo entre especialistas, creyentes o no.']
    ],
    facts: [['Tácito: Cristo ejecutado bajo Pilato.', 'Tácito, Anales 15.44 (h. 116 d. C.)'], ['«Santiago, hermano de Jesús, llamado el Cristo.»', 'Josefo, Antigüedades 20.200 (h. 93 d. C.)'], ['Defensa de la existencia de Jesús por un agnóstico.', 'B. Ehrman, Did Jesus Exist? (2012)'], ['La defensa de la existencia de Jesús por un historiador no creyente.', 'M. Casey, Jesus of Nazareth: An Independent Historian\'s Account (2010)']],
    refs: ['Lucas 1:1-4', '1 Corintios 15:3-8', '2 Pedro 1:16']
  }
});

Q({ id: 'contradictions', g: 'bible', heat: 1, moves: ['burden', 'clarify'],
  en: {
    q: 'The Bible is full of contradictions.',
    clarify: ['Which one do you have in mind?', 'What is a contradiction?'],
    assume: ['That differences between accounts are contradictions.', 'That the person saying it has studied specific cases.'],
    flow: [
      ['them', 'The Bible is full of contradictions.'],
      ['you', 'Really? Which one bothers you most?'],
      ['fork', ['They can\'t name one: "Then maybe it\'s worth reading it first?"', 'They name one: look at it together.']],
      ['you', 'A contradiction is A and not-A, at the same time, in the same sense. Is that what we have here?'],
      ['land', 'Differences of detail are what we expect from independent witnesses. Identical stories would suggest collusion.']
    ],
    answers: [
      ['Short', 'Ask: "Which one?" Often the person has heard the claim but not checked a case. If they name one, examine it honestly. A real contradiction means two claims cannot both be true. Most alleged cases are differences of perspective or detail.'],
      ['Example', 'Matthew mentions one angel at the tomb (Matt 28:2); Luke mentions two (Luke 24:4). That is not a contradiction: if there were two, there was one. Matthew does not say "only one". Police know that independent witnesses always differ in detail; identical testimony is suspicious.'],
      ['Manuscripts', 'Some "contradictions" are between manuscripts, not verses. In John 1:18 the oldest copies read μονογενὴς θεός ("the only God", ESV); most later ones read ὁ μονογενὴς υἱός ("the only begotten Son", KJV). Your Bible prints the difference in a footnote instead of hiding it. Either way the verse says the same: the unique One in the Father\'s bosom has made Him known.']
    ],
    facts: [['The oldest manuscripts read μονογενὴς θεός; most later ones read ὁ μονογενὴς υἱός.', 'NA28, John 1:18; B. Metzger, A Textual Commentary on the Greek New Testament (2nd ed., 1994)']],
    refs: ['Matthew 28:2', 'Luke 24:4', 'John 20:12', 'John 1:18']
  },
  es: {
    q: 'La Biblia está llena de contradicciones.',
    clarify: ['¿En cuál piensas?', '¿Qué es una contradicción?'],
    assume: ['Que las diferencias entre relatos son contradicciones.', 'Que quien lo dice ha estudiado casos concretos.'],
    flow: [
      ['them', 'La Biblia está llena de contradicciones.'],
      ['you', '¿Sí? ¿Cuál te preocupa más?'],
      ['fork', ['No sabe nombrar ninguna: «Entonces, ¿quizá valga la pena leerla primero?»', 'Nombra una: examinadla juntos.']],
      ['you', 'Una contradicción es A y no-A, al mismo tiempo y en el mismo sentido. ¿Es eso lo que tenemos aquí?'],
      ['land', 'Las diferencias de detalle son lo esperable en testigos independientes. Relatos idénticos sugerirían conspiración.']
    ],
    answers: [
      ['Breve', 'Pregunta: «¿Cuál?». A menudo la persona ha oído la afirmación pero no ha comprobado ningún caso. Si nombra uno, examínalo con honestidad. Una contradicción real significa que dos afirmaciones no pueden ser ciertas a la vez. La mayoría de los casos alegados son diferencias de perspectiva o de detalle.'],
      ['Ejemplo', 'Mateo menciona un ángel en el sepulcro (Mt 28:2); Lucas, dos (Lc 24:4). No es contradicción: si había dos, había uno. Mateo no dice «solo uno». La policía sabe que los testigos independientes siempre difieren en detalles; un testimonio idéntico es sospechoso.'],
      ['Manuscritos', 'Algunas «contradicciones» son entre manuscritos, no entre versículos. En Juan 1:18 las copias más antiguas leen μονογενὴς θεός («el Dios unigénito», traducciones recientes); la mayoría de las posteriores leen ὁ μονογενὴς υἱός («el unigénito Hijo», RV1960). Tu Biblia lo indica en una nota al pie en vez de ocultarlo. De una forma u otra, el versículo dice lo mismo: el Único que está en el seno del Padre nos lo ha dado a conocer.']
    ],
    facts: [['Los manuscritos más antiguos leen μονογενὴς θεός; la mayoría de los posteriores, ὁ μονογενὴς υἱός.', 'NA28, Juan 1:18; B. Metzger, A Textual Commentary on the Greek New Testament (2.ª ed., 1994)']],
    refs: ['Mateo 28:2', 'Lucas 24:4', 'Juan 20:12', 'Juan 1:18']
  }
});

Q({ id: 'bible-slavery', g: 'bible', heat: 2, moves: ['clarify', 'facts', 'ground'],
  en: {
    q: 'The Bible supports slavery.',
    clarify: ['What kind of slavery do you mean? Ancient debt-servitude, or the Atlantic slave trade?', 'By what standard is slavery wrong?'],
    assume: ['That biblical "slavery" is the same as race-based chattel slavery.', 'That regulating something means endorsing it.', 'That Christianity played no role in abolition.'],
    flow: [
      ['them', 'The Bible supports slavery.'],
      ['you', 'What does the Bible say about kidnapping a person to sell him?'],
      ['them', 'I don\'t know.'],
      ['you', 'It\'s a capital crime (Exod 21:16). That was the basis of the Atlantic trade.'],
      ['you', 'And why do you think slavery is wrong?'],
      ['land', 'The conviction that every human has equal dignity comes from the image of God. It is the conviction that drove the abolitionists.']
    ],
    answers: [
      ['Clarify', 'In Israel, "servanthood" was mostly a way to pay debts, usually time-limited (Exod 21:2; Deut 15:12-15). Man-stealing was punishable by death (Exod 21:16), and an escaped slave was not to be returned (Deut 23:15-16). Paul lists "enslavers" among the lawless (1 Tim 1:10). Foreign slaves, though, could be held for life (Lev 25:44-46), and that should not be hidden. This is not the race-based chattel slavery of the modern era.'],
      ['History', 'Christians were found on both sides, and some used the Bible to defend slavery. But the movements that ended it were led largely by Christians: Bartolomé de las Casas defended the indigenous peoples of the Americas; William Wilberforce spent decades ending the British slave trade, explicitly for Christian reasons. In 1537 Pope Paul III condemned the enslavement of Native Americans.'],
      ['Ground', 'If slavery is objectively wrong, not just disliked, then there is an objective moral law. That is a theistic idea. The Bible gave the abolitionists their premise: all are made in God\'s image and are one in Christ (Gal 3:28; Philem 16).']
    ],
    facts: [['Sublimis Deus (1537), Paul III, on the freedom of indigenous peoples.', 'Paul III, Sublimis Deus (1537)'], ['Las Casas, Brevísima relación de la destrucción de las Indias (1552).', 'B. de las Casas (1552)']],
    defuse: 'Acknowledge the pain: slavery is a deep wound in history, and some people quoted the Bible to defend it. Agree that it was evil; then ask where that conviction comes from.',
    refs: ['Exodus 21:16', 'Deuteronomy 23:15-16', '1 Timothy 1:10', 'Philemon 15-16', 'Galatians 3:28']
  },
  es: {
    q: 'La Biblia apoya la esclavitud.',
    clarify: ['¿Qué esclavitud quieres decir? ¿La servidumbre por deudas antigua, o la trata atlántica?', '¿Según qué criterio está mal la esclavitud?'],
    assume: ['Que la «esclavitud» bíblica es la esclavitud racial moderna.', 'Que regular algo es aprobarlo.', 'Que el cristianismo no tuvo papel en la abolición.'],
    flow: [
      ['them', 'La Biblia apoya la esclavitud.'],
      ['you', '¿Qué dice la Biblia sobre secuestrar a una persona para venderla?'],
      ['them', 'No lo sé.'],
      ['you', 'Que se castigaba con la muerte (Éx 21:16). Esa era la base de la trata atlántica.'],
      ['you', '¿Y por qué crees tú que la esclavitud está mal?'],
      ['land', 'La convicción de que todo ser humano tiene igual dignidad viene de la imagen de Dios. Es la convicción que movió a los abolicionistas.']
    ],
    answers: [
      ['Aclarar', 'En Israel, la «servidumbre» era sobre todo una forma de pagar deudas, normalmente temporal (Éx 21:2; Dt 15:12-15). El secuestro de personas se castigaba con la muerte (Éx 21:16) y no se debía devolver al esclavo fugitivo (Dt 23:15-16). Pablo incluye a los «secuestradores» entre los transgresores (1 Tim 1:10). Los esclavos extranjeros, en cambio, podían serlo de por vida (Lv 25:44-46), y no hay que esconderlo. No es la esclavitud racial de la época moderna.'],
      ['Historia', 'Hubo cristianos en ambos bandos, y algunos usaron la Biblia para defender la esclavitud. Pero los movimientos que acabaron con ella los encabezaron sobre todo cristianos: Bartolomé de las Casas defendió a los indígenas de América; William Wilberforce dedicó décadas a acabar con la trata británica, por razones expresamente cristianas. En 1537 el papa Pablo III condenó la esclavización de los indígenas americanos.'],
      ['Fundamento', 'Si la esclavitud está objetivamente mal, y no solo nos desagrada, existe una ley moral objetiva. Es una idea teísta. La Biblia dio a los abolicionistas su premisa: todos hechos a imagen de Dios y uno en Cristo (Gál 3:28; Flm 16).']
    ],
    facts: [['Sublimis Deus (1537), de Pablo III, sobre la libertad de los indígenas.', 'Pablo III, Sublimis Deus (1537)'], ['Las Casas, Brevísima relación de la destrucción de las Indias (1552).', 'B. de las Casas (1552)']],
    defuse: 'Reconoce el dolor: la esclavitud es una herida profunda en la historia, y hubo quien citó la Biblia para defenderla. Coincide en que fue un mal; luego pregunta de dónde viene esa convicción.',
    refs: ['Éxodo 21:16', 'Deuteronomio 23:15-16', '1 Timoteo 1:10', 'Filemón 15-16', 'Gálatas 3:28']
  }
});

Q({ id: 'ot-moral-monster', g: 'bible', heat: 2, moves: ['ground', 'facts', 'clarify'],
  en: {
    q: 'The God of the Old Testament is a moral monster.',
    clarify: ['By what standard do you judge God?', 'Which passages do you have in mind?'],
    assume: ['That there is an objective moral standard by which God can be judged.', 'That God acted on impulse, without warning or reason.', 'That ancient war language is meant literally in every detail.'],
    flow: [
      ['them', 'The OT God is a monster.'],
      ['you', 'Monster according to what standard? Is it objective?'],
      ['fork', ['If no: it\'s your preference against God\'s.', 'If yes: where does that standard come from without God?']],
      ['you', 'And did God judge Canaan suddenly, or after centuries of warning?'],
      ['land', 'The OT shows a God slow to anger, who judges evil after long patience, and whose final answer to evil is the cross.']
    ],
    answers: [
      ['Ground', 'To call God a "monster" assumes an objective moral law that God is breaking. Where does that law come from, if there is no God? The objection borrows the moral seriousness it gets from the Bible.'],
      ['Context', 'God waited over 400 years before judging the Canaanites, "for the iniquity of the Amorites is not yet complete" (Gen 15:16). Their practices included child sacrifice (Lev 18:21; Deut 12:31). God also judged Israel when it did the same. And He says: "I take no pleasure in the death of the wicked" (Ezek 33:11).'],
      ['Language', 'Ancient Near Eastern war reports used sweeping, hyperbolic language ("utterly destroyed") also found in other nations\' records. The same books that say "all" were destroyed later mention survivors. See Paul Copan, *Is God a Moral Monster?*']
    ],
    facts: [['On ANE hyperbole and the Canaanite conquest.', 'P. Copan, Is God a Moral Monster? (2011)']],
    defuse: 'Admit these texts are hard. Christians wrestle with them too. Honesty here earns you a hearing.',
    refs: ['Genesis 15:16', 'Leviticus 18:21-25', 'Ezekiel 33:11', 'Exodus 34:6-7']
  },
  es: {
    q: 'El Dios del Antiguo Testamento es un monstruo moral.',
    clarify: ['¿Con qué criterio juzgas a Dios?', '¿En qué pasajes piensas?'],
    assume: ['Que existe un criterio moral objetivo con el que juzgar a Dios.', 'Que Dios actuó por impulso, sin aviso ni razón.', 'Que el lenguaje bélico antiguo es literal en cada detalle.'],
    flow: [
      ['them', 'El Dios del AT es un monstruo.'],
      ['you', '¿Monstruo según qué criterio? ¿Es objetivo?'],
      ['fork', ['Si no: es tu preferencia contra la de Dios.', 'Si sí: ¿de dónde sale ese criterio sin Dios?']],
      ['you', '¿Juzgó Dios a Canaán de repente, o tras siglos de aviso?'],
      ['land', 'El AT muestra a un Dios lento para la ira, que juzga el mal tras larga paciencia, y cuya respuesta final al mal es la cruz.']
    ],
    answers: [
      ['Fundamento', 'Llamar «monstruo» a Dios supone una ley moral objetiva que Dios estaría violando. ¿De dónde sale esa ley si no hay Dios? La objeción toma prestada la seriedad moral que recibe de la Biblia.'],
      ['Contexto', 'Dios esperó más de 400 años antes de juzgar a los cananeos, «porque aún no ha llegado a su colmo la maldad del amorreo» (Gn 15:16). Sus prácticas incluían el sacrificio de niños (Lv 18:21; Dt 12:31). Dios también juzgó a Israel cuando hizo lo mismo. Y dice: «No quiero la muerte del impío» (Ez 33:11).'],
      ['Lenguaje', 'Los relatos bélicos del antiguo Oriente Próximo usaban un lenguaje hiperbólico («destruyó por completo») que aparece también en crónicas de otros pueblos. Los mismos libros que dicen que «todos» fueron destruidos mencionan después supervivientes. Véase Paul Copan, *Is God a Moral Monster?*']
    ],
    facts: [['Sobre la hipérbole antigua y la conquista de Canaán.', 'P. Copan, Is God a Moral Monster? (2011)']],
    defuse: 'Admite que son textos difíciles. Los cristianos también luchamos con ellos. Esa honestidad te gana que te escuchen.',
    refs: ['Génesis 15:16', 'Levítico 18:21-25', 'Ezequiel 33:11', 'Éxodo 34:6-7']
  }
});

Q({ id: 'all-religions-same', g: 'bible', heat: 2, moves: ['clarify', 'suicide', 'facts'],
  en: {
    q: 'All religions are basically the same. Isn\'t it arrogant to say Jesus is the only way?',
    clarify: ['Same in what sense? Same moral teaching, or same claims about God?', 'Is your view, that all are equally valid, the only right one?'],
    assume: ['That all religions agree on what matters most.', 'That saying "this is the truth" is arrogant, but only when other people say it.'],
    flow: [
      ['them', 'All religions lead to God.'],
      ['you', 'Christianity says Jesus died on a cross. Islam says He didn\'t. Can both be true?'],
      ['them', 'No, but the details don\'t matter.'],
      ['you', 'Is whether Jesus died a detail? It\'s the centre of Christianity.'],
      ['you', 'And isn\'t saying "all religions are equal" a claim that everyone who disagrees is wrong?'],
      ['land', 'Religions contradict each other on essentials. The question is not who is humble, but who is right.']
    ],
    answers: [
      ['Short', 'Religions share some moral teachings, but contradict each other on the biggest questions: Is God personal? Did Jesus die and rise? Is salvation earned or a gift? Contradictory claims cannot all be true.'],
      ['Elephant', 'In the parable of the blind men and the elephant, each touches one part and thinks he knows the whole. But the story only works because the narrator sees the whole elephant. Whoever tells it claims the very privileged view he denies to everyone else. (Lesslie Newbigin)'],
      ['Arrogance', 'Jesus\' claim is not that Christians are better, but that He is the way (John 14:6). If it is true, it is not arrogant to repeat it; it would be unkind to hide it.']
    ],
    facts: [['On the elephant parable.', 'L. Newbigin, The Gospel in a Pluralist Society (1989)']],
    defuse: 'Ask: "Do you consider yourself a tolerant person? Then we can disagree about which religion is true and still respect each other."',
    refs: ['John 14:6', 'Acts 4:12', '1 Timothy 2:5']
  },
  es: {
    q: 'Todas las religiones son básicamente iguales. ¿No es arrogante decir que Jesús es el único camino?',
    clarify: ['¿Iguales en qué? ¿En moral, o en lo que dicen de Dios?', '¿Tu visión, que todas valen lo mismo, es la única correcta?'],
    assume: ['Que las religiones coinciden en lo esencial.', 'Que decir «esto es la verdad» es arrogante, pero solo cuando lo dicen otros.'],
    flow: [
      ['them', 'Todas las religiones llevan a Dios.'],
      ['you', 'El cristianismo dice que Jesús murió en una cruz. El islam dice que no. ¿Pueden ser ciertas ambas?'],
      ['them', 'No, pero los detalles no importan.'],
      ['you', '¿Es un detalle si Jesús murió? Es el centro del cristianismo.'],
      ['you', '¿Y decir «todas las religiones valen lo mismo» no es afirmar que quien discrepa se equivoca?'],
      ['land', 'Las religiones se contradicen en lo esencial. La pregunta no es quién es humilde, sino quién tiene razón.']
    ],
    answers: [
      ['Breve', 'Las religiones comparten algunas enseñanzas morales, pero se contradicen en las grandes preguntas: ¿Dios es personal? ¿Murió Jesús y resucitó? ¿La salvación se gana o se regala? Afirmaciones contradictorias no pueden ser todas ciertas.'],
      ['El elefante', 'En la parábola de los ciegos y el elefante, cada uno toca una parte y cree conocer el todo. Pero la historia solo funciona porque el narrador ve el elefante entero. Quien la cuenta reclama justo la visión privilegiada que niega a los demás. (Lesslie Newbigin)'],
      ['Arrogancia', 'Jesús no afirma que los cristianos sean mejores, sino que Él es el camino (Juan 14:6). Si es verdad, repetirlo no es arrogante; ocultarlo sería poco amable.']
    ],
    facts: [['Sobre la parábola del elefante.', 'L. Newbigin, The Gospel in a Pluralist Society (1989)']],
    defuse: 'Pregunta: «¿Te consideras una persona tolerante? Entonces podemos discrepar sobre qué religión es verdadera y seguir respetándonos».',
    refs: ['Juan 14:6', 'Hechos 4:12', '1 Timoteo 2:5']
  }
});

Q({ id: 'jesus-never-claimed-god', g: 'bible', heat: 1, moves: ['facts', 'clarify'],
  en: {
    q: 'Jesus never claimed to be God. That was invented later.',
    clarify: ['How would a first-century Jew claim to be God?', 'Why was Jesus executed for blasphemy?'],
    assume: ['That only the exact words "I am God" count.', 'That Jesus claims to be God only in texts written much later.'],
    flow: [
      ['them', 'Jesus never said He was God.'],
      ['you', 'Who can forgive sins against God?'],
      ['them', 'Only God, I suppose.'],
      ['you', 'Jesus forgave sins, and the scribes said: "Who can forgive sins but God alone?" (Mark 2:7).'],
      ['land', 'Jesus claimed what only God can claim, in the earliest Gospel, in terms His hearers understood well enough to call it blasphemy.']
    ],
    answers: [
      ['Actions', 'Jesus forgave sins (Mark 2:5-7), accepted worship (Matt 14:33; John 20:28), and called Himself Lord of the Sabbath (Mark 2:28). Each one claims a divine prerogative. These are in Mark, usually considered the earliest Gospel.'],
      ['Words', 'At His trial, Jesus called Himself the Son of Man "coming with the clouds of heaven" (Mark 14:62), applying Daniel 7 to Himself. The high priest tore his robes: blasphemy. In John 8:58 He said "before Abraham was, I am", and they picked up stones.'],
      ['Trilemma', 'Someone who says what Jesus said is either lying, deluded, or telling the truth. "Just a good teacher" is not an option He left open. (C. S. Lewis)']
    ],
    facts: [['The oldest manuscripts of John 1:18 call Jesus μονογενὴς θεός, "the only God".', 'NA28, John 1:18; B. Metzger, A Textual Commentary on the Greek New Testament (2nd ed., 1994)']],
    refs: ['Mark 2:5-12', 'Mark 14:61-64', 'Daniel 7:13-14', 'John 8:58-59', 'John 10:30-33', 'John 20:28', 'John 1:18']
  },
  es: {
    q: 'Jesús nunca dijo ser Dios. Eso se inventó después.',
    clarify: ['¿Cómo afirmaría un judío del siglo I ser Dios?', '¿Por qué ejecutaron a Jesús por blasfemia?'],
    assume: ['Que solo cuentan las palabras exactas «soy Dios».', 'Que Jesús solo dice ser Dios en textos escritos mucho después.'],
    flow: [
      ['them', 'Jesús nunca dijo que era Dios.'],
      ['you', '¿Quién puede perdonar pecados cometidos contra Dios?'],
      ['them', 'Solo Dios, supongo.'],
      ['you', 'Jesús perdonó pecados, y los escribas dijeron: «¿Quién puede perdonar pecados sino solo Dios?» (Mc 2:7).'],
      ['land', 'Jesús reclamó lo que solo Dios puede reclamar, en el Evangelio más antiguo, en términos que sus oyentes entendieron lo bastante como para llamarlo blasfemia.']
    ],
    answers: [
      ['Hechos', 'Jesús perdonó pecados (Mc 2:5-7), aceptó adoración (Mt 14:33; Jn 20:28) y se llamó Señor del sábado (Mc 2:28). Cada cosa reclama una prerrogativa divina. Están en Marcos, normalmente considerado el Evangelio más antiguo.'],
      ['Palabras', 'En su juicio, Jesús se llamó el Hijo del Hombre «que viene con las nubes del cielo» (Mc 14:62), aplicándose Daniel 7. El sumo sacerdote rasgó sus vestiduras: blasfemia. En Juan 8:58 dijo «antes que Abraham fuese, yo soy», y tomaron piedras.'],
      ['Trilema', 'Quien dice lo que dijo Jesús o miente, o delira, o dice la verdad. «Solo un buen maestro» no es una opción que Él dejara abierta. (C. S. Lewis)']
    ],
    facts: [['Los manuscritos más antiguos de Juan 1:18 llaman a Jesús μονογενὴς θεός, «el Dios unigénito».', 'NA28, Juan 1:18; B. Metzger, A Textual Commentary on the Greek New Testament (2.ª ed., 1994)']],
    refs: ['Marcos 2:5-12', 'Marcos 14:61-64', 'Daniel 7:13-14', 'Juan 8:58-59', 'Juan 10:30-33', 'Juan 20:28', 'Juan 1:18']
  }
});

Q({ id: 'resurrection-impossible', g: 'bible', heat: 1, moves: ['clarify', 'facts', 'burden'],
  en: {
    q: 'Dead people don\'t rise. The resurrection is impossible.',
    clarify: ['Do you mean dead people don\'t rise naturally, or that God could not raise them?', 'If God exists, is a resurrection impossible?'],
    assume: ['That a miracle can be ruled out before looking at the evidence.', 'That Christians claim Jesus rose by natural means.'],
    flow: [
      ['them', 'Dead people don\'t rise.'],
      ['you', 'Agreed. Naturally, they don\'t. Christians don\'t claim Jesus rose naturally.'],
      ['you', 'So the question is: does God exist? If He does, could He raise someone?'],
      ['them', 'I suppose so.'],
      ['land', 'Then let\'s look at the evidence, without deciding the answer in advance.']
    ],
    answers: [
      ['Logic', 'Of course dead people don\'t rise by natural causes. That is precisely why the resurrection would be a sign. Ruling it out in advance assumes there is no God, which is the question under discussion.'],
      ['Minimal facts', 'Most scholars, including skeptics, accept: Jesus died by crucifixion; His disciples sincerely believed they saw Him risen; the persecutor Paul was converted; James, His skeptical brother, was converted; the tomb was found empty (a majority view). The resurrection explains all of them. (Gary Habermas)'],
      ['Early', 'The creed in 1 Corinthians 15:3-8 lists the witnesses and is dated by most scholars to within a few years of the crucifixion. Too early for legend.']
    ],
    facts: [['The "minimal facts" approach.', 'G. Habermas & M. Licona, The Case for the Resurrection of Jesus (2004)']],
    refs: ['1 Corinthians 15:3-8', 'Acts 2:22-32', 'Matthew 28']
  },
  es: {
    q: 'Los muertos no resucitan. La resurrección es imposible.',
    clarify: ['¿Quieres decir que no resucitan de forma natural, o que Dios no podría resucitarlos?', 'Si Dios existe, ¿es imposible una resurrección?'],
    assume: ['Que se puede descartar un milagro antes de mirar las pruebas.', 'Que los cristianos dicen que Jesús resucitó por medios naturales.'],
    flow: [
      ['them', 'Los muertos no resucitan.'],
      ['you', 'De acuerdo. De forma natural, no. Los cristianos no decimos que Jesús resucitara de forma natural.'],
      ['you', 'Así que la pregunta es: ¿existe Dios? Si existe, ¿podría resucitar a alguien?'],
      ['them', 'Supongo que sí.'],
      ['land', 'Entonces miremos las pruebas sin decidir la respuesta de antemano.']
    ],
    answers: [
      ['Lógica', 'Claro que los muertos no resucitan por causas naturales. Precisamente por eso la resurrección sería una señal. Descartarla de antemano supone que no hay Dios, que es justo lo que se discute.'],
      ['Hechos mínimos', 'La mayoría de los especialistas, incluidos escépticos, aceptan: Jesús murió crucificado; sus discípulos creyeron sinceramente verle resucitado; Pablo, el perseguidor, se convirtió; Santiago, su hermano escéptico, se convirtió; la tumba se encontró vacía (postura mayoritaria). La resurrección los explica todos. (Gary Habermas)'],
      ['Temprano', 'El credo de 1 Corintios 15:3-8 enumera a los testigos y la mayoría de los especialistas lo fechan pocos años después de la crucifixión. Demasiado pronto para una leyenda.']
    ],
    facts: [['El enfoque de los «hechos mínimos».', 'G. Habermas y M. Licona, The Case for the Resurrection of Jesus (2004)']],
    refs: ['1 Corintios 15:3-8', 'Hechos 2:22-32', 'Mateo 28']
  }
});

/* Wave 9: the Bible & Jesus */
Q({ id: 'prophecy-after-fact', g: 'bible', heat: 1, moves: ['facts', 'burden'],
  en: {
    q: 'The prophecies were written after the events they "predict".',
    clarify: ['Which prophecy do you have in mind?', 'When would the text have to have been written for your objection to hold?'],
    assume: ['That every text that predicts something was written after it happened.', 'That prophecy is the only reason Christians trust the Bible.'],
    flow: [
      ['them', 'The prophecies were written after the events.'],
      ['you', 'Which one? Isaiah 53, or Daniel 9?'],
      ['them', 'Both, surely.'],
      ['you', 'The great Isaiah scroll from Qumran is dated about 125 BC: a century before Jesus. It already contains Isaiah 53.'],
      ['you', 'And Daniel 9 counts out a time for an "anointed one" who is cut off; even critics date Daniel a century and a half before the temple fell.'],
      ['land', 'Either the predictions came early and were fulfilled, or the text still points to a coming figure. The objection does not explain either.']
    ],
    answers: [
      ['Isaiah 53', 'The great Isaiah scroll (1QIsaa) was copied around 125 BC and already contains Isaiah 53: a servant who suffers and dies for the sins of others. That is at least a century before Jesus. Whatever Isaiah 53 means, it cannot have been written after His death.'],
      ['Daniel 9', 'Even the mainstream critical date for Daniel is around 165 BC. Yet Daniel 9 counts "seventy weeks" from the decree to rebuild Jerusalem until an "anointed one" who is cut off, with the city and sanctuary destroyed after (Dan 9:25-26). On any dating, the passage points past its own writing to a coming figure.'],
      ['Honesty', 'Some prophecies are easier to date late, and critics use that. Fair. Say where a prophecy is debated instead of overclaiming. The ones that survive the test — Isaiah 53 in a pre-Christian scroll, Daniel\'s countdown — put the burden back: if this is coincidence, it is a strange one.']
    ],
    comebacks: [
      ['Isaiah 53 is about Israel, not Jesus.', 'The servant dies for "our" sins, while Israel is the "our" he dies for; the text distinguishes them (Isa 53:8, 11). And the scroll predates Jesus by a century. The real question is who the servant is, not when the text was written.'],
      ['Daniel was written in the second century BC.', 'Then the visions of the empires are history, but the countdown of Daniel 9 still runs past 165 BC to an anointed one cut off before the sanctuary falls (Dan 9:26). A late date does not erase the prediction; it relocates it.']
    ],
    facts: [['The great Isaiah scroll (1QIsaa), dated c. 125 BC, contains Isaiah 53.', 'Israel Museum, Shrine of the Book'], ['Critical scholarship dates Daniel c. 165 BC; Daniel 9:26 has the anointed one cut off before the destruction of the sanctuary.', 'J. J. Collins, Daniel (Hermeneia, 1993)']],
    refs: ['Isaiah 53:5-6', 'Daniel 9:24-26', '2 Peter 1:19-21']
  },
  es: {
    q: 'Las profecías se escribieron después de los hechos que «predicen».',
    clarify: ['¿En qué profecía piensas?', '¿Cuándo tendría que haberse escrito el texto para que tu objeción fuera cierta?'],
    assume: ['Que todos los textos que predicen algo se escribieron después de que ocurriera.', 'Que la profecía es la única razón por la que los cristianos confían en la Biblia.'],
    flow: [
      ['them', 'Las profecías se escribieron después de los hechos.'],
      ['you', '¿Cuál? ¿Isaías 53, o Daniel 9?'],
      ['them', 'Las dos, seguro.'],
      ['you', 'El gran rollo de Isaías de Qumrán está datado hacia el 125 a. C.: un siglo antes de Jesús. Y ya contiene Isaías 53.'],
      ['you', 'Y Daniel 9 cuenta un plazo para un «ungido» que es cortado; incluso los críticos fechan Daniel siglo y medio antes de la caída del templo.'],
      ['land', 'O las predicciones llegaron temprano y se cumplieron, o el texto sigue apuntando a alguien que vendrá. La objeción no explica ninguna de las dos cosas.']
    ],
    answers: [
      ['Isaías 53', 'El gran rollo de Isaías (1QIsaa) se copió hacia el 125 a. C. y ya contiene Isaías 53: un siervo que sufre y muere por los pecados de otros. Eso es al menos un siglo antes de Jesús. Signifique lo que signifique Isaías 53, no pudo escribirse después de su muerte.'],
      ['Daniel 9', 'Incluso la fecha crítica habitual para Daniel ronda el 165 a. C. Y sin embargo Daniel 9 cuenta «setenta semanas» desde el decreto de reconstruir Jerusalén hasta un «ungido» que es cortado, con la ciudad y el santuario destruidos después (Dn 9:25-26). Con cualquier fecha, el pasaje apunta más allá de su propia escritura, a alguien que vendrá.'],
      ['Honestidad', 'Algunas profecías se pueden fechar tardías con facilidad, y los críticos lo aprovechan. Es justo. Di cuándo una profecía está en debate, en vez de exagerar. Las que superan la prueba —Isaías 53 en un rollo anterior a Jesús, la cuenta de Daniel— devuelven la carga: si esto es casualidad, es una casualidad extraña.']
    ],
    comebacks: [
      ['Isaías 53 habla de Israel, no de Jesús.', 'El siervo muere por los pecados de «nosotros», y el «nosotros» por el que muere es Israel; el texto los distingue (Is 53:8, 11). Y el rollo es un siglo anterior a Jesús. La cuestión es quién es el siervo, no cuándo se escribió el texto.'],
      ['Daniel se escribió en el siglo II a. C.', 'Entonces las visiones de los imperios son historia, pero la cuenta de Daniel 9 sigue corriendo más allá del 165 a. C. hasta un ungido cortado antes de la caída del santuario (Dn 9:26). Una fecha tardía no borra la predicción; la recoloca.']
    ],
    facts: [['El gran rollo de Isaías (1QIsaa), datado hacia el 125 a. C., contiene Isaías 53.', 'Museo de Israel, Santuario del Libro'], ['La crítica fecha Daniel hacia el 165 a. C.; Daniel 9:26 sitúa al ungido cortado antes de la destrucción del santuario.', 'J. J. Collins, Daniel (Hermeneia, 1993)']],
    refs: ['Isaías 53:5-6', 'Daniel 9:24-26', '2 Pedro 1:19-21']
  },
  read: [['evidence-demands', null, 'Fulfilled prophecy, passage by passage.', 'La profecía cumplida, pasaje a pasaje.']]
});

Q({ id: 'bible-facts-wrong', g: 'bible', heat: 1, moves: ['clarify', 'facts'],
  en: {
    q: 'The Bible gets its facts wrong: bats are birds, pi equals 3, the mustard seed is the smallest.',
    clarify: ['Should an ancient text be read by its own way of classifying things, or by ours?', 'Which of these bothers you most?'],
    assume: ['That an ancient text must classify animals the way modern biology does.', 'That rounding a number or using a common saying is making a mistake.', 'That the Bible claims to be a science textbook.'],
    flow: [
      ['them', 'The Bible says bats are birds and pi is 3. Wrong.'],
      ['you', 'What does "bird" mean in Leviticus 11?'],
      ['them', 'A feathered animal, I suppose.'],
      ['you', 'The Hebrew word means "flying creatures": a category of movement, not modern zoology. And "pi is 3" is a round number, normal in the ancient world.'],
      ['you', 'The question is what the text means to say, in its own categories.'],
      ['land', 'The Bible was never a science textbook. Read it for what it claims to be, and most "errors" evaporate.']
    ],
    answers: [
      ['Categories', 'Leviticus 11 lists the bat among "flying creatures" (Hebrew ôph): the category is locomotion, not zoology. Ancient lists group by habitat and movement, as we group "seafood". That is a different classification, not a mistake.'],
      ['Numbers', '1 Kings 7:23 gives a basin ten cubits across and thirty around: pi as 3, not 3.14. Ancient writers used round numbers all the time, as we do ("the stadium holds 50,000"). The text gives dimensions for building, not a geometry lesson. No ancient reader took it for one.'],
      ['Proverbs', 'Jesus calls the mustard seed "the smallest of all the seeds" (Mark 4:31). Botanically there are smaller seeds; rhetorically the mustard seed was proverbial in Jewish speech for the tiniest thing. Hyperbole and proverb are not error. Only a wooden reading makes them one.']
    ],
    comebacks: [
      ['If it\'s not a science book, why trust its history?', 'Each genre is read by its own rules: a poem as poetry, a newspaper as news. The Gospels read like ancient history, with places, rulers and dates (Luke 3:1-2). Test them by the standards of history, not by a category they never claimed.'],
      ['A book from God would be more precise.', 'Then God would have to write a modern textbook that no ancient reader could understand. He speaks to a people, in their language, with their categories, which is what any good teacher does.']
    ],
    facts: [['The Hebrew word in Leviticus 11 means "flying creatures", not the zoological class Aves.', 'G. Archer, Encyclopedia of Bible Difficulties (1982)'], ['Pi as 3 in 1 Kings 7:23 reflects the ancient practice of round numbers.', 'J. Haley, An Examination of the Alleged Discrepancies of the Bible (1874)']],
    refs: ['Leviticus 11:13-19', '1 Kings 7:23', '2 Chronicles 4:2', 'Mark 4:30-32']
  },
  es: {
    q: 'La Biblia se equivoca en datos: dice que el murciélago es un ave, que pi vale 3 y que la semilla de mostaza es la más pequeña.',
    clarify: ['¿Hay que leer un texto antiguo con su forma de clasificar las cosas, o con la nuestra?', '¿Cuál de estos casos te molesta más?'],
    assume: ['Que un texto antiguo tiene que clasificar los animales como la biología moderna.', 'Que redondear una cifra o usar un dicho popular es cometer un error.', 'Que la Biblia pretende ser un libro de ciencias.'],
    flow: [
      ['them', 'La Biblia dice que los murciélagos son aves y que pi es 3. Mal.'],
      ['you', '¿Qué significa «ave» en Levítico 11?'],
      ['them', 'Un animal con plumas, supongo.'],
      ['you', 'La palabra hebrea significa «seres voladores»: una categoría de movimiento, no la zoología moderna. Y «pi es 3» es un número redondeado, normal en la Antigüedad.'],
      ['you', 'La cuestión es qué quiere decir el texto, en sus propias categorías.'],
      ['land', 'La Biblia nunca fue un libro de ciencias. Léela como lo que afirma ser, y la mayoría de los «errores» se evaporan.']
    ],
    answers: [
      ['Categorías', 'Levítico 11 enumera al murciélago entre los «seres voladores» (hebreo ôph): la categoría es la locomoción, no la zoología. Las listas antiguas agrupan por hábitat y movimiento, como nosotros agrupamos el «marisco». Es una clasificación distinta, no un error.'],
      ['Números', '1 Reyes 7:23 da para la pila diez codos de diámetro y treinta de circunferencia: pi como 3, no como 3,14. Los escritores antiguos redondeaban todo el tiempo, como hacemos nosotros («el estadio tiene 50.000 plazas»). El texto da medidas para construir, no una lección de geometría. Ningún lector antiguo lo tomó por una.'],
      ['Proverbios', 'Jesús llama a la semilla de mostaza «la más pequeña de todas las semillas» (Mc 4:31). Botánicamente hay semillas menores; retóricamente, la de mostaza era proverbial en el habla judía para lo más diminuto. La hipérbole y el proverbio no son errores. Solo una lectura de madera los convierte en uno.']
    ],
    comebacks: [
      ['Si no es un libro de ciencias, ¿por qué fiarse de su historia?', 'Cada género se lee con sus reglas: el poema como poesía, el periódico como noticia. Los Evangelios se leen como historia antigua, con lugares, gobernantes y fechas (Lc 3:1-2). Ponlos a prueba con los criterios de la historia, no con una categoría que nunca reclamaron.'],
      ['Un libro de Dios sería más preciso.', 'Entonces Dios tendría que escribir un manual moderno que ningún lector antiguo pudiera entender. Habla a un pueblo, en su lengua, con sus categorías, que es lo que hace todo buen maestro.']
    ],
    facts: [['La palabra hebrea de Levítico 11 significa «seres voladores», no la clase zoológica Aves.', 'G. Archer, Encyclopedia of Bible Difficulties (1982)'], ['El pi de 3 en 1 Reyes 7:23 refleja la costumbre antigua de los números redondos.', 'J. Haley, An Examination of the Alleged Discrepancies of the Bible (1874)']],
    refs: ['Levítico 11:13-19', '1 Reyes 7:23', '2 Crónicas 4:2', 'Marcos 4:30-32']
  },
  read: [['archer-difficulties', null, 'Dozens of such cases, examined one by one.', 'Decenas de casos así, examinados uno a uno.'], ['haley-discrepancies']]
});

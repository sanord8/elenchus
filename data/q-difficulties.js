/* Wave 9: solved cases. Each entry takes one famous alleged contradiction and works it through honestly. */
Q({ id: 'judas-death', g: 'difficulties', heat: 1, moves: ['facts', 'clarify'],
  en: {
    q: 'Judas died twice: hanged in Matthew, burst open in Acts.',
    clarify: ['Can\'t two texts tell of the same death by focusing on different moments?', 'What exactly do the two verses claim?'],
    assume: ['That two descriptions of one death are two deaths.', 'That the accounts were written to agree word for word.'],
    flow: [
      ['them', 'Matthew says Judas hanged himself; Acts says he fell and burst open. Contradiction.'],
      ['you', 'Matthew says he died by hanging (Matt 27:5). Acts describes what happened to the body (Acts 1:18).'],
      ['them', 'How do you get from hanging to bursting open?'],
      ['you', 'A hanged body that falls — from a branch or over a cliff — lands "headlong" and bursts. Two moments, one death.'],
      ['land', 'The harder question is why the accounts differ at all: independent witnesses rarely line up in details.']
    ],
    answers: [
      ['Two moments', 'Matthew records the manner of death: Judas hanged himself (Matt 27:5). Acts records what became of the body: falling headlong, he burst open in the field bought with the betrayal money (Acts 1:18). A hanged corpse that falls can land exactly as Acts describes. One death, described at two moments.'],
      ['The land', 'Both texts connect the field to the blood money: Matthew has the priests buy the potter\'s field with it (Matt 27:7); Acts calls it the "Field of Blood" because Judas acquired it with his wages (Acts 1:18-19). Two angles on the same purchase, as any two witnesses would tell it.']
    ],
    comebacks: [
      ['That\'s special pleading. You just harmonise anything.', 'The test is not whether a harmony is possible but whether it fits the words without twisting them. "He died by hanging" and "his body fell and burst" are different claims that can both be true. That is not pleading; it is reading.'],
      ['The field stories contradict too.', 'Both say the money bought the field and both call it a field of blood (Matt 27:7-8; Acts 1:18-19). The accounts differ on who did the buying — priests or Judas\'s money — which is the normal variation of independent witnesses.']
    ],
    facts: [['A harmonisation of the two accounts, with the lexical options for "headlong" (πρηνής).', 'G. Archer, Encyclopedia of Bible Difficulties (1982)']],
    refs: ['Matthew 27:3-8', 'Acts 1:18-19']
  },
  es: {
    q: 'Judas murió dos veces: ahorcado en Mateo, reventado en Hechos.',
    clarify: ['¿No pueden dos textos contar la misma muerte fijándose en momentos distintos?', '¿Qué afirman exactamente los dos versículos?'],
    assume: ['Que dos descripciones de una muerte son dos muertes.', 'Que los relatos se escribieron para coincidir palabra por palabra.'],
    flow: [
      ['them', 'Mateo dice que Judas se ahorcó; Hechos, que cayó y se reventó. Contradicción.'],
      ['you', 'Mateo dice que murió ahorcado (Mt 27:5). Hechos describe lo que le pasó al cuerpo (Hch 1:18).'],
      ['them', '¿Cómo pasas de ahorcarse a reventarse?'],
      ['you', 'Un cuerpo ahorcado que cae —de una rama o por un despeñadero— se estrella «de cabeza» y se abre. Dos momentos, una sola muerte.'],
      ['land', 'La pregunta más difícil es por qué los relatos difieren: los testigos independientes rara vez coinciden en los detalles.']
    ],
    answers: [
      ['Dos momentos', 'Mateo recoge la forma de morir: Judas se ahorcó (Mt 27:5). Hechos recoge lo que fue del cuerpo: cayó de cabeza y se reventó en el campo comprado con el dinero de la traición (Hch 1:18). Un cadáver ahorcado que cae puede quedar exactamente como describe Hechos. Una muerte, descrita en dos momentos.'],
      ['El campo', 'Los dos textos unen el campo al dinero de sangre: Mateo hace que los sacerdotes compren con él el campo del alfarero (Mt 27:7); Hechos lo llama «Campo de Sangre» porque Judas lo adquirió con su salario (Hch 1:18-19). Dos ángulos de la misma compra, como la contarían dos testigos.']
    ],
    comebacks: [
      ['Eso es hacer trampa. Así armonizas cualquier cosa.', 'La prueba no es si una armonía es posible, sino si encaja con las palabras sin retorcerlas. «Murió ahorcado» y «su cuerpo cayó y se reventó» son afirmaciones distintas que pueden ser ciertas a la vez. Eso no es trampa; es leer.'],
      ['Las historias del campo también se contradicen.', 'Ambas dicen que el dinero compró el campo y ambas lo llaman campo de sangre (Mt 27:7-8; Hch 1:18-19). Difieren en quién hizo la compra —los sacerdotes o el dinero de Judas—, la variación normal entre testigos independientes.']
    ],
    facts: [['Una armonización de los dos relatos, con las opciones léxicas de «de cabeza» (πρηνής).', 'G. Archer, Encyclopedia of Bible Difficulties (1982)']],
    refs: ['Mateo 27:3-8', 'Hechos 1:18-19']
  },
  voices: [
    { by: 'archer', book: 'archer-difficulties', exact: false,
      en: 'Archer treats each alleged contradiction as a case file: what each verse actually claims, what the original languages allow, and what external evidence bears on it. His rule is that an apparent conflict is not a proven contradiction until every reasonable explanation fails.',
      es: 'Archer trata cada supuesta contradicción como un expediente: qué afirma en realidad cada versículo, qué permiten las lenguas originales y qué dice la evidencia externa. Su regla: un conflicto aparente no es una contradicción probada hasta que falla toda explicación razonable.' }
  ]
});

Q({ id: 'ahaziah-age', g: 'difficulties', heat: 1, moves: ['facts', 'clarify'],
  en: {
    q: 'Ahaziah was 22 in Kings and 42 in Chronicles. Clear error.',
    clarify: ['If it is a copyist\'s slip in one verse, does that make the Bible "full of errors"?', 'What do scholars do when two ancient copies give different numbers?'],
    assume: ['That a number slip in one copy means the whole text is unreliable.', 'That the two verses cannot be reconciled.'],
    flow: [
      ['them', '2 Kings 8:26 says Ahaziah was 22; 2 Chronicles 22:2 says 42. One of them is wrong.'],
      ['you', 'Probably. And the question is which, and why.'],
      ['them', 'So the Bible does contain errors?'],
      ['you', 'A copyist wrote one Hebrew letter wrong. We can show it: the ancient Greek and Syriac versions read 22.'],
      ['land', 'A known scribal slip, caught by comparing copies, is how careful transmission works — not a reason to distrust the whole.']
    ],
    answers: [
      ['The slip', '2 Kings 8:26 gives Ahaziah\'s age as 22; 2 Chronicles 22:2 in the standard Hebrew text says 42. His father died at 40 (2 Chr 21:20), so 42 is impossible for the son. A copyist confused two similar Hebrew letters. The ancient Greek (Septuagint) and Syriac translations of Chronicles read 22, preserving the original.'],
      ['Why it matters', 'We could not catch the slip if we had only one copy. Thousands of manuscripts let scholars compare and spot exactly this kind of error. No doctrine, no event, no teaching hangs on Ahaziah\'s age. The system of transmission is self-correcting.']
    ],
    comebacks: [
      ['So the original Bible is lost. We only have copies with errors.', 'Every ancient book survives in copies with slips. The difference is that the Bible\'s copies are thousands, and close in time, so the slips are visible and fixable. That is why your Bible footnotes them instead of hiding them.'],
      ['If God inspired it, He would have prevented slips.', 'Inspiration is about the message God speaks through human writers; the Bible never claims God dictated every copy. The message we can reconstruct is reliable — as this very case shows.']
    ],
    facts: [['The Septuagint and Syriac read 22 for Ahaziah\'s age at 2 Chronicles 22:2.', 'Septuagint (LXX) and Peshitta, 2 Chronicles 22:2'], ['His father Jehoram died aged 40, making 42 impossible for Ahaziah.', '2 Chronicles 21:5, 20']],
    refs: ['2 Kings 8:26', '2 Chronicles 22:2', '2 Chronicles 21:5, 20']
  },
  es: {
    q: 'Ocozías tenía 22 años en Reyes y 42 en Crónicas. Error claro.',
    clarify: ['Si es un desliz de copista en un versículo, ¿hace eso que la Biblia esté «llena de errores»?', '¿Qué hacen los expertos cuando dos copias antiguas dan números distintos?'],
    assume: ['Que un desliz de número en una copia hace poco fiable todo el texto.', 'Que los dos versículos no se pueden conciliar.'],
    flow: [
      ['them', '2 Reyes 8:26 dice que Ocozías tenía 22 años; 2 Crónicas 22:2, que 42. Uno de los dos se equivoca.'],
      ['you', 'Probablemente. La cuestión es cuál, y por qué.'],
      ['them', '¿Entonces la Biblia sí contiene errores?'],
      ['you', 'Un copista escribió mal una letra hebrea. Podemos demostrarlo: las versiones griega y siriaca antiguas leen 22.'],
      ['land', 'Un desliz de copista conocido, detectado comparando copias, es precisamente cómo funciona una transmisión cuidadosa, no un motivo para desconfiar del todo.']
    ],
    answers: [
      ['El desliz', '2 Reyes 8:26 da a Ocozías 22 años; 2 Crónicas 22:2, en el texto hebreo estándar, dice 42. Su padre murió con 40 (2 Cr 21:20), así que 42 es imposible para el hijo. Un copista confundió dos letras hebreas parecidas. Las traducciones griega (Septuaginta) y siriaca antiguas de Crónicas leen 22, conservando el original.'],
      ['Por qué importa', 'No podríamos detectar el desliz si solo tuviéramos una copia. Miles de manuscritos permiten comparar y localizar exactamente este tipo de error. Ninguna doctrina, ningún hecho, ninguna enseñanza depende de la edad de Ocozías. El sistema de transmisión se corrige a sí mismo.']
    ],
    comebacks: [
      ['Entonces la Biblia original está perdida. Solo quedan copias con errores.', 'Todo libro antiguo sobrevive en copias con deslices. La diferencia es que las copias de la Biblia son miles y cercanas en el tiempo, así que los deslices se ven y se corrigen. Por eso tu Biblia los indica en nota al pie en vez de ocultarlos.'],
      ['Si Dios la inspiró, habría evitado los deslices.', 'La inspiración habla del mensaje que Dios comunica por medio de autores humanos; la Biblia nunca dice que Dios dictara cada copia. El mensaje que podemos reconstruir es fiable, como muestra este mismo caso.']
    ],
    facts: [['La Septuaginta y la Peshitta leen 22 como edad de Ocozías en 2 Crónicas 22:2.', 'Septuaginta (LXX) y Peshitta, 2 Crónicas 22:2'], ['Su padre Joram murió con 40 años, lo que hace imposible un Ocozías de 42.', '2 Crónicas 21:5, 20']],
    refs: ['2 Reyes 8:26', '2 Crónicas 22:2', '2 Crónicas 21:5, 20']
  }
});

Q({ id: 'census-quirinius', g: 'difficulties', heat: 1, moves: ['facts', 'clarify'],
  en: {
    q: 'Luke\'s census under Quirinius is historically impossible.',
    clarify: ['What exactly do we know about Quirinius\'s career?', 'If Luke was right about dozens of other details, should one disputed date sink him?'],
    assume: ['That there was only one census under Quirinius.', 'That Luke cared nothing for historical accuracy.'],
    flow: [
      ['them', 'Luke 2:2 mentions a census under Quirinius — but that census was in AD 6, after Herod died.'],
      ['you', 'The famous census was in AD 6. But "first" can also mean "before", and Quirinius had an earlier career in Syria.'],
      ['them', 'That sounds like reaching.'],
      ['you', 'There is an inscription, the Lapis Tiburtinus, that fits an earlier Syrian command for Quirinius. Luke names dozens of places and officials that check out.'],
      ['land', 'One disputed verse against a historian who gets the rest right deserves the benefit of the doubt.']
    ],
    answers: [
      ['The date', 'The well-known census under Quirinius was in AD 6, when Judea became a Roman province. Luke 2:2 says Jesus was born at "the first" registration under Quirinius — and the Greek (πρώτη) can mean "before" the famous one. Luke wrote Acts too, and there he correctly mentions the AD 6 census and its revolt (Acts 5:37), so he knew the difference.'],
      ['Quirinius', 'An inscription found near Tivoli (the Lapis Tiburtinus) records a Roman official who governed Syria twice. If it is Quirinius, as many scholars hold, an earlier Syrian command before 4 BC is possible, which fits Luke. The matter is debated honestly; it is not the slam dunk it is often presented as.'],
      ['Track record', 'Luke names the right emperors, governors, provinces, routes and titles. Archaeologists keep confirming him: the pool of Bethesda, the "politarchs" of Thessalonica, Sergius Paulus in Cyprus. On any fair standard he is a careful historian.']
    ],
    comebacks: [
      ['Even Christian scholars admit Luke got it wrong.', 'Some do. Others, equally serious, defend an earlier registration. What no one denies is that Luke gets a great deal else right. You judge a witness by his whole record, not by one disputed verse.'],
      ['It\'s just apologetic gymnastics.', 'Then explain why Luke also records the AD 6 census correctly in Acts 5:37. A writer who knows both cannot have blundered one into the other by accident.']
    ],
    facts: [['The Lapis Tiburtinus records a governor of Syria who held the office twice, which scholars use for an earlier Quirinius command.', 'ILS 918 (Lapis Tiburtinus); discussed in F. F. Bruce, The New Testament Documents (1943)']],
    refs: ['Luke 2:1-3', 'Acts 5:37', 'Matthew 2:1']
  },
  es: {
    q: 'El censo de Lucas bajo Quirinio es históricamente imposible.',
    clarify: ['¿Qué sabemos exactamente de la carrera de Quirinio?', 'Si Lucas acierta en decenas de detalles, ¿debe hundirle una fecha discutida?'],
    assume: ['Que solo hubo un censo bajo Quirinio.', 'Que a Lucas no le importaba la exactitud histórica.'],
    flow: [
      ['them', 'Lucas 2:2 menciona un censo bajo Quirinio, pero ese censo fue en el año 6 d. C., después de morir Herodes.'],
      ['you', 'El censo famoso fue en el 6 d. C. Pero «primero» también puede significar «antes», y Quirinio tuvo una carrera anterior en Siria.'],
      ['them', 'Eso suena a estirar las cosas.'],
      ['you', 'Hay una inscripción, el Lapis Tiburtinus, que encaja con un mando sirio anterior de Quirinio. Y Lucas acierta en decenas de lugares y funcionarios.'],
      ['land', 'Un versículo discutido, frente a un historiador que acierta en el resto, merece el beneficio de la duda.']
    ],
    answers: [
      ['La fecha', 'El censo conocido bajo Quirinio fue en el 6 d. C., cuando Judea pasó a ser provincia romana. Lucas 2:2 dice que Jesús nació en «el primer» empadronamiento bajo Quirinio, y el griego (πρώτη) puede significar «antes» del famoso. Lucas también escribió Hechos, y allí menciona correctamente el censo del 6 d. C. y su revuelta (Hch 5:37): conocía la diferencia.'],
      ['Quirinio', 'Una inscripción hallada cerca de Tívoli (el Lapis Tiburtinus) registra a un gobernador de Siria que ejerció el cargo dos veces. Si se trata de Quirinio, como sostienen muchos especialistas, es posible un mando sirio anterior al 4 a. C., que encaja con Lucas. El asunto se debate con honestidad; no es la prueba aplastante que suele presentarse.'],
      ['Historial', 'Lucas acierta con emperadores, gobernadores, provincias, rutas y títulos. La arqueología no deja de confirmarle: el estanque de Betesda, los «politarcas» de Tesalónica, Sergio Paulo en Chipre. Con cualquier baremo justo, es un historiador cuidadoso.']
    ],
    comebacks: [
      ['Incluso eruditos cristianos admiten que Lucas se equivocó.', 'Algunos sí. Otros, igual de serios, defienden un empadronamiento anterior. Lo que nadie niega es que Lucas acierta en muchísimas cosas más. A un testigo se le juzga por todo su historial, no por un versículo discutido.'],
      ['Es gimnasia apologética.', 'Entonces explica por qué Lucas también registra bien el censo del 6 d. C. en Hechos 5:37. Quien conoce ambos no puede haber confundido uno con otro por accidente.']
    ],
    facts: [['El Lapis Tiburtinus registra a un gobernador de Siria que ejerció el cargo dos veces, usado por los especialistas para un mando anterior de Quirinio.', 'ILS 918 (Lapis Tiburtinus); discutido en F. F. Bruce, The New Testament Documents (1943)']],
    refs: ['Lucas 2:1-3', 'Hechos 5:37', 'Mateo 2:1']
  }
});

Q({ id: 'adulteress-pericope', g: 'difficulties', heat: 1, moves: ['facts', 'clarify'],
  en: {
    q: 'The story of the woman caught in adultery was added to the Bible later.',
    clarify: ['What does "added later" mean: not written by John, or invented?', 'Does your Bible hide it, or explain it in a footnote?'],
    assume: ['That if John did not write the passage, the story must be made up.', 'That any doubt about the text destroys the Bible\'s reliability.'],
    flow: [
      ['them', 'John 7:53-8:11 isn\'t in the oldest manuscripts. It was added later.'],
      ['you', 'Correct: the oldest copies of John do not have it, and modern Bibles say so in a footnote.'],
      ['them', 'Then it\'s not Scripture!'],
      ['you', 'That is what the footnote tells you, so no one is deceived. The interesting question is where the story came from.'],
      ['land', 'Honest Bibles flag the difference instead of hiding it. That is a reason to trust them, not to dismiss them.']
    ],
    answers: [
      ['The facts', 'The passage is missing from the oldest Greek manuscripts of John and from many early versions and fathers. Some later copies put it after Luke 21:38 instead, or elsewhere. Most scholars conclude it was not part of John as first written, and modern Bibles print it in brackets with a note. Nothing is hidden.'],
      ['The story', 'The story itself is very early: it fits Jesus\'s manner exactly, and Jerome (c. 400) reported it was found "in many Greek and Latin copies". Whether John wrote it or an early church preserved a genuine memory, the decision is made openly, in the footnotes, for every reader to see.']
    ],
    comebacks: [
      ['You can\'t have it both ways: it\'s either Scripture or not.', 'Christians live with exactly that question, in public, in every edition: brackets and footnotes. What we never do is sneak a verse in or out. Honesty about one passage is not instability; it is how we can trust the rest.'],
      ['So the Bible does change from edition to edition.', 'Editions differ on how to present this one passage, and they tell you. The core text — the Gospels\' witness to Jesus — is identical across editions. One flagged bracket is not a changed religion.']
    ],
    facts: [['The pericope is absent from the oldest manuscripts and appears in different places in later ones.', 'B. Metzger, A Textual Commentary on the Greek New Testament (2nd ed., 1994), John 7:53'], ['Jerome knew the passage and said it was found in many Greek and Latin copies.', 'Jerome, Against Pelagians II.17 (c. 415)']],
    refs: ['John 7:53-8:11', 'Luke 21:37-38']
  },
  es: {
    q: 'La historia de la mujer adúltera se añadió a la Biblia después.',
    clarify: ['¿Qué significa «añadida después»: que no la escribió Juan, o que se inventó?', '¿Tu Biblia lo esconde, o lo explica en una nota?'],
    assume: ['Que, si Juan no escribió ese pasaje, la historia tiene que ser inventada.', 'Que cualquier duda sobre el texto destruye la fiabilidad de la Biblia.'],
    flow: [
      ['them', 'Juan 7:53-8:11 no está en los manuscritos más antiguos. Lo añadieron después.'],
      ['you', 'Correcto: las copias más antiguas de Juan no lo tienen, y las Biblias modernas lo dicen en una nota al pie.'],
      ['them', '¡Entonces no es Escritura!'],
      ['you', 'Eso es justo lo que te dice la nota, para que nadie sea engañado. La cuestión interesante es de dónde salió la historia.'],
      ['land', 'Las Biblias honestas señalan la diferencia en vez de ocultarla. Eso es un motivo para fiarse de ellas, no para descartarlas.']
    ],
    answers: [
      ['Los hechos', 'El pasaje falta en los manuscritos griegos más antiguos de Juan y en muchas versiones y Padres tempranos. Algunas copias posteriores lo ponen después de Lucas 21:38, o en otro lugar. La mayoría de los especialistas concluye que no formaba parte del Juan original, y las Biblias modernas lo imprimen entre corchetes con una nota. No se oculta nada.'],
      ['La historia', 'La historia en sí es muy antigua: encaja exactamente con el modo de Jesús, y Jerónimo (c. 400) decía que se encontraba «en muchas copias griegas y latinas». La escribiera Juan o la conservara la iglesia primitiva como memoria genuina, la decisión se toma abiertamente, en las notas, a la vista de todo lector.']
    ],
    comebacks: [
      ['No puedes tener las dos cosas: o es Escritura o no lo es.', 'Los cristianos vivimos con esa pregunta, en público, en cada edición: corchetes y notas al pie. Lo que nunca hacemos es colar o quitar un versículo a escondidas. La honestidad sobre un pasaje no es inestabilidad; es la razón por la que podemos fiarnos del resto.'],
      ['Entonces la Biblia sí cambia de una edición a otra.', 'Las ediciones difieren en cómo presentar este pasaje, y te lo dicen. El texto central —el testimonio de los Evangelios sobre Jesús— es idéntico en todas. Un corchete señalado no es una religión cambiada.']
    ],
    facts: [['La perícopa falta en los manuscritos más antiguos y aparece en lugares distintos en los posteriores.', 'B. Metzger, A Textual Commentary on the Greek New Testament (2.ª ed., 1994), Juan 7:53'], ['Jerónimo conocía el pasaje y decía que se hallaba en muchas copias griegas y latinas.', 'Jerónimo, Contra los pelagianos II.17 (c. 415)']],
    refs: ['Juan 7:53-8:11', 'Lucas 21:37-38']
  },
  voices: [
    { by: 'metzger', loc: { en: 'A Textual Commentary on the Greek New Testament (2nd ed., 1994), on John 7:53', es: 'A Textual Commentary on the Greek New Testament (2.ª ed., 1994), sobre Juan 7:53' }, exact: false,
      en: 'Metzger explains how the committee weighed the evidence: the passage is absent from the oldest and best manuscripts, it appears in different places in different copies, and its style does not match John\'s. They kept it in the text in brackets, noting it is not part of the original text of John.',
      es: 'Metzger explica cómo sopesó el comité la evidencia: el pasaje falta en los manuscritos más antiguos y mejores, aparece en lugares distintos según la copia, y su estilo no coincide con el de Juan. Lo mantuvieron en el texto entre corchetes, señalando que no forma parte del texto original de Juan.' }
  ]
});

Q({ id: 'mark-ending', g: 'difficulties', heat: 1, moves: ['facts', 'clarify'],
  en: {
    q: 'The ending of Mark was added later. The resurrection isn\'t in the original.',
    clarify: ['Does Mark announce the resurrection in chapter 16, before the disputed verses (16:6)?', 'What do the other Gospels say?'],
    assume: ['That the resurrection depends on Mark 16:9-20.', 'That a disputed ending means a disputed resurrection.'],
    flow: [
      ['them', 'Mark 16:9-20 is missing from the oldest manuscripts. The original ends at verse 8, with the women afraid.'],
      ['you', 'Right: the earliest copies end at 16:8, and modern Bibles footnote the longer ending.'],
      ['them', 'So the resurrection was invented later.'],
      ['you', 'No: even ending at verse 8, the tomb is empty and the angel says He has risen. And Matthew, Luke, John and Paul all report appearances, from the earliest texts we have.'],
      ['land', 'The resurrection never depended on the last twelve verses of Mark.']
    ],
    answers: [
      ['The facts', 'Sinaiticus and Vaticanus end Mark at 16:8: the women flee from the empty tomb in fear. Many later manuscripts add 16:9-20, which Irenaeus already knew around 180. Modern Bibles print the longer ending with a note. The debate is about these verses, not about the empty tomb, which verse 6 states plainly.'],
      ['The resurrection', 'The resurrection does not hang on Mark\'s disputed ending. Within a few years of the events, Paul passes on the list of appearances he received (1 Cor 15:3-8), and Matthew, Luke and John each report them. Take away the last twelve verses of Mark and you lose nothing of the core claim.']
    ],
    comebacks: [
      ['The earliest Gospel has no resurrection appearances. That is damning.', 'It has the empty tomb and the angel\'s announcement (Mark 16:6). Mark writes as a witness of Peter\'s preaching; if you want the appearances he points to, they are in the other three Gospels and in Paul, all first-century.'],
      ['If Mark could lose its ending, what else was lost?', 'Nothing we cannot check: the other Gospels and Paul independently carry the same message. The text survived in thousands of copies precisely so questions like this one can be asked and answered.']
    ],
    facts: [['Codex Sinaiticus and Vaticanus end Mark at 16:8; the longer ending is early but absent from them.', 'B. Metzger, A Textual Commentary on the Greek New Testament (2nd ed., 1994), Mark 16:9'], ['Irenaeus (c. 180) already knew the longer ending.', 'Irenaeus, Against Heresies III.10.6']],
    refs: ['Mark 16:1-8', '1 Corinthians 15:3-8', 'Luke 24:1-49']
  },
  es: {
    q: 'El final de Marcos se añadió después. La resurrección no está en el original.',
    clarify: ['¿Anuncia Marcos la resurrección en el capítulo 16, antes de los versículos que se discuten (16:6)?', '¿Qué dicen los demás Evangelios?'],
    assume: ['Que la resurrección depende de Marcos 16:9-20.', 'Que un final discutido significa una resurrección discutida.'],
    flow: [
      ['them', 'Marcos 16:9-20 falta en los manuscritos más antiguos. El original termina en el versículo 8, con las mujeres asustadas.'],
      ['you', 'Cierto: las copias más antiguas terminan en 16:8, y las Biblias modernas señalan el final largo en una nota.'],
      ['them', 'Entonces la resurrección se inventó después.'],
      ['you', 'No: incluso terminando en el versículo 8, la tumba está vacía y el ángel dice que ha resucitado. Y Mateo, Lucas, Juan y Pablo relatan apariciones, en los textos más antiguos que tenemos.'],
      ['land', 'La resurrección nunca dependió de los últimos doce versículos de Marcos.']
    ],
    answers: [
      ['Los hechos', 'El Sinaítico y el Vaticano terminan Marcos en 16:8: las mujeres huyen asustadas de la tumba vacía. Muchos manuscritos posteriores añaden 16:9-20, que Ireneo ya conocía hacia el 180. Las Biblias modernas imprimen el final largo con una nota. El debate es sobre esos versículos, no sobre la tumba vacía, que el versículo 6 afirma con claridad.'],
      ['La resurrección', 'La resurrección no depende del final discutido de Marcos. A los pocos años de los hechos, Pablo transmite la lista de apariciones que recibió (1 Cor 15:3-8), y Mateo, Lucas y Juan las relatan cada uno. Quita los últimos doce versículos de Marcos y no pierdes nada de la afirmación central.']
    ],
    comebacks: [
      ['El Evangelio más antiguo no tiene apariciones de la resurrección. Eso es demoledor.', 'Tiene la tumba vacía y el anuncio del ángel (Mc 16:6). Marcos escribe como testigo de la predicación de Pedro; si quieres las apariciones a las que apunta, están en los otros tres Evangelios y en Pablo, todos del siglo I.'],
      ['Si Marcos pudo perder su final, ¿qué más se perdió?', 'Nada que no podamos comprobar: los otros Evangelios y Pablo llevan el mismo mensaje de forma independiente. El texto sobrevivió en miles de copias precisamente para que preguntas como esta puedan hacerse y responderse.']
    ],
    facts: [['El Códice Sinaítico y el Vaticano terminan Marcos en 16:8; el final largo es antiguo pero falta en ellos.', 'B. Metzger, A Textual Commentary on the Greek New Testament (2.ª ed., 1994), Marcos 16:9'], ['Ireneo (c. 180) ya conocía el final largo.', 'Ireneo, Contra las herejías III.10.6']],
    refs: ['Marcos 16:1-8', '1 Corintios 15:3-8', 'Lucas 24:1-49']
  }
});

Q({ id: 'comma-johanneum', g: 'difficulties', heat: 1, moves: ['facts', 'clarify'],
  en: {
    q: '1 John 5:7 was invented to prove the Trinity. Even your own Bibles removed it.',
    clarify: ['Which translation do you find it in, and which removes it?', 'Does the Trinity stand or fall with one verse?'],
    assume: ['That the Trinity rests on 1 John 5:7.', 'That Bible editors quietly delete what bothers them.'],
    flow: [
      ['them', 'The "three witnesses" verse in 1 John 5:7 was made up to prove the Trinity. Modern Bibles deleted it.'],
      ['you', 'The words are in the King James, and they entered through the Latin tradition, not the oldest Greek.'],
      ['them', 'So the Church added doctrine to the Bible.'],
      ['you', 'No doctrine was added: the Trinity is taught from dozens of undisputed texts. What happened is that a late Latin phrase entered one Greek edition, and later editors took it out again.'],
      ['land', 'The Trinity does not rest on one disputed verse — and honest editors show their work.']
    ],
    answers: [
      ['The history', 'The "three heavenly witnesses" (the Comma Johanneum) appear in no Greek manuscript before the late Middle Ages, and in most not even then. The phrase circulated in Latin, and when Erasmus produced his Greek New Testament he first left it out; pressed by critics, he included it in his third edition (1522) when a Greek copy surfaced. The King James followed that text.'],
      ['The doctrine', 'Removing the phrase changes no Christian teaching. The Trinity is taught where no manuscript dispute exists: the Word was God (John 1:1), Thomas calls Jesus "my Lord and my God" (John 20:28), Paul calls Christ "our great God and Saviour" (Titus 2:13), and baptism is in the one name of Father, Son and Spirit (Matt 28:19).'],
      ['The principle', 'Modern editors did not "delete" a doctrine; they followed the evidence back to the oldest manuscripts and told you so in a footnote. That is the opposite of tampering. A Bible you can check is a Bible you can trust.']
    ],
    comebacks: [
      ['So the King James was wrong and the modern versions are right?', 'On this verse, the evidence says the King James carries a later Latin addition, and the modern versions rightly footnote it. King James-only defenders are welcome to argue otherwise — from manuscripts, not from tradition.'],
      ['If one verse was invented, the whole Bible is suspect.', 'The verse was not invented: it was a marginal note in the Latin tradition that entered the printed Greek. And precisely because the manuscript evidence is so vast, scholars could trace it. A religion that can audit its own text is the opposite of suspect.']
    ],
    facts: [['The Comma Johanneum appears in no Greek manuscript before the late Middle Ages; Erasmus added it in his third edition (1522).', 'B. Metzger, A Textual Commentary on the Greek New Testament (2nd ed., 1994), 1 John 5:7-8'], ['The Trinity is taught in undisputed texts.', 'John 1:1; John 20:28; Titus 2:13; Matthew 28:19']],
    refs: ['1 John 5:7-8', 'John 1:1', 'John 20:28', 'Titus 2:13', 'Matthew 28:19']
  },
  es: {
    q: '1 Juan 5:7 se inventó para demostrar la Trinidad. Hasta vuestras propias Biblias lo quitaron.',
    clarify: ['¿En qué traducción lo encuentras, y cuál lo quita?', '¿La Trinidad depende de un solo versículo?'],
    assume: ['Que la Trinidad descansa en 1 Juan 5:7.', 'Que los editores de la Biblia borran en silencio lo que les molesta.'],
    flow: [
      ['them', 'El versículo de los «tres testigos» de 1 Juan 5:7 se inventó para demostrar la Trinidad. Las Biblias modernas lo borraron.'],
      ['you', 'Las palabras están en la Reina-Valera, y entraron por la tradición latina, no por el griego más antiguo.'],
      ['them', 'Entonces la Iglesia añadió doctrina a la Biblia.'],
      ['you', 'No se añadió ninguna doctrina: la Trinidad se enseña en decenas de textos sin disputa. Lo que pasó es que una frase latina tardía entró en una edición griega, y los editores posteriores la volvieron a sacar.'],
      ['land', 'La Trinidad no descansa en un versículo discutido, y los editores honestos enseñan su trabajo.']
    ],
    answers: [
      ['La historia', 'Los «tres testigos celestiales» (la coma joánica) no aparecen en ningún manuscrito griego anterior a la baja Edad Media, y en la mayoría ni siquiera entonces. La frase circuló en latín, y cuando Erasmo preparó su Nuevo Testamento griego primero la dejó fuera; presionado por sus críticos, la incluyó en su tercera edición (1522) al aparecer una copia griega. La Reina-Valera siguió ese texto.'],
      ['La doctrina', 'Quitar la frase no cambia ninguna enseñanza cristiana. La Trinidad se enseña donde no hay disputa de manuscritos: el Verbo era Dios (Jn 1:1), Tomás llama a Jesús «Señor mío y Dios mío» (Jn 20:28), Pablo llama a Cristo «nuestro gran Dios y Salvador» (Tit 2:13) y el bautismo es en el único nombre del Padre, del Hijo y del Espíritu (Mt 28:19).'],
      ['El principio', 'Los editores modernos no «borraron» una doctrina: siguieron la evidencia hasta los manuscritos más antiguos y te lo contaron en una nota al pie. Eso es lo contrario de manipular. Una Biblia que puedes comprobar es una Biblia en la que puedes confiar.']
    ],
    comebacks: [
      ['Entonces la Reina-Valera estaba equivocada y las modernas tienen razón?', 'En este versículo, la evidencia dice que la Reina-Valera lleva una adición latina posterior, y las versiones modernas lo indican con razón en nota al pie. Quien defienda solo la Reina-Valera puede argumentar lo contrario, pero con manuscritos, no con tradición.'],
      ['Si un versículo se inventó, toda la Biblia es sospechosa.', 'El versículo no se inventó: fue una nota marginal de la tradición latina que entró en el griego impreso. Y precisamente porque la evidencia de manuscritos es tan amplia, los especialistas pudieron rastrearlo. Una religión que puede auditar su propio texto es lo contrario de sospechosa.']
    ],
    facts: [['La coma joánica no aparece en ningún manuscrito griego anterior a la baja Edad Media; Erasmo la añadió en su tercera edición (1522).', 'B. Metzger, A Textual Commentary on the Greek New Testament (2.ª ed., 1994), 1 Juan 5:7-8'], ['La Trinidad se enseña en textos sin disputa.', 'Juan 1:1; Juan 20:28; Tito 2:13; Mateo 28:19']],
    refs: ['1 Juan 5:7-8', 'Juan 1:1', 'Juan 20:28', 'Tito 2:13', 'Mateo 28:19']
  },
  read: [['archer-difficulties', null, 'The manuscript evidence behind the comma, step by step.', 'La evidencia de manuscritos detrás de la coma, paso a paso.']]
});

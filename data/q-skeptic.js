/* Group: skeptic */
Q({ id: 'no-absolute-truth', g: 'skeptic', heat: 1, moves: ['clarify', 'suicide'],
  en: {
    q: 'There is no absolute truth.',
    clarify: ['Is that statement absolutely true?', 'Do you mean there is no truth, or that we cannot be certain of it?'],
    assume: ['That the statement itself is exempt from its own rule.', 'That uncertainty about truth means there is no truth.', 'That truth is a matter of preference, like taste in food.'],
    flow: [
      ['them', 'There is no absolute truth.'],
      ['you', 'Is that absolutely true?'],
      ['fork', ['Yes: then at least one absolute truth exists, and the claim is false.', 'No: then it is just an opinion, and I have no reason to accept it.']],
      ['land', 'Truth exists. The real question is not whether, but which claims are true.']
    ],
    answers: [
      ['Short', 'The sentence refutes itself. If it is absolutely true, it is false. If it is not, it is optional. Either way, it cannot do the work it is meant to do.'],
      ['Gentle', 'Distinguish *truth* from *certainty*. We can be humble about what we know while still holding that some things are simply the case. "The Holocaust was evil" is not a preference. Most people who say "there is no truth" mean "I am wary of people who claim too much." That is a fair concern, and we can share it.']
    ],
    refs: ['John 18:37-38', 'John 14:6']
  },
  es: {
    q: 'No existe la verdad absoluta.',
    clarify: ['¿Eso que dices es absolutamente verdad?', '¿Quieres decir que no hay verdad, o que no podemos estar seguros de ella?'],
    assume: ['Que la propia frase está exenta de su regla.', 'Que la incertidumbre sobre la verdad implica que no hay verdad.', 'Que la verdad es cuestión de gustos, como la comida.'],
    flow: [
      ['them', 'No existe la verdad absoluta.'],
      ['you', '¿Eso es absolutamente verdad?'],
      ['fork', ['Sí: entonces existe al menos una verdad absoluta, y la frase es falsa.', 'No: entonces es solo una opinión, y no tengo por qué aceptarla.']],
      ['land', 'La verdad existe. La pregunta no es si existe, sino qué afirmaciones son verdaderas.']
    ],
    answers: [
      ['Breve', 'La frase se refuta a sí misma. Si es absolutamente verdad, es falsa. Si no lo es, es opcional. En ningún caso cumple su función.'],
      ['Con tacto', 'Distingue *verdad* de *certeza*. Podemos ser humildes sobre lo que sabemos y sostener que hay cosas que simplemente son así. «El Holocausto fue malo» no es una preferencia. Quien dice «no hay verdad» suele querer decir «desconfío de quien afirma demasiado». Es una preocupación justa, y podemos compartirla.']
    ],
    refs: ['Juan 18:37-38', 'Juan 14:6']
  }
});

Q({ id: 'faith-no-evidence', g: 'skeptic', heat: 1, moves: ['clarify', 'facts', 'mirror'],
  en: {
    q: 'Faith is believing without evidence.',
    clarify: ['Where did you get that definition of faith?', 'Do you mean Christian faith, or faith in general?'],
    assume: ['That faith and reason are opposites.', 'That the Bible defines faith as blind belief.', 'That the skeptic believes nothing on trust.'],
    flow: [
      ['them', 'Faith is believing without evidence.'],
      ['you', 'Whose definition is that? Is it the Bible\'s?'],
      ['them', 'It\'s what everyone means by faith.'],
      ['you', 'When you board a plane, do you have faith in the pilot? Is that blind?'],
      ['land', 'Biblical faith is trust based on evidence, not a substitute for it.']
    ],
    answers: [
      ['Short', 'That is a definition from critics, not from the Bible. In Scripture, faith (*pistis*) means trust: confidence placed in someone who has proven reliable. John says his Gospel was written "so that you may believe" (John 20:31), which means evidence is offered for faith.'],
      ['Paul\'s wager', 'Paul stakes everything on a historical fact: "If Christ has not been raised, your faith is futile" (1 Cor 15:17). No blind faith would hand its critics a way to falsify it. Christianity does.']
    ],
    facts: [['In the New Testament, faith (pistis) means trust, confidence or fidelity, not blind belief.', 'BDAG, A Greek-English Lexicon of the New Testament (3rd ed., 2000), s.v. πίστις']],
    refs: ['John 20:30-31', '1 Corinthians 15:14-17', 'Acts 17:31', 'Luke 1:1-4']
  },
  es: {
    q: 'La fe es creer sin pruebas.',
    clarify: ['¿De dónde sacas esa definición de fe?', '¿Hablas de la fe cristiana, o de la fe en general?'],
    assume: ['Que fe y razón son opuestas.', 'Que la Biblia define la fe como creencia ciega.', 'Que el escéptico no cree nada por confianza.'],
    flow: [
      ['them', 'La fe es creer sin pruebas.'],
      ['you', '¿De quién es esa definición? ¿De la Biblia?'],
      ['them', 'Es lo que todo el mundo entiende por fe.'],
      ['you', 'Cuando subes a un avión, ¿tienes fe en el piloto? ¿Es ciega?'],
      ['land', 'La fe bíblica es confianza basada en pruebas, no un sustituto de ellas.']
    ],
    answers: [
      ['Breve', 'Es una definición de los críticos, no de la Biblia. En la Escritura, fe (*pistis*) significa confianza: la que se deposita en alguien que ha demostrado ser fiable. Juan dice que escribió su Evangelio «para que creáis» (Juan 20:31): ofrece pruebas para la fe.'],
      ['La apuesta de Pablo', 'Pablo lo juega todo a un hecho histórico: «Si Cristo no resucitó, vuestra fe es vana» (1 Cor 15:17). Ninguna fe ciega daría a sus críticos un modo de refutarla. El cristianismo sí lo hace.']
    ],
    facts: [['En el Nuevo Testamento, fe (pistis) significa confianza, seguridad o fidelidad, no creencia ciega.', 'BDAG, A Greek-English Lexicon of the New Testament (3.ª ed., 2000), s.v. πίστις']],
    refs: ['Juan 20:30-31', '1 Corintios 15:14-17', 'Hechos 17:31', 'Lucas 1:1-4']
  }
});

Q({ id: 'science-only', g: 'skeptic', heat: 1, moves: ['suicide', 'facts'],
  en: {
    q: 'I only believe what science can prove.',
    clarify: ['Can science prove that statement?', 'Do you believe your mind is reliable? Can you prove that scientifically?'],
    assume: ['That science is the only source of knowledge (scientism).', 'That science and faith have been enemies.', 'That logic, mathematics and ethics can be proved by scientific experiments.'],
    flow: [
      ['them', 'I only believe what science can prove.'],
      ['you', 'Which experiment proved that sentence?'],
      ['them', '...None, it\'s a principle.'],
      ['you', 'Then by your own rule you shouldn\'t believe it.'],
      ['land', 'Science is a superb tool, but it rests on philosophical assumptions it cannot itself prove.']
    ],
    answers: [
      ['Short', 'The claim "only science gives knowledge" is not a scientific claim. It is philosophy, and it fails its own test. Science also assumes things it cannot prove: that nature is orderly, that our reasoning is reliable, that honesty in reporting data matters.'],
      ['History', 'Modern science was born largely among believers who expected an orderly universe because a rational God made it: Kepler, Boyle, Newton, Faraday, Maxwell. The Big Bang theory was first proposed by a Catholic priest, Georges Lemaître. The conflict story is a myth of the 19th century, not a finding of history.']
    ],
    facts: [
      ['Georges Lemaître, Belgian priest and physicist, proposed the expanding-universe "primeval atom" hypothesis in 1927-1931.', 'Lemaître, Annales de la Société Scientifique de Bruxelles (1927)'],
      ['The "conflict thesis" was popularised by J. W. Draper (1874) and A. D. White (1896); historians of science now largely reject it.', 'R. Numbers (ed.), Galileo Goes to Jail and Other Myths about Science and Religion (2009)']
    ],
    refs: ['Psalm 19:1', 'Romans 1:20']
  },
  es: {
    q: 'Solo creo lo que la ciencia puede demostrar.',
    clarify: ['¿Puede la ciencia demostrar esa frase?', '¿Crees que tu mente es fiable? ¿Puedes demostrarlo científicamente?'],
    assume: ['Que la ciencia es la única fuente de conocimiento (cientificismo).', 'Que ciencia y fe han sido enemigas.', 'Que la lógica, las matemáticas y la ética se pueden demostrar con experimentos científicos.'],
    flow: [
      ['them', 'Solo creo lo que la ciencia puede demostrar.'],
      ['you', '¿Qué experimento demostró esa frase?'],
      ['them', '...Ninguno, es un principio.'],
      ['you', 'Entonces, según tu propia regla, no deberías creerla.'],
      ['land', 'La ciencia es una herramienta magnífica, pero descansa sobre supuestos filosóficos que no puede demostrar.']
    ],
    answers: [
      ['Breve', 'La afirmación «solo la ciencia da conocimiento» no es científica. Es filosofía, y no supera su propia prueba. La ciencia además presupone cosas que no puede demostrar: que la naturaleza es ordenada, que nuestro razonamiento es fiable, que importa ser honesto con los datos.'],
      ['Historia', 'La ciencia moderna nació en gran parte entre creyentes que esperaban un universo ordenado porque lo hizo un Dios racional: Kepler, Boyle, Newton, Faraday, Maxwell. La teoría del Big Bang la propuso primero un sacerdote católico, Georges Lemaître. El relato del conflicto es un mito del siglo XIX, no un hallazgo de la historia.']
    ],
    facts: [
      ['Georges Lemaître, sacerdote y físico belga, propuso la hipótesis del «átomo primitivo» y del universo en expansión entre 1927 y 1931.', 'Lemaître, Annales de la Société Scientifique de Bruxelles (1927)'],
      ['La «tesis del conflicto» la popularizaron J. W. Draper (1874) y A. D. White (1896); hoy los historiadores de la ciencia la rechazan en su mayoría.', 'R. Numbers (ed.), Galileo Goes to Jail and Other Myths about Science and Religion (2009)']
    ],
    refs: ['Salmo 19:1', 'Romanos 1:20']
  }
});

Q({ id: 'who-made-god', g: 'skeptic', heat: 1, moves: ['clarify', 'mirror'],
  en: {
    q: 'If everything needs a cause, who created God?',
    clarify: ['Who said everything needs a cause?', 'Do you mean everything, or everything that begins to exist?'],
    assume: ['That the Christian argument says "everything has a cause". It does not: it says "whatever begins to exist has a cause".', 'That God is one more thing inside the universe.', 'That the atheist does not also need something that exists without a cause, something at the start of everything.'],
    flow: [
      ['them', 'Who created God?'],
      ['you', 'What do you mean by "God"?'],
      ['them', 'The being Christians say made everything.'],
      ['you', 'An uncreated being. So you\'re asking: who created the uncreated one?'],
      ['land', 'Every worldview ends in something uncaused. The question is which candidate fits best: a universe that began, or an eternal mind.']
    ],
    answers: [
      ['Short', 'The question is a category mistake, like asking "Who is the bachelor\'s wife?" The classic argument does not say everything has a cause. It says whatever *begins* to exist has a cause. God, by definition, did not begin.'],
      ['Mirror', 'You also need a stopping point: either the universe, a multiverse, or the laws of physics are uncaused. So we both believe in something eternal and uncaused. The universe had a beginning (Big Bang cosmology points that way), so it is a poor candidate. An eternal, personal cause is a better one.']
    ],
    facts: [['A universe that is, on average, expanding cannot be past-eternal: it has a past boundary.', 'A. Borde, A. Guth, A. Vilenkin, Physical Review Letters 90 (2003)'], ['"Quantum particles appear from nothing" is not nothing: a quantum vacuum is a field of energy governed by laws.', 'Standard cosmology; see also L. Krauss, A Universe from Nothing (2012)']],
    refs: ['Psalm 90:2', 'John 1:1-3', 'Genesis 1:1']
  },
  es: {
    q: 'Si todo necesita una causa, ¿quién creó a Dios?',
    clarify: ['¿Quién ha dicho que todo necesita una causa?', '¿Quieres decir todo, o todo lo que empieza a existir?'],
    assume: ['Que el argumento cristiano dice «todo tiene una causa». No dice eso: dice «todo lo que empieza a existir tiene una causa».', 'Que Dios es una cosa más dentro del universo.', 'Que el ateo no necesita también algo que exista sin causa, algo que esté al principio de todo.'],
    flow: [
      ['them', '¿Quién creó a Dios?'],
      ['you', '¿Qué entiendes por «Dios»?'],
      ['them', 'El ser que, según los cristianos, lo hizo todo.'],
      ['you', 'Un ser no creado. Entonces preguntas: ¿quién creó al que no fue creado?'],
      ['land', 'Toda cosmovisión termina en algo sin causa. La pregunta es qué candidato encaja mejor: un universo que empezó, o una mente eterna.']
    ],
    answers: [
      ['Breve', 'La pregunta es un error de categoría, como preguntar «¿quién es la esposa del soltero?». El argumento clásico no dice que todo tenga causa. Dice que todo lo que *comienza* a existir tiene causa. Dios, por definición, no comenzó.'],
      ['Espejo', 'Tú también necesitas un punto final: el universo, un multiverso o las leyes de la física no tendrían causa. Así que ambos creemos en algo eterno y sin causa. El universo tuvo un comienzo (la cosmología del Big Bang apunta a ello), así que es mal candidato. Una causa eterna y personal es mejor.']
    ],
    facts: [['Un universo que, en promedio, se expande no puede ser eterno hacia el pasado: tiene un límite.', 'A. Borde, A. Guth, A. Vilenkin, Physical Review Letters 90 (2003)'], ['«Las partículas cuánticas surgen de la nada» no es la nada: un vacío cuántico es un campo de energía regido por leyes.', 'Cosmología estándar; véase también L. Krauss, A Universe from Nothing (2012)']],
    refs: ['Salmo 90:2', 'Juan 1:1-3', 'Génesis 1:1']
  }
});

Q({ id: 'problem-of-evil', g: 'skeptic', heat: 2, moves: ['clarify', 'ground', 'bridge'],
  en: {
    q: 'If God exists, why is there so much evil and suffering?',
    clarify: ['Are you asking as a philosopher, or because something happened to you?', 'What do you mean by "evil"?'],
    assume: ['That evil is real, not just an unpleasant feeling.', 'That a good God would have no reason to allow suffering.', 'That if we cannot see a reason, none exists.'],
    flow: [
      ['you', 'Before I answer: is this personal for you?'],
      ['them', 'No, I just think evil disproves God.'],
      ['you', 'What makes something evil rather than just unpleasant?'],
      ['them', 'It\'s wrong. Things shouldn\'t be that way.'],
      ['you', '"Shouldn\'t" according to what standard?'],
      ['land', 'If evil is real, there is an "ought", and an "ought" points beyond us. Evil still hurts, but it stops being evidence against God.']
    ],
    answers: [
      ['Logical', 'To call something evil, you need a standard of good it falls short of. Without God it is hard to say where an "ought" comes from: there is only what happens. C. S. Lewis noticed this: his argument against God was that the universe seemed cruel and unjust, but he had to ask where he got the idea of "just" in the first place.'],
      ['Pastoral', 'If the person is hurting, do not argue. Weep with those who weep (Rom 12:15). In Christianity, God Himself enters suffering. The cross does not explain every pain, but it proves God is not indifferent to it.'],
      ['Reasons', 'A God who grants real freedom allows real evil. And the fact that we cannot see a reason does not mean there is none: a small child cannot see why his parents let the doctor hurt him. Not seeing the reason does not prove there is none.']
    ],
    defuse: 'Ask first: "Is this a question you\'re thinking about, or something you\'ve lived?" The answer decides whether you argue or listen.',
    facts: [['"My argument against God was that the universe seemed so cruel and unjust. But how had I got this idea of just and unjust?"', 'C. S. Lewis, Mere Christianity, Book 2, ch. 1 (1952)']],
    refs: ['Romans 12:15', 'Genesis 50:20', 'Romans 8:18-28', 'Revelation 21:4']
  },
  es: {
    q: 'Si Dios existe, ¿por qué hay tanto mal y sufrimiento?',
    clarify: ['¿Lo preguntas como filósofo, o porque te ha pasado algo?', '¿Qué entiendes por «mal»?'],
    assume: ['Que el mal es real, no solo una sensación desagradable.', 'Que un Dios bueno no tendría razones para permitir el sufrimiento.', 'Que si no vemos una razón, no existe.'],
    flow: [
      ['you', 'Antes de responder: ¿esto es personal para ti?'],
      ['them', 'No, simplemente creo que el mal refuta a Dios.'],
      ['you', '¿Qué hace que algo sea malo y no solo desagradable?'],
      ['them', 'Que está mal. Las cosas no deberían ser así.'],
      ['you', '¿«No deberían» según qué criterio?'],
      ['land', 'Si el mal es real, existe un «debería», y un «debería» apunta más allá de nosotros. El mal sigue doliendo, pero deja de ser una prueba contra Dios.']
    ],
    answers: [
      ['Lógica', 'Para llamar malo a algo necesitas un criterio de bien del que se aparta. Sin Dios cuesta explicar de dónde sale un «debería»: solo queda lo que ocurre. C. S. Lewis lo vio: su argumento contra Dios era que el universo parecía cruel e injusto, pero tuvo que preguntarse de dónde había sacado la idea de «justo».'],
      ['Pastoral', 'Si la persona sufre, no discutas. Llora con los que lloran (Rom 12:15). En el cristianismo, Dios mismo entra en el sufrimiento. La cruz no explica cada dolor, pero demuestra que a Dios no le es indiferente.'],
      ['Razones', 'Un Dios que concede libertad real permite un mal real. Y no ver una razón no significa que no la haya: un niño pequeño no entiende por qué sus padres dejan que el médico le haga daño. No ver la razón no prueba que no exista.']
    ],
    defuse: 'Pregunta primero: «¿Es algo que piensas, o algo que has vivido?». La respuesta decide si argumentas o escuchas.',
    facts: [['«Mi argumento contra Dios era que el universo parecía tan cruel e injusto. Pero ¿de dónde había sacado yo la idea de justo e injusto?»', 'C. S. Lewis, Mero cristianismo, libro 2, cap. 1 (1952)']],
    refs: ['Romanos 12:15', 'Génesis 50:20', 'Romanos 8:18-28', 'Apocalipsis 21:4']
  }
});

Q({ id: 'one-god-further', g: 'skeptic', heat: 1, moves: ['clarify', 'mirror'],
  en: {
    q: 'You don\'t believe in Zeus or Thor. I just go one god further.',
    clarify: ['Do you think the God of the Bible is the same kind of being as Zeus?', 'Why don\'t you believe in Zeus? Do you reject the God of the Bible for the same reasons?'],
    assume: ['That all gods belong to one category.', 'That if we reject some gods, we must reject them all.'],
    flow: [
      ['them', 'I just go one god further than you.'],
      ['you', 'Was Zeus the creator of the universe, or a character inside it?'],
      ['them', 'Inside it, I suppose. Born of Titans.'],
      ['you', 'Then he\'s not a rival to God, he\'s a creature. The question is different.'],
      ['land', 'Rejecting 999 wrong answers on a test does not make the last one wrong too.']
    ],
    answers: [
      ['Short', 'Zeus was a powerful being within nature, with parents and a birthday. The God of the Bible is the uncreated source of nature itself. They are not two items on one list; they are different categories. The reasons for rejecting Zeus do not apply to God.'],
      ['Mirror', 'A student who knows 999 answers are wrong is not wise to cross out the last one too. The question is whether one answer is true. That is decided by evidence, not by counting.']
    ],
    refs: ['Acts 17:22-31', 'Isaiah 44:6']
  },
  es: {
    q: 'Tú no crees en Zeus ni en Thor. Yo solo voy un dios más allá.',
    clarify: ['¿Crees que el Dios de la Biblia es un ser del mismo tipo que Zeus?', '¿Por qué no crees en Zeus? ¿Rechazas al Dios de la Biblia por las mismas razones?'],
    assume: ['Que todos los dioses pertenecen a la misma categoría.', 'Que, si rechazamos algunos dioses, hay que rechazarlos todos.'],
    flow: [
      ['them', 'Yo solo voy un dios más allá que tú.'],
      ['you', '¿Zeus creó el universo, o era un personaje dentro de él?'],
      ['them', 'Dentro, supongo. Hijo de titanes.'],
      ['you', 'Entonces no es rival de Dios, es una criatura. La pregunta es otra.'],
      ['land', 'Descartar 999 respuestas erróneas en un examen no hace errónea la última.']
    ],
    answers: [
      ['Breve', 'Zeus era un ser poderoso dentro de la naturaleza, con padres y fecha de nacimiento. El Dios de la Biblia es la fuente no creada de la naturaleza misma. No son dos elementos de una lista; son categorías distintas. Las razones para rechazar a Zeus no se aplican a Dios.'],
      ['Espejo', 'Un alumno que sabe que 999 respuestas son erróneas no es sabio si tacha también la última. La pregunta es si una es verdadera. Eso lo deciden las pruebas, no el recuento.']
    ],
    refs: ['Hechos 17:22-31', 'Isaías 44:6']
  }
});

Q({ id: 'born-christian', g: 'skeptic', heat: 1, moves: ['mirror', 'clarify'],
  en: {
    q: 'You\'re only a Christian because you were born in Spain.',
    clarify: ['Does the place where I learned something tell us whether it is true?', 'Where did you learn your own view?'],
    assume: ['That the origin of a belief decides its truth (the genetic fallacy).', 'That the skeptic\'s own view has no cultural origin.'],
    flow: [
      ['them', 'You only believe because of where you were born.'],
      ['you', 'If you\'d been born in medieval Castile, would you be a secular skeptic?'],
      ['them', 'Probably not.'],
      ['you', 'So does that make your skepticism false?'],
      ['land', 'How we got a belief is one question. Whether it is true is another. Let\'s look at the second.']
    ],
    answers: [
      ['Short', 'Where I learned something does not decide whether it is true. I learned arithmetic in Spain too. The question is not where a belief came from, but whether there are good reasons for it.'],
      ['Mirror', 'The argument cuts both ways. Secular skepticism is far more common in modern Western Europe than elsewhere. If geography refutes my belief, it refutes yours. Since it cannot refute both, it refutes neither.']
    ],
    facts: [['Christianity is declining in parts of Europe while growing in Africa, Asia and Latin America: what you inherit depends on where you are born.', 'Pew Research Center, The Future of World Religions (2015)']],
    refs: ['1 Thessalonians 5:21', 'Acts 17:11']
  },
  es: {
    q: 'Solo eres cristiano porque naciste en España.',
    clarify: ['¿El lugar donde aprendí algo dice si es verdad o no?', '¿Dónde aprendiste tú tu propia visión?'],
    assume: ['Que el origen de una creencia decide si es verdadera (falacia genética).', 'Que la visión del escéptico no tiene origen cultural.'],
    flow: [
      ['them', 'Solo crees por dónde naciste.'],
      ['you', 'Si hubieras nacido en la Castilla medieval, ¿serías un escéptico secular?'],
      ['them', 'Probablemente no.'],
      ['you', '¿Y eso hace falso tu escepticismo?'],
      ['land', 'Cómo llegamos a una creencia es una pregunta. Si es verdadera es otra. Vamos a la segunda.']
    ],
    answers: [
      ['Breve', 'Dónde aprendí algo no decide si es verdad. También aprendí aritmética en España. La pregunta no es de dónde viene una creencia, sino si hay buenas razones para ella.'],
      ['Espejo', 'El argumento corta en ambas direcciones. El escepticismo secular es mucho más común en la Europa occidental moderna que en otros lugares. Si la geografía refuta mi creencia, refuta la tuya. Como no puede refutar ambas, no refuta ninguna.']
    ],
    facts: [['El cristianismo retrocede en partes de Europa mientras crece en África, Asia y América Latina: lo que heredas depende de dónde naces.', 'Pew Research Center, The Future of World Religions (2015)']],
    refs: ['1 Tesalonicenses 5:21', 'Hechos 17:11']
  }
});

Q({ id: 'religion-wars', g: 'skeptic', heat: 2, moves: ['facts', 'clarify'],
  en: {
    q: 'Religion has caused most of the wars in history.',
    clarify: ['Which wars do you have in mind?', 'If it were true, would it show that Christianity is false?'],
    assume: ['That most wars were religious.', 'That people\'s abuse of an idea refutes the idea.', 'That secular regimes have been more peaceful.'],
    flow: [
      ['them', 'Religion causes most wars.'],
      ['you', 'Which ones? Can you name a few?'],
      ['them', 'The Crusades, the wars of religion...'],
      ['you', 'And the two World Wars? Stalin, Mao, Pol Pot?'],
      ['land', 'Wars come from the human heart, which is exactly what Christianity diagnoses.']
    ],
    answers: [
      ['Facts', 'One reference work, the Encyclopedia of Wars, classifies about 123 of 1,763 recorded wars (roughly 7%) as primarily religious. The bloodiest century in history, the 20th, was dominated by secular ideologies, including officially atheist regimes.'],
      ['Logic', 'Even if many wars were religious, that would not show Christianity is false. Doctors have caused deaths; medicine is still real. The question is whether Jesus taught violence. He taught to love enemies (Matt 5:44) and rebuked Peter for drawing the sword (Matt 26:52).']
    ],
    facts: [['About 123 of 1,763 wars classified as primarily religious.', 'C. Phillips & A. Axelrod, Encyclopedia of Wars (2004)']],
    defuse: 'Concede what is true: Christians have done real wrong in Christ\'s name, and Jesus would condemn it. Admitting that disarms more than any statistic.',
    refs: ['Matthew 5:44', 'Matthew 26:52', 'James 4:1-2']
  },
  es: {
    q: 'La religión ha causado la mayoría de las guerras de la historia.',
    clarify: ['¿En qué guerras piensas?', 'Si fuera cierto, ¿demostraría que el cristianismo es falso?'],
    assume: ['Que la mayoría de las guerras fueron religiosas.', 'Que el abuso de una idea la refuta.', 'Que los regímenes seculares han sido más pacíficos.'],
    flow: [
      ['them', 'La religión causa la mayoría de las guerras.'],
      ['you', '¿Cuáles? ¿Puedes nombrar algunas?'],
      ['them', 'Las cruzadas, las guerras de religión...'],
      ['you', '¿Y las dos guerras mundiales? ¿Stalin, Mao, Pol Pot?'],
      ['land', 'Las guerras nacen del corazón humano, que es justo lo que el cristianismo diagnostica.']
    ],
    answers: [
      ['Hechos', 'Una obra de referencia, la Encyclopedia of Wars, clasifica unas 123 de 1.763 guerras registradas (cerca del 7 %) como principalmente religiosas. El siglo más sangriento, el XX, estuvo dominado por ideologías seculares, incluidos regímenes oficialmente ateos.'],
      ['Lógica', 'Aunque muchas guerras fueran religiosas, eso no haría falso el cristianismo. Los médicos han causado muertes; la medicina sigue siendo real. La pregunta es si Jesús enseñó la violencia. Enseñó a amar a los enemigos (Mt 5:44) y reprendió a Pedro por sacar la espada (Mt 26:52).']
    ],
    facts: [['Unas 123 de 1.763 guerras clasificadas como principalmente religiosas.', 'C. Phillips y A. Axelrod, Encyclopedia of Wars (2004)']],
    defuse: 'Concede lo que es verdad: los cristianos han hecho daño real en nombre de Cristo, y Jesús lo condenaría. Admitirlo desarma más que cualquier estadística.',
    refs: ['Mateo 5:44', 'Mateo 26:52', 'Santiago 4:1-2']
  }
});

Q({ id: 'heavy-rock', g: 'skeptic', heat: 1, moves: ['clarify'],
  en: {
    q: 'Can God make a rock so heavy He cannot lift it?',
    clarify: ['What do you mean by "all-powerful"?', 'Can God make a square circle?'],
    assume: ['That being all-powerful means being able to do things that are logically impossible.', 'That a phrase that contradicts itself describes something that can be done.'],
    flow: [
      ['them', 'Can God make a rock He can\'t lift?'],
      ['you', 'Can He make a married bachelor?'],
      ['them', 'That\'s nonsense.'],
      ['you', 'Exactly. So is a rock too heavy for infinite power.'],
      ['land', 'Omnipotence is the power to do anything that is possible. Nonsense is not a thing, so it is not a limit.']
    ],
    answers: [
      ['Short', 'Omnipotence means God can do anything that can be done. A "rock too heavy for an infinite power to lift" is a contradiction, like a square circle. It is not a task, just words. As C. S. Lewis put it, nonsense remains nonsense even when we talk it about God.'],
      ['Bonus', 'The Bible itself lists things God cannot do: He cannot lie (Titus 1:2), cannot deny Himself (2 Tim 2:13). That is not weakness. It is what perfect power and perfect character look like together.']
    ],
    facts: [['"Nonsense remains nonsense even when we talk it about God."', 'C. S. Lewis, The Problem of Pain, ch. 2 (1940)']],
    refs: ['Titus 1:2', '2 Timothy 2:13', 'Hebrews 6:18']
  },
  es: {
    q: '¿Puede Dios crear una piedra tan pesada que no pueda levantarla?',
    clarify: ['¿Qué entiendes por «todopoderoso»?', '¿Puede Dios hacer un círculo cuadrado?'],
    assume: ['Que ser todopoderoso significa poder hacer cosas lógicamente imposibles.', 'Que una frase que se contradice a sí misma describe algo que se puede hacer.'],
    flow: [
      ['them', '¿Puede Dios hacer una piedra que no pueda levantar?'],
      ['you', '¿Puede hacer un soltero casado?'],
      ['them', 'Eso no tiene sentido.'],
      ['you', 'Exacto. Tampoco una piedra demasiado pesada para un poder infinito.'],
      ['land', 'La omnipotencia es poder hacer todo lo que es posible. Un sinsentido no es una cosa, así que no es un límite.']
    ],
    answers: [
      ['Breve', 'Omnipotencia significa que Dios puede hacer todo lo que se puede hacer. Una «piedra demasiado pesada para un poder infinito» es una contradicción, como un círculo cuadrado. No es una tarea, solo palabras. Como dijo C. S. Lewis, un sinsentido sigue siendo un sinsentido aunque hablemos de Dios.'],
      ['Extra', 'La propia Biblia enumera cosas que Dios no puede hacer: no puede mentir (Tito 1:2), no puede negarse a sí mismo (2 Tim 2:13). No es debilidad. Es cómo se ven juntos el poder perfecto y el carácter perfecto.']
    ],
    facts: [['«El sinsentido sigue siendo sinsentido aunque lo digamos acerca de Dios.»', 'C. S. Lewis, El problema del dolor, cap. 2 (1940)']],
    refs: ['Tito 1:2', '2 Timoteo 2:13', 'Hebreos 6:18']
  }
});

Q({ id: 'good-without-god', g: 'skeptic', heat: 1, moves: ['clarify', 'ground'],
  en: {
    q: 'I don\'t need God to be a good person.',
    clarify: ['Do you mean you can *know* right from wrong without believing in God, or that right and wrong *exist* without God?', 'What makes something good, in your view?'],
    assume: ['That Christians say atheists cannot be good people.', 'That knowing what is right and explaining why right exists at all are the same question.'],
    flow: [
      ['them', 'I don\'t need God to be good.'],
      ['you', 'I agree you can be good. My question is different: what makes good *good*?'],
      ['them', 'Not harming others. Well-being.'],
      ['you', 'Why is harming others wrong, if we\'re just evolved animals?'],
      ['land', 'You can read the moral law without believing in the Lawgiver. But the law still needs one.']
    ],
    answers: [
      ['Short', 'Agree first: atheists can be kind, honest and brave. Many are. Paul says the moral law is written on every heart (Rom 2:14-15). The question is not whether you can know morality, but what grounds it. If there is no God, why is cruelty wrong rather than merely unpopular?'],
      ['Roof', 'If morality is only evolution or social agreement, then a society that agreed slavery was good would not be wrong, only different. Most people cannot accept that. That intuition is evidence of a moral law above every society.']
    ],
    refs: ['Romans 2:14-15', 'Micah 6:8']
  },
  es: {
    q: 'No necesito a Dios para ser buena persona.',
    clarify: ['¿Quieres decir que puedes *conocer* el bien sin creer en Dios, o que el bien *existe* sin Dios?', '¿Qué hace que algo sea bueno, según tú?'],
    assume: ['Que los cristianos dicen que los ateos no pueden ser buenas personas.', 'Que saber qué está bien y explicar por qué existe el bien son la misma pregunta.'],
    flow: [
      ['them', 'No necesito a Dios para ser bueno.'],
      ['you', 'Estoy de acuerdo en que puedes serlo. Mi pregunta es otra: ¿qué hace que lo bueno sea *bueno*?'],
      ['them', 'No hacer daño a otros. El bienestar.'],
      ['you', '¿Por qué está mal hacer daño, si solo somos animales evolucionados?'],
      ['land', 'Puedes leer la ley moral sin creer en el Legislador. Pero la ley sigue necesitando uno.']
    ],
    answers: [
      ['Breve', 'Concede primero: los ateos pueden ser amables, honrados y valientes. Muchos lo son. Pablo dice que la ley moral está escrita en todo corazón (Rom 2:14-15). La cuestión no es si puedes conocer la moral, sino qué la fundamenta. Si no hay Dios, ¿por qué la crueldad está mal y no solo es impopular?'],
      ['Techo', 'Si la moral es solo evolución o acuerdo social, una sociedad que acordara que la esclavitud es buena no estaría equivocada, solo sería distinta. Casi nadie lo acepta. Esa intuición es prueba de una ley moral por encima de toda sociedad.']
    ],
    refs: ['Romanos 2:14-15', 'Miqueas 6:8']
  }
});

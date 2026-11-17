/* Group: culture */
Q({ id: 'dont-judge', g: 'culture', heat: 2, moves: ['suicide', 'clarify', 'facts'],
  en: {
    q: 'Who are you to judge? Jesus said "do not judge".',
    clarify: ['What do you mean by "judge"? Condemning, or saying something is wrong?', 'Do you think I\'m wrong to judge?'],
    assume: ['That saying "that is wrong" is the same as condemning the person.', 'That Matthew 7:1 forbids all moral evaluation.', 'That saying "you shouldn\'t judge" is not itself a judgment.'],
    flow: [
      ['them', 'Who are you to judge?'],
      ['you', 'Are you saying I\'m wrong to judge?'],
      ['them', 'Yes.'],
      ['you', 'Then you\'re judging me. Which is fine. We both think some things are wrong.'],
      ['land', 'The question isn\'t whether we judge, but whether we judge rightly and humbly.']
    ],
    answers: [
      ['Short', 'The objection is itself a judgment: "you are wrong to judge". So we agree that moral evaluation is unavoidable. The real issue is how we judge.'],
      ['Context', 'In Matthew 7 Jesus condemns hypocritical judgment, not discernment. Verse 5 ends: "first take the log out of your own eye, and *then* you will see clearly to take the speck out of your brother\'s eye." He also says: "judge with right judgment" (John 7:24). The same sermon calls some people "dogs" and "wolves" (Matt 7:6, 15). That requires judgment.']
    ],
    defuse: 'Concede the good concern behind it: "You\'re right that Christians have often been harsh. I don\'t want to be."',
    refs: ['Matthew 7:1-5', 'John 7:24', 'Galatians 6:1']
  },
  es: {
    q: '¿Quién eres tú para juzgar? Jesús dijo «no juzguéis».',
    clarify: ['¿Qué entiendes por «juzgar»? ¿Condenar, o decir que algo está mal?', '¿Crees que hago mal en juzgar?'],
    assume: ['Que decir «eso está mal» es lo mismo que condenar a la persona.', 'Que Mateo 7:1 prohíbe toda evaluación moral.', 'Que decir «no deberías juzgar» no es en sí un juicio.'],
    flow: [
      ['them', '¿Quién eres tú para juzgar?'],
      ['you', '¿Me estás diciendo que hago mal en juzgar?'],
      ['them', 'Sí.'],
      ['you', 'Entonces me estás juzgando. Y está bien. Los dos creemos que algunas cosas están mal.'],
      ['land', 'La cuestión no es si juzgamos, sino si juzgamos con justicia y con humildad.']
    ],
    answers: [
      ['Breve', 'La objeción es en sí un juicio: «haces mal en juzgar». Así que coincidimos en que evaluar moralmente es inevitable. La verdadera cuestión es cómo juzgamos.'],
      ['Contexto', 'En Mateo 7 Jesús condena el juicio hipócrita, no el discernimiento. El versículo 5 termina: «saca primero la viga de tu propio ojo, y *entonces* verás bien para sacar la paja del ojo de tu hermano». También dice: «juzgad con justo juicio» (Juan 7:24). El mismo sermón habla de «perros» y «lobos» (Mt 7:6, 15). Eso exige juzgar.']
    ],
    defuse: 'Concede la preocupación legítima: «Tienes razón en que los cristianos a menudo hemos sido duros. No quiero serlo».',
    refs: ['Mateo 7:1-5', 'Juan 7:24', 'Gálatas 6:1']
  }
});

Q({ id: 'intolerant', g: 'culture', heat: 2, moves: ['clarify', 'mirror', 'bridge'],
  en: {
    q: 'You\'re intolerant.',
    clarify: ['What do you mean by tolerance?', 'Can you tolerate someone you agree with?'],
    assume: ['That tolerance means accepting every view as equally true.', 'That disagreement is disrespect.'],
    flow: [
      ['you', 'Do you consider yourself a tolerant person?'],
      ['them', 'Yes, of course.'],
      ['you', 'Do you think I\'m wrong?'],
      ['them', 'Yes.'],
      ['you', 'So you think I\'m wrong, and you still respect me. That\'s tolerance. I\'m doing the same.'],
      ['land', 'Tolerance is respecting people we disagree with. It requires disagreement.']
    ],
    answers: [
      ['Short', 'Classic tolerance means bearing with people whose views you think are wrong. You only tolerate what you disagree with. If I am intolerant for thinking you are mistaken, you are intolerant for thinking I am. The new definition, "all views are equally valid", cannot be lived by anyone.'],
      ['Distinction', 'Separate people from ideas. Every person deserves respect because they bear God\'s image. Not every idea deserves agreement. Treating ideas critically is how we treat people seriously.']
    ],
    defuse: 'Start with: "Do you consider yourself a tolerant person?" Then show that you are doing exactly what they value.',
    refs: ['1 Peter 3:15-16', 'Colossians 4:6', 'Genesis 1:27']
  },
  es: {
    q: 'Eres un intolerante.',
    clarify: ['¿Qué entiendes por tolerancia?', '¿Se puede tolerar a alguien con quien estás de acuerdo?'],
    assume: ['Que tolerar es aceptar toda opinión como igual de verdadera.', 'Que discrepar es faltar al respeto.'],
    flow: [
      ['you', '¿Te consideras una persona tolerante?'],
      ['them', 'Sí, claro.'],
      ['you', '¿Crees que yo estoy equivocado?'],
      ['them', 'Sí.'],
      ['you', 'Entonces crees que me equivoco y aun así me respetas. Eso es tolerancia. Yo hago lo mismo.'],
      ['land', 'Tolerar es respetar a quien piensa distinto. Requiere desacuerdo.']
    ],
    answers: [
      ['Breve', 'La tolerancia clásica consiste en soportar a quienes piensan algo que crees equivocado. Solo se tolera aquello con lo que no estás de acuerdo. Si soy intolerante por pensar que te equivocas, tú lo eres por pensar que me equivoco yo. La nueva definición, «todas las opiniones valen lo mismo», nadie la puede vivir.'],
      ['Distinción', 'Separa personas de ideas. Toda persona merece respeto porque lleva la imagen de Dios. No toda idea merece acuerdo. Tratar las ideas con crítica es tomarse en serio a las personas.']
    ],
    defuse: 'Empieza con: «¿Te consideras una persona tolerante?». Luego muestra que haces justo lo que valora.',
    refs: ['1 Pedro 3:15-16', 'Colosenses 4:6', 'Génesis 1:27']
  }
});

Q({ id: 'abortion-choice', g: 'culture', heat: 3, moves: ['clarify', 'roof', 'bridge'],
  en: {
    q: 'Abortion: my body, my choice.',
    clarify: ['Is there one body involved, or two?', 'What is the unborn?'],
    assume: ['That the unborn is part of the mother\'s body, like an organ.', 'That size, development, location or dependency decide human worth.'],
    flow: [
      ['you', 'Would you agree we shouldn\'t kill innocent human beings?'],
      ['them', 'Of course.'],
      ['you', 'Then everything hangs on one question: what is the unborn?'],
      ['fork', ['If it is not a human being, no justification is needed.', 'If it is, it would take a reason that would also justify killing a child already born.']],
      ['you', 'Could you say the same about a toddler? "My home, my choice"?'],
      ['land', 'The issue is not choice, but what is being chosen.']
    ],
    answers: [
      ['Short', 'Science says the unborn is a distinct, living, whole human organism from conception, with its own DNA, often its own blood type and sex. "My body" assumes one body. There are two.'],
      ['SLED', 'What separates a fetus from you? Only four things: **S**ize, **L**evel of development, **E**nvironment, **D**egree of dependency. None of them decides worth after birth. A small child is less developed than a teen; a patient on a ventilator is dependent. Why would they decide it before birth?'],
      ['Trot out the toddler', 'Take any argument for abortion and apply it to a two-year-old. "It\'s too expensive." "It interrupts my career." If the argument doesn\'t justify killing the toddler, it doesn\'t justify abortion, unless the unborn is not human. So the question is always: what is it?']
    ],
    defuse: 'Begin with compassion. Many listeners have had or been part of an abortion. Say: "I\'m not here to condemn anyone. There is forgiveness in Christ for all of us." Then reason.',
    facts: [['The SLED test.', 'Stephen Schwarz, The Moral Question of Abortion (1990); popularised by S. Klusendorf'], ['"Trot out the toddler."', 'Greg Koukl, Stand to Reason; S. Klusendorf, The Case for Life (2009)']],
    refs: ['Psalm 139:13-16', 'Jeremiah 1:5', 'Exodus 20:13', '1 John 1:9']
  },
  es: {
    q: 'Aborto: mi cuerpo, mi decisión.',
    clarify: ['¿Hay un cuerpo implicado, o dos?', '¿Qué es el no nacido?'],
    assume: ['Que el no nacido es parte del cuerpo de la madre, como un órgano.', 'Que el tamaño, el desarrollo, el lugar o la dependencia deciden el valor humano.'],
    flow: [
      ['you', '¿Estarías de acuerdo en que no debemos matar a seres humanos inocentes?'],
      ['them', 'Claro.'],
      ['you', 'Entonces todo depende de una pregunta: ¿qué es el no nacido?'],
      ['fork', ['Si no es un ser humano, no hace falta justificación.', 'Si lo es, haría falta una razón que también justificara matar a un niño ya nacido.']],
      ['you', '¿Dirías lo mismo de un niño de dos años? ¿«Mi casa, mi decisión»?'],
      ['land', 'La cuestión no es elegir, sino qué se elige.']
    ],
    answers: [
      ['Breve', 'La ciencia dice que el no nacido es un organismo humano vivo y distinto desde la concepción, con su propio ADN y, a menudo, su propio grupo sanguíneo y sexo. «Mi cuerpo» supone un solo cuerpo. Hay dos.'],
      ['TDAD', '¿Qué te separa de un feto? Solo cuatro cosas: **T**amaño, **D**esarrollo, **A**mbiente (lugar), **D**ependencia. Ninguna decide el valor tras el nacimiento. Un niño pequeño está menos desarrollado que un adolescente; un paciente con respirador es dependiente. ¿Por qué lo decidirían antes de nacer?'],
      ['El niño de dos años', 'Toma cualquier argumento a favor del aborto y aplícalo a un niño de dos años. «Es muy caro». «Interrumpe mi carrera». Si el argumento no justifica matar al niño, no justifica el aborto, salvo que el no nacido no sea humano. Así que la pregunta siempre es: ¿qué es?']
    ],
    defuse: 'Empieza con compasión. Muchos oyentes han vivido un aborto de cerca. Di: «No estoy aquí para condenar a nadie. En Cristo hay perdón para todos». Después razona.',
    facts: [['Prueba SLED (en español, TDAD).', 'Stephen Schwarz, The Moral Question of Abortion (1990); popularizada por S. Klusendorf'], ['«Saca al niño pequeño» (trot out the toddler).', 'Greg Koukl, Stand to Reason; S. Klusendorf, The Case for Life (2009)']],
    refs: ['Salmo 139:13-16', 'Jeremías 1:5', 'Éxodo 20:13', '1 Juan 1:9']
  }
});

Q({ id: 'abortion-rape', g: 'culture', heat: 3, moves: ['bridge', 'clarify', 'mirror'],
  en: {
    q: 'What about pregnancy from rape?',
    clarify: ['If I agreed abortion should be legal in cases of rape, would you agree it should be restricted in the rest?', 'Does the way a person was conceived change what they are?'],
    assume: ['That the hardest case decides the general rule.', 'That a child\'s value depends on the father\'s actions.'],
    flow: [
      ['you', 'That is a horrific crime. The woman deserves every support.'],
      ['you', 'Can I ask an honest question? If a two-year-old were conceived in rape, could the mother end its life now?'],
      ['them', 'No, of course not.'],
      ['you', 'Why not?'],
      ['them', 'Because it\'s a child.'],
      ['land', 'Then the question is not how the child was conceived, but what the child is.']
    ],
    answers: [
      ['Short', 'Rape is a grievous evil, and the victim deserves support, justice and care. But taking a second life does not undo the harm of the first crime. The child did nothing wrong. We do not punish a child for the crime of its father.'],
      ['Clarify', 'Ask: "If we made an exception for rape, would you support protecting the unborn in all other cases?" Usually the answer is no. Then the case is not the real reason; it is the hardest example of a general view.']
    ],
    defuse: 'Speak slowly. This may be personal for someone present. Lead with care for the woman before any argument.',
    refs: ['Deuteronomy 24:16', 'Ezekiel 18:20', 'Psalm 34:18']
  },
  es: {
    q: '¿Y si el embarazo es fruto de una violación?',
    clarify: ['Si aceptara que el aborto sea legal en caso de violación, ¿aceptarías restringirlo en el resto?', '¿El modo en que alguien fue concebido cambia lo que es?'],
    assume: ['Que el caso más difícil decide la regla general.', 'Que el valor de un hijo depende de lo que hizo el padre.'],
    flow: [
      ['you', 'Es un crimen horrible. La mujer merece todo el apoyo.'],
      ['you', '¿Puedo hacerte una pregunta sincera? Si un niño de dos años fue concebido en una violación, ¿podría su madre acabar con su vida ahora?'],
      ['them', 'No, claro que no.'],
      ['you', '¿Por qué no?'],
      ['them', 'Porque es un niño.'],
      ['land', 'Entonces la cuestión no es cómo fue concebido, sino qué es.']
    ],
    answers: [
      ['Breve', 'La violación es un mal gravísimo, y la víctima merece apoyo, justicia y cuidado. Pero quitar una segunda vida no deshace el daño del primer crimen. El niño no hizo nada malo. No castigamos a un hijo por el crimen de su padre.'],
      ['Aclarar', 'Pregunta: «Si hiciéramos una excepción por violación, ¿apoyarías proteger al no nacido en todos los demás casos?». Normalmente la respuesta es no. Entonces el caso no es la verdadera razón; es el ejemplo más duro de una postura general.']
    ],
    defuse: 'Habla despacio. Puede ser algo personal para alguien presente. Empieza cuidando a la mujer antes de cualquier argumento.',
    refs: ['Deuteronomio 24:16', 'Ezequiel 18:20', 'Salmo 34:18']
  }
});

Q({ id: 'gender-identity', g: 'culture', heat: 3, moves: ['bridge', 'mirror', 'clarify'],
  en: {
    q: 'Gender is a social construct. I am whatever I feel I am.',
    clarify: ['What do you mean by "gender": roles and customs, or male and female?', 'Do feelings decide reality in other areas?'],
    assume: ['That what a person feels inside counts for more than their body.', 'That being male or female and the roles each culture assigns are the same thing.', 'That disagreeing means rejecting the person.'],
    flow: [
      ['you', 'How old are you?'],
      ['them', 'Twenty-five.'],
      ['you', 'Why not sixty? What if you felt sixty?'],
      ['them', 'I can\'t change my age. It\'s a fact.'],
      ['you', 'Right. Some things about us are given, not chosen. Is sex like that?'],
      ['land', 'Feelings are real and deserve care. But they describe our experience, not our nature.']
    ],
    answers: [
      ['Short', 'Some customs around men and women are cultural, and Christians can agree. But male and female are not customs. They are written into the body: reproductive anatomy, chromosomes, and the kind of gametes the body is organised to produce. Like age, sex is given, not chosen.'],
      ['Mirror', 'In 2018 a Dutch man asked a court to change his legal age from 69 to 49, because he felt younger. The court refused: feeling younger does not change the date of birth. Most people agree. The question is why feelings would decide sex but not age.'],
      ['Pastoral', 'People who live with gender dysphoria often suffer deeply. Compassion does not mean agreeing with every interpretation of that suffering; it means caring for the whole person. God made us "male and female" (Gen 1:27), and the body is not a wrapper around the real you; it is part of who you are.']
    ],
    defuse: 'Ask: "Do you consider yourself a tolerant person? Then can we disagree and still be friends?" Make clear you are speaking about ideas, not attacking anyone present.',
    facts: [['Emile Ratelband, 69, asked a Dutch court to lower his legal age by 20 years; the Arnhem court rejected it (December 2018).', 'Rechtbank Gelderland, ruling of 3 Dec 2018']],
    refs: ['Genesis 1:27', 'Matthew 19:4', 'Psalm 139:13-14']
  },
  es: {
    q: 'El género es una construcción social. Soy lo que siento que soy.',
    clarify: ['¿Qué entiendes por «género»: roles y costumbres, o varón y mujer?', '¿Los sentimientos deciden la realidad en otros ámbitos?'],
    assume: ['Que lo que uno siente por dentro cuenta más que su cuerpo.', 'Que ser varón o mujer y los papeles que marca cada cultura son lo mismo.', 'Que discrepar es rechazar a la persona.'],
    flow: [
      ['you', '¿Cuántos años tienes?'],
      ['them', 'Veinticinco.'],
      ['you', '¿Por qué no sesenta? ¿Y si te sintieras de sesenta?'],
      ['them', 'No puedo cambiar mi edad. Es un hecho.'],
      ['you', 'Exacto. Algunas cosas de nosotros son dadas, no elegidas. ¿El sexo es así?'],
      ['land', 'Los sentimientos son reales y merecen cuidado. Pero describen nuestra experiencia, no nuestra naturaleza.']
    ],
    answers: [
      ['Breve', 'Algunas costumbres sobre hombres y mujeres son culturales, y los cristianos podemos admitirlo. Pero varón y mujer no son costumbres. Están escritos en el cuerpo: la anatomía reproductiva, los cromosomas y el tipo de gametos que el cuerpo está organizado para producir. Como la edad, el sexo es dado, no elegido.'],
      ['Espejo', 'En 2018 un holandés pidió a un tribunal cambiar su edad legal de 69 a 49 años porque se sentía más joven. El tribunal lo rechazó: sentirse joven no cambia la fecha de nacimiento. Casi todos estamos de acuerdo. La pregunta es por qué los sentimientos decidirían el sexo pero no la edad.'],
      ['Pastoral', 'Quienes sufren disforia de género a menudo lo pasan muy mal. La compasión no consiste en aceptar toda interpretación de ese sufrimiento, sino en cuidar a la persona entera. Dios nos hizo «varón y mujer» (Gn 1:27), y el cuerpo no es un envoltorio ajeno a quien eres de verdad: es parte de ti.']
    ],
    defuse: 'Pregunta: «¿Te consideras una persona tolerante? Entonces, ¿podemos discrepar y seguir siendo amigos?». Deja claro que hablas de ideas, no atacas a nadie presente.',
    facts: [['Emile Ratelband, de 69 años, pidió a un tribunal neerlandés rebajar su edad legal en 20 años; el tribunal de Arnhem lo rechazó (diciembre de 2018).', 'Rechtbank Gelderland, sentencia del 3 dic 2018']],
    refs: ['Génesis 1:27', 'Mateo 19:4', 'Salmo 139:13-14']
  }
});

Q({ id: 'love-is-love', g: 'culture', heat: 3, moves: ['clarify', 'roof', 'bridge'],
  en: {
    q: 'Love is love. Why oppose same-sex marriage?',
    clarify: ['What is marriage?', 'Why does the state register marriages but not friendships?'],
    assume: ['That marriage is only a public recognition of love.', 'That disagreeing about marriage means denying someone\'s love is real.'],
    flow: [
      ['them', 'Love is love.'],
      ['you', 'Agreed, love is real. But is marriage just love?'],
      ['them', 'Yes, two people who love each other.'],
      ['you', 'Why two? Why not three people who love each other?'],
      ['them', 'That\'s different.'],
      ['you', 'Why? Not because of love. So something besides love defines marriage.'],
      ['land', 'Marriage is the union of a man and a woman, the kind of union that by its nature can bring forth children.']
    ],
    answers: [
      ['Short', 'Nobody denies that two people of the same sex can love each other. The question is what marriage is. If it were only love, there would be no reason to limit it to two, or to make it for life. Every definition draws lines. The Christian line follows the body: a man and a woman, the union that makes new life.'],
      ['Why the state cares', 'The state does not register friendships, however deep. It registers marriage because children come from that union, and society has a stake in their growing up with their mother and father. That is a public interest, not a private feeling.']
    ],
    defuse: 'Say plainly: "I\'m not questioning anyone\'s feelings or worth. I\'m asking what marriage is." Keep the topic on the definition, not on people.',
    refs: ['Genesis 2:24', 'Matthew 19:4-6', 'Ephesians 5:31-32']
  },
  es: {
    q: 'El amor es amor. ¿Por qué oponerse al matrimonio homosexual?',
    clarify: ['¿Qué es el matrimonio?', '¿Por qué el Estado registra matrimonios y no amistades?'],
    assume: ['Que el matrimonio es solo el reconocimiento público del amor.', 'Que discrepar sobre el matrimonio es negar que su amor sea real.'],
    flow: [
      ['them', 'El amor es amor.'],
      ['you', 'De acuerdo, el amor es real. Pero ¿el matrimonio es solo amor?'],
      ['them', 'Sí, dos personas que se quieren.'],
      ['you', '¿Por qué dos? ¿Por qué no tres personas que se quieren?'],
      ['them', 'Eso es distinto.'],
      ['you', '¿Por qué? No por el amor. Así que algo más que el amor define el matrimonio.'],
      ['land', 'El matrimonio es la unión de un hombre y una mujer, la clase de unión que por su naturaleza puede engendrar hijos.']
    ],
    answers: [
      ['Breve', 'Nadie niega que dos personas del mismo sexo puedan quererse. La cuestión es qué es el matrimonio. Si fuera solo amor, no habría razón para limitarlo a dos, ni para que fuera para toda la vida. Toda definición traza límites. El límite cristiano sigue al cuerpo: un hombre y una mujer, la unión que genera vida nueva.'],
      ['Por qué le importa al Estado', 'El Estado no registra amistades, por profundas que sean. Registra el matrimonio porque de esa unión nacen hijos, y a la sociedad le importa que crezcan con su padre y su madre. Es un interés público, no un sentimiento privado.']
    ],
    defuse: 'Dilo claramente: «No pongo en duda los sentimientos ni el valor de nadie. Pregunto qué es el matrimonio». Mantén el tema en la definición, no en las personas.',
    refs: ['Génesis 2:24', 'Mateo 19:4-6', 'Efesios 5:31-32']
  }
});

Q({ id: 'jesus-silent-homosexuality', g: 'culture', heat: 2, moves: ['clarify', 'mirror', 'facts'],
  en: {
    q: 'Jesus never said anything about homosexuality.',
    clarify: ['Does silence on a topic mean approval?', 'What did Jesus say about marriage?'],
    assume: ['That only the words Jesus spoke in the Gospels count (the "red letters" in some Bibles).', 'That silence equals approval (argument from silence).'],
    flow: [
      ['them', 'Jesus never mentioned homosexuality.'],
      ['you', 'Did Jesus ever speak about slavery, or cruelty to animals? Does that mean He approved of them?'],
      ['them', 'No...'],
      ['you', 'So silence doesn\'t mean approval. What did He say about marriage?'],
      ['land', 'Jesus defined marriage positively: male and female, one flesh, for life (Matt 19:4-6).']
    ],
    answers: [
      ['Short', 'Arguments from silence prove too much: Jesus did not name many sins we all reject. But He was not silent on sexuality. He defined marriage by quoting Genesis: "male and female... the two shall become one flesh" (Matt 19:4-6). And He condemned *porneia*, "sexual immorality" (Mark 7:21), a word that for a first-century Jew covered all sex outside that union.'],
      ['Who is Jesus', 'For Christians, Jesus is the Word through whom all Scripture came. He affirmed the Law and the Prophets (Matt 5:17-18). Separating His words from the rest of the Bible assumes He disagreed with it. He said the opposite.']
    ],
    defuse: 'Ask whether this is personal for them, or for someone they love. If so, listen first. Make clear that Christ calls everyone, you included, to deny themselves (Luke 9:23).',
    refs: ['Matthew 19:4-6', 'Mark 7:21-23', 'Matthew 5:17-18', 'Romans 1:26-27']
  },
  es: {
    q: 'Jesús nunca dijo nada sobre la homosexualidad.',
    clarify: ['¿El silencio sobre un tema significa aprobación?', '¿Qué dijo Jesús sobre el matrimonio?'],
    assume: ['Que solo cuentan las palabras que dijo Jesús en los Evangelios (las «letras rojas» de algunas Biblias).', 'Que el silencio equivale a aprobación (argumento del silencio).'],
    flow: [
      ['them', 'Jesús nunca mencionó la homosexualidad.'],
      ['you', '¿Habló Jesús alguna vez de la esclavitud o del maltrato animal? ¿Significa eso que le parecían bien?'],
      ['them', 'No...'],
      ['you', 'Entonces el silencio no es aprobación. ¿Qué dijo sobre el matrimonio?'],
      ['land', 'Jesús definió el matrimonio en positivo: varón y mujer, una sola carne, para toda la vida (Mt 19:4-6).']
    ],
    answers: [
      ['Breve', 'El argumento del silencio prueba demasiado: Jesús no nombró muchos pecados que todos rechazamos. Pero no calló sobre la sexualidad. Definió el matrimonio citando el Génesis: «varón y hembra... y los dos serán una sola carne» (Mt 19:4-6). Y condenó la *porneia*, la «inmoralidad sexual» (Mc 7:21), palabra que para un judío del siglo I abarcaba todo sexo fuera de esa unión.'],
      ['Quién es Jesús', 'Para los cristianos, Jesús es la Palabra por medio de quien vino toda la Escritura. Afirmó la Ley y los Profetas (Mt 5:17-18). Separar sus palabras del resto de la Biblia supone que discrepaba de ella. Él dijo lo contrario.']
    ],
    defuse: 'Pregunta si es algo personal, o de alguien a quien quiere. Si es así, escucha primero. Deja claro que Cristo llama a todos, tú incluido, a negarse a sí mismos (Lc 9:23).',
    refs: ['Mateo 19:4-6', 'Marcos 7:21-23', 'Mateo 5:17-18', 'Romanos 1:26-27']
  }
});

Q({ id: 'misogyny', g: 'culture', heat: 2, moves: ['facts', 'clarify'],
  en: {
    q: 'Christianity oppresses women.',
    clarify: ['Compared to what? To how women were treated in the world where Christianity was born?', 'Do you mean the teaching of Jesus, or the failures of Christians?'],
    assume: ['That women\'s equality arose in opposition to Christianity.', 'That different roles imply unequal worth.'],
    flow: [
      ['them', 'Christianity is misogynist.'],
      ['you', 'Do you know who wrote a book in 1673 called *On the Equality of the Two Sexes*?'],
      ['them', 'Some Enlightenment philosopher?'],
      ['you', 'François Poullain de la Barre, a Frenchman trained in theology. He later became a Catholic priest, and later still a Protestant.'],
      ['land', 'The idea that women and men are equal in worth is a Christian idea before it is a modern one.']
    ],
    answers: [
      ['History', 'In the Roman world, unwanted baby girls were often abandoned. A letter from 1 BC tells a wife: "if it is a boy, keep it; if it is a girl, cast it out." Christians rejected infanticide and rescued abandoned infants. Sociologist Rodney Stark notes that women were drawn to the early church in large numbers, partly because it gave them higher status and security.'],
      ['Jesus', 'Jesus taught women as disciples (Luke 10:39), spoke with a Samaritan woman in public (John 4), and chose women as the first witnesses of His resurrection, when a woman\'s testimony was barely accepted in court. Paul wrote: "there is neither male nor female, for you are all one in Christ Jesus" (Gal 3:28).'],
      ['Modern feminism', 'One of the first modern defenders of the equality of the sexes was François Poullain de la Barre, in *De l\'égalité des deux sexes* (1673). He was trained in theology, later became a Catholic priest, and later still a Calvinist. Simone de Beauvoir quotes him in the epigraph of *The Second Sex*. (Before him, the Catholic writer Marie de Gournay had argued for equality in 1622.)']
    ],
    facts: [
      ['François Poullain de la Barre, De l\'égalité des deux sexes (1673). Quoted in the epigraph of The Second Sex (1949).', 'S. de Beauvoir, Le Deuxième Sexe (1949)'],
      ['"If it is a boy, keep it; if it is a girl, cast it out." Letter of Hilarion to Alis, 1 BC.', 'Papyrus Oxyrhynchus 744 (1 BC)'],
      ['Women over-represented in the early church.', 'R. Stark, The Rise of Christianity (1996), ch. 5']
    ],
    defuse: 'Grant the real failures: Christians have at times treated women unjustly. The question is whether that came from following Jesus, or from failing to.',
    refs: ['Galatians 3:28', 'Luke 10:38-42', 'John 4', 'John 20:11-18', '1 Peter 3:7']
  },
  es: {
    q: 'El cristianismo oprime a la mujer.',
    clarify: ['¿Comparado con qué? ¿Con cómo se trataba a la mujer en el mundo donde nació el cristianismo?', '¿Hablas de la enseñanza de Jesús o de los fallos de los cristianos?'],
    assume: ['Que la igualdad de la mujer surgió contra el cristianismo.', 'Que roles distintos implican valor desigual.'],
    flow: [
      ['them', 'El cristianismo es misógino.'],
      ['you', '¿Sabes quién escribió en 1673 un libro titulado *La igualdad de los dos sexos*?'],
      ['them', '¿Algún filósofo de la Ilustración?'],
      ['you', 'François Poullain de la Barre, un francés formado en teología. Más tarde fue sacerdote católico, y después se hizo protestante.'],
      ['land', 'La idea de que hombre y mujer valen lo mismo es cristiana antes que moderna.']
    ],
    answers: [
      ['Historia', 'En el mundo romano, a las niñas no deseadas se las abandonaba con frecuencia. Una carta del año 1 a. C. dice a una esposa: «si es niño, quédatelo; si es niña, deshazte de ella». Los cristianos rechazaron el infanticidio y recogían a los niños abandonados. El sociólogo Rodney Stark señala que las mujeres acudieron en gran número a la Iglesia primitiva, en parte porque allí tenían más dignidad y seguridad.'],
      ['Jesús', 'Jesús enseñó a mujeres como discípulas (Lc 10:39), habló en público con una samaritana (Jn 4) y eligió a mujeres como primeras testigos de su resurrección, cuando el testimonio de una mujer apenas valía ante un tribunal. Pablo escribió: «ya no hay varón ni mujer, porque todos sois uno en Cristo Jesús» (Gál 3:28).'],
      ['Feminismo moderno', 'Uno de los primeros defensores modernos de la igualdad de los sexos fue François Poullain de la Barre, en *De l\'égalité des deux sexes* (1673). Se había formado en teología; más tarde fue sacerdote católico, y después calvinista. Simone de Beauvoir lo cita en el epígrafe de *El segundo sexo*. (Antes que él, la escritora católica Marie de Gournay ya había defendido la igualdad en 1622.)']
    ],
    facts: [
      ['François Poullain de la Barre, De l\'égalité des deux sexes (1673). Citado en el epígrafe de El segundo sexo (1949).', 'S. de Beauvoir, Le Deuxième Sexe (1949)'],
      ['«Si es niño, quédatelo; si es niña, deshazte de ella.» Carta de Hilarión a Alis, año 1 a. C.', 'Papiro de Oxirrinco 744 (1 a. C.)'],
      ['Las mujeres, sobrerrepresentadas en la Iglesia primitiva.', 'R. Stark, La expansión del cristianismo (1996), cap. 5']
    ],
    defuse: 'Reconoce los fallos reales: los cristianos a veces han tratado injustamente a las mujeres. La cuestión es si eso vino de seguir a Jesús o de no seguirle.',
    refs: ['Gálatas 3:28', 'Lucas 10:38-42', 'Juan 4', 'Juan 20:11-18', '1 Pedro 3:7']
  }
});

Q({ id: 'hell-loving-god', g: 'salvation', heat: 2, moves: ['clarify', 'roof', 'ground'],
  en: {
    q: 'How can a loving God send people to hell?',
    clarify: ['What do you think hell is?', 'Should a good judge let a guilty person go free?'],
    assume: ['That love and justice are opposites.', 'That people are basically good and do not deserve judgment.', 'That God forces people into hell against their will.'],
    flow: [
      ['them', 'A loving God wouldn\'t send people to hell.'],
      ['you', 'Would a good judge let a murderer go because he loves him?'],
      ['them', 'No, but that\'s a murderer.'],
      ['you', 'So the question is how serious our wrongs are, and who decides.'],
      ['you', 'And if God forced heaven on people who don\'t want Him, would that be love?'],
      ['land', 'God does not send people to hell against their will. He gives them what they chose: life without Him. And He paid so we need not.']
    ],
    answers: [
      ['Justice', 'A God who ignored evil would not be loving; He would be indifferent. We want justice for abusers and tyrants. The question is whether we ourselves fall short. Scripture says all of us do (Rom 3:23). The surprise of the gospel is not that some are judged, but that anyone is forgiven.'],
      ['Freedom', 'C. S. Lewis: "There are only two kinds of people in the end: those who say to God, \'Thy will be done,\' and those to whom God says, in the end, \'Thy will be done.\'" Hell is, in part, God respecting a person\'s final "no".'],
      ['The cross', 'The loving God did not stand at a distance. He took the judgment Himself in Christ (2 Cor 5:21). Nobody goes to hell because God did not love them enough.']
    ],
    facts: [['"There are only two kinds of people in the end..."', 'C. S. Lewis, The Great Divorce, ch. 9 (1945)']],
    defuse: 'Speak about hell with tears, not triumph. Say "we", not "you": we all need mercy.',
    refs: ['Romans 3:23-26', '2 Corinthians 5:21', '2 Peter 3:9', 'John 3:16-19']
  },
  es: {
    q: '¿Cómo puede un Dios de amor mandar a alguien al infierno?',
    clarify: ['¿Qué crees que es el infierno?', '¿Debe un buen juez dejar libre a un culpable?'],
    assume: ['Que amor y justicia son opuestos.', 'Que las personas somos básicamente buenas y no merecemos juicio.', 'Que Dios fuerza a la gente al infierno contra su voluntad.'],
    flow: [
      ['them', 'Un Dios de amor no mandaría a nadie al infierno.'],
      ['you', '¿Dejaría libre un buen juez a un asesino porque le tiene cariño?'],
      ['them', 'No, pero es un asesino.'],
      ['you', 'Entonces la cuestión es lo graves que son nuestras faltas, y quién lo decide.'],
      ['you', 'Y si Dios impusiera el cielo a quien no lo quiere, ¿sería amor?'],
      ['land', 'Dios no manda a nadie al infierno contra su voluntad. Le da lo que eligió: la vida sin Él. Y Él pagó para que no tengamos que ir.']
    ],
    answers: [
      ['Justicia', 'Un Dios que ignorara el mal no sería amoroso, sino indiferente. Queremos justicia para maltratadores y tiranos. La pregunta es si nosotros también fallamos. La Escritura dice que todos (Rom 3:23). Lo sorprendente del evangelio no es que algunos sean juzgados, sino que alguien sea perdonado.'],
      ['Libertad', 'C. S. Lewis: «Al final solo hay dos clases de personas: las que dicen a Dios "hágase tu voluntad" y aquellas a las que Dios dice, al final, "hágase tu voluntad"». El infierno es, en parte, Dios respetando el «no» definitivo de una persona.'],
      ['La cruz', 'El Dios de amor no se quedó a distancia. Cargó Él mismo con el juicio en Cristo (2 Cor 5:21). Nadie va al infierno porque Dios no le amara lo suficiente.']
    ],
    facts: [['«Al final solo hay dos clases de personas...»', 'C. S. Lewis, El gran divorcio, cap. 9 (1945)']],
    defuse: 'Habla del infierno con lágrimas, no con triunfo. Di «nosotros», no «vosotros»: todos necesitamos misericordia.',
    refs: ['Romanos 3:23-26', '2 Corintios 5:21', '2 Pedro 3:9', 'Juan 3:16-19']
  }
});

Q({ id: 'hypocrites', g: 'culture', heat: 1, moves: ['mirror', 'clarify'],
  en: {
    q: 'The church is full of hypocrites.',
    clarify: ['What do you mean by hypocrite? Someone who fails, or someone who pretends?', 'Does a doctor who smokes prove medicine false?'],
    assume: ['That Christianity claims Christians are good people.', 'That the failure of followers refutes the leader.'],
    flow: [
      ['them', 'The church is full of hypocrites.'],
      ['you', 'You\'re right. There\'s room for one more.'],
      ['you', 'But does a smoking doctor prove smoking is healthy?'],
      ['them', 'No.'],
      ['land', 'The church is a hospital for sinners, not a museum of saints. Judge Christianity by Christ, not by Christians.']
    ],
    answers: [
      ['Short', 'Agree. Christians fail, and some pretend. Jesus condemned hypocrisy more harshly than anyone (Matt 23). But Christianity never claimed its followers are good. It claims they need grace. Failure in the patients does not refute the doctor.'],
      ['Mirror', 'A hypocrite is someone who does not live up to the standard he professes. Everyone has standards they fail. If that disqualifies Christianity, it disqualifies every moral view, including yours. The fair test is Jesus Himself.']
    ],
    refs: ['Matthew 23', 'Mark 2:17', 'Romans 7:15-25']
  },
  es: {
    q: 'La iglesia está llena de hipócritas.',
    clarify: ['¿Qué entiendes por hipócrita? ¿Alguien que falla, o alguien que finge?', '¿Un médico que fuma demuestra que la medicina es falsa?'],
    assume: ['Que el cristianismo afirma que los cristianos son buenas personas.', 'Que el fallo de los seguidores refuta al líder.'],
    flow: [
      ['them', 'La iglesia está llena de hipócritas.'],
      ['you', 'Tienes razón. Siempre cabe uno más.'],
      ['you', 'Pero ¿un médico que fuma demuestra que fumar es sano?'],
      ['them', 'No.'],
      ['land', 'La iglesia es un hospital de pecadores, no un museo de santos. Juzga el cristianismo por Cristo, no por los cristianos.']
    ],
    answers: [
      ['Breve', 'De acuerdo. Los cristianos fallamos, y algunos fingen. Jesús condenó la hipocresía con más dureza que nadie (Mt 23). Pero el cristianismo nunca dijo que sus seguidores fueran buenos. Dice que necesitan gracia. Que los pacientes fallen no refuta al médico.'],
      ['Espejo', 'Un hipócrita es alguien que no vive a la altura de lo que profesa. Todos tenemos criterios que no cumplimos. Si eso descalifica al cristianismo, descalifica toda visión moral, incluida la tuya. La prueba justa es Jesús mismo.']
    ],
    refs: ['Mateo 23', 'Marcos 2:17', 'Romanos 7:15-25']
  }
});

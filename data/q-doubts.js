/* Wave 4: believers' doubts. The "them" in these maps is a fellow Christian, often a young one. */
Q({ id: 'doubts-real-christian', g: 'doubts', heat: 2, moves: ['clarify', 'facts'],
  en: {
    q: 'I have doubts. Maybe I\'m not a real Christian.',
    clarify: ['What exactly do you doubt: God, the Bible, or yourself?', 'Are your doubts questions you want answered, or reasons you want to leave?'],
    assume: ['That real faith never doubts.', 'That salvation depends on how strongly I feel sure.', 'That asking questions offends God.'],
    flow: [
      ['them', 'I have doubts. Maybe I\'m not a real Christian.'],
      ['you', 'Thanks for telling me. What exactly do you doubt?'],
      ['fork', ['If a question about evidence: let us look at it together; faith has nothing to fear from truth.', 'If doubt about yourself: your safety rests on Christ\'s grip on you, not yours on Him.']],
      ['you', 'Do you know who said "I believe; help my unbelief"? Jesus did not send him away.'],
      ['land', 'Faith is not the absence of doubt. It is bringing your doubts to Christ.']
    ],
    answers: [
      ['Short', 'The Bible is full of believers who doubted: Thomas (John 20), John the Baptist in prison (Matt 11:3), the psalmists (Ps 13; 88). A father said to Jesus, "I believe; help my unbelief!" (Mark 9:24), and Jesus healed his son. The letter of Jude tells us to "have mercy on those who doubt" (Jude 22). Doubt is not the opposite of faith; unbelief, the refusal to trust, is.'],
      ['Grip', 'Salvation does not depend on how tightly you hold on, but on who is holding you: "no one will snatch them out of my hand" (John 10:28). On bad days your faith may be weak. The Christ it trusts is not.']
    ],
    defuse: 'Do not answer with a lecture. Thank them for their honesty and share one doubt of your own. Shame makes doubt grow in the dark.',
    comebacks: [
      ['But I should feel sure.', 'Feelings rise and fall with sleep, stress and hormones. Assurance rests on God\'s promise, which does not (1 John 5:13).'],
      ['Asking questions is disrespectful to God.', 'Jesus met Thomas\'s demand for evidence with His wounds (John 20:27). God can handle your questions.']
    ],
    refs: ['Mark 9:24', 'John 20:24-29', 'Matthew 11:2-6', 'Jude 22', 'John 10:28-29', 'Psalm 13']
  },
  es: {
    q: 'Tengo dudas. Quizá no soy un cristiano de verdad.',
    clarify: ['¿Qué dudas exactamente: de Dios, de la Biblia o de ti mismo?', '¿Tus dudas son preguntas que quieres resolver o razones para irte?'],
    assume: ['Que la fe verdadera nunca duda.', 'Que la salvación depende de lo seguro que me sienta.', 'Que hacer preguntas ofende a Dios.'],
    flow: [
      ['them', 'Tengo dudas. Quizá no soy un cristiano de verdad.'],
      ['you', 'Gracias por contármelo. ¿Qué dudas exactamente?'],
      ['fork', ['Si es una pregunta sobre pruebas: mirémosla juntos; la fe no tiene nada que temer de la verdad.', 'Si dudas de ti mismo: tu seguridad depende de cómo te sujeta Cristo, no de cómo te agarras tú.']],
      ['you', '¿Sabes quién dijo «creo; ayuda mi incredulidad»? Jesús no lo echó.'],
      ['land', 'La fe no es ausencia de dudas. Es llevarle tus dudas a Cristo.']
    ],
    answers: [
      ['Breve', 'La Biblia está llena de creyentes que dudaron: Tomás (Jn 20), Juan el Bautista en la cárcel (Mt 11:3), los salmistas (Sal 13; 88). Un padre le dijo a Jesús: «Creo; ayuda mi incredulidad» (Mc 9:24), y Jesús sanó a su hijo. La carta de Judas nos pide tener «misericordia de algunos que dudan» (Jud 22). La duda no es lo contrario de la fe; lo es la incredulidad, negarse a confiar.'],
      ['Quién te sujeta', 'La salvación no depende de lo fuerte que te agarres, sino de quién te sujeta: «nadie las arrebatará de mi mano» (Jn 10:28). En los días malos tu fe puede ser débil. El Cristo en quien confía, no.']
    ],
    defuse: 'No respondas con un sermón. Agradece su sinceridad y comparte alguna duda tuya. La vergüenza hace crecer la duda a oscuras.',
    comebacks: [
      ['Pero debería sentirme seguro.', 'Los sentimientos suben y bajan con el sueño, el estrés y las hormonas. La seguridad descansa en la promesa de Dios, que no cambia (1 Jn 5:13).'],
      ['Hacer preguntas es faltarle el respeto a Dios.', 'Jesús respondió a Tomás, que exigía pruebas, mostrándole sus heridas (Jn 20:27). Dios puede con tus preguntas.']
    ],
    refs: ['Marcos 9:24', 'Juan 20:24-29', 'Mateo 11:2-6', 'Judas 22', 'Juan 10:28-29', 'Salmos 13']
  },
  voices: [
    { by: 'unamuno', book: 'agonia', exact: false,
      en: 'Unamuno argues that a living faith is one that struggles: "agony" in its Greek sense, a fight. He is often summed up in the line "faith that does not doubt is dead faith", and he wrote this book from inside that struggle, not from outside it.',
      es: 'Unamuno sostiene que la fe viva es la que lucha: «agonía» en su sentido griego, combate. Se le suele resumir con la frase «fe que no duda es fe muerta», y escribió este libro desde dentro de esa lucha, no desde fuera.' },
    { by: 'keller', book: 'reason-for-god', loc: { en: 'Introduction', es: 'Introducción' }, exact: true,
      en: 'A faith without some doubts is like a human body without any antibodies in it.',
      es: 'Una fe sin algunas dudas es como un cuerpo humano sin anticuerpos.' }
  ],
  read: [['reason-for-god', { en: 'Introduction', es: 'Introducción' }, 'Doubting your doubts.', 'Dudar de tus dudas.'], ['mere-christianity', [3, 11], '"Faith": holding on through changing moods.', '«La fe»: mantenerse firme cuando cambia el ánimo.']]
});

Q({ id: 'god-silent', g: 'doubts', heat: 2, moves: ['clarify', 'mirror'],
  en: {
    q: 'I pray and feel nothing. Maybe God isn\'t there.',
    clarify: ['How long have you felt this way? Has something happened?', 'What did you expect to feel?'],
    assume: ['That God\'s presence is measured by feelings.', 'That mature believers always feel God near.', 'That silence means absence.'],
    flow: [
      ['them', 'I pray and feel nothing.'],
      ['you', 'That is hard. How long has it been like this?'],
      ['them', 'Months. Maybe He isn\'t there.'],
      ['you', 'When a friend does not text back, do you conclude they do not exist? Many of God\'s friends felt exactly this, and wrote it down.'],
      ['land', 'God\'s presence is a fact He promised, not a feeling we produce.']
    ],
    answers: [
      ['Short', 'You are in good company. Psalm 88 ends in darkness. Jesus Himself cried "My God, why have you forsaken me?" (Matt 27:46). Mother Teresa felt God\'s absence for most of her adult life and kept serving. Silence is not proof of absence. Keep praying honestly: the Psalms give you words for it.'],
      ['Practical', 'Check the ordinary things: sleep, rest, isolation, a hidden sin, grief, depression. Sometimes the soul is tired because the body is. Pray anyway, read a Psalm aloud, and tell a mature Christian. Dryness passes; giving up does not help it pass.']
    ],
    defuse: 'If they mention despair or self-harm, this is not a theology conversation. Stay with them and help them reach a professional and someone they trust today. In Spain, the 024 line answers 24 hours a day; in an emergency, call 112.',
    comebacks: [
      ['If God loved me, He would let me feel it.', 'Feelings are one way love shows, not the proof of it. A parent teaching a child to ride lets go of the bike precisely because they love.'],
      ['Other people feel God. I don\'t.', 'Feelings vary by temperament. Faith rests on what God did, "while we were still sinners, Christ died for us" (Rom 5:8), which does not change with your mood.']
    ],
    facts: [['Mother Teresa\'s letters reveal decades of feeling God\'s absence.', 'Mother Teresa, Come Be My Light, ed. Brian Kolodiejchuk (2007)']],
    refs: ['Psalm 88', 'Psalm 13', 'Matthew 27:46', '1 Kings 19:9-13', 'Romans 5:8', 'Hebrews 13:5']
  },
  es: {
    q: 'Oro y no siento nada. Quizá Dios no está.',
    clarify: ['¿Cuánto tiempo llevas así? ¿Ha pasado algo?', '¿Qué esperabas sentir?'],
    assume: ['Que la presencia de Dios se mide por sentimientos.', 'Que los creyentes maduros siempre sienten a Dios cerca.', 'Que el silencio significa ausencia.'],
    flow: [
      ['them', 'Oro y no siento nada.'],
      ['you', 'Eso es duro. ¿Cuánto tiempo llevas así?'],
      ['them', 'Meses. Quizá no está.'],
      ['you', 'Cuando un amigo no te contesta un mensaje, ¿concluyes que no existe? Muchos amigos de Dios sintieron exactamente esto, y lo escribieron.'],
      ['land', 'La presencia de Dios es un hecho que Él prometió, no un sentimiento que fabricamos.']
    ],
    answers: [
      ['Breve', 'Estás en buena compañía. El Salmo 88 termina a oscuras. Jesús mismo gritó: «Dios mío, ¿por qué me has desamparado?» (Mt 27:46). La madre Teresa sintió la ausencia de Dios durante la mayor parte de su vida adulta y siguió sirviendo. El silencio no demuestra ausencia. Sigue orando con sinceridad: los Salmos te prestan palabras para ello.'],
      ['Práctico', 'Revisa lo ordinario: sueño, descanso, aislamiento, un pecado escondido, un duelo, una depresión. A veces el alma está cansada porque el cuerpo lo está. Ora igualmente, lee un Salmo en voz alta y cuéntaselo a un cristiano maduro. La sequedad pasa; rendirse no ayuda a que pase.']
    ],
    defuse: 'Si menciona desesperación o hacerse daño, esto no es una conversación teológica. Quédate con esa persona y ayúdale a contactar hoy con un profesional y con alguien de confianza. En España, la línea 024 atiende las 24 horas; en una emergencia, llama al 112.',
    comebacks: [
      ['Si Dios me quisiera, me dejaría sentirlo.', 'Los sentimientos son una forma en que se muestra el amor, no su prueba. Un padre que enseña a su hijo a montar en bici suelta el sillín precisamente porque le quiere.'],
      ['Otros sienten a Dios. Yo no.', 'Los sentimientos dependen del carácter. La fe descansa en lo que Dios hizo, «siendo aún pecadores, Cristo murió por nosotros» (Rom 5:8), y eso no cambia con tu ánimo.']
    ],
    facts: [['Las cartas de la madre Teresa revelan décadas sintiendo la ausencia de Dios.', 'Madre Teresa, Ven, sé mi luz, ed. Brian Kolodiejchuk (2007)']],
    refs: ['Salmos 88', 'Salmos 13', 'Mateo 27:46', '1 Reyes 19:9-13', 'Romanos 5:8', 'Hebreos 13:5']
  },
  voices: [
    { by: 'teresa', loc: { en: 'Poem traditionally said to have been found in her breviary', es: 'Poesía que, según la tradición, se halló en su breviario' }, exact: true,
      en: 'Let nothing disturb you, let nothing frighten you. All things are passing; God does not change. Patience obtains all things. Whoever has God lacks nothing: God alone suffices.',
      es: 'Nada te turbe, nada te espante, todo se pasa, Dios no se muda; la paciencia todo lo alcanza; quien a Dios tiene nada le falta: solo Dios basta.' },
    { by: 'lewis', book: 'screwtape', loc: 8, exact: true,
      en: 'Our cause is never more in danger than when a human, no longer desiring, but still intending, to do our Enemy\'s will, looks round upon a universe from which every trace of Him seems to have vanished, and asks why he has been forsaken, and still obeys.',
      es: 'Nuestra causa nunca corre más peligro que cuando un humano, sin desearlo ya pero aún decidido a hacer la voluntad de nuestro Enemigo, mira a su alrededor un universo del que parece haber desaparecido todo rastro de Él, se pregunta por qué ha sido abandonado, y aun así obedece.' },
    { by: 'teresa', book: 'teresa-vida', loc: '8, 5', exact: true,
      en: 'Mental prayer, in my view, is nothing else than a close sharing between friends; it means taking time frequently to be alone with Him who we know loves us.',
      es: 'No es otra cosa oración mental, a mi parecer, sino tratar de amistad, estando muchas veces tratando a solas con quien sabemos nos ama.' }
  ],
  read: [['screwtape', 8, 'The demon\'s fear: a Christian who obeys without feeling.', 'El miedo del demonio: un cristiano que obedece sin sentir.'], ['teresa-vida', '8, 5'], ['grief-observed']]
});

Q({ id: 'assurance', g: 'doubts', heat: 1, moves: ['clarify', 'facts'],
  en: {
    q: 'How can I know I\'m really saved?',
    clarify: ['What makes you wonder?', 'What are you trusting in: your feelings, your record, or Christ?'],
    assume: ['That being sure of my salvation depends on how well I perform.', 'That a Christian who still sins was never saved.', 'That salvation needs the right words in a prayer.'],
    flow: [
      ['them', 'How can I know I\'m really saved?'],
      ['you', 'What makes you wonder?'],
      ['them', 'I keep failing. I don\'t feel saved.'],
      ['you', 'John wrote a letter "so that you may know that you have eternal life" (1 John 5:13). Shall we see what he points to?'],
      ['land', 'You are not saved by how well you trust, but by how trustworthy Christ is.']
    ],
    answers: [
      ['Short', 'God wants you to know: "I write these things to you who believe in the name of the Son of God, that you may know that you have eternal life" (1 John 5:13). The ground is His promise: "whoever comes to me I will never cast out" (John 6:37). Changed desires, love for others and a fight against sin are signs of life, not the price of it.'],
      ['Sin', 'Struggling with sin is not proof you are lost; it is often proof you are alive. Paul struggled (Rom 7:15-25). "If we confess our sins, he is faithful and just to forgive" (1 John 1:9). The dead do not fight.']
    ],
    comebacks: [
      ['But I keep committing the same sin.', 'Keep bringing it back. God is not tired of forgiving; the cross already paid for that sin. And ask for help from a Christian you trust (Jas 5:16).'],
      ['What if I didn\'t pray the right prayer?', 'You are saved by trusting a Person, not by a formula. If you trust Him now, that is what matters.']
    ],
    refs: ['1 John 5:11-13', 'John 6:37', 'John 10:28-29', 'Romans 8:1', 'Romans 8:38-39', '1 John 1:8-9', 'Romans 7:15-25']
  },
  es: {
    q: '¿Cómo puedo saber que de verdad soy salvo?',
    clarify: ['¿Qué te hace dudarlo?', '¿En qué confías: en lo que sientes, en lo que haces, o en Cristo?'],
    assume: ['Que estar seguro de mi salvación depende de lo bien que lo haga.', 'Que un cristiano que sigue pecando nunca fue salvo.', 'Que la salvación requiere las palabras correctas en una oración.'],
    flow: [
      ['them', '¿Cómo sé que de verdad soy salvo?'],
      ['you', '¿Qué te hace dudarlo?'],
      ['them', 'Sigo fallando. No me siento salvo.'],
      ['you', 'Juan escribió una carta «para que sepáis que tenéis vida eterna» (1 Jn 5:13). ¿Vemos a qué señala?'],
      ['land', 'No te salva lo bien que confías, sino lo digno de confianza que es Cristo.']
    ],
    answers: [
      ['Breve', 'Dios quiere que lo sepas: «Estas cosas os he escrito a vosotros que creéis en el nombre del Hijo de Dios, para que sepáis que tenéis vida eterna» (1 Jn 5:13). El fundamento es su promesa: «al que a mí viene, no le echo fuera» (Jn 6:37). Unos deseos cambiados, el amor a los demás y la lucha contra el pecado son señales de vida, no su precio.'],
      ['El pecado', 'Luchar contra el pecado no demuestra que estés perdido; a menudo demuestra que estás vivo. Pablo luchaba (Rom 7:15-25). «Si confesamos nuestros pecados, él es fiel y justo para perdonar» (1 Jn 1:9). Los muertos no luchan.']
    ],
    comebacks: [
      ['Pero sigo cometiendo el mismo pecado.', 'Sigue llevándolo a Dios. No se cansa de perdonar; la cruz ya pagó ese pecado. Y pide ayuda a un cristiano de confianza (Stg 5:16).'],
      ['¿Y si no hice la oración correcta?', 'Te salva confiar en una Persona, no una fórmula. Si confías en Él ahora, eso es lo que importa.']
    ],
    refs: ['1 Juan 5:11-13', 'Juan 6:37', 'Juan 10:28-29', 'Romanos 8:1', 'Romanos 8:38-39', '1 Juan 1:8-9', 'Romanos 7:15-25']
  },
  voices: [
    { by: 'calvin', book: 'institutes', loc: [3, 24], exact: false,
      en: 'Calvin warns against searching your own heart for proof of election. Christ, he says, is the mirror in which we should look: if we are in fellowship with Him, we have a sure enough testimony.',
      es: 'Calvino advierte contra buscar en el propio corazón la prueba de la elección. Cristo, dice, es el espejo en el que debemos mirar: si estamos en comunión con Él, tenemos un testimonio suficientemente seguro.' }
  ],
  read: [['institutes', [3, 24]], ['prodigal-god']]
});

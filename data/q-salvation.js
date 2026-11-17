/* Wave 3: salvation & the gospel; spiritual, not religious */
Q({ id: 'good-person-heaven', g: 'salvation', heat: 2, moves: ['clarify', 'mirror', 'ground'],
  en: {
    q: 'I\'m a good person. If there is a God, He\'ll let me in.',
    clarify: ['Good compared to whom?', 'How good would you need to be?'],
    assume: ['That God judges us by comparing us with other people.', 'That good deeds can cancel out wrong ones.', 'That God\'s standard is roughly our own.'],
    flow: [
      ['them', 'I\'m a good person. God will let me in.'],
      ['you', 'Good by whose standard?'],
      ['them', 'I don\'t hurt anyone. I\'m better than most.'],
      ['you', 'Would a judge release a guilty man because he did more good than bad?'],
      ['fork', ['If no: then being mostly good does not settle the case.', 'If yes: would you want that judge if the man had hurt your family?']],
      ['land', 'Heaven is not for good people. It is for forgiven people.']
    ],
    answers: [
      ['Short', 'Compared to others, many of us look fine. Compared to God\'s goodness, nobody does: "all have sinned and fall short" (Rom 3:23). The good news is that in Christianity you do not earn it: it is given. "By grace you have been saved through faith. And this is not your own doing; it is the gift of God" (Eph 2:8).'],
      ['The judge', 'A good judge cannot ignore a crime because the criminal also gave to charity. That would be unjust to the victim. So how can a just God forgive? The cross is the answer: He pays the penalty Himself. Justice is done, and mercy is given.']
    ],
    defuse: 'Never imply they are a bad person and you are a good one. Put yourself in the same place: "I am not better than you. That is exactly why I needed grace."',
    comebacks: [
      ['God will grade on a curve.', 'Compared to whom? If the standard is God\'s own goodness, the curve does not help. The good news is that He does not grade; He forgives.'],
      ['So you think you\'re better than me?', 'The opposite. I am in exactly the same position. That is why I needed grace, and why I am telling you about it.'],
      ['It\'s unfair that bad people who repent get in.', 'It is not fair. It is better than fair, and it is the only way anyone gets in, including me.']
    ],
    refs: ['Romans 3:23-26', 'Ephesians 2:8-9', 'Isaiah 64:6', 'Luke 18:9-14', 'Titus 3:5']
  },
  es: {
    q: 'Soy buena persona. Si hay Dios, me dejará entrar.',
    clarify: ['¿Bueno comparado con quién?', '¿Cómo de bueno tendrías que ser?'],
    assume: ['Que Dios nos juzga comparándonos con los demás.', 'Que las buenas obras compensan las malas.', 'Que el criterio de Dios es más o menos el nuestro.'],
    flow: [
      ['them', 'Soy buena persona. Dios me dejará entrar.'],
      ['you', '¿Bueno según qué criterio?'],
      ['them', 'No hago daño a nadie. Soy mejor que la mayoría.'],
      ['you', '¿Dejaría libre un juez a un culpable porque ha hecho más cosas buenas que malas?'],
      ['fork', ['Si dice que no: entonces ser bastante bueno no resuelve el caso.', 'Si dice que sí: ¿querrías a ese juez si el culpable hubiera hecho daño a tu familia?']],
      ['land', 'El cielo no es para la gente buena. Es para la gente perdonada.']
    ],
    answers: [
      ['Breve', 'Comparados con otros, muchos salimos bien parados. Comparados con la bondad de Dios, nadie: «todos pecaron, y están destituidos de la gloria de Dios» (Rom 3:23). La buena noticia es que en el cristianismo no te lo ganas: se te regala. «Por gracia sois salvos por medio de la fe; y esto no de vosotros, pues es don de Dios» (Ef 2:8).'],
      ['El juez', 'Un buen juez no puede ignorar un delito porque el culpable también diera a una ONG. Sería injusto con la víctima. Entonces, ¿cómo puede perdonar un Dios justo? La cruz es la respuesta: paga Él mismo la pena. Se hace justicia y se da misericordia.']
    ],
    defuse: 'Nunca insinúes que él es mala persona y tú buena. Ponte en el mismo lugar: «No soy mejor que tú. Precisamente por eso necesité la gracia».',
    comebacks: [
      ['Dios corregirá en función de la media.', '¿La media de quién? Si el criterio es la propia bondad de Dios, la media no ayuda. La buena noticia es que no pone nota; perdona.'],
      ['¿O sea que te crees mejor que yo?', 'Al contrario. Estoy exactamente en tu misma situación. Por eso necesité la gracia, y por eso te hablo de ella.'],
      ['Es injusto que los malos que se arrepienten entren.', 'No es justo. Es mejor que justo, y es la única forma de que entre nadie, yo incluido.']
    ],
    refs: ['Romanos 3:23-26', 'Efesios 2:8-9', 'Isaías 64:6', 'Lucas 18:9-14', 'Tito 3:5']
  },
  voices: [
    { by: 'luther', book: 'freedom-christian', exact: false,
      en: 'Luther describes a "happy exchange": like a bridegroom who takes on his bride\'s debts and shares with her all he owns, Christ takes our sins as His own and gives us His righteousness. Good works do not make a person good; a person made good by grace does good works.',
      es: 'Lutero describe un «feliz intercambio»: como el novio que asume las deudas de la novia y comparte con ella todo lo suyo, Cristo toma nuestros pecados como propios y nos da su justicia. Las buenas obras no hacen buena a una persona; una persona hecha buena por la gracia hace buenas obras.' },
    { by: 'keller', book: 'prodigal-god', exact: false,
      en: 'In the parable of the two sons, Keller points out, both are lost: the younger by breaking the rules, the elder by keeping them in order to control the father. You can avoid God by being very bad, or by being very good and relying on that.',
      es: 'En la parábola de los dos hijos, señala Keller, los dos están perdidos: el menor por saltarse las normas, el mayor por cumplirlas para controlar al padre. Puedes evitar a Dios siendo muy malo, o siendo muy bueno y apoyándote en ello.' }
  ],
  read: [['prodigal-god', null, 'The elder brother: lost by being good.', 'El hermano mayor: perdido por ser bueno.'], ['freedom-christian'], ['mere-christianity', [3, 8], '"The Great Sin": pride.', '«El gran pecado»: el orgullo.']]
});

Q({ id: 'never-heard', g: 'salvation', heat: 2, moves: ['clarify', 'ground'],
  en: {
    q: 'What about people who never heard of Jesus? Do they go to hell?',
    clarify: ['Are you asking about someone in particular?', 'Do you think God would be fair to them?'],
    assume: ['That God judges people for what they could not know.', 'That geography decides salvation.', 'That if we do not know every detail, we know nothing.'],
    flow: [
      ['them', 'What about people who never heard of Jesus?'],
      ['you', 'Good question. Do you think God would treat them fairly?'],
      ['them', 'If He sends them to hell, no.'],
      ['you', 'The Bible says God judges by the light each person had, and that He is more just than we are. Can I tell you what it does say, and what it does not?'],
      ['land', 'We can trust God with those who never heard. The question for us is what we will do now that we have.']
    ],
    answers: [
      ['Short', 'God is not less fair than we are: "Shall not the Judge of all the earth do what is just?" (Gen 18:25). Scripture says people are judged by the light they had: creation and conscience (Rom 1:20; 2:14-16). It also says salvation is only through Christ (Acts 4:12). How those fit for each person, God has not told us in detail.'],
      ['Turn', 'It is a good question, and Christians have answered it in more than one way. But notice: you have heard. Whatever God does with them, the question in front of you is what you will do with Jesus.']
    ],
    defuse: 'Often this is about a grandparent or a whole culture they love. Do not rush to verdicts about anyone. Say what we know about God\'s character first.',
    comebacks: [
      ['So it\'s unfair to be born in the wrong place.', 'It would be, if God judged by geography. Scripture says He placed people where they are "that they should seek God, and perhaps feel their way toward him" (Acts 17:26-27).'],
      ['Then why bother evangelising?', 'Because the news is good now, not only later. Knowing Christ is life today (John 17:3), and He commanded us to tell it.']
    ],
    refs: ['Genesis 18:25', 'Romans 1:20', 'Romans 2:14-16', 'Acts 4:12', 'Acts 17:26-27', 'John 17:3']
  },
  es: {
    q: '¿Y los que nunca han oído hablar de Jesús? ¿Van al infierno?',
    clarify: ['¿Preguntas por alguien en concreto?', '¿Crees que Dios sería justo con ellos?'],
    assume: ['Que Dios juzga a las personas por lo que no podían saber.', 'Que la geografía decide la salvación.', 'Que si no sabemos todos los detalles, no sabemos nada.'],
    flow: [
      ['them', '¿Y los que nunca han oído hablar de Jesús?'],
      ['you', 'Buena pregunta. ¿Crees que Dios los trataría con justicia?'],
      ['them', 'Si los manda al infierno, no.'],
      ['you', 'La Biblia dice que Dios juzga según la luz que cada uno tuvo, y que es más justo que nosotros. ¿Te cuento lo que dice y lo que no dice?'],
      ['land', 'Podemos confiar a Dios a quienes nunca oyeron. La pregunta para nosotros es qué haremos ahora que sí hemos oído.']
    ],
    answers: [
      ['Breve', 'Dios no es menos justo que nosotros: «El Juez de toda la tierra, ¿no ha de hacer lo que es justo?» (Gn 18:25). La Escritura dice que cada uno es juzgado según la luz que tuvo: la creación y la conciencia (Rom 1:20; 2:14-16). También dice que la salvación es solo por Cristo (Hch 4:12). Cómo encaja eso en cada persona, Dios no nos lo ha dicho en detalle.'],
      ['El giro', 'Es una buena pregunta, y los cristianos la han respondido de más de una manera. Pero fíjate: tú sí has oído. Haga Dios lo que haga con ellos, la pregunta que tienes delante es qué harás tú con Jesús.']
    ],
    defuse: 'A menudo se trata de un abuelo o de una cultura entera que quiere. No te apresures a dar veredictos sobre nadie. Habla primero de lo que sabemos del carácter de Dios.',
    comebacks: [
      ['Entonces es injusto nacer en el sitio equivocado.', 'Lo sería, si Dios juzgara por geografía. La Escritura dice que puso a cada pueblo donde está «para que busquen a Dios, si en alguna manera, palpando, puedan hallarle» (Hch 17:26-27).'],
      ['Entonces, ¿para qué evangelizar?', 'Porque la noticia es buena ya, no solo después. Conocer a Cristo es vida hoy (Jn 17:3), y Él nos mandó contarlo.']
    ],
    refs: ['Génesis 18:25', 'Romanos 1:20', 'Romanos 2:14-16', 'Hechos 4:12', 'Hechos 17:26-27', 'Juan 17:3']
  },
  voices: [
    { by: 'lewis', book: 'mere-christianity', loc: [2, 5], exact: true,
      en: 'We do know that no man can be saved except through Christ; we do not know that only those who know Him can be saved through Him.',
      es: 'Sabemos que nadie puede salvarse sino por medio de Cristo; no sabemos que solo quienes le conocen puedan salvarse por medio de Él.' }
  ],
  read: [['mere-christianity', [2, 5], '"The Practical Conclusion".', '«La conclusión práctica».'], ['reason-for-god', 5]]
});

Q({ id: 'only-way-arrogant', g: 'salvation', heat: 2, moves: ['clarify', 'suicide', 'mirror'],
  en: {
    q: 'It\'s arrogant to say Jesus is the only way.',
    clarify: ['Is it arrogant to say anything is the only way, or just this?', 'Is your view, that no religion is the only way, the right one?'],
    assume: ['That holding a claim to be true is arrogant in itself.', 'That the claim comes from Christians rather than from Jesus.', 'That the speaker\'s own view leaves no one out.'],
    flow: [
      ['them', 'It\'s arrogant to say Jesus is the only way.'],
      ['you', 'Do you think your view, that there is no one way, is right and mine is wrong?'],
      ['them', 'Well, yes.'],
      ['you', 'Then we are both making exclusive claims. The question is not who is humble, but who is right.'],
      ['land', 'As D. T. Niles put it, evangelism is one beggar telling another where to find bread.']
    ],
    answers: [
      ['Short', 'Every view excludes something, including "all religions lead to God". So the question is not whether a claim is exclusive but whether it is true. And this one is not mine: Jesus said "I am the way, and the truth, and the life. No one comes to the Father except through me" (John 14:6).'],
      ['Humble', 'Arrogance would be "we are better, so we get in". Christianity says the opposite: nobody earns it, I least of all. The only way is open to everyone on the same terms, as a gift. That is not arrogance; it is the opposite.']
    ],
    defuse: 'Tone matters more than logic here. Say it with open hands: you are not claiming to be better, only to have been found.',
    comebacks: [
      ['All religions teach basically the same thing.', 'They agree more on ethics than on who God is or how to be saved. Islam denies the crucifixion that Christianity rests on. They cannot both be right.'],
      ['You only think that because you were born here.', 'Possibly. But that would also explain your view, and it does not tell us whether either is true. Let us look at the reasons.']
    ],
    refs: ['John 14:6', 'Acts 4:12', '1 Timothy 2:5-6', 'Ephesians 2:8-9']
  },
  es: {
    q: 'Es arrogante decir que Jesús es el único camino.',
    clarify: ['¿Es arrogante decir que algo es el único camino, o solo esto?', 'Tu postura, que ninguna religión es el único camino, ¿es la correcta?'],
    assume: ['Que sostener que algo es verdad es arrogante en sí mismo.', 'Que la afirmación viene de los cristianos y no de Jesús.', 'Que la propia postura de quien lo dice no deja fuera a nadie.'],
    flow: [
      ['them', 'Es arrogante decir que Jesús es el único camino.'],
      ['you', '¿Crees que tu postura, que no hay un solo camino, es correcta y la mía equivocada?'],
      ['them', 'Pues sí.'],
      ['you', 'Entonces los dos hacemos afirmaciones excluyentes. La pregunta no es quién es humilde, sino quién tiene razón.'],
      ['land', 'Como decía D. T. Niles, evangelizar es un mendigo que le dice a otro dónde encontrar pan.']
    ],
    answers: [
      ['Breve', 'Toda postura excluye algo, también «todas las religiones llevan a Dios». Así que la pregunta no es si una afirmación es excluyente, sino si es verdad. Y esta no es mía: Jesús dijo «yo soy el camino, y la verdad, y la vida; nadie viene al Padre, sino por mí» (Jn 14:6).'],
      ['Humilde', 'Arrogancia sería «somos mejores, así que entramos». El cristianismo dice lo contrario: nadie se lo gana, y yo menos que nadie. El único camino está abierto a todos en las mismas condiciones, como regalo. Eso no es arrogancia; es lo contrario.']
    ],
    defuse: 'Aquí el tono importa más que la lógica. Dilo con las manos abiertas: no dices ser mejor, solo haber sido encontrado.',
    comebacks: [
      ['Todas las religiones enseñan básicamente lo mismo.', 'Coinciden más en ética que en quién es Dios o cómo salvarse. El islam niega la crucifixión sobre la que descansa el cristianismo. No pueden tener razón los dos.'],
      ['Solo lo piensas porque naciste aquí.', 'Puede ser. Pero eso también explicaría tu postura, y no nos dice si alguna es verdad. Miremos las razones.']
    ],
    refs: ['Juan 14:6', 'Hechos 4:12', '1 Timoteo 2:5-6', 'Efesios 2:8-9']
  },
  voices: [
    { by: 'lewis', book: 'god-in-the-dock', loc: { en: '"Christian Apologetics" (1945)', es: '«Apologética cristiana» (1945)' }, exact: true,
      en: 'Christianity is a statement which, if false, is of no importance, and, if true, of infinite importance. The only thing it cannot be is moderately important.',
      es: 'El cristianismo es una afirmación que, si es falsa, no tiene ninguna importancia y, si es verdadera, tiene una importancia infinita. Lo único que no puede ser es moderadamente importante.' }
  ],
  read: [['reason-for-god', 1, '"There can\'t be just one true religion."', '«No puede haber una sola religión verdadera».'], ['jesus-among-gods']]
});

Q({ id: 'grace-unfair', g: 'salvation', heat: 2, moves: ['clarify', 'mirror', 'ground'],
  en: {
    q: 'So a murderer can repent on his deathbed and go to heaven? That\'s unfair.',
    clarify: ['What would be fair?', 'Do you think anyone deserves heaven?'],
    assume: ['That heaven is a reward for the deserving.', 'That forgiveness ignores the victims.', 'That repentance is a password rather than a change of heart.'],
    flow: [
      ['them', 'A murderer can repent at the end and go to heaven? Unfair.'],
      ['you', 'You\'re right. It isn\'t fair. What would be fair?'],
      ['them', 'That he gets what he deserves.'],
      ['you', 'And if all of us got what we deserve?'],
      ['land', 'Grace is not fair. It is better than fair, and it cost God everything.']
    ],
    answers: [
      ['Short', 'Yes, and it is meant to shock. Jesus told a thief dying next to Him: "Today you will be with me in paradise" (Luke 23:43). If heaven were a reward for the deserving, it would be empty. Grace is not fair; it is better than fair.'],
      ['Victims', 'Forgiveness does not pretend the crime did not happen. The debt is not waved away but paid, on the cross (Rom 3:26). And earthly justice still applies: a forgiven murderer can still go to prison. God takes evil more seriously than we do, not less.']
    ],
    defuse: 'If they or someone close has been badly wronged, honour that first. Their sense of justice is right; it is God\'s own.',
    comebacks: [
      ['Then I\'ll just repent at the end.', 'Do you know when the end is? And repentance is not a password; it is turning to God. If you do not want Him now, why would you want Him then?'],
      ['What about the victims?', 'God has not forgotten them. He calls evil evil, He will judge, and He promises to wipe every tear away. The cross shows forgiveness is costly, not cheap.']
    ],
    refs: ['Luke 23:39-43', 'Matthew 20:1-16', 'Romans 3:23-26', 'Ezekiel 18:23', '2 Peter 3:9']
  },
  es: {
    q: '¿Así que un asesino puede arrepentirse en su lecho de muerte e ir al cielo? Eso es injusto.',
    clarify: ['¿Qué sería lo justo?', '¿Crees que alguien merece el cielo?'],
    assume: ['Que el cielo es un premio para quien lo merece.', 'Que el perdón ignora a las víctimas.', 'Que el arrepentimiento es una contraseña y no un cambio de corazón.'],
    flow: [
      ['them', '¿Un asesino puede arrepentirse al final e ir al cielo? Injusto.'],
      ['you', 'Tienes razón. No es justo. ¿Qué sería lo justo?'],
      ['them', 'Que reciba lo que merece.'],
      ['you', '¿Y si todos recibiéramos lo que merecemos?'],
      ['land', 'La gracia no es justa. Es mejor que justa, y a Dios le costó todo.']
    ],
    answers: [
      ['Breve', 'Sí, y está pensado para escandalizar. Jesús le dijo a un ladrón que moría a su lado: «Hoy estarás conmigo en el paraíso» (Lc 23:43). Si el cielo fuera un premio para los que lo merecen, estaría vacío. La gracia no es justa; es mejor que justa.'],
      ['Las víctimas', 'El perdón no finge que el crimen no ocurrió. La deuda no se perdona sin más: se paga, en la cruz (Rom 3:26). Y la justicia terrenal sigue en pie: un asesino perdonado puede ir a la cárcel. Dios se toma el mal más en serio que nosotros, no menos.']
    ],
    defuse: 'Si a él o a alguien cercano le han hecho mucho daño, reconócelo primero. Su sentido de la justicia es correcto; es el de Dios.',
    comebacks: [
      ['Entonces me arrepentiré al final.', '¿Sabes cuándo es el final? Y el arrepentimiento no es una contraseña; es volverse a Dios. Si no le quieres ahora, ¿por qué le querrías entonces?'],
      ['¿Y las víctimas?', 'Dios no las ha olvidado. Llama mal al mal, juzgará, y promete enjugar toda lágrima. La cruz muestra que el perdón es caro, no barato.']
    ],
    refs: ['Lucas 23:39-43', 'Mateo 20:1-16', 'Romanos 3:23-26', 'Ezequiel 18:23', '2 Pedro 3:9']
  },
  read: [['prodigal-god', null, 'Why the elder brother is angry at grace.', 'Por qué al hermano mayor le enfada la gracia.']]
});

Q({ id: 'spiritual-not-religious', g: 'spiritual', heat: 1, moves: ['clarify', 'mirror'],
  en: {
    q: 'I\'m spiritual, but not religious.',
    clarify: ['What does "spiritual" mean for you?', 'Is there someone there, or is it a feeling?'],
    assume: ['That religion means rules and institutions, and spirituality means personal experience.', 'That I can make a spirituality to fit me and it can still be true.', 'That the longing for "something more" points to nothing real.'],
    flow: [
      ['them', 'I\'m spiritual but not religious.'],
      ['you', 'I like that you take that side of life seriously. What does spiritual mean for you?'],
      ['them', 'Feeling connected to something bigger.'],
      ['you', 'Is that something a someone? And if it is, might it want to say something to you that you would not choose?'],
      ['land', 'A spirituality I design can never surprise me. A God who is real can.']
    ],
    answers: [
      ['Short', 'The hunger is real, and it is a clue: God "has put eternity into man\'s heart" (Eccl 3:11). The question is whether you are seeking something real or a feeling. A spirituality we design never tells us anything we do not want to hear. A real God would.'],
      ['Jesus agrees', 'Jesus was harder on empty religion than you are (Matt 23). But He did not offer a vague spirituality instead. He offered Himself: "Come to me, all who labour and are heavy laden, and I will give you rest" (Matt 11:28).']
    ],
    comebacks: [
      ['Organised religion is corrupt.', 'Some of it is, and Jesus said worse things about religious leaders than you have. But a bad doctor does not make medicine false.'],
      ['I find God in nature.', 'Good: Psalm 19 agrees nature points to God. But nature tells you He is powerful and wise. It cannot tell you whether He forgives. For that, He would have to speak.']
    ],
    refs: ['Ecclesiastes 3:11', 'Acts 17:22-28', 'Matthew 11:28-30', 'Matthew 23:23-28', 'Psalm 19:1-4']
  },
  es: {
    q: 'Soy espiritual, pero no religioso.',
    clarify: ['¿Qué significa para ti «espiritual»?', '¿Hay alguien ahí, o es un sentimiento?'],
    assume: ['Que religión significa normas e instituciones, y espiritualidad experiencia personal.', 'Que puedo hacerme una espiritualidad a mi medida y que siga siendo verdad.', 'Que el deseo de «algo más» no apunta a nada real.'],
    flow: [
      ['them', 'Soy espiritual, pero no religioso.'],
      ['you', 'Me gusta que te tomes en serio esa parte de la vida. ¿Qué significa para ti espiritual?'],
      ['them', 'Sentirme conectado con algo más grande.'],
      ['you', '¿Ese algo es alguien? Y si lo es, ¿podría querer decirte algo que tú no elegirías?'],
      ['land', 'Una espiritualidad diseñada por mí nunca puede sorprenderme. Un Dios real, sí.']
    ],
    answers: [
      ['Breve', 'El anhelo es real, y es una pista: Dios «ha puesto eternidad en el corazón de ellos» (Ec 3:11). La pregunta es si buscas algo real o una sensación. Una espiritualidad diseñada por nosotros nunca nos dice nada que no queramos oír. Un Dios real, sí.'],
      ['Jesús coincide', 'Jesús fue más duro que tú con la religión vacía (Mt 23). Pero no ofreció a cambio una espiritualidad difusa. Se ofreció a sí mismo: «Venid a mí todos los que estáis trabajados y cargados, y yo os haré descansar» (Mt 11:28).']
    ],
    comebacks: [
      ['La religión organizada está corrupta.', 'Parte lo está, y Jesús dijo cosas peores que tú de los líderes religiosos. Pero un mal médico no hace falsa la medicina.'],
      ['Yo encuentro a Dios en la naturaleza.', 'Bien: el Salmo 19 coincide en que la naturaleza apunta a Dios. Pero la naturaleza te dice que es poderoso y sabio. No puede decirte si perdona. Para eso, tendría que hablar.']
    ],
    refs: ['Eclesiastés 3:11', 'Hechos 17:22-28', 'Mateo 11:28-30', 'Mateo 23:23-28', 'Salmos 19:1-4']
  },
  voices: [
    { by: 'augustine', book: 'confessions', loc: 'I, 1', exact: true,
      en: 'You have made us for yourself, and our heart is restless until it rests in you.',
      es: 'Nos hiciste, Señor, para ti, y nuestro corazón está inquieto hasta que descanse en ti.' },
    { by: 'lewis', book: 'mere-christianity', loc: [3, 10], exact: true,
      en: 'If I find in myself a desire which no experience in this world can satisfy, the most probable explanation is that I was made for another world.',
      es: 'Si encuentro en mí un deseo que ninguna experiencia de este mundo puede satisfacer, la explicación más probable es que fui hecho para otro mundo.' }
  ],
  read: [['confessions', 'I, 1'], ['mere-christianity', [3, 10], '"Hope": the argument from desire.', '«La esperanza»: el argumento del deseo.']]
});

Q({ id: 'reincarnation', g: 'spiritual', heat: 1, moves: ['clarify', 'roof', 'facts'],
  en: {
    q: 'I believe in reincarnation and karma. What goes around comes around.',
    clarify: ['What do you think decides the next life?', 'Do you remember any past life? If not, how do you learn from it?'],
    assume: ['That karma delivers justice.', 'That a person can be rightly punished for a past they cannot remember.', 'That we can improve ourselves enough, given enough lives.'],
    flow: [
      ['them', 'I believe in karma and reincarnation.'],
      ['you', 'So a child born with a disability is paying for a past life?'],
      ['them', 'Well... in a way, yes.'],
      ['you', 'Would you say that to the parents? And how is it justice if the child cannot remember the crime?'],
      ['land', 'Karma says you get what you deserve. Grace says Christ took what we deserve.']
    ],
    answers: [
      ['Short', 'Karma sounds fair until you follow it through. It means suffering is deserved: the poor, the sick, the abused are paying debts. And punishment you cannot remember teaches nothing. Christianity says: "it is appointed for man to die once, and after that comes judgment" (Heb 9:27), and offers something karma cannot: grace.'],
      ['Grace', 'Karma is a moral law with no lawgiver and no mercy. The gospel agrees there is a moral law, and adds a Person who keeps it for us. You do not climb back life after life; God comes down, once, for all.']
    ],
    comebacks: [
      ['Some people remember past lives.', 'There are reports, mostly from young children, and they are disputed. And most people remember none, which makes karma\'s lessons strange: you are punished for a past you cannot learn from.'],
      ['Karma is just fair.', 'Then a child born into poverty deserves it. Grace says no one gets what they deserve; Christ took it in our place.']
    ],
    refs: ['Hebrews 9:27', 'John 9:1-3', 'Galatians 6:7', 'Romans 6:23', 'Ephesians 2:4-9']
  },
  es: {
    q: 'Yo creo en la reencarnación y en el karma. Lo que das, vuelve.',
    clarify: ['¿Qué crees que decide la siguiente vida?', '¿Recuerdas alguna vida pasada? Si no, ¿cómo aprendes de ella?'],
    assume: ['Que el karma hace justicia.', 'Que se puede castigar con justicia a alguien por un pasado que no recuerda.', 'Que podemos mejorar lo suficiente, con suficientes vidas.'],
    flow: [
      ['them', 'Creo en el karma y en la reencarnación.'],
      ['you', 'Entonces, ¿un niño que nace con una discapacidad está pagando una vida pasada?'],
      ['them', 'Bueno... en cierto modo, sí.'],
      ['you', '¿Se lo dirías a sus padres? ¿Y cómo es justicia si el niño no puede recordar la falta?'],
      ['land', 'El karma dice que recibes lo que mereces. La gracia dice que Cristo recibió lo que merecíamos.']
    ],
    answers: [
      ['Breve', 'El karma parece justo hasta que lo llevas al final. Significa que el sufrimiento es merecido: los pobres, los enfermos, los maltratados están pagando deudas. Y un castigo que no recuerdas no enseña nada. El cristianismo dice: «está establecido para los hombres que mueran una sola vez, y después de esto el juicio» (Heb 9:27), y ofrece algo que el karma no puede: gracia.'],
      ['Gracia', 'El karma es una ley moral sin legislador y sin misericordia. El evangelio coincide en que hay una ley moral, y añade una Persona que la cumple por nosotros. No subes vida tras vida; Dios baja, una vez y para siempre.']
    ],
    comebacks: [
      ['Hay gente que recuerda vidas pasadas.', 'Hay relatos, sobre todo de niños pequeños, y son discutidos. Y la mayoría no recuerda ninguna, lo que hace extrañas las lecciones del karma: te castigan por un pasado del que no puedes aprender.'],
      ['El karma es simplemente justo.', 'Entonces un niño que nace en la pobreza se lo merece. La gracia dice que nadie recibe lo que merece; Cristo lo recibió en nuestro lugar.']
    ],
    refs: ['Hebreos 9:27', 'Juan 9:1-3', 'Gálatas 6:7', 'Romanos 6:23', 'Efesios 2:4-9']
  },
  voices: [
    { by: 'bono', book: 'bono-assayas', exact: false,
      en: 'Asked about his faith, Bono said karma sits at the heart of most religions, what you put out comes back to you, and then along comes grace to upend all that "as you reap, so will you sow" stuff. He said he would be in big trouble if karma were going to be his final judge.',
      es: 'Preguntado por su fe, Bono dijo que el karma está en el corazón de casi todas las religiones, lo que das vuelve a ti, y que entonces llega la gracia y pone patas arriba todo eso de «lo que siembras, cosechas». Dijo que estaría en un buen lío si el karma fuera a ser su juez final.' }
  ],
  read: [['jesus-among-gods', null, 'Jesus compared with the founders of other faiths.', 'Jesús comparado con los fundadores de otras religiones.']]
});

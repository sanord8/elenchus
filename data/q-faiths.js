/* Groups: islam, jw, lds, catholic */

/* ---------- Islam ---------- */
Q({ id: 'bible-corrupted', g: 'islam', heat: 2, moves: ['clarify', 'facts', 'roof'],
  en: {
    q: 'The Bible has been corrupted.',
    clarify: ['When was it corrupted: before or after Muhammad?', 'Can anyone change the words of God?'],
    assume: ['That the Qur\'an teaches the Bible was corrupted.', 'That the Bible was changed at a time from which we have no copies to check.'],
    flow: [
      ['them', 'The Bible has been corrupted.'],
      ['you', 'When? Before or after the time of Muhammad?'],
      ['fork', ['Before: then why does the Qur\'an tell Christians to judge by the Gospel they have (5:47)?', 'After: we have complete Bibles from the 4th century, centuries earlier. In substance they say what ours say; the differences are small and documented.']],
      ['you', 'And the Qur\'an says no one can change the words of God (6:115). Is the Gospel the word of God?'],
      ['land', 'If the Gospel was God\'s word and no one can change God\'s word, then the Gospel we read is reliable.']
    ],
    answers: [
      ['The dilemma', 'The Qur\'an tells the "People of the Gospel" to judge by what God revealed in it (Surah 5:47), and tells Muhammad to ask those who read the Scripture before him if he is in doubt (10:94). That assumes the Scripture of the 7th century was reliable. We have full manuscripts from about AD 350 (Codex Sinaiticus, Codex Vaticanus). In substance, the text was the same before and after; the differences are small and documented.'],
      ['Roof', 'The Qur\'an says "none can change His words" (6:115; 18:27). If the Torah and Gospel were God\'s word (5:46), and God\'s word cannot be changed, then the claim of corruption contradicts the Qur\'an itself.']
    ],
    defuse: 'Thank them for taking Scripture seriously. Many Muslims honour Jesus deeply; start there.',
    facts: [['Codex Sinaiticus and Codex Vaticanus, complete Greek Bibles, 4th century.', 'British Library; Vatican Library'], ['"Let the People of the Gospel judge by what God has revealed therein."', 'Qur\'an 5:47'], ['"None can change His words."', 'Qur\'an 6:115; 18:27']],
    refs: ['Isaiah 40:8', 'Matthew 24:35', 'Qur\'an 5:46-47', 'Qur\'an 10:94']
  },
  es: {
    q: 'La Biblia ha sido corrompida.',
    clarify: ['¿Cuándo se corrompió: antes o después de Mahoma?', '¿Puede alguien cambiar las palabras de Dios?'],
    assume: ['Que el Corán enseña que la Biblia fue corrompida.', 'Que la Biblia se cambió en una época de la que no tenemos copias para comprobarlo.'],
    flow: [
      ['them', 'La Biblia ha sido corrompida.'],
      ['you', '¿Cuándo? ¿Antes o después de la época de Mahoma?'],
      ['fork', ['Antes: entonces, ¿por qué el Corán manda a los cristianos juzgar según el Evangelio que tienen (5:47)?', 'Después: tenemos Biblias completas del siglo IV, siglos antes. En lo esencial dicen lo que dicen las nuestras; las diferencias son pequeñas y están documentadas.']],
      ['you', 'Y el Corán dice que nadie puede cambiar las palabras de Dios (6:115). ¿Es el Evangelio palabra de Dios?'],
      ['land', 'Si el Evangelio era palabra de Dios y nadie puede cambiarla, el Evangelio que leemos es fiable.']
    ],
    answers: [
      ['El dilema', 'El Corán manda a la «gente del Evangelio» juzgar según lo que Dios reveló en él (sura 5:47), y dice a Mahoma que, si duda, pregunte a quienes leían la Escritura antes que él (10:94). Eso supone que la Escritura del siglo VII era fiable. Tenemos manuscritos completos de hacia el 350 d. C. (Códice Sinaítico, Códice Vaticano). En lo esencial, el texto era el mismo antes y después; las diferencias son pequeñas y están documentadas.'],
      ['Techo', 'El Corán dice que «nadie puede cambiar sus palabras» (6:115; 18:27). Si la Torá y el Evangelio eran palabra de Dios (5:46), y la palabra de Dios no puede cambiarse, la acusación de corrupción contradice al propio Corán.']
    ],
    defuse: 'Agradécele que se tome en serio la Escritura. Muchos musulmanes honran profundamente a Jesús; empieza por ahí.',
    facts: [['Códice Sinaítico y Códice Vaticano, Biblias griegas completas, siglo IV.', 'British Library; Biblioteca Vaticana'], ['«Que la gente del Evangelio juzgue según lo que Dios ha revelado en él.»', 'Corán 5:47'], ['«Nadie puede cambiar sus palabras.»', 'Corán 6:115; 18:27']],
    refs: ['Isaías 40:8', 'Mateo 24:35', 'Corán 5:46-47', 'Corán 10:94']
  }
});

Q({ id: 'trinity-math', g: 'islam', heat: 1, moves: ['clarify', 'facts', 'ground'],
  en: {
    q: 'How can God be three? 1 + 1 + 1 = 3.',
    clarify: ['What do you think Christians mean by the Trinity?', 'Who are the three, in your understanding?'],
    assume: ['That the Trinity means three gods.', 'That the Trinity is God, Jesus and Mary (as Qur\'an 5:116 seems to say).', 'That Christians say God is one and three in the same sense.'],
    flow: [
      ['them', 'One plus one plus one is three, not one.'],
      ['you', 'What do you think the Trinity is?'],
      ['them', 'Three gods: Allah, Jesus and Mary.'],
      ['you', 'Christians reject that too. We believe in one God. Not three gods.'],
      ['you', 'The Trinity is one *What* (one divine being) and three *Whos* (Father, Son, Spirit). One and three refer to different things.'],
      ['land', 'There is no contradiction in one being who is three persons. And it explains how God can be eternally loving.']
    ],
    answers: [
      ['Clarify', 'Christianity is fiercely monotheistic: "the Lord our God, the Lord is one" (Deut 6:4; Mark 12:29). The Trinity does not say one god equals three gods. It says one divine *being* exists as three *persons*. A contradiction would be "one being and three beings", or "one person and three persons".'],
      ['Love', 'Islam calls God *al-Wadud*, the Loving. Before creation, whom did God love? If God is a single person, love needed creation to exist, so God depended on creatures to be what He is. In the Trinity, love is eternal: the Father loved the Son "before the foundation of the world" (John 17:24).'],
      ['Caution', 'Avoid analogies like "water, ice and steam": they describe one thing taking three forms at different times, which is an old error (modalism). Better to say honestly: God is unique, and no created thing is a perfect picture of Him.']
    ],
    refs: ['Deuteronomy 6:4', 'Matthew 28:19', 'John 1:1-14', 'John 17:24', '2 Corinthians 13:14', 'Qur\'an 5:116']
  },
  es: {
    q: '¿Cómo puede Dios ser tres? 1 + 1 + 1 = 3.',
    clarify: ['¿Qué crees que entendemos los cristianos por Trinidad?', '¿Quiénes son los tres, según tú?'],
    assume: ['Que la Trinidad significa tres dioses.', 'Que la Trinidad es Dios, Jesús y María (como parece decir Corán 5:116).', 'Que los cristianos dicen que Dios es uno y tres en el mismo sentido.'],
    flow: [
      ['them', 'Uno más uno más uno son tres, no uno.'],
      ['you', '¿Qué crees que es la Trinidad?'],
      ['them', 'Tres dioses: Alá, Jesús y María.'],
      ['you', 'Los cristianos también rechazamos eso. Creemos en un solo Dios. No en tres dioses.'],
      ['you', 'La Trinidad es un *qué* (un ser divino) y tres *quiénes* (Padre, Hijo, Espíritu). Uno y tres se refieren a cosas distintas.'],
      ['land', 'No hay contradicción en un ser que es tres personas. Y explica cómo Dios puede ser eternamente amor.']
    ],
    answers: [
      ['Aclarar', 'El cristianismo es radicalmente monoteísta: «el Señor nuestro Dios, el Señor uno es» (Dt 6:4; Mc 12:29). La Trinidad no dice que un dios sea igual a tres dioses. Dice que un solo *ser* divino existe en tres *personas*. Contradicción sería «un ser y tres seres», o «una persona y tres personas».'],
      ['Amor', 'El islam llama a Dios *al-Wadud*, el Amoroso. Antes de la creación, ¿a quién amaba Dios? Si Dios es una sola persona, el amor necesitó la creación para existir, y Dios dependería de las criaturas para ser lo que es. En la Trinidad el amor es eterno: el Padre amó al Hijo «antes de la fundación del mundo» (Jn 17:24).'],
      ['Cuidado', 'Evita analogías como «agua, hielo y vapor»: describen una cosa que adopta tres formas en momentos distintos, un error antiguo (modalismo). Mejor decir con honestidad: Dios es único, y ninguna cosa creada es una imagen perfecta de Él.']
    ],
    refs: ['Deuteronomio 6:4', 'Mateo 28:19', 'Juan 1:1-14', 'Juan 17:24', '2 Corintios 13:14', 'Corán 5:116']
  }
});

Q({ id: 'where-jesus-said-god', g: 'islam', heat: 1, moves: ['mirror', 'clarify', 'facts'],
  en: {
    q: 'Show me where Jesus said "I am God, worship me".',
    clarify: ['If Jesus said it in other words, would that count?', 'Where did Jesus say "I am only a prophet, do not worship me"?'],
    assume: ['That only one exact sentence would count as evidence.', 'That Jesus refused worship.'],
    flow: [
      ['them', 'Where did Jesus say "I am God, worship me"?'],
      ['you', 'Where did He say "I am only a prophet, don\'t worship me"?'],
      ['them', 'He doesn\'t say it that way.'],
      ['you', 'So we look at what He did. When people worshipped Him, did He stop them?'],
      ['land', 'Angels and apostles refuse worship. Jesus received it.']
    ],
    answers: [
      ['Mirror', 'The demand for one exact phrase is a standard nobody applies elsewhere. Ask the same of the opposite claim: Jesus never says "I am only a man, do not worship me". We must look at what He said and did.'],
      ['Worship', 'When Thomas said to Him "My Lord and my God", Jesus did not correct him (John 20:28-29). His disciples worshipped Him (Matt 14:33; 28:9, 17). By contrast, when Cornelius bowed to Peter, Peter stopped him (Acts 10:25-26), and an angel told John "Do not do that! Worship God" (Rev 22:8-9).'],
      ['Claims', 'Jesus also forgave sins (Mark 2:5-7), said "before Abraham was, I am" (John 8:58), and "I and the Father are one", after which they tried to stone Him "because you, being a man, make yourself God" (John 10:30-33).']
    ],
    refs: ['John 20:28-29', 'Matthew 14:33', 'Matthew 28:9, 17', 'Acts 10:25-26', 'Revelation 22:8-9', 'John 10:30-33']
  },
  es: {
    q: 'Muéstrame dónde dijo Jesús «Yo soy Dios, adoradme».',
    clarify: ['Si Jesús lo dijo con otras palabras, ¿contaría?', '¿Dónde dijo Jesús «solo soy un profeta, no me adoréis»?'],
    assume: ['Que solo una frase exacta contaría como prueba.', 'Que Jesús rechazó la adoración.'],
    flow: [
      ['them', '¿Dónde dijo Jesús «Yo soy Dios, adoradme»?'],
      ['you', '¿Dónde dijo «solo soy un profeta, no me adoréis»?'],
      ['them', 'No lo dice así.'],
      ['you', 'Entonces miremos lo que hizo. Cuando le adoraban, ¿lo impedía?'],
      ['land', 'Los ángeles y los apóstoles rechazan la adoración. Jesús la recibía.']
    ],
    answers: [
      ['Espejo', 'Exigir una frase exacta es un criterio que nadie aplica en otros casos. Aplica lo mismo a la tesis contraria: Jesús nunca dice «solo soy un hombre, no me adoréis». Hay que mirar lo que dijo e hizo.'],
      ['Adoración', 'Cuando Tomás le dijo «¡Señor mío y Dios mío!», Jesús no le corrigió (Jn 20:28-29). Sus discípulos le adoraron (Mt 14:33; 28:9, 17). En cambio, cuando Cornelio se postró ante Pedro, Pedro lo impidió (Hch 10:25-26), y un ángel dijo a Juan «¡No lo hagas! Adora a Dios» (Ap 22:8-9).'],
      ['Afirmaciones', 'Jesús además perdonó pecados (Mc 2:5-7), dijo «antes que Abraham fuese, yo soy» (Jn 8:58) y «yo y el Padre uno somos», tras lo cual quisieron apedrearle «porque tú, siendo hombre, te haces Dios» (Jn 10:30-33).']
    ],
    refs: ['Juan 20:28-29', 'Mateo 14:33', 'Mateo 28:9, 17', 'Hechos 10:25-26', 'Apocalipsis 22:8-9', 'Juan 10:30-33']
  }
});

Q({ id: 'not-crucified', g: 'islam', heat: 2, moves: ['facts', 'roof'],
  en: {
    q: 'Jesus was not crucified. It only appeared so (Qur\'an 4:157).',
    clarify: ['Which sources were written closer to the crucifixion?', 'If God only made it look as if Jesus died on the cross, who was He deceiving?'],
    assume: ['That a source written about 600 years later outweighs first-century sources.', 'That God would make witnesses see a crucifixion that did not happen.'],
    flow: [
      ['them', 'Jesus was not crucified.'],
      ['you', 'Which sources are closest to the event: the 1st century, or the 7th?'],
      ['them', 'The Qur\'an is revelation.'],
      ['you', 'Then God made His prophet\'s mother and disciples believe a falsehood, and that belief became Christianity. Would God deceive His own followers?'],
      ['land', 'The crucifixion is one of the best-attested facts of ancient history. And Jesus said it would happen.']
    ],
    answers: [
      ['Facts', 'The crucifixion is attested by all four Gospels, by Paul\'s letters (written about 20-25 years after), and by non-Christian writers like Tacitus (Annals 15.44) and Josephus. Even skeptical scholars treat it as certain. The atheist scholar Gerd Lüdemann called Jesus\' death by crucifixion indisputable.'],
      ['Roof', 'If God made someone else look like Jesus, then God caused the apostles, Mary and the early church to believe and preach a falsehood. The result was the Christian faith. That makes God the author of the very error Islam says Christians fell into.'],
      ['Jesus', 'Jesus predicted His death repeatedly (Mark 8:31; 9:31; 10:33-34) and explained it: "the Son of Man came... to give his life as a ransom for many" (Mark 10:45). Without the cross, His own words are false.']
    ],
    facts: [['Death by crucifixion described as indisputable.', 'G. Lüdemann, The Resurrection of Christ (2004), p. 50'], ['"They killed him not, nor crucified him, but it was made to appear so to them."', 'Qur\'an 4:157']],
    defuse: 'Avoid triumphalism. Many Muslims love Jesus as a prophet. Say: "Let me show you why the cross matters so much to me."',
    refs: ['Mark 8:31', 'Mark 10:45', '1 Corinthians 15:3-4', 'Qur\'an 4:157']
  },
  es: {
    q: 'Jesús no fue crucificado. Solo lo pareció (Corán 4:157).',
    clarify: ['¿Qué fuentes se escribieron más cerca de la crucifixión?', 'Si Dios hizo que solo pareciera que Jesús murió en la cruz, ¿a quién estaba engañando?'],
    assume: ['Que una fuente escrita unos 600 años después pesa más que las del siglo I.', 'Que Dios haría que los testigos vieran una crucifixión que no ocurrió.'],
    flow: [
      ['them', 'Jesús no fue crucificado.'],
      ['you', '¿Qué fuentes están más cerca del suceso: las del siglo I o las del VII?'],
      ['them', 'El Corán es revelación.'],
      ['you', 'Entonces Dios hizo creer una falsedad a la madre y a los discípulos de su profeta, y esa creencia se convirtió en el cristianismo. ¿Engañaría Dios a sus propios seguidores?'],
      ['land', 'La crucifixión es uno de los hechos mejor atestiguados de la historia antigua. Y Jesús anunció que ocurriría.']
    ],
    answers: [
      ['Hechos', 'La crucifixión la atestiguan los cuatro Evangelios, las cartas de Pablo (escritas unos 20-25 años después) y autores no cristianos como Tácito (Anales 15.44) y Josefo. Incluso los especialistas escépticos la consideran segura. El especialista ateo Gerd Lüdemann la llamó indiscutible.'],
      ['Techo', 'Si Dios hizo que otro pareciera Jesús, Dios hizo que los apóstoles, María y la Iglesia primitiva creyeran y predicaran una falsedad. El resultado fue la fe cristiana. Eso convierte a Dios en autor del mismo error en que, según el islam, cayeron los cristianos.'],
      ['Jesús', 'Jesús predijo su muerte varias veces (Mc 8:31; 9:31; 10:33-34) y la explicó: «el Hijo del Hombre vino... para dar su vida en rescate por muchos» (Mc 10:45). Sin la cruz, sus propias palabras son falsas.']
    ],
    facts: [['Muerte por crucifixión, calificada de indiscutible.', 'G. Lüdemann, The Resurrection of Christ (2004), p. 50'], ['«No le mataron ni le crucificaron, sino que les pareció así.»', 'Corán 4:157']],
    defuse: 'Evita el triunfalismo. Muchos musulmanes aman a Jesús como profeta. Di: «Déjame mostrarte por qué la cruz me importa tanto».',
    refs: ['Marcos 8:31', 'Marcos 10:45', '1 Corintios 15:3-4', 'Corán 4:157']
  }
});

/* ---------- Jehovah's Witnesses ---------- */
Q({ id: 'jw-a-god', g: 'jw', heat: 1, moves: ['clarify', 'roof', 'facts'],
  en: {
    q: 'Jesus is a created being. John 1:1 says "the Word was a god".',
    clarify: ['Is Jesus a true god or a false god?', 'How many true gods are there?'],
    assume: ['That there can be a lesser, created "god" alongside Jehovah.', 'That Jesus could create everything while being part of creation.'],
    flow: [
      ['them', 'Jesus is "a god", not Almighty God.'],
      ['you', 'Is He a true god or a false god?'],
      ['fork', ['False: then the Bible calls Jesus a false god?', 'True: then there are two true gods. But Isaiah 43:10 says no God was formed before or after Jehovah.']],
      ['you', 'And if all things came into being through Him (John 1:3), did He make Himself?'],
      ['land', 'The Word is not a created god. He is the eternal God who became flesh.']
    ],
    answers: [
      ['Dilemma', 'Jehovah says: "Before me no God was formed, nor shall there be any after me" (Isa 43:10), and "Is there a God besides me? I know of none" (Isa 44:8). If Jesus is a created god, He is a god formed after Jehovah, which Jehovah says does not exist. If He is a false god, we should not follow Him.'],
      ['Mighty God', 'Isaiah 9:6 calls the Messiah "Mighty God" (*El Gibbor*). One chapter later, Isaiah 10:21 uses the same title for Jehovah. The "mighty, not almighty" distinction is not in the text.'],
      ['Creation', 'John 1:3: "All things came into being through him, and without him not one thing came into being that has come into being." If Jesus were created, He would have created Himself. The New World Translation adds "other" in Colossians 1:16 ("all other things"), a word not in the Greek.']
    ],
    refs: ['John 1:1-3', 'Isaiah 43:10', 'Isaiah 44:6-8', 'Isaiah 9:6', 'Isaiah 10:21', 'Colossians 1:16-17']
  },
  es: {
    q: 'Jesús es un ser creado. Juan 1:1 dice «la Palabra era un dios».',
    clarify: ['¿Es Jesús un dios verdadero o un dios falso?', '¿Cuántos dioses verdaderos hay?'],
    assume: ['Que puede haber un «dios» menor y creado junto a Jehová.', 'Que Jesús pudo crearlo todo siendo parte de la creación.'],
    flow: [
      ['them', 'Jesús es «un dios», no el Dios Todopoderoso.'],
      ['you', '¿Es un dios verdadero o un dios falso?'],
      ['fork', ['Falso: ¿entonces la Biblia llama a Jesús dios falso?', 'Verdadero: entonces hay dos dioses verdaderos. Pero Isaías 43:10 dice que no fue formado ningún Dios antes ni después de Jehová.']],
      ['you', 'Y si todas las cosas llegaron a existir por medio de Él (Juan 1:3), ¿se creó a sí mismo?'],
      ['land', 'La Palabra no es un dios creado. Es el Dios eterno que se hizo carne.']
    ],
    answers: [
      ['Dilema', 'Jehová dice: «Antes de mí no fue formado Dios, ni lo será después de mí» (Is 43:10), y «¿Hay Dios fuera de mí? No conozco ninguno» (Is 44:8). Si Jesús es un dios creado, es un dios formado después de Jehová, lo que Jehová dice que no existe. Si es un dios falso, no deberíamos seguirle.'],
      ['Dios fuerte', 'Isaías 9:6 llama al Mesías «Dios fuerte» (*El Guibor*). Un capítulo después, Isaías 10:21 usa el mismo título para Jehová. La distinción «poderoso, no todopoderoso» no está en el texto.'],
      ['Creación', 'Juan 1:3: «Todas las cosas por medio de Él fueron hechas, y sin Él nada de lo que ha sido hecho fue hecho». Si Jesús fuera creado, se habría creado a sí mismo. La Traducción del Nuevo Mundo añade «otras» en Colosenses 1:16 («todas las otras cosas»), palabra que no está en el griego.']
    ],
    refs: ['Juan 1:1-3', 'Isaías 43:10', 'Isaías 44:6-8', 'Isaías 9:6', 'Isaías 10:21', 'Colosenses 1:16-17']
  }
});

Q({ id: 'jw-governing-body', g: 'jw', heat: 2, moves: ['burden', 'mirror', 'bridge', 'facts'],
  en: {
    q: 'The Governing Body is God\'s channel, the "faithful and discreet slave".',
    clarify: ['How do you know they are God\'s channel?', 'How does the Bible tell us to test a prophet?'],
    assume: ['That an organisation can be trusted without testing it by Scripture.', 'That it does not matter that the organisation announced dates that did not come true (for example, 1925 and 1975).'],
    flow: [
      ['you', 'If your organisation were mistaken, would you want to know?'],
      ['them', 'Yes, but it isn\'t.'],
      ['you', 'How does Deuteronomy 18:22 say we recognise a false prophet?'],
      ['them', 'If what he says doesn\'t come true.'],
      ['you', 'What if an organisation announced dates for the end that did not come true?'],
      ['land', 'Christ, not an organisation, is the mediator between God and men (1 Tim 2:5). Test every teacher by the Scriptures.']
    ],
    answers: [
      ['Test', 'Deuteronomy 18:21-22 gives a simple test: if a prophet speaks in the Lord\'s name and it does not happen, the Lord did not speak it. Watch Tower publications raised expectations about 1914, 1925 ("Millions now living will never die") and 1975 that did not happen as expected. By the Bible\'s own test, how should we evaluate that?'],
      ['Mirror', 'Ask: "If a Mormon leader had set dates that failed, what would you conclude about him?" Then: "Should we use the same standard here?"'],
      ['Bereans', 'The Bereans were praised because they checked even the apostle Paul against the Scriptures (Acts 17:11). If Paul could be checked, so can any organisation.']
    ],
    defuse: 'JWs are often sincere and sacrificial. Thank them for their dedication. Ask questions; do not mock. Leaving can cost them their family.',
    facts: [['J. F. Rutherford, Millions Now Living Will Never Die (1920), pointing to 1925.', 'Watch Tower Bible and Tract Society (1920)'], ['Expectations around 1975.', 'Life Everlasting in Freedom of the Sons of God (1966); Awake!, 8 Oct 1968']],
    refs: ['Deuteronomy 18:20-22', 'Acts 17:11', '1 Timothy 2:5', 'Galatians 1:8']
  },
  es: {
    q: 'El Cuerpo Gobernante es el canal de Dios, el «esclavo fiel y prudente».',
    clarify: ['¿Cómo sabes que son el canal de Dios?', '¿Cómo nos dice la Biblia que probemos a un profeta?'],
    assume: ['Que se puede confiar en una organización sin probarla con la Escritura.', 'Que no importa que la organización anunciara fechas que no se cumplieron (por ejemplo, 1925 y 1975).'],
    flow: [
      ['you', 'Si tu organización estuviera equivocada, ¿querrías saberlo?'],
      ['them', 'Sí, pero no lo está.'],
      ['you', '¿Cómo dice Deuteronomio 18:22 que reconocemos a un falso profeta?'],
      ['them', 'Si lo que dice no se cumple.'],
      ['you', '¿Y si una organización anunciara fechas para el fin que no se cumplieron?'],
      ['land', 'Cristo, no una organización, es el mediador entre Dios y los hombres (1 Tim 2:5). Prueba a todo maestro con la Escritura.']
    ],
    answers: [
      ['Prueba', 'Deuteronomio 18:21-22 da una prueba sencilla: si un profeta habla en nombre del Señor y no se cumple, el Señor no lo dijo. Las publicaciones de la Watch Tower crearon expectativas sobre 1914, 1925 («Millones que ahora viven no morirán jamás») y 1975 que no se cumplieron como se esperaba. Según la prueba de la propia Biblia, ¿cómo debemos valorarlo?'],
      ['Espejo', 'Pregunta: «Si un líder mormón hubiera fijado fechas que fallaron, ¿qué concluirías de él?». Luego: «¿Usamos el mismo criterio aquí?».'],
      ['Bereanos', 'Los de Berea fueron elogiados porque comprobaban incluso al apóstol Pablo con las Escrituras (Hch 17:11). Si Pablo podía ser comprobado, también cualquier organización.']
    ],
    defuse: 'Los Testigos suelen ser sinceros y sacrificados. Agradece su dedicación. Pregunta; no te burles. Salir puede costarles su familia.',
    facts: [['J. F. Rutherford, Millones que ahora viven no morirán jamás (1920), apuntando a 1925.', 'Watch Tower Bible and Tract Society (1920)'], ['Expectativas en torno a 1975.', 'Vida eterna en libertad de los hijos de Dios (1966); ¡Despertad!, 8 oct 1968']],
    refs: ['Deuteronomio 18:20-22', 'Hechos 17:11', '1 Timoteo 2:5', 'Gálatas 1:8']
  }
});

Q({ id: 'jw-holy-spirit-force', g: 'jw', heat: 1, moves: ['clarify', 'facts'],
  en: {
    q: 'The holy spirit is God\'s active force, not a person.',
    clarify: ['Can a force speak? Can you grieve electricity?', 'Who did Ananias lie to?'],
    assume: ['That personal language about the Spirit is only figurative.', 'That impersonal power can teach, choose and intercede.'],
    flow: [
      ['them', 'The holy spirit is a force, like electricity.'],
      ['you', 'Can you lie to electricity? Can you grieve it?'],
      ['them', 'No.'],
      ['you', 'Acts 5 says Ananias lied to the Holy Spirit, and Peter says he lied to God. Ephesians 4:30 says don\'t grieve Him.'],
      ['land', 'The Spirit speaks, teaches, chooses and is grieved. Those are the acts of a person, and Scripture calls Him God.']
    ],
    answers: [
      ['Facts', 'The Spirit speaks: "Set apart for me Barnabas and Saul" (Acts 13:2). He teaches (John 14:26), intercedes (Rom 8:26), distributes gifts "as he wills" (1 Cor 12:11), and can be grieved (Eph 4:30). A force has no will and no feelings.'],
      ['God', 'Peter tells Ananias he lied "to the Holy Spirit" and then "you have not lied to men but to God" (Acts 5:3-4). The Spirit is personal and divine.']
    ],
    refs: ['Acts 5:3-4', 'Acts 13:2', 'John 14:26', 'John 16:13-14', 'Romans 8:26', 'Ephesians 4:30', '1 Corinthians 12:11']
  },
  es: {
    q: 'El espíritu santo es la fuerza activa de Dios, no una persona.',
    clarify: ['¿Puede hablar una fuerza? ¿Puedes entristecer a la electricidad?', '¿A quién mintió Ananías?'],
    assume: ['Que el lenguaje personal sobre el Espíritu es solo figurado.', 'Que un poder impersonal puede enseñar, elegir e interceder.'],
    flow: [
      ['them', 'El espíritu santo es una fuerza, como la electricidad.'],
      ['you', '¿Puedes mentirle a la electricidad? ¿Puedes entristecerla?'],
      ['them', 'No.'],
      ['you', 'Hechos 5 dice que Ananías mintió al Espíritu Santo, y Pedro dice que mintió a Dios. Efesios 4:30 dice que no le entristezcamos.'],
      ['land', 'El Espíritu habla, enseña, elige y se entristece. Son actos de una persona, y la Escritura le llama Dios.']
    ],
    answers: [
      ['Hechos', 'El Espíritu habla: «Apartadme a Bernabé y a Saulo» (Hch 13:2). Enseña (Jn 14:26), intercede (Rom 8:26), reparte dones «como Él quiere» (1 Cor 12:11) y puede ser entristecido (Ef 4:30). Una fuerza no tiene voluntad ni sentimientos.'],
      ['Dios', 'Pedro dice a Ananías que mintió «al Espíritu Santo» y luego «no has mentido a los hombres, sino a Dios» (Hch 5:3-4). El Espíritu es personal y divino.']
    ],
    refs: ['Hechos 5:3-4', 'Hechos 13:2', 'Juan 14:26', 'Juan 16:13-14', 'Romanos 8:26', 'Efesios 4:30', '1 Corintios 12:11']
  }
});

/* ---------- Latter-day Saints ---------- */
Q({ id: 'lds-burning-bosom', g: 'lds', heat: 1, moves: ['clarify', 'mirror', 'bridge'],
  en: {
    q: 'Pray about the Book of Mormon, and God will confirm it with a feeling.',
    clarify: ['If my feeling said it was false, would you accept that?', 'How would you know if a feeling was mistaken?'],
    assume: ['That inner feelings are a reliable test of truth.', 'That God would confirm something that contradicts what He has already said in the Bible.'],
    flow: [
      ['them', 'Pray, and you\'ll feel it\'s true (Moroni 10:4).'],
      ['you', 'Muslims and others report the same kind of confirmation for their books. Can they all be true?'],
      ['them', 'No...'],
      ['you', 'So a feeling alone can\'t settle it. How did the Bereans test Paul?'],
      ['land', 'We test new revelation by what God has already revealed, as the Bible tells us to.']
    ],
    answers: [
      ['Mirror', 'People of many faiths report a powerful inner confirmation of contradictory claims. Feelings are real, but they cannot all be pointing to truth. So feelings cannot be the final test.'],
      ['Scripture', 'The Bible warns that "the heart is deceitful above all things" (Jer 17:9) and tells us to "test the spirits" (1 John 4:1). Paul said even "an angel from heaven" preaching a different gospel should be rejected (Gal 1:8). The test is the message, not the feeling.'],
      ['Analogy', 'Would I need to pray about whether to steal? No, because God has already spoken. In the same way, if a book teaches things about God that contradict the Bible, I do not need a feeling to know which to trust.']
    ],
    defuse: 'Latter-day Saints value sincerity and family. Affirm their sincerity first: "I can tell this matters deeply to you."',
    refs: ['Jeremiah 17:9', '1 John 4:1', 'Galatians 1:6-9', 'Acts 17:11', 'Isaiah 8:20']
  },
  es: {
    q: 'Ora sobre el Libro de Mormón y Dios te lo confirmará con un sentimiento.',
    clarify: ['Si mi sentimiento dijera que es falso, ¿lo aceptarías?', '¿Cómo sabrías si un sentimiento está equivocado?'],
    assume: ['Que los sentimientos interiores son una prueba fiable de la verdad.', 'Que Dios confirmaría algo que contradice lo que ya dijo en la Biblia.'],
    flow: [
      ['them', 'Ora, y sentirás que es verdad (Moroni 10:4).'],
      ['you', 'Musulmanes y otros describen el mismo tipo de confirmación para sus libros. ¿Pueden ser todos verdad?'],
      ['them', 'No...'],
      ['you', 'Entonces un sentimiento no basta. ¿Cómo comprobaron los de Berea a Pablo?'],
      ['land', 'Probamos toda nueva revelación con lo que Dios ya reveló, como manda la Biblia.']
    ],
    answers: [
      ['Espejo', 'Personas de muchas religiones describen una poderosa confirmación interior de afirmaciones contradictorias. Los sentimientos son reales, pero no pueden apuntar todos a la verdad. Así que no pueden ser la prueba final.'],
      ['Escritura', 'La Biblia advierte que «engañoso es el corazón más que todas las cosas» (Jer 17:9) y manda «probar los espíritus» (1 Jn 4:1). Pablo dijo que incluso «un ángel del cielo» que predique otro evangelio debe ser rechazado (Gál 1:8). La prueba es el mensaje, no el sentimiento.'],
      ['Analogía', '¿Necesito orar para saber si debo robar? No, porque Dios ya ha hablado. Del mismo modo, si un libro enseña sobre Dios cosas que contradicen la Biblia, no necesito un sentimiento para saber en cuál confiar.']
    ],
    defuse: 'Los Santos de los Últimos Días valoran la sinceridad y la familia. Afirma primero su sinceridad: «Se nota que esto te importa mucho».',
    refs: ['Jeremías 17:9', '1 Juan 4:1', 'Gálatas 1:6-9', 'Hechos 17:11', 'Isaías 8:20']
  }
});

Q({ id: 'lds-god-was-man', g: 'lds', heat: 1, moves: ['roof', 'facts', 'clarify'],
  en: {
    q: 'As man now is, God once was; as God now is, man may become.',
    clarify: ['If God was once a man, did He have a God?', 'Who was the first God?'],
    assume: ['That God has not always been God.', 'That there are many gods, each with a god before him.'],
    flow: [
      ['them', 'God was once a man, and we can become gods.'],
      ['you', 'Then who was God\'s God? And His God before that?'],
      ['them', 'It goes back forever.'],
      ['you', 'So there was never a first God, never an ultimate source of anything?'],
      ['you', 'And in Isaiah 44:8 God asks: "Is there a God besides me?" and answers: "I know of none." Would God not know His own Father?'],
      ['land', 'The God of the Bible is eternal, unchanging, and not a man.']
    ],
    answers: [
      ['Roof', 'If every god had a god before him, the chain never starts. There is no ultimate explanation for anything, just gods all the way down. An infinite chain of dependent beings explains nothing.'],
      ['Scripture', '"From everlasting to everlasting you are God" (Ps 90:2). "God is not man" (Num 23:19). "I am God and not a man" (Hos 11:9). "I the LORD do not change" (Mal 3:6). And God Himself says He knows no other God (Isa 44:8).']
    ],
    facts: [['"As man now is, God once was: as God now is, man may be."', 'Lorenzo Snow, couplet (1840)'], ['"God himself was once as we are now."', 'Joseph Smith, King Follett discourse (April 1844)']],
    refs: ['Psalm 90:2', 'Numbers 23:19', 'Hosea 11:9', 'Malachi 3:6', 'Isaiah 43:10', 'Isaiah 44:8']
  },
  es: {
    q: 'Como el hombre es, Dios fue; como Dios es, el hombre puede llegar a ser.',
    clarify: ['Si Dios fue hombre, ¿tuvo un Dios?', '¿Quién fue el primer Dios?'],
    assume: ['Que Dios no siempre ha sido Dios.', 'Que hay muchos dioses, cada uno con un dios anterior.'],
    flow: [
      ['them', 'Dios fue hombre, y nosotros podemos llegar a ser dioses.'],
      ['you', 'Entonces, ¿quién fue el Dios de Dios? ¿Y el Dios de ese?'],
      ['them', 'Se remonta para siempre.'],
      ['you', '¿Así que nunca hubo un primer Dios, ni fuente última de nada?'],
      ['you', 'Y en Isaías 44:8 Dios pregunta: «¿Hay Dios fuera de mí?», y responde: «No conozco ninguno». ¿No conocería Dios a su propio Padre?'],
      ['land', 'El Dios de la Biblia es eterno, inmutable, y no es hombre.']
    ],
    answers: [
      ['Techo', 'Si cada dios tuvo un dios antes, la cadena nunca empieza. No hay explicación última de nada, solo dioses sin fin. Una cadena infinita de seres dependientes no explica nada.'],
      ['Escritura', '«Desde la eternidad y hasta la eternidad, tú eres Dios» (Sal 90:2). «Dios no es hombre» (Nm 23:19). «Dios soy, y no hombre» (Os 11:9). «Yo, el Señor, no cambio» (Mal 3:6). Y Dios mismo dice que no conoce otro Dios (Is 44:8).']
    ],
    facts: [['«Como el hombre es, Dios fue; como Dios es, el hombre puede llegar a ser.»', 'Lorenzo Snow, pareado (1840)'], ['«Dios mismo fue una vez como nosotros somos ahora.»', 'Joseph Smith, discurso King Follett (abril de 1844)']],
    refs: ['Salmo 90:2', 'Números 23:19', 'Oseas 11:9', 'Malaquías 3:6', 'Isaías 43:10', 'Isaías 44:8']
  }
});

Q({ id: 'lds-great-apostasy', g: 'lds', heat: 1, moves: ['clarify', 'roof'],
  en: {
    q: 'The church fell into total apostasy and needed to be restored.',
    clarify: ['When did the church fall completely?', 'What did Jesus promise about His church?'],
    assume: ['That Jesus\' promises about the church could fail.', 'That a church restored some 1,800 years later deserves more trust than the church of the apostles.'],
    flow: [
      ['them', 'After the apostles, the church fell away completely.'],
      ['you', 'Jesus said the gates of hell would not prevail against His church (Matt 16:18). Did they prevail?'],
      ['them', 'For a time.'],
      ['you', 'For about 1,700 years. If Jesus could not keep His church then, why trust that a restored church will last?'],
      ['land', 'Christ kept His promise. His church has always existed, imperfect but never extinguished.']
    ],
    answers: [
      ['Promise', 'Jesus promised: "I will build my church, and the gates of hell shall not prevail against it" (Matt 16:18), and "I am with you always, to the end of the age" (Matt 28:20). Paul speaks of glory in the church "throughout all generations" (Eph 3:21). A total apostasy would mean these promises failed.'],
      ['Roof', 'If a church founded by Christ Himself and taught by the apostles could vanish entirely, a church founded later has no stronger guarantee. The argument undermines the restoration it was meant to support.']
    ],
    refs: ['Matthew 16:18', 'Matthew 28:20', 'Ephesians 3:21', 'Jude 3']
  },
  es: {
    q: 'La iglesia cayó en una apostasía total y tuvo que ser restaurada.',
    clarify: ['¿Cuándo cayó la iglesia por completo?', '¿Qué prometió Jesús sobre su iglesia?'],
    assume: ['Que las promesas de Jesús sobre la iglesia podían fallar.', 'Que una iglesia restaurada unos 1.800 años después merece más confianza que la de los apóstoles.'],
    flow: [
      ['them', 'Tras los apóstoles, la iglesia se apartó por completo.'],
      ['you', 'Jesús dijo que las puertas del infierno no prevalecerían contra su iglesia (Mt 16:18). ¿Prevalecieron?'],
      ['them', 'Durante un tiempo.'],
      ['you', 'Durante unos 1.700 años. Si Jesús no pudo conservar su iglesia entonces, ¿por qué fiarse de que una iglesia restaurada durará?'],
      ['land', 'Cristo cumplió su promesa. Su iglesia siempre ha existido, imperfecta pero nunca extinguida.']
    ],
    answers: [
      ['Promesa', 'Jesús prometió: «Edificaré mi iglesia, y las puertas del Hades no prevalecerán contra ella» (Mt 16:18), y «Yo estoy con vosotros todos los días, hasta el fin del mundo» (Mt 28:20). Pablo habla de gloria en la iglesia «por todas las generaciones» (Ef 3:21). Una apostasía total significaría que esas promesas fallaron.'],
      ['Techo', 'Si una iglesia fundada por Cristo mismo y enseñada por los apóstoles pudo desaparecer del todo, una iglesia fundada después no tiene mejor garantía. El argumento socava la restauración que pretendía sostener.']
    ],
    refs: ['Mateo 16:18', 'Mateo 28:20', 'Efesios 3:21', 'Judas 3']
  }
});

/* ---------- Catholics ---------- */
Q({ id: 'sola-scriptura', g: 'catholic', heat: 1, moves: ['clarify', 'mirror', 'facts'],
  en: {
    q: 'Where does the Bible teach "sola Scriptura"?',
    clarify: ['What do you understand by sola Scriptura?', 'Where does the Bible teach an infallible magisterium?'],
    assume: ['That sola Scriptura means "the Bible is the only source of any truth".', 'That without sola Scriptura it would be easier to know what is true.'],
    flow: [
      ['them', 'Sola Scriptura isn\'t in the Bible.'],
      ['you', 'What do you understand by it?'],
      ['them', 'That only the Bible has authority.'],
      ['you', 'Not quite. It means Scripture is the only *infallible* rule. Churches and traditions have real but fallible authority, under it.'],
      ['you', 'When Jesus met a religious tradition, what did He judge it by?'],
      ['land', 'Jesus judged tradition by Scripture (Mark 7:8-13). That is sola Scriptura in practice.']
    ],
    answers: [
      ['Clarify', 'Sola Scriptura does not mean tradition, creeds or church councils are worthless. It means Scripture is the only infallible authority, and all others answer to it. Reformers quoted the Fathers constantly.'],
      ['Jesus\' practice', 'In Mark 7:8-13 Jesus rebukes leaders of God\'s own people for "making void the word of God by your tradition". He judged a recognised religious authority by the written Word. Paul says Scripture makes "the man of God complete, equipped for every good work" (2 Tim 3:16-17).'],
      ['Mirror', 'Every position has to justify its final authority. If the Church must interpret Scripture infallibly, who interprets the Church\'s documents infallibly? Somewhere, each of us reads and reasons. The question is which text we stand on.']
    ],
    defuse: 'Start from common ground: the Trinity, the deity of Christ, the creeds. This is a family conversation.',
    refs: ['Mark 7:8-13', '2 Timothy 3:15-17', 'Acts 17:11', 'Isaiah 8:20']
  },
  es: {
    q: '¿Dónde enseña la Biblia la «sola Scriptura»?',
    clarify: ['¿Qué entiendes por sola Scriptura?', '¿Dónde enseña la Biblia un magisterio infalible?'],
    assume: ['Que sola Scriptura significa «la Biblia es la única fuente de toda verdad».', 'Que sin la sola Scriptura sería más fácil saber qué es verdad.'],
    flow: [
      ['them', 'La sola Scriptura no está en la Biblia.'],
      ['you', '¿Qué entiendes por ella?'],
      ['them', 'Que solo la Biblia tiene autoridad.'],
      ['you', 'No exactamente. Significa que la Escritura es la única regla *infalible*. Iglesias y tradiciones tienen autoridad real pero falible, por debajo de ella.'],
      ['you', 'Cuando Jesús se encontró con una tradición religiosa, ¿con qué la juzgó?'],
      ['land', 'Jesús juzgó la tradición con la Escritura (Mc 7:8-13). Eso es sola Scriptura en la práctica.']
    ],
    answers: [
      ['Aclarar', 'Sola Scriptura no significa que la tradición, los credos o los concilios no valgan nada. Significa que la Escritura es la única autoridad infalible, y todas las demás le rinden cuentas. Los reformadores citaban constantemente a los Padres.'],
      ['La práctica de Jesús', 'En Marcos 7:8-13 Jesús reprende a los líderes del propio pueblo de Dios por «invalidar la palabra de Dios con vuestra tradición». Juzgó una autoridad religiosa reconocida con la Palabra escrita. Pablo dice que la Escritura hace al hombre de Dios «perfecto, enteramente preparado para toda buena obra» (2 Tim 3:16-17).'],
      ['Espejo', 'Toda postura tiene que justificar su autoridad final. Si la Iglesia debe interpretar la Escritura infaliblemente, ¿quién interpreta infaliblemente los documentos de la Iglesia? En algún punto, todos leemos y razonamos. La pregunta es en qué texto nos apoyamos.']
    ],
    defuse: 'Parte del terreno común: la Trinidad, la divinidad de Cristo, los credos. Es una conversación de familia.',
    refs: ['Marcos 7:8-13', '2 Timoteo 3:15-17', 'Hechos 17:11', 'Isaías 8:20']
  }
});

Q({ id: 'church-gave-bible', g: 'catholic', heat: 1, moves: ['clarify', 'mirror', 'facts'],
  en: {
    q: 'The Catholic Church gave you the Bible.',
    clarify: ['Did the Church create the authority of the books, or recognise it?', 'Who gave the Old Testament to the world?'],
    assume: ['That whoever recognises which books are Scripture has authority over them.', 'That the canon was unknown until a council defined it.'],
    flow: [
      ['them', 'Without the Church, you wouldn\'t have a Bible.'],
      ['you', 'Who recognised the Old Testament books before Christ?'],
      ['them', 'The Jews.'],
      ['you', 'Did that make the Jewish leaders infallible? Did Jesus have to submit to the Sanhedrin?'],
      ['land', 'The Church recognised the Scriptures; it did not create them. A witness to authority is not the source of it.']
    ],
    answers: [
      ['Mirror', 'The Jews were "entrusted with the oracles of God" (Rom 3:2), yet Jesus rebuked their leaders by those same Scriptures. Recognising God\'s Word does not make the recogniser infallible. Likewise, Christians gratefully recognise that the early church preserved and identified the books, without concluding the Church stands above them.'],
      ['History', 'The core of the New Testament (the Gospels, Paul\'s letters) was received as Scripture long before any council. Peter already calls Paul\'s letters "Scripture" (2 Pet 3:15-16). Athanasius listed the 27 books in AD 367; regional councils (Hippo 393, Carthage 397) confirmed what the churches already used.']
    ],
    defuse: 'Thank God together for faithful believers who copied and preserved the Scriptures for centuries. That is shared heritage.',
    facts: [['Athanasius, 39th Festal Letter (AD 367), lists the 27 NT books.', 'Athanasius, Ep. Fest. 39'], ['Councils of Hippo (393) and Carthage (397).', 'B. Metzger, The Canon of the New Testament (1987)']],
    refs: ['Romans 3:2', '2 Peter 3:15-16', 'Mark 7:13', '1 Thessalonians 2:13']
  },
  es: {
    q: 'La Iglesia católica te dio la Biblia.',
    clarify: ['¿La Iglesia creó la autoridad de los libros, o la reconoció?', '¿Quién dio al mundo el Antiguo Testamento?'],
    assume: ['Que quien reconoce qué libros son Escritura tiene autoridad sobre ellos.', 'Que el canon era desconocido hasta que un concilio lo definió.'],
    flow: [
      ['them', 'Sin la Iglesia no tendrías Biblia.'],
      ['you', '¿Quién reconoció los libros del Antiguo Testamento antes de Cristo?'],
      ['them', 'Los judíos.'],
      ['you', '¿Eso hizo infalibles a los líderes judíos? ¿Tenía Jesús que someterse al Sanedrín?'],
      ['land', 'La Iglesia reconoció las Escrituras; no las creó. Un testigo de la autoridad no es su fuente.']
    ],
    answers: [
      ['Espejo', 'A los judíos «les fue confiada la palabra de Dios» (Rom 3:2), y aun así Jesús reprendió a sus líderes con esas mismas Escrituras. Reconocer la Palabra de Dios no hace infalible a quien la reconoce. Del mismo modo, los cristianos reconocemos con gratitud que la Iglesia primitiva conservó e identificó los libros, sin concluir que la Iglesia esté por encima de ellos.'],
      ['Historia', 'El núcleo del Nuevo Testamento (los Evangelios, las cartas de Pablo) se recibió como Escritura mucho antes de cualquier concilio. Pedro ya llama «Escrituras» a las cartas de Pablo (2 Pe 3:15-16). Atanasio enumeró los 27 libros en el 367; concilios regionales (Hipona 393, Cartago 397) confirmaron lo que las iglesias ya usaban.']
    ],
    defuse: 'Dad gracias juntos a Dios por los creyentes fieles que copiaron y conservaron las Escrituras durante siglos. Es herencia compartida.',
    facts: [['Atanasio, Carta festal 39 (año 367), enumera los 27 libros del NT.', 'Atanasio, Ep. Fest. 39'], ['Concilios de Hipona (393) y Cartago (397).', 'B. Metzger, El canon del Nuevo Testamento (1987)']],
    refs: ['Romanos 3:2', '2 Pedro 3:15-16', 'Marcos 7:13', '1 Tesalonicenses 2:13']
  }
});

Q({ id: 'pray-to-saints', g: 'catholic', heat: 1, moves: ['clarify', 'roof', 'facts'],
  en: {
    q: 'Why don\'t you pray to Mary and the saints? You ask friends to pray for you.',
    clarify: ['Is asking a friend on earth the same as praying to someone in heaven?', 'How many prayers can Mary hear at once?'],
    assume: ['That the saints in heaven can hear all prayers.', 'That Scripture gives an example of praying to departed saints.'],
    flow: [
      ['them', 'You ask friends to pray for you. Same thing.'],
      ['you', 'Can my friend hear a million people at the same time, in every language, including silent prayers?'],
      ['them', 'No.'],
      ['you', 'Then what kind of being could? Only one who is all-knowing and everywhere present.'],
      ['land', 'We honour Mary as blessed among women. We pray to God, through the one Mediator, Christ (1 Tim 2:5).']
    ],
    answers: [
      ['Roof', 'Asking a living friend to pray is talking to someone present who hears normally. Praying to a saint assumes they can hear countless people at once, including unspoken thoughts. That requires omniscience and omnipresence, which belong only to God.'],
      ['Scripture', 'Scripture never gives an example of praying to a departed believer, and it forbids seeking the dead (Deut 18:10-11). It invites us to come to God directly: "Let us then with confidence draw near to the throne of grace" (Heb 4:16), through "one mediator between God and men, the man Christ Jesus" (1 Tim 2:5).'],
      ['Their reply', 'A Catholic may answer that the saints know our prayers because God reveals them (citing Rev 5:8). Then ask, gently: "If God must tell the saint what I prayed, my prayer already reached God. Why not stay with Him?"'],
      ['Honour', 'This is not disrespect for Mary. She called herself the Lord\'s servant and pointed away from herself: "Do whatever he tells you" (John 2:5).']
    ],
    defuse: 'Affirm what you share: Mary is "blessed among women" (Luke 1:42). The question is how we honour her.',
    refs: ['1 Timothy 2:5', 'Hebrews 4:14-16', 'Deuteronomy 18:10-11', 'Luke 1:42-48', 'John 2:5']
  },
  es: {
    q: '¿Por qué no rezas a María y a los santos? Tú pides a tus amigos que oren por ti.',
    clarify: ['¿Pedir algo a un amigo en la tierra es lo mismo que orar a alguien en el cielo?', '¿Cuántas oraciones puede oír María a la vez?'],
    assume: ['Que los santos en el cielo pueden oír todas las oraciones.', 'Que la Escritura da ejemplo de orar a santos difuntos.'],
    flow: [
      ['them', 'Pides a tus amigos que oren por ti. Es lo mismo.'],
      ['you', '¿Puede mi amigo oír a un millón de personas a la vez, en todos los idiomas, incluidas las oraciones en silencio?'],
      ['them', 'No.'],
      ['you', 'Entonces, ¿qué clase de ser podría? Solo uno que lo sabe todo y está en todas partes.'],
      ['land', 'Honramos a María como bendita entre las mujeres. Oramos a Dios, por medio del único Mediador, Cristo (1 Tim 2:5).']
    ],
    answers: [
      ['Techo', 'Pedir a un amigo vivo que ore es hablar con alguien presente que oye de forma normal. Orar a un santo supone que puede oír a innumerables personas a la vez, incluidos pensamientos no dichos. Eso exige omnisciencia y omnipresencia, que solo pertenecen a Dios.'],
      ['Escritura', 'La Escritura nunca da un ejemplo de orar a un creyente difunto, y prohíbe consultar a los muertos (Dt 18:10-11). Nos invita a acercarnos a Dios directamente: «Acerquémonos, pues, confiadamente al trono de la gracia» (Heb 4:16), por medio del «único mediador entre Dios y los hombres, Jesucristo hombre» (1 Tim 2:5).'],
      ['Su respuesta', 'Un católico puede responder que los santos conocen nuestras oraciones porque Dios se las revela (citando Ap 5:8). Entonces pregunta con amabilidad: «Si Dios tiene que decirle al santo lo que oré, mi oración ya llegó a Dios. ¿Por qué no quedarme con Él?».'],
      ['Honra', 'No es falta de respeto a María. Ella se llamó sierva del Señor y señaló lejos de sí misma: «Haced todo lo que Él os diga» (Jn 2:5).']
    ],
    defuse: 'Afirma lo que compartís: María es «bendita entre las mujeres» (Lc 1:42). La cuestión es cómo la honramos.',
    refs: ['1 Timoteo 2:5', 'Hebreos 4:14-16', 'Deuteronomio 18:10-11', 'Lucas 1:42-48', 'Juan 2:5']
  }
});

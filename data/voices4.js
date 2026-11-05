/* Wave 7: Trent Horn, Frank Turek, NeedGod.net. Books checked against publisher pages and reviews
   (Nov 2026). Everything here is reported speech (exact: false); no wording is put in anyone's mouth. */

QA.authors.push(
  { id: 'horn', name: 'Trent Horn', years: '1987–', en: { role: 'Catholic apologist, Catholic Answers' }, es: { role: 'Apologista católico, Catholic Answers' } },
  { id: 'needgod', name: 'NeedGod.net', en: { role: 'Evangelism website and live chats' }, es: { role: 'Web de evangelización y chats en directo' } }
);

QA.books.push(
  { id: 'answering-atheism', by: 'horn', year: 2013, en: 'Answering Atheism: How to Make the Case for God with Logic and Charity', es: 'Answering Atheism' },
  { id: 'persuasive-pro-life', by: 'horn', year: 2014, en: 'Persuasive Pro-Life: How to Talk about Our Culture\'s Toughest Issue', es: 'Persuasive Pro-Life' },
  { id: 'hard-sayings', by: 'horn', year: 2016, en: 'Hard Sayings: A Catholic Approach to Answering Bible Difficulties', es: 'Hard Sayings' },
  { id: 'case-catholicism', by: 'horn', year: 2017, en: 'The Case for Catholicism: Answers to Classic and Contemporary Protestant Objections', es: 'The Case for Catholicism' },
  { id: 'saints-never-said', by: 'horn', year: 2018, en: 'What the Saints Never Said: Pious Misquotes and the Myths Behind Them', es: 'What the Saints Never Said' },
  { id: 'counterfeit-christs', by: 'horn', year: 2019, en: 'Counterfeit Christs: Finding the Real Jesus Among the Impostors', es: 'Counterfeit Christs' }
);

/* ---------- Frank Turek ---------- */
V('no-absolute-truth', { by: 'turek', book: 'enough-faith', loc: 1, exact: false,
  en: 'Geisler and Turek call it the "Road Runner tactic". Like the cartoon coyote who runs off a cliff and only falls when he looks down, a self-defeating claim has nothing under it. Turn it on itself: "Is that true?"',
  es: 'Geisler y Turek lo llaman la «táctica del Correcaminos». Como el coyote de los dibujos, que corre más allá del precipicio y solo cae al mirar abajo, una afirmación que se refuta a sí misma no tiene suelo. Aplícala a sí misma: «¿Eso es verdad?».' });
V('true-for-you', { by: 'turek', book: 'enough-faith', loc: 1, exact: false,
  en: 'Turek and Geisler argue that truth is discovered, not invented: it is telling it like it is. Statements such as "there is no truth" or "that\'s only true for you" fail their own standard, because they are offered as true for everyone.',
  es: 'Turek y Geisler sostienen que la verdad se descubre, no se inventa: es decir las cosas como son. Frases como «no hay verdad» o «eso solo es verdad para ti» no pasan su propia prueba, porque se presentan como verdaderas para todos.' });
V('good-without-god', { by: 'turek', book: 'stealing-from-god', exact: false,
  en: 'Turek argues that atheists must borrow from God to make their case. His acronym is CRIMES: Causality, Reason, Information and Intentionality, Morality, Evil and Science. On morality: atheists can know and do good, but without God they cannot ground an objective moral law.',
  es: 'Turek sostiene que el ateo tiene que tomar prestado de Dios para argumentar. Lo resume en el acrónimo inglés CRIMES: causalidad, razón, información e intencionalidad, moral, mal y ciencia. Sobre la moral: el ateo puede conocer el bien y hacerlo, pero sin Dios no puede fundamentar una ley moral objetiva.' });
X('morality-evolution', { read: [['stealing-from-god', null, 'Chapter on Morality (the M of CRIMES)', 'Capítulo sobre la moral (la M de CRIMES)']] });
X('problem-of-evil', { read: [['stealing-from-god', null, 'Chapter on Evil: evil presupposes a standard of good', 'Capítulo sobre el mal: el mal presupone una norma del bien']] });
X('science-only', { read: [['stealing-from-god', null, 'Chapters on Reason and Science', 'Capítulos sobre la razón y la ciencia']] });

/* ---------- Trent Horn ---------- */
V('jesus-myth', { by: 'horn', book: 'counterfeit-christs', exact: false,
  en: 'Horn examines eighteen "counterfeit" versions of Jesus, from the mythical Jesus to the pagan copy, and tests each against the historical sources. His point: the real Jesus is the one the earliest sources describe, not the one built to fit a theory.',
  es: 'Horn examina dieciocho versiones «falsificadas» de Jesús, del Jesús mítico a la copia pagana, y contrasta cada una con las fuentes históricas. Su tesis: el Jesús real es el que describen las fuentes más antiguas, no el construido para encajar en una teoría.' });
X('pagan-copycat', { read: [['counterfeit-christs', null, 'The "pagan copy" Jesus', 'El Jesús «copia pagana»']], see: ['jesus-myth'] });
X('ot-moral-monster', { read: [['hard-sayings', null, 'Hard passages: the Mosaic law and the conquest of Canaan', 'Pasajes difíciles: la ley de Moisés y la conquista de Canaán']] });
X('abortion-choice', { read: [['persuasive-pro-life', null, 'A case made without appeal to religion', 'Un argumento que no recurre a la religión']] });
X('who-made-god', { read: [['answering-atheism', null, 'The case for a cause of the universe', 'El argumento de una causa del universo']] });
X('good-without-god', { read: [['answering-atheism', null, 'The moral argument', 'El argumento moral']] });

/* The Catholic side, from its best defender. We answer from an evangelical view; read the other side at its strongest. */
V('pray-to-saints', { by: 'horn', book: 'case-catholicism', exact: false,
  ctx: { en: 'The Catholic case at its strongest, from a Catholic apologist. Weigh it before answering.', es: 'El argumento católico en su mejor versión, de un apologista católico. Sopésalo antes de responder.' },
  en: 'Horn defends the intercession of the saints against Protestant objections. The usual Catholic case: those who died in Christ are alive (Mark 12:27), and asking them to pray for us is like asking a fellow believer on earth (James 5:16).',
  es: 'Horn defiende la intercesión de los santos frente a las objeciones protestantes. El argumento católico habitual: los que murieron en Cristo están vivos (Marcos 12:27), y pedirles que oren por nosotros es como pedírselo a otro creyente en la tierra (Santiago 5:16).' });
X('sola-scriptura', { read: [['case-catholicism', 1, 'The Catholic case against sola scriptura', 'El argumento católico contra la sola Scriptura']] });
X('religion-private', { read: [['saints-never-said', null, 'Pious quotes that saints never said, e.g. "preach the Gospel, and if necessary use words"', 'Citas piadosas que los santos nunca dijeron, p. ej. «predica el Evangelio y, si hace falta, usa palabras»']] });

/* ---------- NeedGod.net ---------- */
V('good-person-heaven', { by: 'needgod', loc: { en: 'needgod.net, home page', es: 'needgod.net, página principal' }, exact: false,
  ctx: { en: 'A blunt evangelism method (as in Ray Comfort\'s "Are you a good person?"). Use it gently and only with someone open to it.', es: 'Un método de evangelización directo (como el «¿Eres buena persona?» de Ray Comfort). Úsalo con delicadeza y solo con quien esté abierto.' },
  en: 'NeedGod asks a few quick questions: have you ever lied, stolen, used bad language, or been selfish or proud? God judges us against perfection, not against other people. Doing good later does not cancel a fine already owed, like a speeding ticket. Jesus took the punishment in our place, and salvation is by grace, not earned.',
  es: 'NeedGod hace unas preguntas rápidas: ¿has mentido alguna vez, has robado, has dicho palabrotas, has sido egoísta u orgulloso? Dios nos juzga comparándonos con la perfección, no con los demás. Portarse bien después no anula una multa ya debida, como una de exceso de velocidad. Jesús cargó con el castigo en nuestro lugar, y la salvación es por gracia, no se gana.' });
X('grace-unfair', { see: ['good-person-heaven'] });

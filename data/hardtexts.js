/* Hard texts: passages that keep coming up in conversations, cited exactly and read first as their own tradition reads them.
 * Every locator and quotation below was checked against the source text (2026-11-06):
 *   Qur'an: Sahih International (EN) and Julio Cortés (ES), as published (quran-api editions; same numbering as quran.com).
 *   Hadith: English of the USC-MSA / sunnah.com translation, same numbering as sunnah.com (Muslim: Abdul Baqi numbers).
 *     Spanish of a hadith is our own translation of that English (tr.es says so).
 *   Bible: summarised, not quoted at length; links out to BibleGateway.
 * Fields: topic, trad, ref {en, es}, url, tr {en, es} (translation quoted), grade {en, es} (hadith grading, when given),
 *   weak: true (hadith graded weak: shown with a warning), en/es: { title, sum, text?, read[], ask[], care? }, qs: question ids, see: hard-text ids.
 * read = how the tradition itself reads the passage (its own voices). ask = questions for the conversation, never accusations.
 * care = how not to use it. */
QA.hardTopics = [
  { id: 'women', en: 'Women and marriage', es: 'Mujeres y matrimonio' },
  { id: 'aisha', en: 'Aisha', es: 'Aisha' },
  { id: 'example', en: 'The Prophet as model', es: 'El Profeta como modelo' },
  { id: 'bible', en: 'Hard texts in the Bible', es: 'Textos difíciles de la Biblia' },
];
QA.hard = [];
function HT(o) { QA.hard.push(o); }

var SI = { en: 'Sahih International', es: 'Julio Cortés' };
var HAD = { en: 'USC-MSA, as on sunnah.com', es: 'propia, a partir de la versión inglesa de sunnah.com' };

/* ---------- Women and marriage ---------- */
HT({ id: 'quran-4-34', topic: 'women', trad: 'islam', ref: { en: "Qur'an 4:34", es: 'Corán 4:34' }, url: 'https://quran.com/4/34', tr: SI,
  qs: ['islam-liberated-women', 'misogyny'], see: ['muslim-1218', 'abudawud-2146', 'muslim-2328'],
  en: {
    title: 'When a wife is feared to rebel',
    sum: 'Men are put in charge of women. If a husband fears a wife\'s rebellion, the verse gives three steps: advise her, leave her alone in bed, strike her.',
    text: 'But those [wives] from whom you fear arrogance - [first] advise them; [then if they persist], forsake them in bed; and [finally], strike them. But if they obey you [once more], seek no means against them.',
    read: [
      'Classical commentators read the three steps in order, with striking as a last resort, and limit it: it must not wound or leave a mark. They take that limit from the Farewell Sermon ("but not severely", Sahih Muslim 1218). Al-Tabari reports Ibn Abbas saying it means with a toothstick (siwak) or something like it.',
      'Many Muslims today read the verse as restricting a practice that already existed, not commanding it. A minority translate the verb *daraba* differently: Laleh Bakhtiar (*The Sublime Quran*, 2007) renders it "go away from them".',
      'Translations show the range: Julio Cortés has "pegadles"; Muhammad Isa García, "pongan un límite físico".',
      'Muslims often add that the Prophet himself never struck a woman (Sahih Muslim 2328).',
    ],
    ask: [
      'What do you think *daraba* means here? Why do you think translators render it so differently?',
      'If the Qur\'an is God\'s final word for every age, how do you tell which commands were for seventh-century Arabia and which are for today?',
      'Paul tells husbands to love their wives "as Christ loved the church and gave himself up for her" (Ephesians 5:25). How do you see the two pictures of a husband?',
    ],
    care: 'Ask what it means to them before saying what it means. Many Muslim friends are as uneasy with this verse as you are.',
  },
  es: {
    title: 'Cuando se teme la rebeldía de la esposa',
    sum: 'Los hombres tienen autoridad sobre las mujeres. Si el marido teme la rebeldía de su esposa, el versículo da tres pasos: amonestarla, dejarla sola en el lecho, pegarle.',
    text: '¡Amonestad a aquéllas de quienes temáis que se rebelen, dejadlas solas en el lecho, pegadles! Si os obedecen, no os metáis más con ellas.',
    read: [
      'Los comentaristas clásicos leen los tres pasos en orden, con el golpe como último recurso, y lo limitan: no debe herir ni dejar marca. Toman ese límite del sermón de despedida («pero no con severidad», Sahih Muslim 1218). Al-Tabari recoge que, según Ibn Abbas, se refiere a hacerlo con un palito para los dientes (siwak) o algo parecido.',
      'Muchos musulmanes hoy leen el versículo como una restricción de una práctica que ya existía, no como un mandato. Una minoría traduce el verbo *daraba* de otro modo: Laleh Bakhtiar (*The Sublime Quran*, 2007) lo vierte como «alejaos de ellas».',
      'Las traducciones muestran el abanico: Julio Cortés pone «pegadles»; Muhammad Isa García, «pongan un límite físico».',
      'Los musulmanes suelen añadir que el propio Profeta nunca pegó a una mujer (Sahih Muslim 2328).',
    ],
    ask: [
      '¿Qué crees que significa aquí *daraba*? ¿Por qué crees que los traductores lo vierten de formas tan distintas?',
      'Si el Corán es la palabra definitiva de Dios para todas las épocas, ¿cómo distingues qué mandatos eran para la Arabia del siglo VII y cuáles son para hoy?',
      'Pablo pide a los maridos que amen a sus mujeres «así como Cristo amó a la iglesia, y se entregó a sí mismo por ella» (Efesios 5:25). ¿Cómo ves esas dos imágenes del marido?',
    ],
    care: 'Pregunta qué significa para tu amigo antes de decirle qué significa. Muchos musulmanes están tan incómodos con este versículo como tú.',
  } });

HT({ id: 'muslim-1218', topic: 'women', trad: 'islam', ref: { en: 'Sahih Muslim 1218', es: 'Sahih Muslim 1218' }, url: 'https://sunnah.com/muslim:1218a', tr: HAD,
  qs: ['islam-liberated-women'], see: ['quran-4-34'],
  en: {
    title: 'The Farewell Sermon on wives',
    sum: 'In his sermon at the Farewell Pilgrimage (reported by Jabir), the Prophet tells men to fear God concerning women, names rights on both sides, and allows chastisement "but not severely".',
    text: 'You too have right over them, and that they should not allow anyone to sit on your bed whom you do not like. But if they do that, you can chastise them but not severely. Their rights upon you are that you should provide them with food and clothing in a fitting manner.',
    read: [
      'Muslims cite this sermon as the Prophet\'s own limit on Qur\'an 4:34: the same passage opens with "Fear Allah concerning women!" and sets out the wife\'s rights to food and clothing.',
      'Jurists drew from "not severely" (Arabic *ghayr mubarrih*) the rule that any striking must not wound, break bones or leave marks.',
    ],
    ask: [
      'Who decides where "not severely" ends? What happens when a husband decides it for himself?',
      'What does it say about a wife\'s place if her husband may chastise her and she may not chastise him?',
    ],
  },
  es: {
    title: 'El sermón de despedida sobre las esposas',
    sum: 'En su sermón de la peregrinación de despedida (narrado por Yabir), el Profeta pide a los hombres que teman a Dios en lo que toca a las mujeres, enumera derechos de ambas partes y permite el castigo «pero no con severidad».',
    text: 'También vosotros tenéis derecho sobre ellas: que no dejen sentarse en vuestro lecho a nadie que no os guste. Pero si lo hacen, podéis castigarlas, aunque no con severidad. Su derecho sobre vosotros es que les deis comida y ropa como es debido.',
    read: [
      'Los musulmanes citan este sermón como el límite que el propio Profeta puso a Corán 4:34: el mismo pasaje empieza con «¡Temed a Alá en lo que toca a las mujeres!» y enumera el derecho de la esposa a comida y ropa.',
      'De «no con severidad» (en árabe, *ghayr mubarrih*) los juristas sacaron la regla de que el golpe no puede herir, romper huesos ni dejar marca.',
    ],
    ask: [
      '¿Quién decide dónde termina «no con severidad»? ¿Qué pasa cuando lo decide el propio marido?',
      '¿Qué dice del lugar de la esposa que el marido pueda castigarla y ella a él no?',
    ],
  } });

HT({ id: 'bukhari-5204', topic: 'women', trad: 'islam', ref: { en: 'Sahih al-Bukhari 5204', es: 'Sahih al-Bujari 5204' }, url: 'https://sunnah.com/bukhari:5204', tr: HAD,
  qs: ['islam-liberated-women'], see: ['quran-4-34', 'abudawud-2146'],
  en: {
    title: '"As he flogs a slave"',
    sum: 'The Prophet rebukes a man who would beat his wife like a slave and then sleep with her the same day.',
    text: 'None of you should flog his wife as he flogs a slave and then have sexual intercourse with her in the last part of the day.',
    read: [
      'Muslims read it as a rebuke of harshness: a wife is a companion, not a slave.',
      'Critics answer that it forbids flogging a wife *like a slave*, which assumes both practices were known.',
    ],
    ask: [
      'Do you read this as forbidding beating a wife, or only beating her like a slave?',
    ],
  },
  es: {
    title: '«Como se azota a un esclavo»',
    sum: 'El Profeta reprende al hombre que pegara a su mujer como a un esclavo y luego se acostara con ella ese mismo día.',
    text: 'Que ninguno de vosotros azote a su mujer como se azota a un esclavo, para luego tener relaciones con ella al final del día.',
    read: [
      'Los musulmanes lo leen como un reproche a la dureza: la esposa es una compañera, no una esclava.',
      'Los críticos responden que prohíbe azotar a la esposa *como a un esclavo*, lo cual da por conocidas ambas prácticas.',
    ],
    ask: [
      '¿Lo lees como una prohibición de pegar a la esposa, o solo de pegarle como a un esclavo?',
    ],
  } });

HT({ id: 'abudawud-2146', topic: 'women', trad: 'islam', ref: { en: 'Sunan Abi Dawud 2146', es: 'Sunan Abi Dawud 2146' }, url: 'https://sunnah.com/abudawud:2146', tr: HAD,
  grade: { en: 'Graded sahih (sound) by al-Albani, Shu\'ayb al-Arna\'ut and others', es: 'Calificado como sahih (auténtico) por al-Albani, Shu\'ayb al-Arna\'ut y otros' },
  qs: ['islam-liberated-women'], see: ['quran-4-34', 'bukhari-5204'],
  en: {
    title: '"They are not the best among you"',
    sum: 'The Prophet forbids beating women; Umar says wives have grown bold, and permission is given; many women then complain, and the Prophet says the men who beat them are not the best among them.',
    text: 'Do not beat Allah\'s handmaidens, but when Umar came to the Messenger of Allah (ﷺ) and said: Women have become emboldened towards their husbands, he (the Prophet) gave permission to beat them. Then many women came round the family of the Messenger of Allah (ﷺ) complaining against their husbands. So the Messenger of Allah (ﷺ) said: Many women have gone round Muhammad\'s family complaining against their husbands. They are not the best among you.',
    read: [
      'Muslim scholars cite it to show the permission was reluctant, and that the Prophet disapproved of men who used it.',
    ],
    ask: [
      'If the best men do not beat their wives, why do you think it was permitted at all?',
    ],
  },
  es: {
    title: '«No son los mejores de vosotros»',
    sum: 'El Profeta prohíbe pegar a las mujeres; Umar le dice que las esposas se han vuelto atrevidas y se da permiso; muchas mujeres van a quejarse, y el Profeta dice que los hombres que les pegan no son los mejores de ellos.',
    text: 'No peguéis a las siervas de Alá. Pero cuando Umar vino al Mensajero de Alá (ﷺ) y le dijo: “Las mujeres se han vuelto atrevidas con sus maridos”, él (el Profeta) dio permiso para pegarles. Entonces muchas mujeres acudieron a la familia del Mensajero de Alá (ﷺ) a quejarse de sus maridos. Y el Mensajero de Alá (ﷺ) dijo: “Muchas mujeres han acudido a la familia de Muhammad a quejarse de sus maridos. Esos no son los mejores de vosotros”.',
    read: [
      'Los eruditos musulmanes lo citan para mostrar que el permiso se dio a regañadientes y que el Profeta desaprobaba a los hombres que lo usaban.',
    ],
    ask: [
      'Si los mejores hombres no pegan a sus mujeres, ¿por qué crees que se permitió?',
    ],
  } });

HT({ id: 'abudawud-2147', topic: 'women', trad: 'islam', weak: true, ref: { en: 'Sunan Abi Dawud 2147', es: 'Sunan Abi Dawud 2147' }, url: 'https://sunnah.com/abudawud:2147', tr: HAD,
  grade: { en: 'Graded da\'if (weak) by al-Albani and Shu\'ayb al-Arna\'ut; Zubair Ali Zai calls its chain hasan', es: 'Calificado como da\'if (débil) por al-Albani y Shu\'ayb al-Arna\'ut; Zubair Ali Zai considera hasan su cadena' },
  qs: [], see: ['abudawud-2146'],
  en: {
    title: 'A weak report, often quoted',
    sum: 'Attributed to Umar: the Prophet said a man will not be asked why he beat his wife.',
    text: 'A man will not be asked as to why he beat his wife.',
    read: [
      'Most hadith scholars grade it weak. It carries little weight in Islamic law, and Muslims rightly object when it is quoted as if it did.',
    ],
    ask: [],
    care: 'Do not use this one against a Muslim. Quoting a weak report as if it were authoritative is exactly what we object to when others do it with the Bible.',
  },
  es: {
    title: 'Un relato débil que se cita mucho',
    sum: 'Atribuido a Umar: el Profeta dijo que a un hombre no se le preguntará por qué pegó a su mujer.',
    text: 'A un hombre no se le preguntará por qué pegó a su mujer.',
    read: [
      'La mayoría de los especialistas en hadices lo califica de débil. Tiene poco peso en la ley islámica, y los musulmanes protestan con razón cuando se cita como si lo tuviera.',
    ],
    ask: [],
    care: 'No lo uses contra un musulmán. Citar un relato débil como si tuviera autoridad es justo lo que reprochamos cuando otros lo hacen con la Biblia.',
  } });

HT({ id: 'bukhari-5825', topic: 'women', trad: 'islam', ref: { en: 'Sahih al-Bukhari 5825', es: 'Sahih al-Bujari 5825' }, url: 'https://sunnah.com/bukhari:5825', tr: HAD,
  qs: ['islam-liberated-women'], see: ['quran-4-34', 'muslim-2328'],
  en: {
    title: '"Her skin is greener than her clothes"',
    sum: 'A woman married to Abdur-Rahman ibn az-Zubair shows Aisha a bruise from a beating. Aisha tells the Prophet. The husband arrives, the dispute turns to the divorce, and the Prophet rules on that and on the paternity of the man\'s sons.',
    text: 'I have not seen any woman suffering as much as the believing women. Look! Her skin is greener than her clothes!',
    read: [
      'The report is filed in the book on dress; jurists use it for the rules on divorce and remarriage (she cannot return to her first husband, Rifa\'a, unless the second marriage has been consummated).',
      'Muslims point out that it is Aisha, the Prophet\'s wife, who protests on the woman\'s behalf.',
    ],
    ask: [
      'In this account the Prophet rules on the divorce and on the sons, but no word of his about the bruise is recorded. How do you read that silence?',
    ],
    care: 'Say "is not recorded", not "he did not care". An argument from silence is weak, and your friend will notice.',
  },
  es: {
    title: '«Su piel está más verde que su ropa»',
    sum: 'Una mujer casada con Abderramán ibn az-Zubair enseña a Aisha un moratón por una paliza. Aisha se lo cuenta al Profeta. Llega el marido, la disputa pasa al divorcio, y el Profeta resuelve sobre eso y sobre la paternidad de los hijos del hombre.',
    text: 'No he visto a ninguna mujer sufrir tanto como las mujeres creyentes. ¡Mira! ¡Su piel está más verde que su ropa!',
    read: [
      'El relato está en el libro sobre la vestimenta; los juristas lo usan para las normas de divorcio y nuevo matrimonio (no puede volver con su primer marido, Rifa\'a, si el segundo matrimonio no se ha consumado).',
      'Los musulmanes señalan que es Aisha, la esposa del Profeta, quien protesta en favor de la mujer.',
    ],
    ask: [
      'En este relato el Profeta resuelve sobre el divorcio y sobre los hijos, pero no se recoge ninguna palabra suya sobre el moratón. ¿Cómo lees ese silencio?',
    ],
    care: 'Di «no se recoge», no «no le importó». Un argumento basado en el silencio es débil, y tu amigo lo notará.',
  } });

HT({ id: 'muslim-2328', topic: 'women', trad: 'islam', ref: { en: 'Sahih Muslim 2328', es: 'Sahih Muslim 2328' }, url: 'https://sunnah.com/muslim:2328a', tr: HAD,
  qs: ['islam-liberated-women'], see: ['quran-4-34'],
  en: {
    title: 'He never struck a woman',
    sum: 'Aisha reports that the Prophet never struck anyone with his hand, neither a woman nor a servant, except in battle.',
    text: 'Allah\'s Messenger (ﷺ) never beat anyone with his hand, neither a woman nor a servant, but only, in the case when he had been fighting in the cause of Allah.',
    read: [
      'For Muslims this is the Prophet\'s own example, and it weighs heavily against harsh readings of Qur\'an 4:34.',
    ],
    ask: [
      'If the Prophet never struck a woman, what do you make of the verse that permits it?',
    ],
    care: 'This one is on your friend\'s side. Quote it gladly: fairness earns you the right to ask the harder questions.',
  },
  es: {
    title: 'Nunca pegó a una mujer',
    sum: 'Aisha cuenta que el Profeta nunca pegó a nadie con su mano, ni a una mujer ni a un sirviente, salvo en combate.',
    text: 'El Mensajero de Alá (ﷺ) nunca pegó a nadie con su mano, ni a una mujer ni a un sirviente, salvo cuando combatía por la causa de Alá.',
    read: [
      'Para los musulmanes es el ejemplo del propio Profeta, y pesa mucho contra las lecturas duras de Corán 4:34.',
    ],
    ask: [
      'Si el Profeta nunca pegó a una mujer, ¿cómo entiendes el versículo que lo permite?',
    ],
    care: 'Este texto está del lado de tu amigo. Cítalo con gusto: ser justo te da derecho a hacer las preguntas difíciles.',
  } });

HT({ id: 'quran-2-282', topic: 'women', trad: 'islam', ref: { en: "Qur'an 2:282", es: 'Corán 2:282' }, url: 'https://quran.com/2/282', tr: SI,
  qs: ['islam-liberated-women'], see: ['bukhari-304'],
  en: {
    title: 'Two women witnesses',
    sum: 'For a written debt, bring two men as witnesses; if there are not two men, one man and two women, so that if one woman errs the other can remind her.',
    text: 'And if there are not two men [available], then a man and two women from those whom you accept as witnesses - so that if one of the women errs, then the other can remind her.',
    read: [
      'Many Muslim scholars limit the rule to financial contracts, where women of the time had less experience. In other matters, such as those only women would witness, classical law accepted women\'s testimony on its own.',
    ],
    ask: [
      'Do you see the rule as tied to that society, or as true of women in every age? What would decide it?',
    ],
  },
  es: {
    title: 'Dos mujeres como testigos',
    sum: 'Para una deuda por escrito, llamad como testigos a dos hombres; si no los hay, a un hombre y dos mujeres, de modo que si una se equivoca, la otra se lo recuerde.',
    text: '…elegid a un hombre y a dos mujeres de entre quienes os plazcan como testigos, de tal modo que si una yerra, la otra subsane su error.',
    read: [
      'Muchos eruditos musulmanes limitan la norma a los contratos económicos, en los que las mujeres de la época tenían menos experiencia. En otros asuntos, como los que solo presenciaban mujeres, el derecho clásico aceptaba el testimonio de mujeres solas.',
    ],
    ask: [
      '¿Ves la norma ligada a aquella sociedad, o válida para las mujeres de cualquier época? ¿Qué lo decidiría?',
    ],
  } });

HT({ id: 'bukhari-304', topic: 'women', trad: 'islam', ref: { en: 'Sahih al-Bukhari 304', es: 'Sahih al-Bujari 304' }, url: 'https://sunnah.com/bukhari:304', tr: HAD,
  qs: ['islam-liberated-women'], see: ['quran-2-282'],
  en: {
    title: '"Deficient in intelligence and religion"',
    sum: 'On a feast day the Prophet urges women to give alms, says he saw that most of the people of Hell were women, and calls them deficient in intelligence and religion. Asked why, he points to the rule of two women witnesses and to not praying or fasting during menstruation.',
    text: 'I have not seen anyone more deficient in intelligence and religion than you. […] ‘Is not the evidence of two women equal to the witness of one man?’ They replied in the affirmative. He said, ‘This is the deficiency in her intelligence.’',
    read: [
      'Muslim scholars explain the "deficiency" as legal and ritual, not as lesser worth before God: the testimony rule, and the exemption from prayer and fasting during menstruation, which carries no sin.',
      'Many note that the women answer back and question the Prophet in the same report.',
    ],
    ask: [
      'Here the rule of two witnesses is the reason given for the deficiency. Does that fit the reading that the rule was only about experience in trade?',
    ],
  },
  es: {
    title: '«Deficientes en inteligencia y religión»',
    sum: 'En un día de fiesta el Profeta anima a las mujeres a dar limosna, dice que vio que la mayoría de los habitantes del Infierno eran mujeres, y las llama deficientes en inteligencia y religión. Cuando le preguntan por qué, señala la norma de las dos testigos y que no rezan ni ayunan durante la menstruación.',
    text: 'No he visto a nadie más deficiente en inteligencia y religión que vosotras. […] “¿No equivale el testimonio de dos mujeres al de un hombre?”. Ellas respondieron que sí. Él dijo: “Esa es la deficiencia de su inteligencia”.',
    read: [
      'Los eruditos musulmanes explican la «deficiencia» como algo legal y ritual, no como menor valor ante Dios: la norma del testimonio y la dispensa de rezar y ayunar durante la menstruación, que no es pecado.',
      'Muchos señalan que en el mismo relato las mujeres replican y le hacen preguntas al Profeta.',
    ],
    ask: [
      'Aquí la norma de las dos testigos es la razón que se da de la deficiencia. ¿Encaja eso con la lectura de que la norma solo tenía que ver con la experiencia en el comercio?',
    ],
  } });

HT({ id: 'quran-4-24', topic: 'women', trad: 'islam', ref: { en: "Qur'an 4:24", es: 'Corán 4:24' }, url: 'https://quran.com/4/24', tr: SI,
  qs: ['islam-liberated-women'], see: ['muslim-1456'],
  en: {
    title: '"Except those your right hands possess"',
    sum: 'Married women are forbidden to a man, except those his right hand possesses: in classical law, women taken captive in war.',
    text: 'And [also prohibited to you are all] married women except those your right hands possess.',
    read: [
      'Classical jurists allowed a man sexual relations with a captive woman after a waiting period (*istibra*), on the basis of this verse and the reports of its occasion (Sahih Muslim 1456).',
      'Many Muslims today hold that slavery was meant to fade out, that the Qur\'an encouraged freeing slaves, and that concubinage has no place now.',
    ],
    ask: [
      'If concubinage was right then, what makes it wrong now? Did God\'s standard change, or our reading of it?',
    ],
    care: 'Christians have their own history here (see the Bible and slavery). Ask as someone who has had to face the same kind of question.',
  },
  es: {
    title: '«A menos que sean esclavas vuestras»',
    sum: 'Las mujeres casadas le están prohibidas a un hombre, salvo las que posee «su diestra»: en el derecho clásico, las mujeres capturadas en la guerra.',
    text: 'Y las mujeres casadas, a menos que sean esclavas vuestras.',
    read: [
      'Los juristas clásicos permitían al hombre relaciones con una cautiva tras un periodo de espera (*istibra*), a partir de este versículo y de los relatos sobre su ocasión (Sahih Muslim 1456).',
      'Muchos musulmanes hoy sostienen que la esclavitud estaba destinada a desaparecer, que el Corán animaba a liberar esclavos y que el concubinato no tiene lugar hoy.',
    ],
    ask: [
      'Si el concubinato estaba bien entonces, ¿qué lo hace estar mal ahora? ¿Cambió la norma de Dios o nuestra lectura de ella?',
    ],
    care: 'Los cristianos tenemos nuestra propia historia aquí (mira la pregunta sobre la Biblia y la esclavitud). Pregunta como alguien que ha tenido que afrontar el mismo tipo de pregunta.',
  } });

HT({ id: 'muslim-1456', topic: 'women', trad: 'islam', ref: { en: 'Sahih Muslim 1456', es: 'Sahih Muslim 1456' }, url: 'https://sunnah.com/muslim:1456a', tr: HAD,
  qs: [], see: ['quran-4-24'],
  en: {
    title: 'The captives of Awtas',
    sum: 'After the battle of Hunayn, the Companions hold back from captive women whose husbands were still alive. Qur\'an 4:24 is then revealed, and they are made lawful once their waiting period ends.',
    text: 'The Companions of Allah\'s Messenger […] seemed to refrain from having intercourse with captive women because of their husbands being polytheists. Then Allah, Most High, sent down regarding that: ‘And women already married, except those whom your right hands possess (iv. 24)’ (i. e. they were lawful for them when their \'Idda period came to an end).',
    read: [
      'This report is the main source for the occasion of Qur\'an 4:24, and the basis of the classical rules on captives.',
    ],
    ask: [
      'What do you think the women of Awtas would have said about this verse?',
    ],
  },
  es: {
    title: 'Las cautivas de Autas',
    sum: 'Tras la batalla de Hunayn, los Compañeros se abstienen de las cautivas cuyos maridos seguían vivos. Entonces se revela Corán 4:24, y les quedan permitidas en cuanto termina su periodo de espera.',
    text: 'Los Compañeros del Mensajero de Alá […] parecían abstenerse de tener relaciones con las cautivas porque sus maridos eran politeístas. Entonces Alá, el Altísimo, reveló sobre ello: “Y las mujeres ya casadas, salvo las que posee vuestra diestra” (4:24) (es decir, les quedaban permitidas cuando terminaba su periodo de espera).',
    read: [
      'Este relato es la fuente principal sobre la ocasión de Corán 4:24 y la base de las normas clásicas sobre las cautivas.',
    ],
    ask: [
      '¿Qué crees que habrían dicho las mujeres de Autas sobre este versículo?',
    ],
  } });

/* ---------- Aisha ---------- */
HT({ id: 'bukhari-5133', topic: 'aisha', trad: 'islam', ref: { en: 'Sahih al-Bukhari 5133 · Sahih Muslim 1422', es: 'Sahih al-Bujari 5133 · Sahih Muslim 1422' }, url: 'https://sunnah.com/bukhari:5133', tr: HAD,
  qs: ['muhammad-best-example'], see: ['quran-65-4', 'quran-33-21'],
  en: {
    title: 'Aisha\'s age at marriage',
    sum: 'Aisha reports that the Prophet married her at six and consummated the marriage at nine. One version in Sahih Muslim (1422) says seven, and adds that her dolls were with her.',
    text: 'The Prophet (ﷺ) married her when she was six years old and he consummated his marriage when she was nine years old, and then she remained with him for nine years (i.e., till his death).',
    read: [
      'Classical scholars accepted these reports without difficulty. Marriage soon after puberty was common in many ancient societies.',
      'Some modern Muslim writers argue Aisha was older, in her teens, using other reports (for example about her sister Asma\'s age). Most hadith scholars keep the canonical reports.',
    ],
    ask: [
      'We should not judge the seventh century only by Madrid in 2026. But if the Prophet is the model for every age (Qur\'an 33:21), is this part of the model too? Who decides which parts are?',
    ],
    care: 'Never call the Prophet names. It ends the conversation and wounds a friend. The question about the "model for every age" is the one worth asking.',
  },
  es: {
    title: 'La edad de Aisha al casarse',
    sum: 'Aisha cuenta que el Profeta se casó con ella a los seis años y consumó el matrimonio a los nueve. Una versión de Sahih Muslim (1422) dice siete, y añade que llevaba consigo sus muñecas.',
    text: 'El Profeta (ﷺ) se casó con ella cuando tenía seis años y consumó el matrimonio cuando tenía nueve, y ella permaneció con él nueve años (es decir, hasta su muerte).',
    read: [
      'Los eruditos clásicos aceptaron estos relatos sin dificultad. Casarse poco después de la pubertad era habitual en muchas sociedades antiguas.',
      'Algunos autores musulmanes modernos sostienen que Aisha era mayor, adolescente, a partir de otros relatos (por ejemplo, sobre la edad de su hermana Asma). La mayoría de los especialistas en hadices mantienen los relatos canónicos.',
    ],
    ask: [
      'No deberíamos juzgar el siglo VII solo con los criterios de Madrid en 2026. Pero si el Profeta es el modelo para todas las épocas (Corán 33:21), ¿esto forma parte del modelo? ¿Quién decide qué partes lo son?',
    ],
    care: 'Nunca insultes al Profeta. Cierra la conversación y hiere a un amigo. La pregunta que merece la pena es la del «modelo para todas las épocas».',
  } });

HT({ id: 'quran-65-4', topic: 'aisha', trad: 'islam', ref: { en: "Qur'an 65:4", es: 'Corán 65:4' }, url: 'https://quran.com/65/4', tr: SI,
  qs: ['muhammad-best-example'], see: ['bukhari-5133'],
  en: {
    title: 'The waiting period of "those who have not menstruated"',
    sum: 'After divorce, women past menstruation wait three months before remarrying, "and [also for] those who have not menstruated"; pregnant women wait until they give birth.',
    text: 'And those who no longer expect menstruation among your women - if you doubt, then their period is three months, and [also for] those who have not menstruated.',
    read: [
      'Classical commentators such as Ibn Kathir took "those who have not menstruated" to include girls who had not yet reached menstruation, which presupposes their marriage. Others apply it to adult women who do not menstruate.',
      'Translations differ: Julio Cortés renders it "las impúberes" (girls before puberty); Muhammad Isa García, "aquellas que no menstrúan".',
    ],
    ask: [
      'Why do you think one translation says "girls before puberty" and another "women who do not menstruate"? Which did the early commentators hold?',
    ],
  },
  es: {
    title: 'El periodo de espera de «las que no han menstruado»',
    sum: 'Tras el divorcio, las mujeres que ya no menstrúan esperan tres meses antes de volver a casarse, «lo mismo para las impúberes»; las embarazadas esperan hasta dar a luz.',
    text: 'Para aquéllas de vuestras mujeres que ya no esperan tener la menstruación, si tenéis dudas, su período de espera será de tres meses; lo mismo para las impúberes.',
    read: [
      'Comentaristas clásicos como Ibn Kathir entendieron que «las que no han menstruado» incluye a niñas que aún no habían tenido la menstruación, lo que da por supuesto su matrimonio. Otros lo aplican a mujeres adultas que no menstrúan.',
      'Las traducciones difieren: Julio Cortés pone «las impúberes»; Muhammad Isa García, «aquellas que no menstrúan».',
    ],
    ask: [
      '¿Por qué crees que una traducción dice «las impúberes» y otra «las que no menstrúan»? ¿Qué sostenían los primeros comentaristas?',
    ],
  } });

/* ---------- The Prophet as model ---------- */
HT({ id: 'quran-33-21', topic: 'example', trad: 'islam', ref: { en: "Qur'an 33:21", es: 'Corán 33:21' }, url: 'https://quran.com/33/21', tr: SI,
  qs: ['muhammad-best-example'], see: ['bukhari-229', 'bukhari-5133'],
  en: {
    title: 'An excellent pattern',
    sum: 'The Messenger of God is an excellent pattern for anyone who hopes in God and the Last Day.',
    text: 'There has certainly been for you in the Messenger of Allah an excellent pattern for anyone whose hope is in Allah and the Last Day and [who] remembers Allah often.',
    read: [
      'This verse grounds the authority of the Sunnah: the Prophet\'s words, deeds and approvals, as the hadith record them, are guidance alongside the Qur\'an.',
      'Muslims distinguish what he did as Prophet, to be followed, from what he did as a man of his time or by a privilege given only to him.',
    ],
    ask: [
      'How do you tell which of the Prophet\'s actions are a model for you and which belonged to him or his time?',
    ],
  },
  es: {
    title: 'Un bello modelo',
    sum: 'El Enviado de Dios es un bello modelo para quien espera en Dios y en el último Día.',
    text: 'En el Enviado de Alá tenéis, ciertamente, un bello modelo para quien cuenta con Alá y con el último Día y que recuerda mucho a Alá.',
    read: [
      'Este versículo fundamenta la autoridad de la Sunna: las palabras, los actos y las aprobaciones del Profeta, tal como los recogen los hadices, son guía junto al Corán.',
      'Los musulmanes distinguen lo que hizo como Profeta, que hay que seguir, de lo que hizo como hombre de su tiempo o por un privilegio solo suyo.',
    ],
    ask: [
      '¿Cómo distingues qué actos del Profeta son un modelo para ti y cuáles eran propios de él o de su época?',
    ],
  } });

HT({ id: 'bukhari-229', topic: 'example', trad: 'islam', ref: { en: 'Sahih al-Bukhari 229-232 · Sahih Muslim 288-289', es: 'Sahih al-Bujari 229-232 · Sahih Muslim 288-289' }, url: 'https://sunnah.com/bukhari:229', tr: HAD,
  qs: ['muhammad-best-example'], see: ['quran-33-21'],
  en: {
    title: 'Washing the Prophet\'s clothes',
    sum: 'Aisha reports that she used to wash traces of semen from the Prophet\'s clothes, and that he went out to pray with the water spots still visible. In Sahih Muslim she also says she used to scrape it off when dry.',
    text: 'I used to wash the traces of Janaba (semen) from the clothes of the Prophet (ﷺ) and he used to go for prayers while traces of water were still on it (water spots were still visible).',
    read: [
      'For Muslims these reports show how carefully the Companions kept even the smallest details of the Prophet\'s life, because his whole life is guidance (Qur\'an 33:21).',
      'Jurists drew a real legal question from them: is semen ritually impure? The Shafi\'i and Hanbali schools hold that it is not (it was sometimes only scraped off); the Hanafi and Maliki schools hold that it is and must be removed.',
    ],
    ask: [
      'If even a detail like this became a source of law, how much of the Prophet\'s private life is meant as a pattern? Where would you draw the line, and on what grounds?',
    ],
    care: 'This is not material for jokes. For a Muslim it shows how faithfully the Sunnah was kept. Use it only to ask how far "the model" reaches.',
  },
  es: {
    title: 'Lavar la ropa del Profeta',
    sum: 'Aisha cuenta que lavaba los restos de semen de la ropa del Profeta y que él salía a rezar con las manchas de agua todavía visibles. En Sahih Muslim dice además que, cuando estaba seco, lo raspaba.',
    text: 'Yo lavaba los restos de yanaba (semen) de la ropa del Profeta (ﷺ), y él salía a rezar con las marcas del agua todavía en ella (aún se veían las manchas de agua).',
    read: [
      'Para los musulmanes, estos relatos muestran con cuánto cuidado guardaron los Compañeros hasta el último detalle de la vida del Profeta, porque toda su vida es guía (Corán 33:21).',
      'Los juristas sacaron de aquí una cuestión legal real: ¿el semen es ritualmente impuro? Las escuelas shafií y hanbalí sostienen que no (a veces solo se raspaba); las escuelas hanafí y malikí, que sí, y que hay que quitarlo.',
    ],
    ask: [
      'Si hasta un detalle así se convirtió en fuente de ley, ¿qué parte de la vida privada del Profeta es un modelo? ¿Dónde pondrías el límite, y con qué criterio?',
    ],
    care: 'Esto no es material para bromas. Para un musulmán muestra con cuánta fidelidad se guardó la Sunna. Úsalo solo para preguntar hasta dónde llega «el modelo».',
  } });

/* ---------- Hard texts in the Bible (fairness: we face ours too) ---------- */
HT({ id: 'deut-22-28', topic: 'bible', trad: 'christianity', ref: { en: 'Deuteronomy 22:28-29', es: 'Deuteronomio 22:28-29' }, url: 'https://www.biblegateway.com/passage/?search=Deuteronomy+22:28-29',
  qs: ['ot-moral-monster', 'bible-moral-arc'], see: [],
  en: {
    title: 'The man must marry the girl',
    sum: 'If a man lies with an unbetrothed virgin and they are found, he pays her father fifty shekels, must marry her, and may never divorce her.',
    read: [
      'Many scholars note that the verb here ("seizes", *tapas*) differs from the one for rape a few verses earlier ("overpowers", *chazaq*, 22:25), and read the case as seduction; others read it as rape. Read with Exodus 22:16-17, the father could refuse the marriage.',
      'In that world an unmarried woman who was no longer a virgin could be left without support. The law bound the man for life to her provision; it did not bind her to him.',
    ],
    ask: [
      'Is Israel\'s case law God\'s ideal for marriage, or a limit on what a hard world was already doing (Matthew 19:8)?',
    ],
  },
  es: {
    title: 'El hombre debe casarse con la joven',
    sum: 'Si un hombre se acuesta con una virgen no prometida y los descubren, paga cincuenta siclos al padre, debe casarse con ella y nunca podrá repudiarla.',
    read: [
      'Muchos estudiosos señalan que el verbo de aquí («toma», *tapas*) no es el que se usa para la violación unos versículos antes («fuerza», *jazaq*, 22:25), y leen el caso como seducción; otros lo leen como violación. Leído junto a Éxodo 22:16-17, el padre podía negarse al matrimonio.',
      'En aquel mundo, una mujer soltera que ya no era virgen podía quedar sin sustento. La ley obligaba al hombre de por vida a mantenerla; a ella no la obligaba a él.',
    ],
    ask: [
      '¿Es la ley de casos de Israel el ideal de Dios para el matrimonio, o un límite a lo que un mundo duro ya hacía (Mateo 19:8)?',
    ],
  } });

HT({ id: 'psalm-137-9', topic: 'bible', trad: 'christianity', ref: { en: 'Psalm 137:8-9', es: 'Salmo 137:8-9' }, url: 'https://www.biblegateway.com/passage/?search=Psalm+137',
  qs: ['ot-moral-monster'], see: [],
  en: {
    title: 'Happy is he who dashes your little ones',
    sum: 'An exile\'s song by the rivers of Babylon ends by blessing whoever pays Babylon back and dashes its infants against the rock.',
    read: [
      'Christians read it as a true record of what the exiles felt after Jerusalem\'s fall, brought honestly before God, not as a command. Scripture records much that it does not approve.',
      'The psalmist hands vengeance to God instead of taking it; Jesus later teaches love for enemies (Matthew 5:44).',
    ],
    ask: [
      'What would you want to say to God if your city had been destroyed? Is it better to say it to Him or to act on it?',
    ],
  },
  es: {
    title: 'Dichoso el que estrelle a tus niños',
    sum: 'Un canto de los desterrados junto a los ríos de Babilonia termina bendiciendo a quien devuelva a Babilonia el mal y estrelle a sus niños contra la peña.',
    read: [
      'Los cristianos lo leen como el registro sincero de lo que sintieron los desterrados tras la caída de Jerusalén, presentado ante Dios, no como un mandato. La Escritura recoge muchas cosas que no aprueba.',
      'El salmista deja la venganza en manos de Dios en lugar de tomarla; Jesús enseñará después a amar a los enemigos (Mateo 5:44).',
    ],
    ask: [
      '¿Qué querrías decirle a Dios si hubieran destruido tu ciudad? ¿Es mejor decírselo a Él o actuar por tu cuenta?',
    ],
  } });

HT({ id: 'num-31-17', topic: 'bible', trad: 'christianity', ref: { en: 'Numbers 31:17-18', es: 'Números 31:17-18' }, url: 'https://www.biblegateway.com/passage/?search=Numbers+31',
  qs: ['ot-moral-monster'], see: ['deut-22-28'],
  en: {
    title: 'The Midianite girls',
    sum: 'After the war with Midian, Moses orders the boys and the women who had lain with a man to be killed, and the girls who had not to be kept alive for the Israelites.',
    read: [
      'Christians read it within the account of Midian\'s plan to lead Israel into idolatry and ritual sex at Peor (Numbers 25; 31:16), as a one-time judgment, not a pattern for war.',
      'The law for marrying a captive (Deuteronomy 21:10-14) gave her a month to mourn and forbade selling her. Many Christians admit no reading makes this passage comfortable, and say so.',
    ],
    ask: [
      'If you believe God is good, how do you hold a passage like this? What would it take for a judgment to be just?',
    ],
    care: 'Do not explain it away fast. A skeptic will trust you more if you admit it is hard.',
  },
  es: {
    title: 'Las muchachas madianitas',
    sum: 'Tras la guerra contra Madián, Moisés ordena matar a los niños varones y a las mujeres que habían conocido varón, y dejar con vida para los israelitas a las muchachas que no.',
    read: [
      'Los cristianos lo leen dentro del relato del plan de Madián para arrastrar a Israel a la idolatría y al sexo ritual en Peor (Números 25; 31:16), como un juicio puntual, no como un modelo de guerra.',
      'La ley para casarse con una cautiva (Deuteronomio 21:10-14) le daba un mes de luto y prohibía venderla. Muchos cristianos reconocen que ninguna lectura vuelve cómodo este pasaje, y lo dicen.',
    ],
    ask: [
      'Si crees que Dios es bueno, ¿cómo sostienes un pasaje así? ¿Qué haría falta para que un juicio fuera justo?',
    ],
    care: 'No lo despaches rápido. Un escéptico confiará más en ti si reconoces que es difícil.',
  } });

HT({ id: 'exod-21-20', topic: 'bible', trad: 'christianity', ref: { en: 'Exodus 21:20-21, 26-27', es: 'Éxodo 21:20-21, 26-27' }, url: 'https://www.biblegateway.com/passage/?search=Exodus+21:20-27',
  qs: ['bible-slavery'], see: ['quran-4-24'],
  en: {
    title: 'A master who strikes a slave',
    sum: 'A master who strikes a slave so that he dies is to be punished; if the slave survives a day or two, he is not, "for the slave is his money". A slave who loses an eye or a tooth goes free.',
    read: [
      'Christians read these laws as limits on a slavery that already existed. Unlike the other ancient law codes we know, Israel\'s punished a master for his own slave\'s death and freed a slave for an injury. Foreign slaves could still be held for life (Leviticus 25:44-46), and that remains hard.',
      'The New Testament does not abolish slavery by decree, but puts master and slave as brothers under one Lord (Philemon 16; Galatians 3:28). Christians stood on both sides of the slavery debate, and the abolitionists argued from these texts.',
    ],
    ask: [
      'Is a law that limits an evil the same as a law that approves it?',
    ],
  },
  es: {
    title: 'El amo que golpea a un esclavo',
    sum: 'El amo que golpea a un esclavo y lo mata será castigado; si el esclavo sobrevive uno o dos días, no, «porque es de su propiedad». El esclavo que pierde un ojo o un diente queda libre.',
    read: [
      'Los cristianos leen estas leyes como límites a una esclavitud que ya existía. A diferencia de los otros códigos antiguos que conocemos, el de Israel castigaba al amo por la muerte de su propio esclavo y liberaba al esclavo por una lesión. Los esclavos extranjeros podían seguir siéndolo de por vida (Levítico 25:44-46), y eso sigue siendo difícil.',
      'El Nuevo Testamento no abole la esclavitud por decreto, pero pone a amo y esclavo como hermanos bajo un solo Señor (Filemón 16; Gálatas 3:28). Hubo cristianos en los dos lados del debate sobre la esclavitud, y los abolicionistas argumentaban desde estos textos.',
    ],
    ask: [
      '¿Una ley que limita un mal es lo mismo que una ley que lo aprueba?',
    ],
  } });

HT({ id: 'eph-5-22', topic: 'bible', trad: 'christianity', ref: { en: 'Ephesians 5:21-33', es: 'Efesios 5:21-33' }, url: 'https://www.biblegateway.com/passage/?search=Ephesians+5:21-33',
  qs: ['misogyny'], see: ['quran-4-34', 'tim-2-12'],
  en: {
    title: 'Wives, submit; husbands, love',
    sum: 'Paul tells believers to submit to one another; wives to their husbands as to the Lord; husbands to love their wives as Christ loved the church and gave himself up for her.',
    read: [
      'Christians read the passage as a whole: the husband\'s headship is defined by Christ\'s self-giving, not by power. It gives the husband no right to force or harm.',
      'Complementarians keep distinct roles in marriage; egalitarians read verse 21 (mutual submission) as the key to the whole passage.',
    ],
    ask: [
      'If a husband\'s model is a man who died for his bride, what room is left for using power over her?',
    ],
  },
  es: {
    title: 'Casadas, estad sujetas; maridos, amad',
    sum: 'Pablo pide a los creyentes que se sometan unos a otros; a las esposas, a sus maridos como al Señor; a los maridos, que amen a sus mujeres como Cristo amó a la iglesia y se entregó por ella.',
    read: [
      'Los cristianos leen el pasaje entero: la autoridad del marido se define por la entrega de Cristo, no por el poder. No le da al marido ningún derecho a forzar ni a dañar.',
      'Los complementaristas mantienen funciones distintas en el matrimonio; los igualitarios leen el versículo 21 (sumisión mutua) como la clave de todo el pasaje.',
    ],
    ask: [
      'Si el modelo del marido es un hombre que murió por su esposa, ¿qué lugar queda para usar el poder contra ella?',
    ],
  } });

HT({ id: 'tim-2-12', topic: 'bible', trad: 'christianity', ref: { en: '1 Timothy 2:11-15', es: '1 Timoteo 2:11-15' }, url: 'https://www.biblegateway.com/passage/?search=1+Timothy+2:11-15',
  qs: ['misogyny'], see: ['eph-5-22'],
  en: {
    title: 'I do not permit a woman to teach',
    sum: 'Paul tells Timothy that a woman should learn quietly, and that he does not permit a woman to teach or exercise authority over a man, appealing to Adam and Eve.',
    read: [
      'Christians disagree here. Complementarians apply it to the teaching office in the church; egalitarians read it as aimed at a specific problem in Ephesus.',
      'Both note that "let a woman learn" was itself unusual in that world, and that Paul names women as co-workers (Romans 16:1-7; Philippians 4:2-3).',
    ],
    ask: [
      'Does a limit on one role in the church say anything about a woman\'s worth? Where does the Bible speak about her worth (Genesis 1:27; Galatians 3:28)?',
    ],
  },
  es: {
    title: 'No permito a la mujer enseñar',
    sum: 'Pablo dice a Timoteo que la mujer aprenda en silencio y que no permite a la mujer enseñar ni ejercer autoridad sobre el hombre, y apela a Adán y Eva.',
    read: [
      'Aquí los cristianos discrepan. Los complementaristas lo aplican al oficio de enseñanza en la iglesia; los igualitarios lo leen como dirigido a un problema concreto de Éfeso.',
      'Unos y otros señalan que «la mujer aprenda» ya era algo poco habitual en aquel mundo, y que Pablo nombra a mujeres como colaboradoras (Romanos 16:1-7; Filipenses 4:2-3).',
    ],
    ask: [
      '¿Un límite a una función en la iglesia dice algo sobre el valor de la mujer? ¿Dónde habla la Biblia de su valor (Génesis 1:27; Gálatas 3:28)?',
    ],
  } });

HT({ id: '1sam-15-3', topic: 'bible', trad: 'christianity', ref: { en: '1 Samuel 15:3', es: '1 Samuel 15:3' }, url: 'https://www.biblegateway.com/passage/?search=1+Samuel+15',
  qs: ['ot-moral-monster'], see: ['num-31-17'],
  en: {
    title: 'Devote Amalek to destruction',
    sum: 'Through Samuel, God tells Saul to strike Amalek and devote it to destruction: men and women, children and infants, and their animals.',
    read: [
      'Christians read it as a judgment on Amalek for generations of attacks on Israel (Exodus 17; Deuteronomy 25:17-19), given once, not a pattern for Israel\'s wars, let alone the church\'s.',
      'Some scholars argue that such orders use the stock exaggeration of ancient war reports ("totally destroyed"), noting that Amalekites appear again later (1 Samuel 27; 30). Others reject that reading. The killing of children remains the hardest part, and honest readers say so.',
    ],
    ask: [
      'Does God have a right to end a life that we do not have? If so, does that make it easy for us to accept, or only possible?',
    ],
    care: 'Same rule as with Numbers 31: admit it is hard before saying anything else.',
  },
  es: {
    title: 'Consagra Amalec al exterminio',
    sum: 'Por medio de Samuel, Dios dice a Saúl que ataque a Amalec y lo destruya por completo: hombres y mujeres, niños y lactantes, y sus animales.',
    read: [
      'Los cristianos lo leen como un juicio sobre Amalec por generaciones de ataques a Israel (Éxodo 17; Deuteronomio 25:17-19), dado una sola vez, no como un modelo para las guerras de Israel, y menos para la iglesia.',
      'Algunos estudiosos sostienen que estas órdenes usan la exageración habitual de los relatos de guerra antiguos («destruyó por completo»), y señalan que los amalecitas vuelven a aparecer después (1 Samuel 27; 30). Otros rechazan esa lectura. La muerte de los niños sigue siendo lo más difícil, y los lectores honestos lo dicen.',
    ],
    ask: [
      '¿Tiene Dios un derecho sobre la vida que nosotros no tenemos? Si es así, ¿eso hace fácil aceptarlo o solo posible?',
    ],
    care: 'La misma regla que con Números 31: reconoce que es difícil antes de decir nada más.',
  } });

/* Resources beyond books: sites, video channels, tools, primary sources.
 * Every url was checked live on 2026-11-06 (bot-walled sites kept only at their root).
 * type: site | video | tool | source.  own: true = a tradition's own primary source (shown on its page).
 * lang = languages the resource is available in. topics = question group ids or tradition ids. level 1-3. */
QA.resources = [];
function RS(o) { QA.resources.push(o); }

/* Apologetics and teaching */
RS({ id: 'reasonable-faith', type: 'site', url: 'https://www.reasonablefaith.org', lang: ['en'], by: 'craig', topics: ['skeptic', 'bible'], level: 2,
  en: { title: 'Reasonable Faith', note: 'Articles, Q&A and debates by William Lane Craig.' }, es: { title: 'Reasonable Faith', note: 'Artículos, preguntas y debates de William Lane Craig.' } });
RS({ id: 'reasonable-faith-es', type: 'site', url: 'https://es.reasonablefaith.org', lang: ['es'], by: 'craig', topics: ['skeptic', 'bible'], level: 2,
  en: { title: 'Reasonable Faith in Spanish', note: 'Spanish translations of Craig\'s articles and Q&A.' }, es: { title: 'Reasonable Faith en español', note: 'Traducciones al castellano de artículos y preguntas de Craig.' } });
RS({ id: 'craig-videos', type: 'video', url: 'https://www.youtube.com/@drcraigvideos', lang: ['en'], by: 'craig', topics: ['skeptic'], level: 2,
  en: { title: 'drcraigvideos (YouTube)', note: 'Short animated arguments (kalam, moral, fine-tuning) and debates.' }, es: { title: 'drcraigvideos (YouTube)', note: 'Argumentos animados cortos (kalam, moral, ajuste fino) y debates.' } });
RS({ id: 'str', type: 'site', url: 'https://www.str.org', lang: ['en'], by: 'koukl', topics: ['skeptic', 'culture'], level: 1,
  en: { title: 'Stand to Reason', note: 'Greg Koukl\'s ministry: the Columbo tactic, articles and podcasts.' }, es: { title: 'Stand to Reason', note: 'El ministerio de Greg Koukl: la táctica Colombo, artículos y pódcast.' } });
RS({ id: 'str-videos', type: 'video', url: 'https://www.youtube.com/@STRvideos', lang: ['en'], by: 'koukl', topics: ['skeptic', 'culture'], level: 1,
  en: { title: 'Stand to Reason (YouTube)', note: 'Short answers to common challenges.' }, es: { title: 'Stand to Reason (YouTube)', note: 'Respuestas breves a objeciones habituales.' } });
RS({ id: 'crossexamined', type: 'site', url: 'https://crossexamined.org', lang: ['en'], by: 'turek', topics: ['skeptic', 'culture'], level: 1,
  en: { title: 'CrossExamined', note: 'Frank Turek: campus Q&A and articles.' }, es: { title: 'CrossExamined', note: 'Frank Turek: preguntas en universidades y artículos.' } });
RS({ id: 'crossexamined-videos', type: 'video', url: 'https://www.youtube.com/@CrossExamined', lang: ['en'], by: 'turek', topics: ['skeptic', 'culture'], level: 1,
  en: { title: 'Cross Examined (YouTube)', note: 'Live Q&A with students; good for seeing the tactics in action.' }, es: { title: 'Cross Examined (YouTube)', note: 'Preguntas en directo con estudiantes; útil para ver las tácticas en acción.' } });
RS({ id: 'bethinking', type: 'site', url: 'https://www.bethinking.org', lang: ['en'], topics: ['skeptic', 'bible', 'culture'], level: 2,
  en: { title: 'bethinking', note: 'UK apologetics library (UCCF): short articles and talks by topic.' }, es: { title: 'bethinking', note: 'Biblioteca británica de apologética (UCCF): artículos y charlas por tema.' } });
RS({ id: 'gotquestions', type: 'site', url: 'https://www.gotquestions.org', lang: ['en'], topics: ['bible', 'salvation', 'doubts'], level: 1,
  en: { title: 'GotQuestions', note: 'Thousands of short answers to Bible questions.' }, es: { title: 'GotQuestions', note: 'Miles de respuestas breves a preguntas bíblicas.' } });
RS({ id: 'gotquestions-es', type: 'site', url: 'https://www.gotquestions.org/Espanol/', lang: ['es'], topics: ['bible', 'salvation', 'doubts'], level: 1,
  en: { title: 'GotQuestions in Spanish', note: 'The same answers in Spanish.' }, es: { title: 'Preguntas Bíblicas (GotQuestions)', note: 'Respuestas breves a preguntas bíblicas, en castellano.' } });
RS({ id: 'tgc', type: 'site', url: 'https://www.thegospelcoalition.org', lang: ['en'], by: 'keller', topics: ['culture', 'doubts', 'salvation'], level: 2,
  en: { title: 'The Gospel Coalition', note: 'Articles on faith, culture and the church.' }, es: { title: 'The Gospel Coalition', note: 'Artículos sobre fe, cultura e iglesia.' } });
RS({ id: 'coalicion', type: 'site', url: 'https://www.coalicionporelevangelio.org', lang: ['es'], topics: ['culture', 'doubts', 'salvation', 'bible'], level: 1,
  en: { title: 'Coalición por el Evangelio', note: 'The Spanish-language sister of The Gospel Coalition.' }, es: { title: 'Coalición por el Evangelio', note: 'Artículos, pódcast y recursos en castellano sobre fe, cultura e iglesia.' } });
RS({ id: 'coalicion-videos', type: 'video', url: 'https://www.youtube.com/@CoalicionporelEvangelio', lang: ['es'], topics: ['culture', 'doubts', 'bible'], level: 1,
  en: { title: 'Coalición por el Evangelio (YouTube)', note: 'Talks and conferences in Spanish.' }, es: { title: 'Coalición por el Evangelio (YouTube)', note: 'Charlas y conferencias en castellano.' } });
RS({ id: 'ligonier', type: 'site', url: 'https://www.ligonier.org', lang: ['en'], by: 'sproul', topics: ['salvation', 'bible'], level: 2,
  en: { title: 'Ligonier Ministries', note: 'R. C. Sproul\'s teaching fellowship: courses and articles.' }, es: { title: 'Ligonier Ministries', note: 'La comunidad de enseñanza de R. C. Sproul: cursos y artículos.' } });
RS({ id: 'ligonier-es', type: 'video', url: 'https://www.youtube.com/@MinisteriosLigonier', lang: ['es'], by: 'sproul', topics: ['salvation', 'bible'], level: 2,
  en: { title: 'Ministerios Ligonier (YouTube)', note: 'Sproul and others in Spanish.' }, es: { title: 'Ministerios Ligonier (YouTube)', note: 'Sproul y otros maestros, en castellano.' } });
RS({ id: 'desiringgod', type: 'site', url: 'https://www.desiringgod.org', lang: ['en'], topics: ['doubts', 'salvation'], level: 1,
  en: { title: 'Desiring God', note: 'John Piper\'s ministry: articles, books free to read, podcasts.' }, es: { title: 'Desiring God', note: 'El ministerio de John Piper: artículos, libros gratuitos y pódcast.' } });
RS({ id: 'bibleproject', type: 'video', url: 'https://www.youtube.com/@bibleproject', lang: ['en'], topics: ['bible'], level: 1,
  en: { title: 'BibleProject', note: 'Animated overviews of every book and theme of the Bible.' }, es: { title: 'BibleProject', note: 'Resúmenes animados de cada libro y tema de la Biblia.' } });
RS({ id: 'inspiringphilosophy', type: 'video', url: 'https://www.youtube.com/@InspiringPhilosophy', lang: ['en'], topics: ['skeptic', 'bible'], level: 3,
  en: { title: 'InspiringPhilosophy', note: 'Long-form videos on philosophy of religion and biblical history.' }, es: { title: 'InspiringPhilosophy', note: 'Vídeos largos sobre filosofía de la religión e historia bíblica.' } });
RS({ id: 'testify', type: 'video', url: 'https://www.youtube.com/@TestifyApologetics', lang: ['en'], topics: ['bible'], level: 2,
  en: { title: 'Testify', note: 'Historical evidence for the Gospels and the resurrection.' }, es: { title: 'Testify', note: 'Pruebas históricas de los Evangelios y la resurrección.' } });

/* Bible and language tools (link out) */
RS({ id: 'biblegateway', type: 'tool', url: 'https://www.biblegateway.com', lang: ['es', 'en'], topics: ['bible'], level: 1,
  en: { title: 'Bible Gateway', note: 'Read and compare translations, including Spanish ones.' }, es: { title: 'Bible Gateway', note: 'Lee y compara traducciones, también en castellano (RVR1960, NVI, LBLA…).' } });
RS({ id: 'blueletterbible', type: 'tool', url: 'https://www.blueletterbible.org', lang: ['en'], topics: ['bible'], level: 2,
  en: { title: 'Blue Letter Bible', note: 'Greek and Hebrew lexicons keyed to Strong\'s numbers.' }, es: { title: 'Blue Letter Bible', note: 'Léxicos de griego y hebreo con números Strong.' } });
RS({ id: 'stepbible', type: 'tool', url: 'https://www.stepbible.org', lang: ['es', 'en'], topics: ['bible'], level: 2,
  en: { title: 'STEP Bible', note: 'Free original-language tools from Tyndale House, Cambridge.' }, es: { title: 'STEP Bible', note: 'Herramientas gratuitas de idiomas originales de Tyndale House (Cambridge), con interfaz en castellano.' } });
RS({ id: 'ccel', type: 'source', url: 'https://www.ccel.org', lang: ['en'], topics: ['christianity'], level: 2,
  en: { title: 'Christian Classics Ethereal Library', note: 'Augustine, Calvin, Luther, Bunyan and others, free.' }, es: { title: 'Christian Classics Ethereal Library', note: 'Agustín, Calvino, Lutero, Bunyan y otros clásicos, gratis (en inglés).' } });
RS({ id: 'newadvent-fathers', type: 'source', url: 'https://www.newadvent.org/fathers/', lang: ['en'], topics: ['christianity', 'catholic', 'orthodox'], level: 3,
  en: { title: 'Church Fathers (New Advent)', note: 'English translations of the early Fathers and councils.' }, es: { title: 'Padres de la Iglesia (New Advent)', note: 'Traducciones inglesas de los primeros Padres y concilios.' } });

/* Each tradition in its own words */
RS({ id: 'ccc-es', type: 'source', own: true, url: 'https://www.vatican.va/archive/catechism_sp/index_sp.html', lang: ['es'], topics: ['catholic'], level: 2,
  en: { title: 'Catechism of the Catholic Church (Spanish)', note: 'The official summary of Catholic teaching.' }, es: { title: 'Catecismo de la Iglesia católica', note: 'El resumen oficial de la doctrina católica.' } });
RS({ id: 'ccc-en', type: 'source', own: true, url: 'https://www.vatican.va/archive/ENG0015/_INDEX.HTM', lang: ['en'], topics: ['catholic'], level: 2,
  en: { title: 'Catechism of the Catholic Church', note: 'The official summary of Catholic teaching.' }, es: { title: 'Catecismo de la Iglesia católica (inglés)', note: 'El resumen oficial de la doctrina católica.' } });
RS({ id: 'oca', type: 'source', own: true, url: 'https://www.oca.org', lang: ['en'], topics: ['orthodox'], level: 1,
  en: { title: 'Orthodox Church in America', note: 'Includes an "Orthodox Faith" section explaining doctrine and worship.' }, es: { title: 'Iglesia Ortodoxa en América', note: 'Incluye una sección («The Orthodox Faith») que explica doctrina y culto.' } });
RS({ id: 'goarch', type: 'source', own: true, url: 'https://www.goarch.org', lang: ['en'], topics: ['orthodox'], level: 1,
  en: { title: 'Greek Orthodox Archdiocese of America', note: 'Articles on Orthodox faith and practice.' }, es: { title: 'Arquidiócesis Ortodoxa Griega de América', note: 'Artículos sobre la fe y la práctica ortodoxas.' } });
RS({ id: 'lausanne', type: 'source', own: true, url: 'https://lausanne.org', lang: ['en'], topics: ['protestant'], level: 1,
  en: { title: 'Lausanne Movement', note: 'Home of the Lausanne Covenant (1974), a shared evangelical statement.' }, es: { title: 'Movimiento de Lausana', note: 'Donde se publica el Pacto de Lausana (1974), una declaración evangélica compartida.' } });
RS({ id: 'lds-scriptures', type: 'source', own: true, url: 'https://www.churchofjesuschrist.org/study/scriptures', lang: ['es', 'en'], topics: ['lds'], level: 1,
  en: { title: 'Latter-day Saint scriptures', note: 'The Bible, Book of Mormon, Doctrine and Covenants and Pearl of Great Price, from the church itself.' }, es: { title: 'Escrituras de los Santos de los Últimos Días', note: 'La Biblia, el Libro de Mormón, Doctrina y Convenios y la Perla de Gran Precio, publicados por la propia iglesia.' } });
RS({ id: 'jw-es', type: 'source', own: true, url: 'https://www.jw.org/es/', lang: ['es'], topics: ['jw'], level: 1,
  en: { title: "Jehovah's Witnesses (Spanish)", note: 'Official site: beliefs, publications and the New World Translation.' }, es: { title: 'Testigos de Jehová', note: 'Sitio oficial: creencias, publicaciones y la Traducción del Nuevo Mundo.' } });
RS({ id: 'jw-en', type: 'source', own: true, url: 'https://www.jw.org/en/', lang: ['en'], topics: ['jw'], level: 1,
  en: { title: "Jehovah's Witnesses", note: 'Official site: beliefs, publications and the New World Translation.' }, es: { title: 'Testigos de Jehová (inglés)', note: 'Sitio oficial: creencias, publicaciones y la Traducción del Nuevo Mundo.' } });
RS({ id: 'sefaria', type: 'source', own: true, url: 'https://www.sefaria.org', lang: ['en'], topics: ['judaism'], level: 2,
  en: { title: 'Sefaria', note: 'Free library of Jewish texts: Tanakh, Mishnah, Talmud, Maimonides, in Hebrew and English.' }, es: { title: 'Sefaria', note: 'Biblioteca gratuita de textos judíos: Tanaj, Mishná, Talmud, Maimónides, en hebreo e inglés.' } });
RS({ id: 'quran-com', type: 'source', own: true, url: 'https://quran.com', lang: ['es', 'en'], topics: ['islam'], level: 1,
  en: { title: 'Quran.com', note: 'Arabic text with many translations, including Spanish.' }, es: { title: 'Quran.com', note: 'Texto árabe con muchas traducciones, también al castellano.' } });
RS({ id: 'sunnah-com', type: 'source', own: true, url: 'https://sunnah.com', lang: ['en'], topics: ['islam'], level: 2,
  en: { title: 'Sunnah.com', note: 'Hadith collections (Bukhari, Muslim and others) in Arabic and English.' }, es: { title: 'Sunnah.com', note: 'Colecciones de hadices (Bujari, Muslim y otras) en árabe e inglés.' } });
RS({ id: 'suttacentral', type: 'source', own: true, url: 'https://suttacentral.net', lang: ['en'], topics: ['buddhism'], level: 2,
  en: { title: 'SuttaCentral', note: 'Early Buddhist texts in Pali with translations.' }, es: { title: 'SuttaCentral', note: 'Textos budistas antiguos en pali, con traducciones.' } });
RS({ id: 'accesstoinsight', type: 'source', own: true, url: 'https://www.accesstoinsight.org', lang: ['en'], topics: ['buddhism'], level: 2,
  en: { title: 'Access to Insight', note: 'Theravada texts from the Pali Canon in English.' }, es: { title: 'Access to Insight', note: 'Textos theravada del canon pali en inglés.' } });
RS({ id: 'humanist', type: 'source', own: true, url: 'https://americanhumanist.org', lang: ['en'], topics: ['secular'], level: 1,
  en: { title: 'American Humanist Association', note: 'Publishes the Humanist Manifesto III.' }, es: { title: 'American Humanist Association', note: 'Publica el Manifiesto Humanista III.' } });

/* Book library. Questions point here with `read: [[bookId, loc, enNote, esNote]]`, voices with `book` + `loc`.
 * by = thinker id (data/library.js) or author id (data/core.js); otherwise give `author` as plain text.
 * loc: a number = chapter; [book, chapter] = "Book II, ch. 3"; a string is shown as written (use it for
 * "I, q. 2, a. 3", essay titles, page numbers). en/es = the title in each language (Spanish edition title when one exists). */
QA.books = [
  /* C. S. Lewis */
  { id: 'mere-christianity', by: 'lewis', year: 1952, en: 'Mere Christianity', es: 'Mero cristianismo' },
  { id: 'problem-of-pain', by: 'lewis', year: 1940, en: 'The Problem of Pain', es: 'El problema del dolor' },
  { id: 'miracles', by: 'lewis', year: 1947, en: 'Miracles', es: 'Los milagros' },
  { id: 'great-divorce', by: 'lewis', year: 1945, en: 'The Great Divorce', es: 'El gran divorcio' },
  { id: 'god-in-the-dock', by: 'lewis', year: 1970, en: 'God in the Dock', es: 'Dios en el banquillo' },
  { id: 'weight-of-glory', by: 'lewis', year: 1949, en: 'The Weight of Glory', es: 'El peso de la gloria' },
  /* Chesterton */
  { id: 'orthodoxy', by: 'chesterton', year: 1908, en: 'Orthodoxy', es: 'Ortodoxia' },
  { id: 'everlasting-man', by: 'chesterton', year: 1925, en: 'The Everlasting Man', es: 'El hombre eterno' },
  { id: 'whats-wrong', by: 'chesterton', year: 1910, en: "What's Wrong with the World", es: 'Lo que está mal en el mundo' },
  { id: 'the-thing', by: 'chesterton', year: 1929, en: 'The Thing', es: 'La cosa' },
  /* Fathers, medievals, early moderns */
  { id: 'confessions', by: 'augustine', year: 'c. 400', en: 'Confessions', es: 'Confesiones' },
  { id: 'city-of-god', by: 'augustine', year: 426, en: 'The City of God', es: 'La ciudad de Dios' },
  { id: 'genesis-letter', by: 'augustine', year: 'c. 415', en: 'The Literal Meaning of Genesis', es: 'Del Génesis a la letra' },
  { id: 'summa', by: 'aquinas', year: '1265–1274', en: 'Summa Theologiae', es: 'Suma teológica' },
  { id: 'pensees', by: 'pascal', year: 1670, en: 'Pensées', es: 'Pensamientos' },
  { id: 'freedom-christian', by: 'luther', year: 1520, en: 'On the Freedom of a Christian', es: 'La libertad cristiana' },
  { id: 'institutes', by: 'calvin', year: 1559, en: 'Institutes of the Christian Religion', es: 'Institución de la religión cristiana' },
  { id: 'relectio-indis', by: 'vitoria', year: 1539, en: 'Relectio de Indis', es: 'Relectio de Indis' },
  { id: 'cartas-esceptico', by: 'balmes', year: 1846, en: 'Letters to a Skeptic on Religious Matters', es: 'Cartas a un escéptico en materia de religión' },
  { id: 'el-criterio', by: 'balmes', year: 1845, en: 'El criterio (The Art of Thinking)', es: 'El criterio' },
  { id: 'poullain-egalite', author: 'François Poullain de la Barre', year: 1673, en: 'On the Equality of the Two Sexes', es: 'De la igualdad de los dos sexos' },
  /* Contemporary apologists */
  { id: 'reasonable-faith', by: 'craig', year: 2008, en: 'Reasonable Faith', es: 'Fe razonable' },
  { id: 'on-guard', by: 'craig', year: 2010, en: 'On Guard', es: 'En guardia' },
  { id: 'god-freedom-evil', by: 'plantinga', year: 1974, en: 'God, Freedom, and Evil', es: 'God, Freedom, and Evil' },
  { id: 'where-conflict', by: 'plantinga', year: 2011, en: 'Where the Conflict Really Lies', es: 'Where the Conflict Really Lies' },
  { id: 'god-who-is-there', by: 'schaeffer', year: 1968, en: 'The God Who Is There', es: 'The God Who Is There' },
  { id: 'tactics', by: 'koukl', year: 2019, en: 'Tactics', es: 'Tácticas' },
  { id: 'case-resurrection', by: 'habermas', year: 2004, en: 'The Case for the Resurrection of Jesus', es: 'The Case for the Resurrection of Jesus' },
  { id: 'gods-undertaker', by: 'lennox', year: 2009, en: "God's Undertaker", es: '¿Ha enterrado la ciencia a Dios?' },
  { id: 'god-hawking', by: 'lennox', year: 2011, en: 'God and Stephen Hawking', es: 'Dios y Stephen Hawking' },
  { id: 'seven-days', by: 'lennox', year: 2011, en: 'Seven Days That Divide the World', es: 'Siete días que dividen al mundo' },
  { id: 'reason-for-god', by: 'keller', year: 2008, en: 'The Reason for God', es: '¿Es razonable creer en Dios?' },
  { id: 'prodigal-god', by: 'keller', year: 2008, en: 'The Prodigal God', es: 'El Dios pródigo' },
  { id: 'meaning-of-marriage', by: 'keller', year: 2011, en: 'The Meaning of Marriage', es: 'El significado del matrimonio' },
  { id: 'enough-faith', by: 'turek', year: 2004, en: "I Don't Have Enough Faith to Be an Atheist", es: 'No tengo suficiente fe para ser ateo' },
  { id: 'stealing-from-god', by: 'turek', year: 2014, en: 'Stealing from God', es: 'Stealing from God' },
  { id: 'cold-case', by: 'wallace', year: 2013, en: 'Cold-Case Christianity', es: 'Cold-Case Christianity' },
  { id: 'archer-difficulties', author: 'Gleason L. Archer', year: 1982, en: 'Encyclopedia of Bible Difficulties', es: 'Encyclopedia of Bible Difficulties' },
  { id: 'evidence-demands', author: 'Josh McDowell', year: 1972, en: 'Evidence That Demands a Verdict', es: 'Evidencia que exige un veredicto' },
  { id: 'christianity-liberalism', author: 'J. Gresham Machen', year: 1923, en: 'Christianity and Liberalism', es: 'Christianity and Liberalism' },
  { id: 'jewish-gospels', author: 'Daniel Boyarin', year: 2012, en: 'The Jewish Gospels: The Story of the Jewish Christ', es: 'The Jewish Gospels: The Story of the Jewish Christ' },
  { id: 'perspectiva-cristiana', author: 'Julián Marías', year: 1999, en: 'La perspectiva cristiana', es: 'La perspectiva cristiana' },
  { id: 'veritate-fidei', author: 'Juan Luis Vives', year: 1543, en: 'De veritate fidei christianae', es: 'De veritate fidei christianae' },
  { id: 'text-new-testament', author: 'Bruce M. Metzger, Bart D. Ehrman', year: 2005, en: 'The Text of the New Testament (4th ed.)', es: 'The Text of the New Testament (4.ª ed.)' },
  { id: 'haley-discrepancies', author: 'John W. Haley', year: 1874, en: 'An Examination of the Alleged Discrepancies of the Bible', es: 'An Examination of the Alleged Discrepancies of the Bible' },
  { id: 'jesus-among-gods', by: 'zacharias', year: 2000, en: 'Jesus Among Other Gods', es: 'Jesús entre otros dioses' },
  { id: 'can-man-live', by: 'zacharias', year: 1994, en: 'Can Man Live Without God?', es: '¿Puede el hombre vivir sin Dios?' },
  { id: 'handbook', by: 'kreeft', year: 1994, en: 'Handbook of Christian Apologetics', es: 'Handbook of Christian Apologetics' },
  { id: 'eyewitnesses', by: 'bauckham', year: 2006, en: 'Jesus and the Eyewitnesses', es: 'Jesús y los testigos oculares' },
  { id: 'paul-really-said', by: 'wright', year: 1997, en: 'What Saint Paul Really Said', es: 'El verdadero pensamiento de Pablo' },
  { id: 'resurrection-son', by: 'wright', year: 2003, en: 'The Resurrection of the Son of God', es: 'La resurrección del Hijo de Dios' },
  { id: 'nt-documents', author: 'F. F. Bruce', year: 1943, en: 'The New Testament Documents: Are They Reliable?', es: '¿Son fidedignos los documentos del Nuevo Testamento?' },
  { id: 'canon-bruce', author: 'F. F. Bruce', year: 1988, en: 'The Canon of Scripture', es: 'The Canon of Scripture' },
  { id: 'kingdom-cults', author: 'Walter Martin', year: 1965, en: 'The Kingdom of the Cults', es: 'El reino de las sectas' },
  { id: 'seeking-allah', author: 'Nabeel Qureshi', year: 2014, en: 'Seeking Allah, Finding Jesus', es: 'Buscando a Alá, encontré a Jesús' },
  { id: 'answering-islam', author: 'Norman Geisler, Abdul Saleeb', year: 1993, en: 'Answering Islam', es: 'Answering Islam' },
  /* Historians and critics worth reading */
  { id: 'dominion', author: 'Tom Holland', year: 2019, en: 'Dominion', es: 'Dominio' },
  { id: 'did-jesus-exist', author: 'Bart D. Ehrman', year: 2012, en: 'Did Jesus Exist?', es: 'Did Jesus Exist?' },
  { id: 'kamen-inquisition', author: 'Henry Kamen', year: 1997, en: 'The Spanish Inquisition: A Historical Revision', es: 'La Inquisición española: una revisión histórica' },
  { id: 'galileo-jail', author: 'Ronald L. Numbers (ed.)', year: 2009, en: 'Galileo Goes to Jail and Other Myths about Science and Religion', es: 'Galileo Goes to Jail and Other Myths about Science and Religion' },
  { id: 'victory-reason', author: 'Rodney Stark', year: 2005, en: 'The Victory of Reason', es: 'La victoria de la razón' }
];
QA.books.push({ id: 'sphere-sovereignty', by: 'kuyper', year: 1880, en: 'Sphere Sovereignty', es: 'Soberanía de las esferas' });
QA.books.push({ id: 'grief-observed', by: 'lewis', year: 1961, en: 'A Grief Observed', es: 'Una pena en observación' });
QA.books.push(
  { id: 'retractations', by: 'augustine', year: 427, en: 'Retractations', es: 'Retractaciones' },
  { id: 'bono-assayas', author: 'Michka Assayas', year: 2005, en: 'Bono: In Conversation with Michka Assayas', es: 'Bono: In Conversation with Michka Assayas' }
);
QA.books.push(
  { id: 'precious-unborn', by: 'koukl', year: 1999, en: 'Precious Unborn Human Persons', es: 'Precious Unborn Human Persons' },
  { id: 'intolerance-tolerance', by: 'carson', year: 2012, en: 'The Intolerance of Tolerance', es: 'La intolerancia de la tolerancia' }
);
QA.books.push({ id: 'moral-monster', author: 'Paul Copan', year: 2011, en: 'Is God a Moral Monster?', es: 'Is God a Moral Monster?' });
QA.books.push(
  { id: 'agonia', by: 'unamuno', year: 1925, en: 'The Agony of Christianity', es: 'La agonía del cristianismo' },
  { id: 'teresa-vida', by: 'teresa', year: 1565, en: 'The Book of Her Life', es: 'Libro de la vida' },
  { id: 'brevisima', by: 'lascasas', year: 1552, en: 'A Short Account of the Destruction of the Indies', es: 'Brevísima relación de la destrucción de las Indias' },
  { id: 'screwtape', by: 'lewis', year: 1942, en: 'The Screwtape Letters', es: 'Cartas del diablo a su sobrino' },
  { id: 'surprised-by-joy', by: 'lewis', year: 1955, en: 'Surprised by Joy', es: 'Cautivado por la alegría' },
  { id: 'worlds-last-night', by: 'lewis', year: 1960, en: "The World's Last Night", es: "The World's Last Night" },
  { id: 'counterfeit-gods', by: 'keller', year: 2009, en: 'Counterfeit Gods', es: 'Dioses falsos' },
  { id: 'whose-religion', author: 'Lamin Sanneh', year: 2003, en: 'Whose Religion Is Christianity?', es: 'Whose Religion Is Christianity?' },
  { id: 'love-thy-body', author: 'Nancy Pearcey', year: 2018, en: 'Love Thy Body', es: 'Love Thy Body' },
  { id: 'cross-of-christ', author: 'John Stott', year: 1986, en: 'The Cross of Christ', es: 'La cruz de Cristo' },
  { id: 'lost-message', author: 'Steve Chalke & Alan Mann', year: 2003, en: 'The Lost Message of Jesus', es: 'The Lost Message of Jesus' },
  { id: 'did-god-command', author: 'Paul Copan & Matt Flannagan', year: 2014, en: 'Did God Really Command Genocide?', es: 'Did God Really Command Genocide?' },
  { id: 'god-not-one', author: 'Stephen Prothero', year: 2010, en: 'God Is Not One', es: 'God Is Not One' },
  { id: 'subtle-power', author: 'David Johnson & Jeff VanVonderen', year: 1991, en: 'The Subtle Power of Spiritual Abuse', es: 'The Subtle Power of Spiritual Abuse' },
  { id: 'breaking-silence', author: 'Lisa Oakley & Kathryn Kinmond', year: 2013, en: 'Breaking the Silence on Spiritual Abuse', es: 'Breaking the Silence on Spiritual Abuse' },
  { id: 'modern-self', author: 'Carl R. Trueman', year: 2020, en: 'The Rise and Triumph of the Modern Self', es: 'The Rise and Triumph of the Modern Self' }
);

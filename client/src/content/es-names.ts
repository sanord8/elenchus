import type { Lang } from './types';

/* Display-only Spanish forms for references, sources and places written in English in data/. Links keep the original. */
const BOOKS: [string, string][] = [
  ['Genesis', 'Génesis'], ['Exodus', 'Éxodo'], ['Leviticus', 'Levítico'], ['Numbers', 'Números'], ['Deuteronomy', 'Deuteronomio'], ['Joshua', 'Josué'],
  ['Judges', 'Jueces'], ['Ruth', 'Rut'], ['1 Samuel', '1 Samuel'], ['2 Samuel', '2 Samuel'], ['1 Kings', '1 Reyes'], ['2 Kings', '2 Reyes'],
  ['1 Chronicles', '1 Crónicas'], ['2 Chronicles', '2 Crónicas'], ['Nehemiah', 'Nehemías'], ['Esther', 'Ester'], ['Psalms', 'Salmos'], ['Psalm', 'Salmo'],
  ['Proverbs', 'Proverbios'], ['Ecclesiastes', 'Eclesiastés'], ['Song of Songs', 'Cantares'], ['Isaiah', 'Isaías'], ['Jeremiah', 'Jeremías'],
  ['Lamentations', 'Lamentaciones'], ['Ezekiel', 'Ezequiel'], ['Hosea', 'Oseas'], ['Obadiah', 'Abdías'], ['Jonah', 'Jonás'], ['Micah', 'Miqueas'],
  ['Zephaniah', 'Sofonías'], ['Haggai', 'Hageo'], ['Zechariah', 'Zacarías'], ['Malachi', 'Malaquías'], ['Matthew', 'Mateo'], ['Mark', 'Marcos'],
  ['Luke', 'Lucas'], ['John', 'Juan'], ['Acts', 'Hechos'], ['Romans', 'Romanos'], ['Corinthians', 'Corintios'], ['Galatians', 'Gálatas'],
  ['Ephesians', 'Efesios'], ['Philippians', 'Filipenses'], ['Colossians', 'Colosenses'], ['Thessalonians', 'Tesalonicenses'], ['Timothy', 'Timoteo'],
  ['Titus', 'Tito'], ['Philemon', 'Filemón'], ['Hebrews', 'Hebreos'], ['James', 'Santiago'], ['Peter', 'Pedro'], ['Jude', 'Judas'], ['Revelation', 'Apocalipsis'],
];
const PHRASES: [string, string][] = [
  ["Qur'an", 'Corán'], ['Nicene-Constantinopolitan Creed', 'Credo niceno-constantinopolitano'], ["Apostles' Creed", 'Credo apostólico'],
  ['Nicene Creed (381), original text', 'Credo niceno (381), texto original'], ['Creed of Nicaea', 'Credo de Nicea'], ['Council of Chalcedon', 'Concilio de Calcedonia'],
  ['Council of Ephesus', 'Concilio de Éfeso'], ['Formula of Reunion', 'Fórmula de unión'], ['Chalcedonian Definition', 'Definición de Calcedonia'],
  ['Second Council of Nicaea', 'Segundo Concilio de Nicea'], ['Council of Trent', 'Concilio de Trento'], ['Lateran IV, constitution', 'Letrán IV, constitución'],
  ['Bull Cantate Domino', 'Bula Cantate Domino'], ['Canons of Dort', 'Cánones de Dort'], ['Westminster Confession of Faith', 'Confesión de fe de Westminster'],
  ['Westminster Confession', 'Confesión de Westminster'], ['Augsburg Confession', 'Confesión de Augsburgo'], ['Lausanne Covenant', 'Pacto de Lausana'],
  ['Doctrine and Covenants', 'Doctrina y Convenios'], ['Articles of Faith', 'Artículos de Fe'], ['Gospel Principles', 'Principios del Evangelio'],
  ['What Can the Bible Teach Us?', '¿Qué nos enseña la Biblia?'], ['New World Translation', 'Traducción del Nuevo Mundo'], ['The Watchtower', 'La Atalaya'],
  ['Frequently asked questions', 'Preguntas frecuentes'], ['Humanist Manifesto III', 'Manifiesto Humanista III'], ['Mishnah', 'Mishná'],
  ['13 Principles', '13 principios'], ['Kings', 'Reyes'], ['Repentance', 'Arrepentimiento'], ['Vatican I', 'Vaticano I'], ['Bhagavad Gita', 'Bhagavad Gita'],
  ['History', 'Historia'], ['On the Incarnation', 'Sobre la encarnación'], ['session', 'sesión'], ['sessions', 'sesiones'], ['ch.', 'cap.'], ['vol.', 'vol.'],
  ['15 July 2013', '15 de julio de 2013'], ['Trent', 'Trento'], ['Maimonides', 'Maimónides'], ['Athanasius', 'Atanasio'], ['Definition', 'Definición'],
  ['Nephi', 'Nefi'], ['Book of Concord', 'Libro de Concordia'], ['Small Catechism', 'Catecismo Menor'], ['Thirty-Nine Articles', 'Treinta y nueve artículos'],
  ['Book of Common Prayer', 'Libro de Oración Común'], ['Second London Confession', 'Segunda Confesión de Londres'], ['Assemblies of God', 'Asambleas de Dios'],
  ['Statement of Fundamental Truths', 'Declaración de verdades fundamentales'], ['Cyril of Alexandria', 'Cirilo de Alejandría'], ['Agreed Statement', 'Declaración conjunta'],
  ['c. 5th century BC', 's. V a. C.'], ['18th century (modern form)', 's. XVIII (forma moderna)'], ['BC', 'a. C.'], ['separation', 'separación'],
  ['succession dispute', 'disputa sucesoria'], ['Zurich, Geneva', 'Zúrich, Ginebra'],
  ['19th century (as a named movement)', 's. XIX (como corriente con nombre propio)'], ['19th century (Germany)', 's. XIX (Alemania)'], ['Hamburg', 'Hamburgo'],
  ['Pittsburgh Platform', 'Plataforma de Pittsburgh'], ['Statement of Principles for Reform Judaism', 'Declaración de principios del judaísmo reformista'],
  ['Statement of Principles', 'Declaración de principios'], ['Committee on Jewish Law and Standards', 'Comité de Ley y Normas Judías'],
  ['Twelver Shia creed', 'Credo chií duodecimano'], ['Guru Granth Sahib', 'Gurú Granth Sahib'],
];
const PLACES: Record<string, string> = {
  Rome: 'Roma', Constantinople: 'Constantinopla', Ephesus: 'Éfeso', Chalcedon: 'Calcedonia', Trent: 'Trento', London: 'Londres', Jerusalem: 'Jerusalén',
  Nicaea: 'Nicea', Baghdad: 'Bagdad', 'Ferrara and Florence': 'Ferrara y Florencia', 'Yavneh (Jamnia)': 'Yavne (Jamnia)',
};

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const RULES = [
  ...PHRASES.map(([en, es]) => [en, es, '(?=$|[^\\w])'] as const),
  ...BOOKS.map(([en, es]) => [en, es, '(?= \\d)'] as const),
].sort((a, b) => b[0].length - a[0].length).map(([en, es, end]) => [new RegExp(`(^|[^\\w])${esc(en)}${end}`, 'g'), es] as const);

export const tr = (s: string, l: Lang) => (l === 'en' || !s ? s : RULES.reduce((x, [re, es]) => x.replace(re, `$1${es}`), s));
export const place = (s: string, l: Lang) => (l === 'es' ? PLACES[s] ?? s : s);

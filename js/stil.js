// Stil je Zeichen: moderne Web-Quelle (Astrostyle, The AstroTwins), in eigenen Worten.
// Die Quelle beschreibt Zeichen allgemein; Astralis wendet das auf Venus und Aszendent an.
const q = name => `https://astrostyle.com/astrology/${name}-style/`;
const F = { rot: '#b3202a', bordeaux: '#6d2239', rost: '#a0522d', schwarz: '#141216', weiss: '#f4f1ea', schoko: '#4a2f23', waldgruen: '#2f4a36', pflaume: '#5b2a4e', petrol: '#1f6068', oliv: '#6b6b34', kuerbis: '#c8661f', karmesin: '#9e1b32', orange: '#e0782a', limette: '#8fc43a', magenta: '#c02677', silber: '#c3c7cf', perlweiss: '#ece7dc', gold: '#c9a24a', braun: '#7a5638', creme: '#ecdfc4', smaragd: '#1f6f50', hellblau: '#a9cbe6', rosa: '#e7a8bb', violett: '#6a3fa0', koenigsblau: '#2b4ea2', gelbgruen: '#a9c23f', anthrazit: '#3c3d42', grau: '#8b8b90', pink: '#d6337f', indigo: '#3a3480', meergruen: '#3f8f7d' };
const farben = text => text.split(' ').map(n => [n, F[n]]);

export const STIL = [
  { url: q('aries'), farben: farben('rot bordeaux rost'), stoffe: 'Baumwolle', teile: 'Jacke, Jeans, hohe Stiefel, Röcke, Lagenlook, Pailletten zum Ausgehen', zubehoer: 'auffällige Tasche, markante Ohrringe, Hüte', beauty: 'Haare mit viel Volumen, die das Gesicht rahmen', suche: ['Jeans Stiefel Jacke', 'Pailletten', 'Statement Ohrringe', 'Voluminöse Haare'] },
  { url: q('taurus'), farben: farben('schwarz weiss schoko bordeaux waldgruen pflaume petrol oliv'), stoffe: 'Kaschmir, Wolle, Seide, Leinen', teile: 'Rollkragen, Blazer, Hosen und Röcke aus Wolle oder Leinen, gute Jeans, Stiefel mit Schnallen', zubehoer: 'markante Kette, Schals, große Tasche, Nieten aus Leder', beauty: 'Smokey Eyes, Lippen in Pflaume oder Karmesin, schulterlanger Schnitt', suche: ['Rollkragen Blazer Stiefel', 'Kaschmir Samt', 'Statement Kette', 'Smokey Eyes dunkle Lippen'] },
  { url: q('gemini'), farben: farben('orange limette magenta schwarz'), stoffe: 'waschbare Seide', teile: 'Lederjacke, gemusterte Oberteile, Tops, Trägerkleider, Lagen für Tag und Abend', zubehoer: 'gestapelte Ringe und Armreife, Tücher, Handschuhe', beauty: 'Die Quelle nennt hierzu nichts.', suche: ['Lagenlook Muster', 'Lederjacke Kleid', 'Ringe stapeln', 'verspieltes Make-up'] },
  { url: 'https://astrostyle.com/astrology/cancer-style', farben: farben('silber perlweiss'), stoffe: 'Seide, Spitze, Häkel', teile: 'Wickelkleid, Streifenshirt, Puffärmel, Vintage-Schnitte, Tücher, Loafer', zubehoer: 'Perlen, Silber, lange Ketten mit Muschel oder Mondstein, Gürtel', beauty: 'Locken, lockerer Dutt oder ein Pixie mit Pony', suche: ['Spitze Wickelkleid', 'Vintage Seide', 'Perlen Mondstein Schmuck', 'lockerer Dutt'] },
  { url: q('leo'), farben: farben('gold orange rot'), stoffe: 'Seide, Satin, Animalprint', teile: 'Hosenanzug, Abendkleid, rückenfreie Kleider, Cape, Satinblusen', zubehoer: 'große Sonnenbrille, großer Hut, eine Lieblingskette', beauty: 'große wilde Mähne oder ein eleganter Kurzhaarschnitt', suche: ['Satinbluse Hosenanzug', 'Abendkleid', 'große Sonnenbrille Goldschmuck', 'Volumen Frisur'] },
  { url: q('virgo'), farben: farben('braun creme smaragd rot'), stoffe: 'Baumwolle, Wolle, Stickerei', teile: 'Blazer, weiße Bluse, Loafer, Maxikleid, Jumpsuit, Strickjacke, Vintage', zubehoer: 'feine Armbänder, bunte Tücher, Hornbrille, Kronleuchter-Ohrringe', beauty: 'fließendes Haar, roter Lippenstift, sonst wenig Make-up', suche: ['Blazer weiße Bluse Loafer', 'Maxikleid', 'feiner Schmuck', 'roter Lippenstift natürlich'] },
  { url: q('libra'), farben: farben('hellblau rosa smaragd'), stoffe: 'Seide, Kaschmir, Handstrick, feine Baumwolle', teile: 'Hosenanzug, Seidenbluse, Maxikleid, Tunika, weiße Jeans', zubehoer: 'funkelnder Schmuck, Ballerinas, Stilettos', beauty: 'kräftiges Make-up, auffällige Haarfarbe', suche: ['Seidenbluse Hosenanzug', 'Abendrobe', 'funkelnder Schmuck', 'Statement Make-up'] },
  { url: q('scorpio'), farben: farben('schwarz anthrazit rot pink'), stoffe: 'Leder, schwarze Spitze, Transparentes', teile: 'Lederjacke, Bikerboots, schwarzes Top, kleines Schwarzes, Band-Shirt, Wickelkleid', zubehoer: 'Cat-Eye-Brille, spitze Formen, Pumps', beauty: 'Smokey Eyes, Lidstrich mit Schwung, tiefschwarzes Haar', suche: ['Lederjacke Bikerboots schwarz', 'schwarze Spitze Kleid', 'Cat Eye Brille', 'Smokey Eyes Eyeliner'] },
  { url: q('sagittarius'), farben: farben('violett koenigsblau gelbgruen orange'), stoffe: 'Baumwolle, Denim', teile: 'Jeans, Strickjacke, Blazer, bestickte Blusen, Boho- und Vintage-Kleider, Sneaker', zubehoer: 'große Kette, lange Ohrringe, auffällige Tasche', beauty: 'Pferdeschwanz, kantige Schnitte, Spiel mit Farbe', suche: ['Boho Jeans Outfit', 'Vintage Boho Kleid', 'lange Ohrringe', 'bunte Haare Pferdeschwanz'] },
  { url: q('capricorn'), farben: farben('schwarz grau waldgruen pflaume'), stoffe: 'Leinen, Kaschmir', teile: 'Zopfstrick, Streifenshirt, Jeans, Blazer, Anzug, Lederjacke, Ankle Boots, kleines Schwarzes', zubehoer: 'kleine Edelsteinohrringe, Hut, antiker Schmuck', beauty: 'Zopf oder Dutt, leichtes Make-up', suche: ['Strick Blazer Ankle Boots', 'kleines Schwarzes', 'antiker Schmuck Hut', 'natürliches Make-up Dutt'] },
  { url: q('aquarius'), farben: farben('violett indigo'), stoffe: 'Denim, Metallic und Schillerndes, Secondhand', teile: 'T-Shirt, auffällige Jeans, Sneaker, Tunika, Minirock, Schnürstiefel', zubehoer: 'Kristallketten, handgemachter Schmuck, Einzelstücke', beauty: 'Pixie, Zöpfe, ungewöhnliche Haarfarbe, nur Mascara und Gloss', suche: ['Secondhand Denim Outfit', 'Metallic Kleid', 'Kristallschmuck handgemacht', 'ungewöhnliche Haarfarbe'] },
  { url: q('pisces'), farben: farben('meergruen violett weiss'), stoffe: 'Spitze, Leder, Leinen', teile: 'fließende Lagen, Flügelärmel, Wickelpullover, weiße Jeans, Streifen, Lederjacke', zubehoer: 'Umhänge, Tücher, Haarbänder', beauty: 'besonderes Nageldesign', suche: ['fließende Lagen Spitze', 'ätherisches Kleid', 'Tuch Cape', 'Nail Art Meer'] },
];

export const BOARDS = {
  alltag: ['alltag-strick', 'alltag-kette', 'alltag-boots', 'alltag-cardigan', 'alltag-auge', 'alltag-tasche', 'alltag-mantel', 'alltag-creolen', 'alltag-naegel', 'alltag-jeans', 'alltag-haar', 'alltag-duft'],
  anlass: ['mond-auge', 'mond-flakons', 'mond-perlen', 'mond-himmel', 'mond-schimmer', 'mond-kerzen', 'mond-kette'],
  3: ['perl-seide', 'perl-kette', 'perl-bluse', 'perl-haar', 'perl-ringe', 'perl-kleid', 'perl-naegel', 'perl-muschel'],
  2: ['poet-strick', 'poet-ringe', 'poet-streifen', 'poet-blazer', 'poet-naegel', 'poet-buecher', 'poet-tasche'],
};

export const pinSuche = text => 'https://www.pinterest.com/search/pins/?q=' + encodeURIComponent(text.trim().replace(/\s+/g, ' '));

// Aus einem Board-Link (oder "name/board") die offizielle Adresse machen; sonst ''.
export function boardUrl(eingabe) {
  const t = String(eingabe || '').trim();
  const m = t.match(/^(?:https?:\/\/)?(?:[a-z]{2,3}\.)?pinterest\.(?:com|de|at|ch)\/([\w.-]+)\/([^/?#\s]+)/i) || t.match(/^([\w-]+)\/([^/?#\s:]+)\/?$/);
  if (!m || ['pin', 'search', 'ideas'].includes(m[1].toLowerCase())) return '';
  return `https://www.pinterest.com/${m[1]}/${encodeURI(m[2]).replace(/%25/g, '%')}/`;
}

// Deutungsbausteine. Symbolische Sprache, keine wissenschaftlichen Aussagen.
export const THEMA = {
  Sonne: 'dein Kern und das, wofür du leuchtest', Mond: 'deine Gefühle und was dich nährt',
  Merkur: 'dein Denken und Sprechen', Venus: 'deine Art zu lieben und Schönes zu wählen',
  Mars: 'dein Antrieb und wie du dich durchsetzt', Jupiter: 'wo du wächst und vertraust',
  Saturn: 'wo du reifst und Verantwortung trägst', Uranus: 'wo du ausbrichst und erneuerst',
  Neptun: 'wo du träumst und dich auflöst', Pluto: 'wo tiefe Wandlung geschieht',
  Mondknoten: 'die Richtung, in die du wachsen willst',
};
export const STIL = [
  'direkt, mutig und mit viel Anfangsenergie', 'beständig, sinnlich und in deinem eigenen Tempo',
  'neugierig, beweglich und über Austausch', 'fürsorglich, feinfühlig und mit Schutzbedürfnis',
  'warm, stolz und gern sichtbar', 'genau, hilfsbereit und mit Blick fürs Detail',
  'ausgleichend, ästhetisch und im Gegenüber', 'intensiv, unbeirrbar und bis auf den Grund',
  'weit, suchend und mit Lust auf Sinn', 'geduldig, zielstrebig und mit langem Atem',
  'eigenwillig, klar und für das Gemeinsame', 'durchlässig, fantasievoll und mitfühlend',
];
export const HAUS = [
  'Selbstbild und Auftreten', 'Werte, Geld und Selbstwert', 'Sprache, Lernen und nahes Umfeld',
  'Herkunft, Zuhause und Wurzeln', 'Freude, Kreativität und Verliebtsein', 'Alltag, Arbeit und Körper',
  'Partnerschaft und Gegenüber', 'Nähe, Krisen und Wandlung', 'Weite, Glaube und Reisen',
  'Beruf, Ruf und Lebensziel', 'Freundschaften und Zukunftsbilder', 'Rückzug, Unbewusstes und Loslassen',
];
export const HERRSCHER = ['Mars','Venus','Merkur','Mond','Sonne','Merkur','Venus','Mars','Jupiter','Saturn','Saturn','Jupiter'];
const DOMIZIL = { Sonne:[4], Mond:[3], Merkur:[2,5], Venus:[1,6], Mars:[0,7], Jupiter:[8,11], Saturn:[9,10] };
const ERHOEHUNG = { Sonne:0, Mond:1, Merkur:5, Venus:11, Mars:9, Jupiter:3, Saturn:6 };
export function wuerde(name, z) {
  if (!DOMIZIL[name]) return '';
  if (DOMIZIL[name].includes(z)) return 'Domizil';
  if (ERHOEHUNG[name] === z) return 'Erhöhung';
  if (DOMIZIL[name].includes((z + 6) % 12)) return 'Exil';
  if ((ERHOEHUNG[name] + 6) % 12 === z) return 'Fall';
  return '';
}
export const WUERDE_TEXT = {
  Domizil: 'Hier ist der Planet zu Hause und kann frei handeln.', Erhöhung: 'Hier ist der Planet ein geehrter Gast und wirkt besonders klar.',
  Exil: 'Hier muss der Planet Umwege gehen und lernt dabei.', Fall: 'Hier wirkt der Planet leiser und braucht bewusste Pflege.', '': 'Er hat hier weder besondere Stärke noch Schwäche nach Zeichen.',
};
export const TRANSIT = {
  Konjunktion: 'Ein Thema wird neu gebündelt', Sextil: 'Eine Gelegenheit öffnet sich', Quadrat: 'Reibung, die dich zum Handeln bringt',
  Trigon: 'Rückenwind', Opposition: 'Ein Gegenüber fordert Ausgleich',
};

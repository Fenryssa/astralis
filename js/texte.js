// Nach Sepharial, Kapitel über Häuser und Herrscher (gekürzt)
export const HAUS = [
  'Erscheinung, Gesicht und Auftreten', 'Geld und bewegliche Habe', 'Kurze Reisen, Briefe, Geschwister und Nachbarschaft',
  'Wohnung, Grundbesitz, Mutter', 'Kinder, Liebesleben und geselliges Vergnügen', 'Gesundheit, Kleidung, Essen und Wohlbefinden',
  'Ehe, Partnerschaft und Verträge', 'Verlust, Erbschaften und Abschied', 'Weite Reisen, Veröffentlichungen, Glaube und Recht',
  'Stellung, Ansehen, Vater und Vorgesetzte', 'Freundschaften, Gesellschaft und Vereine', 'Einschränkungen und Verborgenes',
];
export const HERRSCHER = ['Mars','Venus','Merkur','Mond','Sonne','Merkur','Venus','Mars','Jupiter','Saturn','Saturn','Jupiter'];
const DOMIZIL = { Sonne:[4], Mond:[3], Merkur:[2,5], Venus:[1,6], Mars:[0,7], Jupiter:[8,11], Saturn:[9,10] };
export function wuerde(name, z) {
  if (!DOMIZIL[name]) return '';
  if (DOMIZIL[name].includes(z)) return 'Domizil';
  if (DOMIZIL[name].includes((z + 6) % 12)) return 'Geschwächt';
  return '';
}
export const WUERDE_TEXT = {
  Domizil: 'Im eigenen Zeichen wirkt der Planet stärker als sonst.',
  'Geschwächt': 'Im Zeichen gegenüber seinem eigenen wirkt der Planet schwächer.', '': '',
};

// In eigenen Worten stark gekürzt. Quellen: C. C. Zain, Brotherhood of Light Lessons (Pluto, Transite);
// Ebenezer Sibly, A New and Complete Illustration of the Celestial Science of Astrology (Mondknoten in den Häusern).

// Zain beschreibt Pluto für jedes Haus mit demselben Grundsatz
export const PLUTO_HAUS = 'In diesem Lebensbereich kommst du mit Gruppen und gemeinsamer Arbeit in Berührung. Ist Pluto angespannt, drängen andere dich dort eher zu etwas.';

// Nördlicher Mondknoten („Drachenkopf“), Häuser 1 bis 12. Sibly schreibt sehr knapp.
export const KNOTEN_HAUS = [
  'Ehrlichkeit.',
  'Ein guter Besitzstand.',
  'Glückliche Reisen und aufrichtige Verwandte.',
  'Gewinn durch Grund und Boden und durch Reisen.',
  'Glück mit Kindern.',
  'Gesundheit, gute Helfer und Gewinn durch Tiere.',
  'Eine ehrliche, gute Ehe.',
  'Erbschaften.',
  'Aufrichtige Frömmigkeit und Glück auf See.',
  'Beständiges Ansehen.',
  'Treue, dauerhafte Freundschaften.',
  'Offene Gegner.',
];

// Zain: was ein laufender Planet allgemein anstößt (er zählt Transite zu den Progressionen)
export const TRANSIT_BRINGT = {
  Sonne: 'Lebenskraft, Geltung und Autorität',
  Mond: 'Stimmung, Häusliches und Alltag',
  Merkur: 'geistige Interessen, Ausdruck und einen regen Kopf',
  Venus: 'Gefühle, Geselligkeit und Kunstsinn',
  Mars: 'Streit, Eile und hohen Energieverbrauch',
  Jupiter: 'Fülle, Optimismus und Heiterkeit',
  Saturn: 'Arbeit, Verantwortung, Sparen oder Verlust',
  Uranus: 'Plötzliches, oft durch Menschen, und Veränderung',
  Neptun: 'mehr Fantasie und Empfindsamkeit, auch zweifelhafte Pläne',
  Pluto: 'Einfluss über Gruppen und feine Kräfte, Zwang oder Zusammenarbeit',
};

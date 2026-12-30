// In eigenen Worten stark gekürzt. Quellen: C. C. Zain, Brotherhood of Light Lessons (Pluto, Transite);
// Ebenezer Sibly, A New and Complete Illustration of the Celestial Science of Astrology (Mondknoten in den Häusern).

// Zain beschreibt Pluto für jedes Haus mit demselben Grundsatz
export const PLUTO_HAUS = 'In diesem Lebensbereich hast du viel mit Gruppen und gemeinsamer Arbeit zu tun. Ist Pluto angespannt, drängen dich andere hier eher zu etwas.';

// Nördlicher Mondknoten („Drachenkopf“), Häuser 1 bis 12. Sibly schreibt sehr knapp.
export const KNOTEN_HAUS = [
  'Ehrlichkeit.',
  'Guter Besitz.',
  'Glückliche Reisen und ehrliche Verwandte.',
  'Gewinn durch Grundstücke und Reisen.',
  'Glück mit Kindern.',
  'Gesundheit, gute Helfer und Gewinn durch Tiere.',
  'Eine ehrliche, gute Ehe.',
  'Erbschaften.',
  'Ehrlicher Glaube und Glück auf See.',
  'Ein Ansehen, das bleibt.',
  'Treue Freundschaften, die halten.',
  'Gegner, die offen auftreten.',
];

// Zain: was ein laufender Planet allgemein anstößt (er zählt Transite zu den Progressionen)
export const TRANSIT_BRINGT = {
  Sonne: 'Lebenskraft und Anerkennung',
  Mond: 'Stimmungen, Häusliches und Alltag',
  Merkur: 'neue Interessen, Gespräche und einen regen Kopf',
  Venus: 'Gefühle, Geselligkeit und Freude an Schönem',
  Mars: 'Streit, Eile und viel Energieverbrauch',
  Jupiter: 'Fülle, Zuversicht und gute Laune',
  Saturn: 'Arbeit und Verantwortung, dazu Sparen oder Verlust',
  Uranus: 'Überraschungen und Veränderung, oft durch andere Menschen',
  Neptun: 'mehr Fantasie und Feingefühl, aber auch zweifelhafte Pläne',
  Pluto: 'Einfluss durch Gruppen, als Druck oder als Zusammenarbeit',
};

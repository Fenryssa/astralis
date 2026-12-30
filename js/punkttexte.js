// Deutungen für Zusatzpunkte, Pluto und Mondknoten in Zeichen, Fixsterne. Eigene Worte nach den in QUELLEN verlinkten Seiten.
// Reihenfolge der Listen: Widder bis Fische
export const CHIRON_ZEICHEN = [
  ['für Schwächere einstehen und anderen Mut machen', 'an den eigenen Wert zu glauben und dich selbst wichtig zu nehmen'],
  ['anderen zeigen, dass sie Gutes verdienen', 'Genuss und Sicherheit ohne schlechtes Gewissen anzunehmen'],
  ['mit Rat und Wissen wirklich helfen', 'das richtige Maß beim Reden zu finden'],
  ['Wärme geben und andere zum Genießen ermutigen', 'dich auch außerhalb deines Zuhauses geborgen zu fühlen'],
  ['andere in ihrer Eigenart bestärken', 'dich unbefangen zu zeigen und zu spielen'],
  ['praktisch helfen, das Leben zu ordnen', 'nicht perfekt sein zu müssen'],
  ['in Beziehungen gerecht beraten', 'nicht mehr zu geben, als zurückkommt'],
  ['tiefe Gefühle verstehen und andere führen', 'Verlust nicht zu fürchten und zu fühlen, was da ist'],
  ['andere zu ihrer eigenen Wahrheit führen', 'deiner eigenen Sicht zu trauen'],
  ['anderen zu Struktur und Zielen verhelfen', 'dir Erfolge selbst anzurechnen'],
  ['für Eigenart und Gemeinschaft eintreten', 'dich zugehörig zu fühlen'],
  ['mitfühlen und Hintergründe sehen', 'nicht alle Schuld auf dich zu nehmen'],
].map(([gabe, wunde]) => `Deine Stärke hier: ${gabe}. Deine empfindliche Stelle: Es fällt dir schwer, ${wunde}.`);
export const CHIRON_HAUS = ['dich zu behaupten und eigene Bedürfnisse zuerst zu nehmen', 'Geld und Genuss ohne Schuldgefühl anzunehmen', 'beim Reden und Lernen sicher zu sein', 'dich zugehörig und zuhause zu fühlen', 'stolz, verspielt und kreativ zu sein', 'im Alltag nicht zu streng mit dir zu sein', 'in Partnerschaften nicht zu viel zu geben', 'mit Verlust und starken Gefühlen umzugehen', 'in deinen Überzeugungen Halt zu finden', 'deine eigenen Leistungen anzuerkennen', 'dich in Gruppen zugehörig zu fühlen', 'bei Verletzung nicht in dich zu flüchten']
  .map(w => `Hier fällt es dir anfangs schwer, ${w}. Gerade deshalb kannst du anderen darin gut helfen.`);
const LILITH_WAS = ['dich durchzusetzen und voranzugehen', 'zu genießen und zu besitzen', 'zu reden und klug zu wirken', 'Hilfe und Nähe zu brauchen', 'im Mittelpunkt zu stehen', 'Ordnung und Kleinkram zu meistern', 'Gesellschaft und Zustimmung zu wollen', 'tiefe Bindung zu wollen', 'Fragen zu stellen und Sinn zu suchen', 'ehrgeizig zu sein', 'zu einer Gruppe gehören zu wollen', 'weich und mitfühlend zu sein'];
export const LILITH_ZEICHEN = LILITH_WAS.map(w => `Lilith zeigt, was sich verboten anfühlen kann: hier ist es der Wunsch, ${w}. Oft schwankst du dann zwischen ganz viel und gar nicht.`);
export const KNOTEN_ZEICHEN = ['mutig und unabhängig handeln, ohne auf Erlaubnis zu warten', 'etwas Dauerhaftes aufbauen, mit Geduld und Selbstwert', 'gezielt reden und Ideen teilen, die verbinden', 'für dich und andere sorgen und Gefühle zulassen', 'dich kreativ zeigen und aus Freude führen statt für Applaus', 'genau und bescheiden helfen', 'ausgewogene Partnerschaften bauen', 'in die Tiefe gehen, dich dem Schweren stellen und teilen', 'nach Wahrheit suchen und Neues wagen', 'etwas Bleibendes erreichen und Verantwortung tragen', 'Neues für alle schaffen und Gemeinschaft bauen', 'Mitgefühl leben und für etwas Größeres da sein']
  .map(w => `Deine Wachstumsrichtung: ${w}. Der Südknoten gegenüber zeigt, was du schon kannst und wo du es dir bequem machst.`);
// Pluto bleibt viele Jahre in einem Zeichen und beschreibt eine Generation
export const PLUTO_ZEICHEN = { 3: 'Verschlossenheit und die Frage, wen man hereinlässt.', 4: 'Ein starkes Ich: Großzügigkeit kann in Selbstbezogenheit kippen.', 5: 'Hoher Anspruch: Genauigkeit kann in harte Selbstkritik kippen.', 6: 'Beziehungen und Gerechtigkeit, mit Mühe beim Entscheiden.', 7: 'Intensive Gefühle, Geheimnisse und Aufbegehren.', 8: 'Unruhe, Freiheitsdrang und Lust auf Risiko.', 9: 'Umbau von Strukturen: Pragmatismus kann starr werden.', 10: 'Neuaufbruch und Arbeit an einer besseren Zukunft.' };
// Kurze Deutung weiterer Punkte
export const PUNKT_TEXT = {
  suedknoten: ['Mitgebrachte Begabungen und Gewohnheiten. Sie tragen dich, können aber auch festhalten.', 'punkte'],
  glueck: ['Körper, Wohlergehen und dein Stand in der Welt. Klassisch ein Zeichen für Gedeihen.', 'punkte'],
  geist: ['Sinn und Richtung: wofür du hier bist und was du erreichen kannst.', 'punkte'],
  vertex: ['Ein Punkt für Begegnungen, die sich wie Schicksal anfühlen. Vor allem im Paarvergleich wichtig. Seine Bedeutung ist umstritten.', 'vertex'],
  ceres: ['Fürsorge und Nähren: wie du dich kümmerst und versorgen lässt.', 'asteroiden'],
  pallas: ['Klugheit: Urteilsvermögen und schöpferischer Verstand.', 'asteroiden'],
  juno: ['Partnerschaft: Grenzen, Teilen, Eifersucht und Nähe.', 'asteroiden'],
  vesta: ['Eigenständigkeit und Hingabe an etwas, das dir ganz gehört.', 'asteroiden'],
};
// Fixsterne: Länge zum Jahr 2000, geprüft mit Swiss Ephemeris; Präzession rund 1° in 72 Jahren
export const STERNE = [
  ['Aldebaran', 69.79, 'Zielstrebigkeit, Mut und Aufrichtigkeit. Kann stur machen.'],
  ['Algol', 56.17, 'Sehr intensive Gefühle und der Blick auf das, was man sonst verdrängt. Kann zu tiefer Einsicht führen.'],
  ['Regulus', 149.83, 'Sichtbarkeit, Würde und Führung. Kann Sonderbehandlung erwarten lassen.'],
  ['Spica', 203.84, 'Ein Talent, das du mit Geduld zum Blühen bringst.'],
  ['Antares', 249.75, 'Leidenschaft und Mut. Kann in Wettkampf und Streit kippen.'],
  ['Arcturus', 204.23, 'Eigene Wege gehen und andere führen, wo du schon warst.'],
  ['Vega', 285.3, 'Künstlerisches Gespür und Ideale. Achte darauf, am Boden zu bleiben.'],
  ['Fomalhaut', 333.85, 'Große Visionen. Sie brauchen Disziplin.'],
];
export function sternKontakte(punkte, jahr, ayanamsa = 0) {
  const out = [];
  for (const [name, lon, text] of STERNE) for (const p of punkte) {
    const orb = Math.abs(((p.lon - (lon + (jahr - 2000) * 0.01397 - ayanamsa) + 540) % 360) - 180);
    if (orb <= 1) out.push({ stern: name, punkt: p.name, orb, text });
  }
  return out.sort((a, b) => a.orb - b.orb);
}

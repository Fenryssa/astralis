import test from 'node:test';
import assert from 'node:assert/strict';
import { verteilung, wuerden, kette, rezeptionen, figuren } from '../js/analyse.js';

const p = (name, lon) => ({ name, lon });
test('Verteilung zählt Elemente und Qualitäten ohne Mondknoten', () => {
  const v = verteilung([p('Sonne', 5), p('Mond', 35), p('Mondknoten', 65)]);
  assert.deepEqual(v.el.map(x => x.length), [1, 1, 0, 0]);
  assert.deepEqual(v.qu.map(x => x.length), [1, 1, 0]);
});
test('Würden', () => {
  assert.deepEqual(wuerden('Sonne', 125), ['Domizil']);
  assert.deepEqual(wuerden('Sonne', 10), ['Erhöhung']);
  assert.deepEqual(wuerden('Merkur', 160), ['Domizil', 'Erhöhung']);
  assert.deepEqual(wuerden('Merkur', 340), ['Exil', 'Fall']);
  assert.deepEqual(wuerden('Pluto', 10), []);
});
test('Herrscherkette und gegenseitige Rezeption', () => {
  const l = [p('Sonne', 95), p('Mond', 125)]; // Sonne im Krebs, Mond im Löwen
  assert.deepEqual(kette('Sonne', l), { weg: ['Sonne', 'Mond'], zurueck: 'Sonne' });
  assert.deepEqual(rezeptionen(l), [['Sonne', 'Mond']]);
});
test('Aspektfiguren', () => {
  const arten = l => figuren(l).map(f => f.art).sort();
  assert.deepEqual(arten([p('A', 0), p('B', 120), p('C', 240)]), ['Großes Trigon']);
  assert.deepEqual(arten([p('A', 0), p('B', 180), p('C', 90)]), ['T-Quadrat']);
  assert.deepEqual(arten([p('A', 0), p('B', 90), p('C', 180), p('D', 270)]), ['Großes Kreuz']);
  assert.deepEqual(arten([p('A', 0), p('B', 60), p('C', 210)]), ['Yod']);
  assert.deepEqual(arten([p('A', 31), p('B', 40), p('C', 55)]), ['Stellium']);
});

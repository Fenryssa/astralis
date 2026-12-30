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
import * as AN from '../js/analyse.js';
test('Sekte, Triplizität, Grenzen, Gesichter und Zustand', () => {
  assert.equal(AN.taghoroskop(10, 100), true);   // Sonne über dem Horizont
  assert.equal(AN.taghoroskop(150, 100), false);
  assert.equal(AN.triplizitaet(5, true).haupt, 'Sonne');
  assert.equal(AN.triplizitaet(35, false).haupt, 'Mond');
  assert.equal(AN.grenze(0), 'Jupiter');
  assert.equal(AN.grenze(29.9), 'Saturn');
  assert.equal(AN.gesicht(0), 'Mars');
  assert.equal(AN.gesicht(359), 'Mars');
  for (const z of AN.GRENZEN) assert.equal(z.at(-1)[1], 30);
  assert.ok(AN.feinwuerden('Mond', 5, true).peregrin);
  assert.deepEqual(AN.zustand({ name: 'Merkur', lon: 12, retro: true, haus: 4 }, 10), ['Verbrannt', 'Rückläufig', 'Eckhaus']);
});

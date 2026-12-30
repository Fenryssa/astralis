import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { setzeTabelle, asteroid, lilith, vertex, zusatzpunkte } from '../js/punkte.js';

const b = fs.readFileSync(new URL('../data/asteroiden.bin', import.meta.url));
setzeTabelle(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength));
const nah = (x, y, max, was) => assert.ok(Math.abs(((x - y + 540) % 360) - 180) < max, `${was}: ${x} statt ${y}`);
// Referenzwerte: Swiss Ephemeris 2.10, jeweils 13:30 UT (Chiron, Ceres, Pallas, Juno, Vesta, mittleres Apogäum)
const REF = {
  '1921-04-03': [10.0938, 93.9459, 50.4476, 281.3956, 358.6649, 299.1723],
  '1994-05-16': [153.0528, 67.6396, 20.1312, 198.6603, 45.865, 34.3912],
  '2030-10-09': [45.8051, 51.2572, 328.5601, 272.7475, 70.0622, 75.4056],
  '2088-01-30': [78.3115, 238.4682, 188.6178, 332.968, 332.9093, 247.2278],
};
test('Asteroiden aus der Tabelle und Lilith passen zur Referenz', () => {
  for (const [d, r] of Object.entries(REF)) {
    const t = new Date(`${d}T13:30:00Z`);
    ['chiron', 'ceres', 'pallas', 'juno', 'vesta'].forEach((n, i) => nah(asteroid(n, t), r[i], 0.02, `${d} ${n}`));
    nah(lilith(t), r[5], 0.15, `${d} Lilith`);
  }
  assert.equal(asteroid('chiron', new Date('1850-01-01')), null);
});
test('Vertex und Lose', () => {
  // Swiss Ephemeris für 16.05.1994 06:30 UT, Berlin
  const t = new Date('1994-05-16T06:30:00Z');
  const pl = [{ name: 'Sonne', lon: 55 }, { name: 'Mond', lon: 115 }, { name: 'Mondknoten', lon: 10 }];
  const z = Object.fromEntries(zusatzpunkte(t, pl, { asc: 100 }, 52.524, 13.411).map(p => [p.id, p.lon]));
  assert.equal(z.suedknoten, 190);
  assert.equal(z.glueck, 160); // Sonne 45° über dem Aszendenten -> Tagesgeburt: AC + (Mond - Sonne)
  assert.equal(z.geist, 40);
  nah(vertex(t, 52.524, 13.411), 240.4062, 0.02, 'Vertex');
});

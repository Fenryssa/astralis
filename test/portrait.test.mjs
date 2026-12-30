import test from 'node:test';
import assert from 'node:assert/strict';
import { staerkste, bilanz, punkte } from '../js/portrait.js';

const planeten = [{ name: 'Sonne', lon: 130, haus: 1 }, { name: 'Mond', lon: 40, haus: 10 }, { name: 'Mars', lon: 220, haus: 4 }, { name: 'Uranus', lon: 10, haus: 2 }];
const asp = (a, b, winkel, orb) => ({ a: { name: a }, b: { name: b }, name: 'x', winkel, orb });

test('Intensität nach Orb', () => assert.deepEqual([0.5, 3, 6].map(punkte), [3, 2, 1]));

test('stärkste Faktoren', () => {
  const s = staerkste(planeten, { asc: 125 }, []);
  assert.equal(s[0].name, 'Sonne'); // Licht, Chart-Herrscher, Eckhaus, Domizil
  assert.equal(s.length, 3);
});

test('Bilanz trennt Stärken und Herausforderungen', () => {
  const b = bilanz(planeten, [asp('Sonne', 'Mond', 90, 1), asp('Mond', 'Mars', 120, 1), asp('Uranus', 'Neptun', 90, 1), asp('Sonne', 'Mars', 0, 1)]);
  assert.ok(b.schwer.some(x => x.titel === 'Sonne x Mond'));
  assert.ok(b.gut.some(x => x.titel === 'Mond x Mars'));
  assert.ok(![...b.gut, ...b.schwer].some(x => /Neptun|Sonne x Mars/.test(x.titel)));
});

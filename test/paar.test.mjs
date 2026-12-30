import test from 'node:test';
import assert from 'node:assert/strict';
import * as P from '../js/paar.js';
import { positionen, zuUTC } from '../js/astro.js';

test('Mitte, Zwischenaspekte, Composite, Davison', () => {
  assert.equal(P.mitte(350, 30), 10);
  assert.equal(P.mitte(30, 350), 10);
  const z = P.zwischen([{ name: 'Sonne', lon: 10 }], [{ name: 'Mond', lon: 131 }]);
  assert.equal(z[0].winkel, 120);
  const a = { zeitpunkt: zuUTC('1990-01-01', '12:00', 'UTC'), lat: 50, lon: 170 };
  const b = { zeitpunkt: zuUTC('1990-01-03', '12:00', 'UTC'), lat: 40, lon: -170 };
  const d = P.davison(a, b);
  assert.equal(d.zeitpunkt.toISOString(), '1990-01-02T12:00:00.000Z');
  assert.equal(Math.abs(d.lon), 180);
  assert.equal(d.lat, 45);
  const c = P.composite(positionen(a.zeitpunkt), positionen(b.zeitpunkt));
  assert.equal(c.length, positionen(a.zeitpunkt).length);
});
test('Gemeinsame Phasen kommen bei gleichen Menschen vor', () => {
  const p = positionen(zuUTC('1994-05-16', '08:30', 'Europe/Berlin')).slice(0, 4);
  const von = Date.UTC(2026, 0, 1);
  const l = P.gemeinsamePhasen(p, p, von, von + 730 * 864e5);
  assert.ok(l.length > 0);
  assert.ok(l.every(x => x.a.length && x.b.length));
});

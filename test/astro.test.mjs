import test from 'node:test';
import assert from 'node:assert/strict';
import * as a from '../js/astro.js';

const zeit = a.zuUTC('1994-05-16', '08:30', 'Europe/Berlin');
test('Sommerzeit wird berücksichtigt', () => assert.equal(zeit.toISOString(), '1994-05-16T06:30:00.000Z'));
test('Positionen stimmen mit der Referenz (Vibecode-Vorschau) überein', () => {
  const soll = [55.167, 117.6, 72.267, 84.233, 24.2, 217.8, 341.233, 296.233, 293.233, 236.733];
  a.positionen(zeit).slice(0, 10).forEach((p, i) => assert.ok(Math.abs(p.lon - soll[i]) < 0.1, `${p.name}: ${p.lon}`));
});
test('Häuser: Krebs-Aszendent, Sonne im 11. Haus, Spitzen in Reihenfolge', () => {
  const x = a.achsen(zeit, 52.524, 13.411), h = a.placidus(x);
  assert.equal(Math.floor(x.asc / 30), 3);
  assert.equal(a.haus(55.167, h), 11);
  assert.ok(Math.abs(h.reduce((s, c, i) => s + a.mod(h[(i + 1) % 12] - c), 0) - 360) < 1e-6);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import * as Z from '../js/zeit.js';

const u = s => Date.parse(s);
const nah = (t, s, tage) => assert.ok(Math.abs(t - u(s)) < tage * Z.TAG, `${new Date(t).toISOString()} statt ${s}`);
// Vergleichstermine aus dem astronomischen Kalender 2026
test('Neumond, Finsternis, Rückläufigkeit und Zeichenwechsel', () => {
  const m = Z.mondphasen(u('2026-01-01'), u('2026-12-31'));
  assert.ok(m.length >= 24 && m.length <= 26);
  const f = Z.finsternisse(u('2026-01-01'), u('2026-12-31'));
  assert.equal(f.length, 4);
  nah(f.find(x => x.art === 'Sonnenfinsternis, total').t, '2026-08-12T17:46:00Z', 0.02);
  const r = Z.ruecklaeufe(['Merkur'], u('2026-01-01'), u('2026-12-31'));
  assert.equal(r.length, 6);
  nah(r[0].t, '2026-02-26T06:00:00Z', 1);
  const w = Z.zeichenwechsel(['Saturn'], u('2026-01-01'), u('2026-12-31'));
  assert.equal(w[0].zeichen, 0); // Saturn geht in den Widder
  nah(w[0].t, '2026-02-14T00:00:00Z', 1);
});
test('Transit, Return und Lebenszyklen', () => {
  const g = u('1994-05-16T06:30:00Z'), lon = Z.laenge('Sonne', g);
  const s = Z.solar(lon, g, 2027);
  assert.ok(Math.abs(Z.diff(Z.laenge('Sonne', s), lon)) < 0.01);
  nah(s, '2027-05-16T06:00:00Z', 1);
  const tr = Z.transitTermine(['Sonne'], [{ name: 'X', lon }], u('2027-05-01'), u('2027-06-01'));
  assert.equal(tr[0].winkel, 0);
  nah(tr[0].t, new Date(s).toISOString(), 0.01);
  const z = Z.lebenszyklen(Object.fromEntries(['Jupiter', 'Saturn', 'Uranus', 'Neptun', 'Pluto'].map(n => [n, Z.laenge(n, g)])), g);
  const saturn = z.find(x => x.name === 'Saturn-Return');
  assert.ok(Z.alter(g, saturn.von) >= 28 && Z.alter(g, saturn.von) <= 30);
});
test('Profektion, Firdaria, Releasing, Progression', () => {
  assert.equal(Z.profektionsHaus(34), 11);
  assert.equal(Z.alter(u('1994-05-16'), u('2026-05-15')), 31);
  assert.equal(Z.alter(u('1994-05-16'), u('2026-05-16')), 32);
  const f = Z.firdaria(0, true);
  assert.equal(f[0].herr, 'Sonne');
  assert.equal(f[0].teile[1].herr, 'Venus');
  assert.equal(Z.firdaria(0, false)[0].herr, 'Mond');
  assert.equal(Math.round(f[9].von / Z.JAHR), 75);
  const r = Z.releasing(0, 3);
  assert.equal(r[0].zeichen, 3);
  assert.equal(Math.round(r[0].bis / Z.TAG), 25 * 360);
  // 25 Jahre Krebs: nach einem Umlauf springt die Folge in den Steinbock
  assert.equal(r[0].teile.find(x => x.sprung).zeichen, 9);
  assert.equal(Math.round((Z.progressionsZeit(0, 30 * Z.JAHR)) / Z.TAG), 30);
});

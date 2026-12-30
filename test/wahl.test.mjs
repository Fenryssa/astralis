import test from 'node:test';
import assert from 'node:assert/strict';
import * as W from '../js/wahl.js';
import { laenge, diff, TAG } from '../js/zeit.js';

const u = s => Date.parse(s);
test('Zeichenende und nächster Aspekt', () => {
  const t = u('2026-03-01T00:00:00Z'), e = W.zeichenEnde('Mond', t);
  assert.notEqual(Math.floor(laenge('Mond', t) / 30), Math.floor(laenge('Mond', e + 12e4) / 30));
  assert.ok(e - t < 3 * TAG);
  const a = W.naechsterAspekt('Mond', 'Sonne', t, t + 30 * TAG);
  assert.ok(Math.abs(Math.abs(diff(laenge('Mond', a.t), laenge('Sonne', a.t))) - a.winkel) < 0.05);
});
test('Horary und Terminwahl', () => {
  const h = W.horary(u('2026-06-10T10:00:00Z'), 52.5, 13.4, 7);
  assert.ok(['ja', 'muehe', 'umweg', 'nein', 'selbst'].includes(h.urteil));
  const l = W.sucheZeiten('2026-06-01', 10, 52.5, 13.4, 'Europe/Berlin', 'liebe');
  assert.equal(l.length, 10);
  assert.ok(l[0].wert >= l[9].wert);
  // Vorausberechnung und Einzelbewertung stimmen überein
  assert.equal(W.bewerteZeit(l[0].t, 52.5, 13.4, 'liebe').wert, l[0].wert);
});
test('Geburtszeit eingrenzen liefert Fenster', () => {
  const p = { datum: '1994-05-16', lat: 52.5, lon: 13.4, tz: 'Europe/Berlin' };
  const l = W.eingrenzen(p, '06:00', '12:00', [{ art: 'umzug', datum: '2012-09-01' }, { art: 'beruf', datum: '2018-03-15' }, { art: 'beziehung', datum: '2021-07-20' }]);
  assert.equal(l.length, 91);
  const f = W.fenster(l);
  assert.ok(f.length >= 1 && f.length <= 3);
  assert.ok(f[0].wert >= f.at(-1).wert);
});

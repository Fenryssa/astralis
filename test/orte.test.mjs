import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as O from '../js/orte.js';
import { achsen, positionen, zuUTC } from '../js/astro.js';
import * as A from '../vendor/astronomy.js';

const t = zuUTC('1994-05-16', '08:30', 'Europe/Berlin');
test('MC-Linie: dort steht die Sonne am MC', () => {
  const s = O.linien(t)[0], sonne = positionen(t)[0].lon;
  const d = (a, b) => Math.abs(((a - b + 540) % 360) - 180);
  assert.ok(d(achsen(t, 0, s.mc).mc, sonne) < 0.1);
});
test('AC-Linie: dort steht die Sonne am Horizont', () => {
  const s = O.linien(t)[0];
  for (const [lon, lat] of [s.AC[40], s.DC[100]]) {
    const o = new A.Observer(lat, lon, 0), e = A.Equator(A.Body.Sun, t, o, true, true);
    assert.ok(Math.abs(A.Horizon(t, o, e.ra, e.dec).altitude) < 0.05);
  }
});
test('Nähe, Kreuzungen, Bewertung, Karte', () => {
  const l = O.linien(t), [lon, lat] = l[0].AC[80];
  const n = O.naehe(l, lat, lon);
  assert.ok(n.find(x => x.planet === 'Sonne' && x.winkel === 'AC').km < 5);
  for (const k of O.kreuzungen(l).slice(0, 20)) {
    const x = O.naehe(l, k.lat, k.lon).find(y => y.planet === k.a && y.winkel === k.wa);
    assert.ok(x.km < 60, JSON.stringify([k, x]));
  }
  assert.ok(O.bewerte([{ planet: 'Venus', winkel: 'DC', km: 0 }], 'liebe').wert === 1);
  assert.ok(O.weltPfade(JSON.parse(fs.readFileSync(new URL('../data/welt.json', import.meta.url)))).startsWith('M'));
});

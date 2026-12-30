import test from 'node:test';
import assert from 'node:assert/strict';
import { boardUrl, STIL } from '../js/stil.js';

test('Board-Links', () => {
  const soll = 'https://www.pinterest.com/anna/alltag/';
  for (const e of [soll, 'de.pinterest.com/anna/alltag/?invite=1', 'https://pinterest.de/anna/alltag', 'anna/alltag']) assert.equal(boardUrl(e), soll, e);
  for (const e of ['', 'https://pin.it/abc123', 'https://www.pinterest.com/pin/12345/', 'https://evil.example/anna/alltag', 'javascript:alert(1)']) assert.equal(boardUrl(e), '', e);
});

test('zwölf Zeichen mit je vier Suchen', () => {
  assert.equal(STIL.length, 12);
  for (const s of STIL) { assert.equal(s.suche.length, 4); assert.ok(s.farben.every(f => f[1])); }
});

test('Jedes Venuszeichen hat eigene Bilder, die es gibt und offline bereitliegen', async () => {
  const fs = await import('node:fs'), { BOARDS } = await import('../js/stil.js');
  const sw = fs.readFileSync(new URL('../sw.js', import.meta.url), 'utf8');
  for (let z = 0; z < 12; z++) {
    assert.ok(BOARDS[z]?.length >= 7, `Zeichen ${z}`);
    for (const n of BOARDS[z]) {
      assert.ok(fs.existsSync(new URL(`../img/stil/${n}.webp`, import.meta.url)), n);
      assert.ok(sw.includes(`img/stil/${n}.webp`), n);
    }
  }
});

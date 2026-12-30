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

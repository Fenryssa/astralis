import test from 'node:test';
import assert from 'node:assert/strict';
import { ASZENDENT, IM_ZEICHEN, IM_HAUS } from '../js/deutungen.js';
import { PLANETEN } from '../js/astro.js';

test('Für jeden Planeten und Mondknoten gibt es 12 eigene Zeichen- und Haustexte', () => {
  const namen = [...PLANETEN.map(p => p[0]), 'Mondknoten'];
  const alle = [...ASZENDENT];
  assert.equal(ASZENDENT.length, 12);
  for (const n of namen) for (const tabelle of [IM_ZEICHEN, IM_HAUS]) {
    assert.equal(tabelle[n]?.length, 12, n);
    alle.push(...tabelle[n]);
  }
  assert.equal(new Set(alle).size, alle.length, 'doppelte Texte');
});

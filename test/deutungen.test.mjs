import test from 'node:test';
import assert from 'node:assert/strict';
import { IM_ZEICHEN, aspektText } from '../js/deutungen.js';
import { ZEICHEN_H, HAUS_H } from '../js/heindel.js';
import { TRANSIT_HAUS } from '../js/leo.js';

test('Jede Tabelle hat zwölf eigene Texte pro Planet', () => {
  for (const t of [IM_ZEICHEN, ZEICHEN_H, HAUS_H, TRANSIT_HAUS])
    for (const [n, liste] of Object.entries(t)) assert.equal(new Set(liste.filter(Boolean)).size, 12, n);
});
test('Alle Planeten außer Pluto haben Zeichen- und Haustexte', () => {
  for (const n of ['Sonne', 'Mond', 'Merkur', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptun']) {
    assert.ok(IM_ZEICHEN[n] || ZEICHEN_H[n], n);
    assert.ok(HAUS_H[n], n);
  }
  assert.ok(ZEICHEN_H.Aszendent);
});
test('Ohne Quelle (Pluto) entsteht kein Text', () => {
  assert.equal(ZEICHEN_H.Pluto, undefined);
  assert.equal(HAUS_H.Pluto, undefined);
  assert.equal(aspektText('Sonne', 'Pluto', 'fluss'), '');
  assert.match(aspektText('Sonne', 'Saturn', 'neutral'), /^Schwierig/);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { IM_ZEICHEN, aspektText } from '../js/deutungen.js';
import { ZEICHEN_H, HAUS_H } from '../js/heindel.js';
import { TRANSIT_HAUS } from '../js/leo.js';
import { KNOTEN_HAUS, TRANSIT_BRINGT } from '../js/rest.js';
import { LANG } from '../js/lang.js';
import { LANG_ZEICHEN, LANG_HAUS } from '../js/lang2.js';
import { LANG_ZEICHEN2, LANG_HAUS2 } from '../js/lang3.js';

test('Jede Tabelle hat zwölf eigene Texte pro Planet', () => {
  for (const t of [IM_ZEICHEN, ZEICHEN_H, HAUS_H, TRANSIT_HAUS, LANG, LANG_ZEICHEN, LANG_HAUS, LANG_ZEICHEN2, LANG_HAUS2])
    for (const [n, liste] of Object.entries(t)) assert.equal(new Set(liste.filter(Boolean)).size, 12, n);
});
test('Alle Planeten außer Pluto haben Zeichen- und Haustexte', () => {
  for (const n of ['Sonne', 'Mond', 'Merkur', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptun']) {
    assert.ok(IM_ZEICHEN[n] || ZEICHEN_H[n], n);
    assert.ok(HAUS_H[n], n);
  }
  assert.ok(ZEICHEN_H.Aszendent);
});
test('Pluto hat weder Zeichen- noch Aspekttext', () => {
  assert.equal(ZEICHEN_H.Pluto, undefined);
  assert.equal(HAUS_H.Pluto, undefined);
  assert.equal(aspektText('Sonne', 'Pluto', 'fluss'), '');
  assert.match(aspektText('Sonne', 'Saturn', 'neutral'), /^Schwierig/);
});
test('Mondknoten-Häuser und Transit-Grundtexte sind vollständig', () => {
  assert.equal(new Set(KNOTEN_HAUS).size, 12);
  assert.equal(Object.keys(TRANSIT_BRINGT).length, 10);
});

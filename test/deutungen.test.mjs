import test from 'node:test';
import assert from 'node:assert/strict';
import { IM_ZEICHEN, aspektText } from '../js/deutungen.js';
import { ZEICHEN_H, HAUS_H } from '../js/heindel.js';
import { TRANSIT_HAUS } from '../js/leo.js';
import { KNOTEN_HAUS, TRANSIT_BRINGT } from '../js/rest.js';
import { LANG } from '../js/lang.js';
import { LANG_ZEICHEN, LANG_HAUS } from '../js/lang2.js';
import { LANG_ZEICHEN2, LANG_HAUS2 } from '../js/lang3.js';
import { langAspekt } from '../js/lang4.js';
import * as H from '../js/haeuser.js';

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
test('Jedes Planetenpaar hat ausführliche Aspekttexte', () => {
  const p = ['Sonne', 'Mond', 'Merkur', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptun'];
  for (let i = 0; i < p.length; i++) for (let j = i + 1; j < p.length; j++) {
    const n = `${p[i]} ${p[j]}`;
    assert.ok(langAspekt(p[i], p[j], 'neutral').length > 80, n);
    assert.ok(langAspekt(p[j], p[i], 'fluss').length > 80, n);
    // Sonne, Merkur und Venus stehen nie weit genug auseinander für einen Spannungsaspekt.
    const nah = ['Sonne Merkur', 'Sonne Venus', 'Merkur Venus'].includes(n);
    assert.equal(langAspekt(p[i], p[j], 'spannung') === '', nah, n);
  }
  assert.equal(langAspekt('Sonne', 'Pluto', 'fluss'), '');
});
test('Häuser-Überblick ist für alle zwölf Häuser und Zeichen vollständig', () => {
  for (const t of [H.HAUS_NAME, H.HAUS_KURZ, H.HAUS_LANG, H.ZEICHEN_FARBE, H.LENKT, H.SPITZE[3], H.SPITZE[5]]) assert.equal(t.length, 12);
  assert.equal(H.ECKEN.length, 4);
  assert.equal(Object.keys(H.GELD).length, 9);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { IM_ZEICHEN, SCHLAGWORT, aspektText } from '../js/deutungen.js';

test('Sonne und Mond haben für alle Zeichen einen Text mit Quelle', () => {
  for (const n of ['Sonne', 'Mond']) assert.equal(new Set(IM_ZEICHEN[n]).size, 12, n);
});
test('Ohne Quelle (Pluto) entsteht kein Text', () => {
  assert.equal(SCHLAGWORT.Pluto, undefined);
  assert.equal(aspektText('Sonne', 'Pluto', 'fluss'), '');
  assert.match(aspektText('Sonne', 'Saturn', 'neutral'), /^Schwierig/);
});

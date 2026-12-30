import test from 'node:test';
import assert from 'node:assert/strict';
import * as P from '../js/punkttexte.js';

test('Listen sind vollständig und Fixsterne treffen', () => {
  for (const l of [P.CHIRON_ZEICHEN, P.CHIRON_HAUS, P.LILITH_ZEICHEN, P.KNOTEN_ZEICHEN]) assert.equal(l.length, 12);
  const k = P.sternKontakte([{ name: 'Sonne', lon: 150.2 }, { name: 'Mond', lon: 10 }], 2026);
  assert.deepEqual(k.map(x => [x.stern, x.punkt]), [['Regulus', 'Sonne']]);
});

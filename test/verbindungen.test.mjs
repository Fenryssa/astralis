import test from 'node:test';
import assert from 'node:assert/strict';
import { aspektText, transitText } from '../js/verbindungen.js';
import { PLANETEN } from '../js/astro.js';

const namen = PLANETEN.map(p => p[0]);
test('Jedes Planetenpaar hat Texte für alle drei Aspektarten', () => {
  for (const a of namen) for (const b of namen) if (a !== b) for (const art of ['neutral', 'fluss', 'spannung'])
    assert.ok(aspektText(a, b, art), `${a}-${b} ${art}`);
});
test('Jeder Transit hat einen Text', () => {
  for (const a of namen) for (const b of namen) assert.ok(transitText(a, b), `${a} auf ${b}`);
});

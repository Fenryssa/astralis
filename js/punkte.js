// Zusatzpunkte: Südknoten, Lose, Lilith, Vertex, Chiron und vier Asteroiden. Keine DOM-Zugriffe.
import { mod, achsen as achsenFuer } from './astro.js';
import { taghoroskop } from './analyse.js';

export const ZUSATZ = [
  ['suedknoten', 'Südknoten', '☋'], ['glueck', 'Glückspunkt', '⊗'], ['geist', 'Geistpunkt', '⊕'], ['lilith', 'Lilith', '⚸'], ['vertex', 'Vertex', 'Vx'],
  ['chiron', 'Chiron', '⚷'], ['ceres', 'Ceres', '⚳'], ['pallas', 'Pallas', '⚴'], ['juno', 'Juno', '⚵'], ['vesta', 'Vesta', '⚶'],
];
const KOERPER = ['chiron', 'ceres', 'pallas', 'juno', 'vesta'];
const START = 2415020.5, SCHRITT = 10; // 1.1.1900, alle zehn Tage (Swiss Ephemeris, scheinbare geozentrische Länge)
let tabelle = null;
export const setzeTabelle = puffer => { tabelle = new Uint16Array(puffer); };

export function asteroid(name, date) {
  const k = KOERPER.indexOf(name), n = tabelle ? tabelle.length / KOERPER.length : 0;
  const x = (date.getTime() / 864e5 + 2440587.5 - START) / SCHRITT, i = Math.floor(x), t = x - i;
  if (k < 0 || !n || i < 1 || i > n - 3) return null;
  const wert = j => tabelle[k * n + j] * 360 / 65536;
  const p1 = wert(i);
  const nah = w => p1 + ((w - p1 + 540) % 360) - 180;
  const p0 = nah(wert(i - 1)), p2 = nah(wert(i + 1)), p3 = nah(wert(i + 2));
  // Catmull-Rom zwischen den Stützstellen
  return mod(p1 + 0.5 * t * (p2 - p0 + t * (2 * p0 - 5 * p1 + 4 * p2 - p3 + t * (3 * (p1 - p2) + p3 - p0))));
}

// Mittlere Lilith: der erdfernste Punkt der Mondbahn
export function lilith(date) {
  const T = (date.getTime() / 864e5 + 2440587.5 - 2451545) / 36525;
  return mod(263.3532465 + 4069.0137287 * T - 0.01032 * T * T);
}

export function vertex(date, lat, lon) {
  // Der Vertex ist der "Aszendent" der Gegenseite für die Komplementbreite.
  return achsenFuer(date, 90 - lat, lon + 180).asc;
}

// planeten: unveränderte tropische Positionen; ax: Achsen oder null
export function zusatzpunkte(date, planeten, ax, lat, lon) {
  const l = name => planeten.find(p => p.name === name).lon;
  const werte = { suedknoten: mod(l('Mondknoten') + 180), lilith: lilith(date) };
  if (ax) {
    const tag = taghoroskop(l('Sonne'), ax.asc), d = l('Mond') - l('Sonne');
    werte.glueck = mod(ax.asc + (tag ? d : -d));
    werte.geist = mod(ax.asc + (tag ? -d : d));
    werte.vertex = vertex(date, lat, lon);
  }
  for (const n of KOERPER) { const w = asteroid(n, date); if (w !== null) werte[n] = w; }
  return ZUSATZ.filter(([id]) => werte[id] !== undefined).map(([id, name, sym]) => ({ id, name, sym, lon: werte[id], punkt: true }));
}

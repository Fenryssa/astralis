// Rechnen für zwei Menschen: Aspekte zwischen Charts, Composite, Davison, gemeinsame Phasen
import { mod, aspekt, positionen, achsen } from './astro.js';
import { diff, transitTermine } from './zeit.js';

export const mitte = (a, b) => mod(a + diff(b, a) / 2);

// Aspekte zwischen den Punkten zweier Menschen [{name, lon}]
export function zwischen(a, b, orb = 5) {
  const out = [];
  for (const x of a) for (const y of b) {
    const t = aspekt(x.lon, y.lon, orb);
    if (t) out.push({ a: x.name, b: y.name, winkel: t.winkel, name: t.name, art: t.art, orb: t.orb });
  }
  return out.sort((x, y) => x.orb - y.orb);
}

// Composite: für jedes Paar die Mitte auf dem kürzeren Bogen
export const composite = (a, b) => a.map(x => ({ name: x.name, sym: x.sym, lon: mitte(x.lon, b.find(y => y.name === x.name).lon) }));

// Davison: Mitte in Zeit und Ort
export function davison(a, b) {
  const t = new Date((a.zeitpunkt.getTime() + b.zeitpunkt.getTime()) / 2);
  const lat = (a.lat + b.lat) / 2, lon = mod(a.lon + diff(b.lon, a.lon) / 2 + 180) - 180;
  return { zeitpunkt: t, lat, lon, planeten: positionen(t).filter(x => x.name !== 'Mondknoten'), achsen: achsen(t, lat, lon) };
}

// Monate, in denen ein langsamer Planet bei beiden etwas Persönliches berührt
export function gemeinsamePhasen(a, b, von, bis) {
  const je = punkte => {
    const m = new Map();
    for (const x of transitTermine(['Jupiter', 'Saturn'], punkte, von, bis).filter(x => [0, 90, 120, 180].includes(x.winkel))) {
      const d = new Date(x.t), key = `${x.planet}|${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}`;
      m.set(key, [...(m.get(key) || []), x]);
    }
    return m;
  };
  const A = je(a), B = je(b);
  return [...A.keys()].filter(k => B.has(k)).map(k => {
    const [planet, monat] = k.split('|'), alle = [...A.get(k), ...B.get(k)];
    return { planet, monat, schwer: alle.some(x => x.winkel === 90 || x.winkel === 180), a: A.get(k), b: B.get(k) };
  }).sort((x, y) => x.monat.localeCompare(y.monat));
}

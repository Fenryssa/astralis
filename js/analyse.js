// Berechnungen für die Analyse: Verteilung, Würden, Herrscherketten, Aspektfiguren.
import { HERRSCHER } from './texte.js';

const zz = lon => Math.floor((((lon % 360) + 360) % 360) / 30);
export const ELEMENTE = ['Feuer', 'Erde', 'Luft', 'Wasser'];
export const QUALITAETEN = ['Kardinal', 'Fix', 'Veränderlich'];

export function verteilung(planeten) {
  const el = [[], [], [], []], qu = [[], [], []];
  for (const p of planeten) if (p.name !== 'Mondknoten') { el[zz(p.lon) % 4].push(p.name); qu[zz(p.lon) % 3].push(p.name); }
  return { el, qu };
}

// Nach Alan Leo, How to Judge a Nativity. Zeichen: 0 = Widder.
const EIGEN = { Sonne: [4], Mond: [3], Merkur: [2, 5], Venus: [1, 6], Mars: [0, 7], Jupiter: [8, 11], Saturn: [9, 10] };
const ERHOEHT = { Sonne: 0, Mond: 1, Merkur: 5, Venus: 11, Mars: 9, Jupiter: 3, Saturn: 6 };
export function wuerden(name, lon) {
  if (!EIGEN[name]) return [];
  const z = zz(lon), g = (z + 6) % 12;
  return [[EIGEN[name].includes(z), 'Domizil'], [ERHOEHT[name] === z, 'Erhöhung'], [EIGEN[name].includes(g), 'Exil'], [ERHOEHT[name] === g, 'Fall']].filter(x => x[0]).map(x => x[1]);
}

// Herrscherkette: vom Planeten zum Herrscher seines Zeichens, bis sich etwas wiederholt
export function kette(name, planeten) {
  const weg = [name];
  for (;;) {
    const p = planeten.find(x => x.name === weg.at(-1));
    const h = HERRSCHER[zz(p.lon)];
    if (weg.includes(h)) return { weg, zurueck: h };
    weg.push(h);
  }
}

export function rezeptionen(planeten) {
  const l = planeten.filter(p => EIGEN[p.name]), out = [];
  for (let i = 0; i < l.length; i++) for (let j = i + 1; j < l.length; j++)
    if (HERRSCHER[zz(l[i].lon)] === l[j].name && HERRSCHER[zz(l[j].lon)] === l[i].name) out.push([l[i].name, l[j].name]);
  return out;
}

const abstand = (a, b) => { const d = Math.abs(a - b) % 360; return d > 180 ? 360 - d : d; };

// Figuren aus den zehn Planeten. Orben wie bei den Hauptaspekten, beim Yod 3° für das Quinkunx.
export function figuren(planeten) {
  const p = planeten.filter(x => x.name !== 'Mondknoten');
  const ist = (a, b, winkel, orb) => Math.abs(abstand(a.lon, b.lon) - winkel) <= orb;
  const opp = (a, b) => ist(a, b, 180, 7), qua = (a, b) => ist(a, b, 90, 6), tri = (a, b) => ist(a, b, 120, 6), sex = (a, b) => ist(a, b, 60, 4), qui = (a, b) => ist(a, b, 150, 3);
  const out = [], kreuze = [];
  const namen = l => l.map(x => x.name);
  const vier = [], drei = [];
  for (let a = 0; a < p.length; a++) for (let b = a + 1; b < p.length; b++) for (let c = b + 1; c < p.length; c++) {
    drei.push([p[a], p[b], p[c]]);
    for (let d = c + 1; d < p.length; d++) vier.push([p[a], p[b], p[c], p[d]]);
  }
  for (const [a, b, c, d] of vier)
    for (const [w, x, y, z] of [[a, b, c, d], [a, c, b, d], [a, d, b, c]])
      if (opp(w, x) && opp(y, z) && qua(w, y) && qua(w, z) && qua(x, y) && qua(x, z)) kreuze.push(namen([a, b, c, d]));
  for (const k of kreuze) out.push({ art: 'Großes Kreuz', planeten: k });
  for (const t of drei) {
    const [a, b, c] = t;
    if (tri(a, b) && tri(a, c) && tri(b, c)) out.push({ art: 'Großes Trigon', planeten: namen(t) });
    for (const [x, y, s] of [[a, b, c], [a, c, b], [b, c, a]]) {
      // T-Quadrate, die schon in einem Kreuz stecken, nicht doppelt nennen
      if (opp(x, y) && qua(x, s) && qua(y, s) && !kreuze.some(k => t.every(q => k.includes(q.name)))) out.push({ art: 'T-Quadrat', planeten: namen([x, y, s]), spitze: s.name });
      if (sex(x, y) && qui(x, s) && qui(y, s)) out.push({ art: 'Yod', planeten: namen([x, y, s]), spitze: s.name });
    }
  }
  for (let z = 0; z < 12; z++) {
    const drin = p.filter(x => zz(x.lon) === z);
    if (drin.length >= 3) out.push({ art: 'Stellium', planeten: namen(drin), zeichen: z });
  }
  return out;
}

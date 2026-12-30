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

// Traditionelle Feinbewertung. Tabellen: Triplizität (Dorotheus), ägyptische Grenzen, Gesichter in chaldäischer Folge (Lilly).
const TRIPL = [['Sonne', 'Jupiter', 'Saturn'], ['Venus', 'Mond', 'Mars'], ['Saturn', 'Merkur', 'Jupiter'], ['Venus', 'Mars', 'Mond']];
const KURZ = { J: 'Jupiter', V: 'Venus', M: 'Merkur', A: 'Mars', S: 'Saturn' };
export const GRENZEN = ['J6 V12 M20 A25 S30', 'V8 M14 J22 S27 A30', 'M6 J12 V17 A24 S30', 'A7 V13 M19 J26 S30', 'J6 V11 S18 M24 A30', 'M7 V17 J21 A28 S30',
  'S6 M14 J21 V28 A30', 'A7 V11 M19 J24 S30', 'J12 V17 M21 S26 A30', 'M7 J14 V22 S26 A30', 'M7 V13 J20 A25 S30', 'V12 J16 M19 A28 S30']
  .map(z => z.split(' ').map(x => [KURZ[x[0]], +x.slice(1)]));
const CHALD = ['Mars', 'Sonne', 'Venus', 'Merkur', 'Mond', 'Saturn', 'Jupiter'];
const imZ = lon => (((lon % 30) + 30) % 30);

// Tag: Die Sonne steht über dem Horizont (Häuser 7 bis 12).
export const taghoroskop = (sonne, asc) => ((((sonne - asc) % 360) + 360) % 360) >= 180;
export const triplizitaet = (lon, tag) => { const t = TRIPL[zz(lon) % 4]; return { haupt: t[tag ? 0 : 1], neben: t[tag ? 1 : 0], mit: t[2] }; };
export const grenze = lon => GRENZEN[zz(lon)].find(g => imZ(lon) < g[1])[0];
export const gesicht = lon => CHALD[(zz(lon) * 3 + Math.floor(imZ(lon) / 10)) % 7];

// Alle Würden eines klassischen Planeten; peregrin = ohne jede Würde
export function feinwuerden(name, lon, tag) {
  if (!EIGEN[name]) return null;
  const hat = wuerden(name, lon), t = triplizitaet(lon, tag);
  const liste = hat.filter(w => w === 'Domizil' || w === 'Erhöhung');
  if ([t.haupt, t.neben, t.mit].includes(name)) liste.push('Triplizität');
  if (grenze(lon) === name) liste.push('Grenze');
  if (gesicht(lon) === name) liste.push('Gesicht');
  return { liste, peregrin: !liste.length, grenze: grenze(lon), gesicht: gesicht(lon) };
}

// Sekte: passt der Planet zur Tages- oder Nachtgeburt? Merkur zählt zum Tag, wenn er vor der Sonne aufgeht.
export function sekte(name, lon, sonne, tag) {
  let t = { Sonne: true, Jupiter: true, Saturn: true, Mond: false, Venus: false, Mars: false }[name];
  if (name === 'Merkur') t = abstandVor(lon, sonne);
  return t === undefined ? null : t === tag;
}
const abstandVor = (lon, sonne) => (((sonne - lon) % 360) + 360) % 360 < 180;

// Zustand: Nähe zur Sonne, Stellung im Häuserkreis, Rückläufigkeit
export function zustand(p, sonne) {
  const out = [];
  if (p.name !== 'Sonne') {
    const d = abstand(p.lon, sonne);
    if (d <= 17 / 60) out.push('Cazimi'); else if (d <= 8.5) out.push('Verbrannt'); else if (d <= 17) out.push('Unter den Strahlen');
  }
  if (p.retro) out.push('Rückläufig');
  if (p.haus) out.push(['Eckhaus', 'Folgehaus', 'Fallendes Haus'][(p.haus - 1) % 3]);
  return out;
}

// Astrokartografie: Wo stand beim Geburtsmoment ein Planet am Horizont oder Meridian?
import * as A from '../vendor/astronomy.js';
import { mod } from './astro.js';

const R = Math.PI / 180;
export const KOERPER = [['Sonne', 'Sun', '#f2c84b'], ['Mond', 'Moon', '#dfe6f5'], ['Merkur', 'Mercury', '#7fd0c4'], ['Venus', 'Venus', '#e98fb4'], ['Mars', 'Mars', '#ff6b57'], ['Jupiter', 'Jupiter', '#b69cff'], ['Saturn', 'Saturn', '#b0a58c'], ['Uranus', 'Uranus', '#4fb8ff'], ['Neptun', 'Neptune', '#6f86ff'], ['Pluto', 'Pluto', '#c0506a']];
export const WINKEL = { AC: 'Aufgang', DC: 'Untergang', MC: 'Höchststand', IC: 'Tiefststand' };
export const ost = lon => mod(lon + 180) - 180;

export function linien(zeitpunkt) {
  const gst = A.SiderealTime(zeitpunkt), ort = new A.Observer(0, 0, 0);
  return KOERPER.map(([name, body, farbe]) => {
    const e = A.Equator(A.Body[body], zeitpunkt, ort, true, true);
    const mc = ost((e.ra - gst) * 15), ac = [], dc = [];
    for (let lat = -75; lat <= 75; lat++) {
      const c = -Math.tan(lat * R) * Math.tan(e.dec * R);
      if (Math.abs(c) > 1) continue;
      const h = Math.acos(c) / R;
      ac.push([ost(mc - h), lat]);
      dc.push([ost(mc + h), lat]);
    }
    return { name, farbe, dec: e.dec, mc, ic: ost(mc + 180), AC: ac, DC: dc, MC: [[mc, -75], [mc, 75]], IC: [[ost(mc + 180), -75], [ost(mc + 180), 75]] };
  });
}

export function abstand(lat1, lon1, lat2, lon2) {
  const a = Math.sin((lat2 - lat1) * R / 2) ** 2 + Math.cos(lat1 * R) * Math.cos(lat2 * R) * Math.sin((lon2 - lon1) * R / 2) ** 2;
  return 12742 * Math.asin(Math.min(1, Math.sqrt(a)));
}

// Entfernung eines Orts zu jeder Linie in km, nächste zuerst
export function naehe(alle, lat, lon) {
  const out = [];
  for (const l of alle) for (const w of ['AC', 'DC', 'MC', 'IC']) {
    let km = Infinity;
    if (w === 'MC' || w === 'IC') {
      const meridian = w === 'MC' ? l.mc : l.ic;
      km = Math.asin(Math.abs(Math.cos(lat * R) * Math.sin((lon - meridian) * R))) * 6371;
      if (Math.abs(ost(lon - meridian)) > 90) km = 20000;
    } else for (let i = 0; i < l[w].length - 1; i++) {
      const [x1, y1] = l[w][i], [x2, y2] = l[w][i + 1], dx = ost(x2 - x1);
      for (let t = 0; t < 1; t += Math.max(0.05, 1 / (1 + Math.abs(dx)))) km = Math.min(km, abstand(lat, lon, y1 + t * (y2 - y1), x1 + t * dx));
    }
    out.push({ planet: l.name, winkel: w, km });
  }
  return out.sort((a, b) => a.km - b.km);
}

// Kreuzungen: Auf- oder Untergangslinie schneidet eine Meridianlinie
export function kreuzungen(alle) {
  const out = [];
  for (const a of alle) for (const b of alle) {
    if (a === b) continue;
    for (const w of ['MC', 'IC']) {
      const lon = w === 'MC' ? b.mc : b.ic, h = ost(lon - a.mc);
      const lat = Math.atan(-Math.cos(h * R) / Math.tan(a.dec * R)) / R;
      if (Math.abs(lat) <= 66) out.push({ a: a.name, wa: h < 0 ? 'AC' : 'DC', b: b.name, wb: w, lat, lon });
    }
  }
  return out;
}

// Wie gut passt ein Ort zu einem Ziel? Nähe zählt linear bis 900 km
export const ZIELE = {
  liebe: ['Liebe', { Venus: 1, Mond: 0.6, Jupiter: 0.4, Saturn: -0.6, Mars: -0.4 }, ['DC', 'AC', 'IC']],
  beruf: ['Beruf', { Sonne: 1, Jupiter: 1, Merkur: 0.4, Neptun: -0.5 }, ['MC', 'AC']],
  zuhause: ['Zuhause', { Mond: 1, Venus: 0.8, Jupiter: 0.5, Uranus: -0.6, Mars: -0.6, Pluto: -0.4 }, ['IC', 'AC']],
  erholung: ['Erholung', { Venus: 1, Jupiter: 0.8, Mond: 0.6, Mars: -0.8, Saturn: -0.8, Pluto: -0.5 }, ['AC', 'IC', 'DC', 'MC']],
};
export function bewerte(nah, ziel) {
  const [, gewicht, winkel] = ZIELE[ziel];
  let wert = 0;
  const gruende = [];
  for (const x of nah) {
    const g = gewicht[x.planet];
    if (!g || !winkel.includes(x.winkel) || x.km > 900) continue;
    const p = g * (1 - x.km / 900);
    wert += p;
    gruende.push({ ...x, gut: p > 0 });
  }
  return { wert, gruende };
}

// TopoJSON-Länder als SVG-Pfade (Breite 360, Höhe 180)
export function weltPfade(topo) {
  const { scale: [sx, sy], translate: [tx, ty] } = topo.transform;
  const arcs = topo.arcs.map(a => { let x = 0, y = 0; return a.map(([dx, dy]) => [(x += dx) * sx + tx, (y += dy) * sy + ty]); });
  const ring = idx => {
    const pts = idx.flatMap((i, n) => { const a = i < 0 ? [...arcs[~i]].reverse() : arcs[i]; return n ? a.slice(1) : a; });
    let d = '', vor = null;
    for (const [lon, lat] of pts) { d += `${vor == null || Math.abs(lon - vor) > 180 ? 'M' : 'L'}${(lon + 180).toFixed(1)} ${(90 - lat).toFixed(1)}`; vor = lon; }
    return d;
  };
  return topo.objects.countries.geometries.flatMap(g => g.type === 'Polygon' ? g.arcs.map(ring) : g.type === 'MultiPolygon' ? g.arcs.flatMap(p => p.map(ring)) : []).join('');
}

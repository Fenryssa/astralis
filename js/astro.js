// Astronomie (Positionen, Häuser, Aspekte). Keine DOM-Zugriffe.
import * as A from '../vendor/astronomy.js';

const D = Math.PI / 180;
export const mod = x => ((x % 360) + 360) % 360;
export const ZEICHEN = ['Widder','Stier','Zwillinge','Krebs','Löwe','Jungfrau','Waage','Skorpion','Schütze','Steinbock','Wassermann','Fische'];
export const ZSYM = '♈♉♊♋♌♍♎♏♐♑♒♓';
export const PLANETEN = [
  ['Sonne','☉','Sun'],['Mond','☽','Moon'],['Merkur','☿','Mercury'],['Venus','♀','Venus'],['Mars','♂','Mars'],
  ['Jupiter','♃','Jupiter'],['Saturn','♄','Saturn'],['Uranus','♅','Uranus'],['Neptun','♆','Neptune'],['Pluto','♇','Pluto'],
];

// Ortszeit in einer IANA-Zeitzone -> UTC (inkl. historischer Sommerzeit laut Browser)
export function zuUTC(datum, zeit, tz) {
  const [y, mo, d] = datum.split('-').map(Number), [h, mi] = zeit.split(':').map(Number);
  const wunsch = Date.UTC(y, mo - 1, d, h, mi);
  const fmt = new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric' });
  const versatz = t => {
    const p = Object.fromEntries(fmt.formatToParts(new Date(t)).map(x => [x.type, +x.value]));
    return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute) - t;
  };
  let t = wunsch - versatz(wunsch);
  t = wunsch - versatz(t);
  return new Date(t);
}

const laenge = (body, date) => A.Ecliptic(A.GeoVector(A.Body[body], date, true)).elon;

export function positionen(date) {
  const morgen = new Date(date.getTime() + 864e5);
  const liste = PLANETEN.map(([name, sym, body]) => {
    const lon = laenge(body, date);
    const tempo = ((laenge(body, morgen) - lon + 540) % 360) - 180;
    return { name, sym, lon, retro: tempo < 0 };
  });
  const T = (date.getTime() / 864e5 + 2440587.5 - 2451545) / 36525;
  liste.push({ name: 'Mondknoten', sym: '☊', lon: mod(125.04452 - 1934.136261 * T), retro: true });
  return liste;
}

export function achsen(date, lat, lon) {
  const T = (date.getTime() / 864e5 + 2440587.5 - 2451545) / 36525;
  const eps = 23.439291 - 0.0130042 * T;
  const ramc = mod(A.SiderealTime(date) * 15 + lon);
  const asc = mod(Math.atan2(Math.cos(ramc * D), -(Math.sin(ramc * D) * Math.cos(eps * D) + Math.tan(lat * D) * Math.sin(eps * D))) / D);
  const mc = mod(Math.atan2(Math.sin(ramc * D), Math.cos(ramc * D) * Math.cos(eps * D)) / D);
  return { asc, mc, ramc, eps, lat };
}

export function ganzzeichen({ asc }) {
  const start = Math.floor(asc / 30) * 30;
  return Array.from({ length: 12 }, (_, i) => mod(start + i * 30));
}

// Placidus; jenseits der Polarkreise nicht definiert -> Porphyrius
export function placidus({ asc, mc, ramc, eps, lat }) {
  let c11, c12, c2, c3, system = 'Placidus';
  if (Math.abs(lat) < 66) {
    const spitze = (start, anteil, tag) => {
      let ra = start + (tag ? 1 : -1) * anteil * 90, l = 0;
      for (let i = 0; i < 30; i++) {
        l = Math.atan2(Math.sin(ra * D), Math.cos(ra * D) * Math.cos(eps * D)) / D;
        const dec = Math.asin(Math.sin(eps * D) * Math.sin(l * D));
        const ad = Math.asin(Math.tan(lat * D) * Math.tan(dec)) / D;
        ra = start + (tag ? anteil * (90 + ad) : -anteil * (90 - ad));
      }
      return mod(l);
    };
    c11 = spitze(ramc, 1 / 3, true); c12 = spitze(ramc, 2 / 3, true);
    c2 = spitze(ramc + 180, 2 / 3, false); c3 = spitze(ramc + 180, 1 / 3, false);
  } else {
    system = 'Porphyrius';
    const q = mod(asc - mc), r = 180 - q;
    c11 = mod(mc + q / 3); c12 = mod(mc + 2 * q / 3); c2 = mod(asc + r / 3); c3 = mod(asc + 2 * r / 3);
  }
  const h = [asc, c2, c3, mod(mc + 180), mod(c11 + 180), mod(c12 + 180), mod(asc + 180), mod(c2 + 180), mod(c3 + 180), mc, c11, c12];
  h.system = system;
  return h;
}

export function haeusersystem(art, achsen) {
  if (art === 'placidus') return placidus(achsen);
  const { asc, mc } = achsen;
  let h, system;
  if (art === 'gleich') { h = Array.from({ length: 12 }, (_, i) => mod(asc + i * 30)); system = 'Gleiche Häuser'; }
  else if (art === 'porphyrius') {
    const q = mod(asc - mc), r = 180 - q;
    h = [asc, mod(asc + r / 3), mod(asc + 2 * r / 3), mod(mc + 180), mod(mc + 180 + q / 3), mod(mc + 180 + 2 * q / 3)];
    h = [...h, ...h.map(x => mod(x + 180))]; system = 'Porphyrius';
  } else { h = ganzzeichen(achsen); system = 'Ganzzeichen'; }
  h.system = system;
  return h;
}

// Abstand zwischen tropischem und siderischem Tierkreis (Lahiri), Grad
export const ayanamsa = date => 23.857092 + (date.getTime() / 864e5 + 2440587.5 - 2451545) / 36525 * 1.39688;

export const haus = (lon, spitzen) => spitzen.findIndex((c, i) => mod(lon - c) < mod(spitzen[(i + 1) % 12] - c)) + 1;

export const ASPEKTE = [
  { name: 'Konjunktion', sym: '☌', winkel: 0, orb: 8, art: 'neutral' },
  { name: 'Sextil', sym: '⚹', winkel: 60, orb: 4, art: 'fluss' },
  { name: 'Quadrat', sym: '□', winkel: 90, orb: 6, art: 'spannung' },
  { name: 'Trigon', sym: '△', winkel: 120, orb: 6, art: 'fluss' },
  { name: 'Opposition', sym: '☍', winkel: 180, orb: 7, art: 'spannung' },
];

// Nebenaspekte mit engem Orb; sie werden nur in der Analyse gezeigt.
export const NEBENASPEKTE = [
  { name: 'Halbsextil', winkel: 30, orb: 1.5 }, { name: 'Halbquadrat', winkel: 45, orb: 2 }, { name: 'Quintil', winkel: 72, orb: 1.5 },
  { name: 'Anderthalbquadrat', winkel: 135, orb: 2 }, { name: 'Quinkunx', winkel: 150, orb: 2.5 },
];
export function nebenaspekte(liste) {
  const out = [];
  for (let i = 0; i < liste.length; i++) for (let j = i + 1; j < liste.length; j++) {
    let d = Math.abs(liste[i].lon - liste[j].lon) % 360; if (d > 180) d = 360 - d;
    const art = NEBENASPEKTE.find(n => Math.abs(d - n.winkel) <= n.orb);
    if (art) out.push({ ...art, orb: Math.abs(d - art.winkel), a: liste[i], b: liste[j] });
  }
  return out.sort((x, y) => x.orb - y.orb);
}

export function aspekt(a, b, maxOrb) {
  let d = Math.abs(a - b) % 360; if (d > 180) d = 360 - d;
  for (const art of ASPEKTE) {
    const orb = Math.abs(d - art.winkel);
    if (orb <= (maxOrb ?? art.orb)) return { ...art, orb };
  }
  return null;
}

// Enge Orben als Wahl: nur die wirklich genauen Aspekte
const ENG = { 0: 5, 60: 3, 90: 4, 120: 4, 180: 5 };
export function aspekte(liste, eng = false) {
  const out = [];
  for (let i = 0; i < liste.length; i++) for (let j = i + 1; j < liste.length; j++) {
    const a = aspekt(liste[i].lon, liste[j].lon);
    if (a && (!eng || a.orb <= ENG[a.winkel])) out.push({ ...a, a: liste[i], b: liste[j] });
  }
  return out.sort((x, y) => x.orb - y.orb);
}

export function gradText(lon) {
  let min = Math.round(mod(lon) * 60) % 21600;
  return { zeichen: Math.floor(min / 1800), grad: Math.floor((min % 1800) / 60), min: min % 60 };
}

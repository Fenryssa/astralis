// Rechnen mit der Zeit: genaue Transite, Kalender, Returns, Progressionen, Profektionen, Firdaria, Zodiacal Releasing.
// Keine DOM-Zugriffe. Länge immer tropisch; die Ansicht rechnet bei Bedarf siderisch um.
import * as A from '../vendor/astronomy.js';
import { mod, ZEICHEN } from './astro.js';

export const TAG = 864e5, JAHR = 365.2422 * TAG;
const KOERPER = { Sonne: 'Sun', Mond: 'Moon', Merkur: 'Mercury', Venus: 'Venus', Mars: 'Mars', Jupiter: 'Jupiter', Saturn: 'Saturn', Uranus: 'Uranus', Neptun: 'Neptune', Pluto: 'Pluto' };
export const laenge = (name, t) => A.Ecliptic(A.GeoVector(A.Body[KOERPER[name]], new Date(t), true)).elon;
// Differenz im Bereich -180 bis 180
export const diff = (a, b) => ((a - b + 540) % 360) - 180;

// Alle Zeitpunkte zwischen von und bis, an denen f das Vorzeichen wechselt (kein Sprung am Gegenpol)
export function nullstellen(f, von, bis, schritt) {
  const out = [];
  let t0 = von, v0 = f(t0);
  for (let t = von + schritt; t0 < bis; t += schritt) {
    const t1 = Math.min(t, bis), v1 = f(t1);
    if ((v0 < 0) !== (v1 < 0) && Math.abs(v0 - v1) < 180) {
      let a = t0, b = t1;
      for (let i = 0; i < 40 && b - a > 6e4; i++) { const m = (a + b) / 2; (f(m) < 0) === (v0 < 0) ? a = m : b = m; }
      out.push((a + b) / 2);
    }
    t0 = t1; v0 = v1;
  }
  return out;
}

const WINKEL = [[0, 'Konjunktion'], [60, 'Sextil'], [90, 'Quadrat'], [120, 'Trigon'], [180, 'Opposition']];
const SCHRITT = { Sonne: 3, Merkur: 2, Venus: 3, Mars: 4, Jupiter: 5, Saturn: 5, Uranus: 8, Neptun: 8, Pluto: 8 };

// Genaue Transite: laufende Planeten auf Punkte des Geburtsbilds [{name, lon}]
export function transitTermine(laufende, punkte, von, bis) {
  const out = [];
  for (const p of laufende) {
    const merk = new Map();
    const l = t => { let v = merk.get(t); if (v === undefined) merk.set(t, v = laenge(p, t)); return v; };
    for (const n of punkte) for (const [w, art] of WINKEL) for (const ziel of w === 0 || w === 180 ? [w] : [w, -w])
      for (const t of nullstellen(x => diff(l(x), n.lon + ziel), von, bis, SCHRITT[p] * TAG)) out.push({ t, planet: p, punkt: n.name, winkel: w, art });
  }
  return out.sort((a, b) => a.t - b.t);
}

export function ruecklaeufe(planeten, von, bis) {
  const out = [];
  for (const p of planeten) {
    const tempo = t => diff(laenge(p, t + TAG / 2), laenge(p, t - TAG / 2));
    for (const t of nullstellen(tempo, von, bis, 4 * TAG)) out.push({ t, planet: p, rueck: tempo(t + TAG) < 0, lon: laenge(p, t) });
  }
  return out.sort((a, b) => a.t - b.t);
}

export function zeichenwechsel(planeten, von, bis) {
  const out = [];
  for (const p of planeten) for (let z = 0; z < 12; z++)
    for (const t of nullstellen(x => diff(laenge(p, x), z * 30), von, bis, SCHRITT[p] * TAG)) {
      const danach = Math.floor(laenge(p, t + TAG / 4) / 30);
      out.push({ t, planet: p, zeichen: danach });
    }
  return out.sort((a, b) => a.t - b.t);
}

// Neu- und Vollmonde, Finsternisse
export function mondphasen(von, bis) {
  const out = [];
  for (const [grad, name] of [[0, 'Neumond'], [180, 'Vollmond']]) {
    let ab = new Date(von);
    for (;;) {
      const m = A.SearchMoonPhase(grad, ab, 40);
      if (!m || m.date.getTime() > bis) break;
      out.push({ t: m.date.getTime(), art: name, lon: laenge('Mond', m.date.getTime()) });
      ab = new Date(m.date.getTime() + 20 * TAG);
    }
  }
  return out.sort((a, b) => a.t - b.t);
}
const FINSTER = { total: 'total', partial: 'partiell', annular: 'ringförmig', penumbral: 'im Halbschatten' };
export function finsternisse(von, bis) {
  const out = [];
  for (let e = A.SearchLunarEclipse(new Date(von)); e.peak.date.getTime() <= bis; e = A.NextLunarEclipse(e.peak))
    out.push({ t: e.peak.date.getTime(), art: `Mondfinsternis, ${FINSTER[e.kind]}`, lon: laenge('Mond', e.peak.date.getTime()) });
  for (let e = A.SearchGlobalSolarEclipse(new Date(von)); e.peak.date.getTime() <= bis; e = A.NextGlobalSolarEclipse(e.peak))
    out.push({ t: e.peak.date.getTime(), art: `Sonnenfinsternis, ${FINSTER[e.kind]}`, lon: laenge('Sonne', e.peak.date.getTime()) });
  return out.sort((a, b) => a.t - b.t);
}

// Return: Der Planet steht wieder auf seiner Geburtsposition
export const returns = (planet, lon, von, bis, schritt) => nullstellen(t => diff(laenge(planet, t), lon), von, bis, schritt * TAG);
export function solar(lon, geburt, jahr) {
  const g = new Date(geburt), um = Date.UTC(jahr, g.getUTCMonth(), g.getUTCDate(), 12);
  return returns('Sonne', lon, um - 5 * TAG, um + 5 * TAG, 1)[0];
}
export const lunar = (lon, ab) => returns('Mond', lon, ab, ab + 30 * TAG, 1)[0];

// Große Lebenszyklen: ein Langsamer trifft seine eigene Geburtsposition
export function lebenszyklen(natal, geburt, jahre = 90) {
  const wahl = [['Jupiter', 0, 'Jupiter-Return'], ['Saturn', 0, 'Saturn-Return'], ['Saturn', 180, 'Saturn-Opposition'], ['Uranus', 90, 'Uranus-Quadrat'], ['Uranus', 180, 'Uranus-Opposition'], ['Neptun', 90, 'Neptun-Quadrat'], ['Pluto', 90, 'Pluto-Quadrat']];
  const out = [];
  for (const [p, w, name] of wahl) {
    const ziele = w === 90 ? [90, -90] : [w];
    let treffer = [];
    for (const z of ziele) treffer.push(...nullstellen(t => diff(laenge(p, t), natal[p] + z), geburt + 3 * JAHR, geburt + jahre * JAHR, 20 * TAG));
    // Mehrfache Überläufe (rückläufig) zu einer Phase bündeln
    treffer.sort((a, b) => a - b);
    for (const t of treffer) {
      const letzte = out.at(-1);
      if (letzte?.name === name && t - letzte.bis < 2 * JAHR) letzte.bis = t;
      else out.push({ name, von: t, bis: t });
    }
  }
  return out.sort((a, b) => a.von - b.von);
}

// Volle Lebensjahre am Stichtag
export const alter = (geburt, t) => {
  const g = new Date(geburt), s = new Date(t);
  let a = s.getUTCFullYear() - g.getUTCFullYear();
  if (s.getUTCMonth() < g.getUTCMonth() || (s.getUTCMonth() === g.getUTCMonth() && s.getUTCDate() < g.getUTCDate())) a--;
  return a;
};

// Sekundärprogression: ein Tag nach der Geburt steht für ein Lebensjahr
export const progressionsZeit = (geburt, t) => geburt + (t - geburt) / 365.2422;

// Profektion: jedes Lebensjahr ein Haus weiter
export const profektionsHaus = a => (((a % 12) + 12) % 12) + 1;

// Firdaria (Variante nach Bonatti: Knoten nach Mars bei Nachtgeburten)
const FIRD = [['Sonne', 10], ['Venus', 8], ['Merkur', 13], ['Mond', 9], ['Saturn', 11], ['Jupiter', 12], ['Mars', 7], ['Nordknoten', 3], ['Südknoten', 2]];
const CHALD = ['Saturn', 'Jupiter', 'Mars', 'Sonne', 'Venus', 'Merkur', 'Mond'];
export function firdaria(geburt, tag) {
  const folge = tag ? FIRD : [...FIRD.slice(3, 9), ...FIRD.slice(0, 3)];
  let t = geburt;
  const out = [];
  for (let runde = 0; runde < 2; runde++) for (const [herr, jahre] of folge) {
    const von = t, bis = t + jahre * JAHR;
    const i = CHALD.indexOf(herr);
    const teile = i < 0 ? [] : CHALD.map((_, k) => ({ herr: CHALD[(i + k) % 7], von: von + k * (bis - von) / 7, bis: von + (k + 1) * (bis - von) / 7 }));
    out.push({ herr, jahre, von, bis, teile });
    t = bis;
  }
  return out;
}

// Zodiacal Releasing: Jahre je Zeichen (Widder bis Fische), Jahr zu 360 Tagen, Unterperioden in Monaten zu 30 Tagen
export const ZR_JAHRE = [15, 8, 20, 25, 19, 20, 8, 15, 12, 27, 30, 12];
export function releasing(geburt, startZeichen, ende = geburt + 100 * JAHR) {
  const out = [];
  let t = geburt;
  for (let i = 0; t < ende; i++) {
    const z = (startZeichen + i) % 12, bis = t + ZR_JAHRE[z] * 360 * TAG;
    const teile = [];
    let u = t, s = z, gesprungen = false;
    while (u < bis - TAG) {
      const e = Math.min(bis, u + ZR_JAHRE[s] * 30 * TAG);
      const sprung = gesprungen === 'neu';
      teile.push({ zeichen: s, von: u, bis: e, sprung });
      if (sprung) gesprungen = true;
      u = e;
      s = (s + 1) % 12;
      // Loosing of the bond: Kommt die Folge wieder beim Startzeichen an, springt sie ins gegenüberliegende
      if (s === z && !gesprungen) { s = (z + 6) % 12; gesprungen = 'neu'; }
    }
    out.push({ zeichen: z, von: t, bis, teile });
    t = bis;
  }
  return out;
}

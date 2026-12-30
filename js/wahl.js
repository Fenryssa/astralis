// Stundenfrage (Horary), Terminwahl und Eingrenzen der Geburtszeit
import { mod, positionen, achsen, haeusersystem, haus, zuUTC } from './astro.js';
import { diff, laenge, nullstellen, TAG, JAHR, progressionsZeit } from './zeit.js';
import { HERRSCHER, wuerde } from './texte.js';

const KLASSISCH = ['Sonne', 'Mond', 'Merkur', 'Venus', 'Mars', 'Jupiter', 'Saturn'];
const WINKEL = [[0, 'Konjunktion'], [60, 'Sextil'], [90, 'Quadrat'], [120, 'Trigon'], [180, 'Opposition']];
const ZIELE = w => (w === 0 || w === 180 ? [w] : [w, -w]);

// Zeitpunkt, an dem ein Planet sein Zeichen verlässt
export function zeichenEnde(planet, t) {
  const z = Math.floor(laenge(planet, t) / 30);
  const schritt = planet === 'Mond' ? TAG / 8 : TAG;
  let u = t;
  while (Math.floor(laenge(planet, u + schritt) / 30) === z && u - t < 400 * TAG) u += schritt;
  let a = u, b = u + schritt;
  while (b - a > 6e4) { const m = (a + b) / 2; Math.floor(laenge(planet, m) / 30) === z ? a = m : b = m; }
  return b;
}

// Nächster genaue Aspekt zweier Planeten im Zeitraum
export function naechsterAspekt(a, b, von, bis) {
  let best = null;
  const schritt = a === 'Mond' || b === 'Mond' ? TAG / 4 : TAG;
  for (const [w, name] of WINKEL) for (const ziel of ZIELE(w)) {
    const t = nullstellen(x => diff(diff(laenge(a, x), laenge(b, x)), ziel), von, bis, schritt)[0];
    if (t && (!best || t < best.t)) best = { t, winkel: w, art: name };
  }
  return best;
}

// Mond im Leerlauf: kein großer Aspekt mehr, bevor er das Zeichen wechselt
export function leerlauf(t) {
  const ende = zeichenEnde('Mond', t);
  return !KLASSISCH.filter(p => p !== 'Mond').some(p => naechsterAspekt('Mond', p, t, ende));
}

export function horary(t, lat, lon, hausNr) {
  const ax = achsen(new Date(t), lat, lon);
  const spitzen = haeusersystem('ganz', ax);
  const frager = HERRSCHER[Math.floor(ax.asc / 30)], gefragt = HERRSCHER[Math.floor(spitzen[hausNr - 1] / 30)];
  const paar = (a, b) => {
    if (a === b) return null;
    const ende = Math.min(zeichenEnde(a, t), zeichenEnde(b, t));
    return naechsterAspekt(a, b, t, ende);
  };
  const direkt = paar(frager, gefragt);
  const ueberMond = frager !== 'Mond' && gefragt !== 'Mond' ? paar('Mond', gefragt) : null;
  const zA = Math.floor(laenge(frager, t) / 30), zB = Math.floor(laenge(gefragt, t) / 30);
  const rezeption = frager !== gefragt && HERRSCHER[zA] === gefragt && HERRSCHER[zB] === frager;
  const leer = leerlauf(t);
  const weich = x => x && [0, 60, 120].includes(x.winkel);
  const urteil = frager === gefragt ? 'selbst' : direkt ? (weich(direkt) ? 'ja' : 'muehe') : rezeption ? 'muehe' : weich(ueberMond) ? 'umweg' : 'nein';
  return { ax, frager, gefragt, direkt, ueberMond, rezeption, leer, urteil };
}

// Bewertung eines Zeitpunkts nach den Regeln aus der Quelle (Kerykeion, Electional Principles)
export const ANLAESSE = {
  beruf: ['Start im Beruf', ['Jupiter', 'Saturn'], 10, true],
  liebe: ['Date oder Liebe', ['Venus'], 7, true],
  vertrag: ['Gespräch oder Vertrag', ['Merkur'], 3, true],
  zuhause: ['Umzug oder Wohnung', ['Mond', 'Venus'], 4, true],
  sport: ['Sport und Körper', ['Mars'], 1, true],
  abschluss: ['Etwas abschließen', ['Saturn'], 4, false],
};

// Mond-Aspekte und Leerlauf für einen Zeitraum einmal vorausberechnen
export function mondKalender(von, bis) {
  const wechsel = [];
  for (let z = 0; z < 12; z++) wechsel.push(...nullstellen(t => diff(laenge('Mond', t), z * 30), von - 3 * TAG, bis + 4 * TAG, TAG / 2));
  wechsel.sort((a, b) => a - b);
  const aspekte = [];
  for (const p of KLASSISCH) {
    if (p === 'Mond') continue;
    for (const [w, art] of WINKEL) for (const ziel of ZIELE(w))
      for (const t of nullstellen(x => diff(diff(laenge('Mond', x), laenge(p, x)), ziel), von - 3 * TAG, bis + 4 * TAG, TAG / 2)) aspekte.push({ t, planet: p, winkel: w, art });
  }
  aspekte.sort((a, b) => a.t - b.t);
  return { wechsel, aspekte };
}

export function bewerteZeit(t, lat, lon, anlass, kal = mondKalender(t, t)) {
  const [, planeten, zielHaus, zunehmendGut] = ANLAESSE[anlass];
  const plus = [], minus = [];
  let wert = 0;
  const gib = (p, text) => { wert += p; (p > 0 ? plus : minus).push(text); };
  const phase = mod(laenge('Mond', t) - laenge('Sonne', t));
  if ((phase < 180) === zunehmendGut) gib(2, zunehmendGut ? 'zunehmender Mond (gut zum Anfangen)' : 'abnehmender Mond (gut zum Abschließen)');
  else gib(-1, zunehmendGut ? 'abnehmender Mond' : 'zunehmender Mond');
  const ende = kal.wechsel.find(x => x > t);
  const naechste = kal.aspekte.find(x => x.t > t && x.t < ende);
  if (!naechste) gib(-4, 'Mond im Leerlauf, besser nichts Wichtiges beginnen');
  else {
    const weich = [60, 120].includes(naechste.winkel) || (naechste.winkel === 0 && ['Venus', 'Jupiter'].includes(naechste.planet));
    if (weich) gib(planeten.includes(naechste.planet) ? 3 : 2, `Mond läuft auf ${naechste.art} zu ${naechste.planet}`);
    else if ([90, 180].includes(naechste.winkel) || ['Mars', 'Saturn'].includes(naechste.planet)) gib(-2, `Mond läuft auf ${naechste.art} zu ${naechste.planet}`);
  }
  const ax = achsen(new Date(t), lat, lon), spitzen = haeusersystem('ganz', ax);
  const tempo = p => diff(laenge(p, t + TAG / 2), laenge(p, t - TAG / 2));
  for (const p of planeten) {
    if (p === 'Mond') continue;
    const l = laenge(p, t), h = haus(l, spitzen);
    if (tempo(p) < 0) gib(-3, `${p} ist rückläufig`);
    if (wuerde(p, Math.floor(l / 30)) === 'Geschwächt') gib(-2, `${p} steht geschwächt`);
    if (wuerde(p, Math.floor(l / 30)) === 'Domizil') gib(2, `${p} steht stark in seinem Zeichen`);
    if ([1, 4, 7, 10].includes(h)) gib(2, `${p} steht kräftig (${h}. Haus)`);
    else if ([3, 6, 9, 12].includes(h)) gib(-1, `${p} steht schwach (${h}. Haus)`);
    if (h === zielHaus) gib(1, `${p} im passenden ${h}. Haus`);
  }
  const chef = HERRSCHER[Math.floor(ax.asc / 30)];
  if (chef !== 'Mond' && chef !== 'Sonne' && tempo(chef) < 0) gib(-1, `Aszendent-Herrscher ${chef} ist rückläufig`);
  if (anlass !== 'vertrag' && chef !== 'Merkur' && tempo('Merkur') < 0) gib(-1, 'Merkur ist rückläufig');
  return { t, wert, plus, minus };
}

// Beste Zeiten: jeden Tag alle zwei Stunden zwischen 9 und 21 Uhr prüfen, pro Tag die beste
export function sucheZeiten(startDatum, tage, lat, lon, tz, anlass) {
  const von = zuUTC(startDatum, '00:00', tz).getTime(), kal = mondKalender(von, von + tage * TAG);
  const out = [];
  for (let i = 0; i < tage; i++) {
    const tag = new Date(von + i * TAG + TAG / 2).toLocaleDateString('sv', { timeZone: tz });
    let best = null;
    for (let h = 9; h <= 21; h += 2) {
      const b = bewerteZeit(zuUTC(tag, `${String(h).padStart(2, '0')}:00`, tz).getTime(), lat, lon, anlass, kal);
      if (!best || b.wert > best.wert) best = b;
    }
    out.push(best);
  }
  return out.sort((a, b) => b.wert - a.wert || a.t - b.t);
}

// Geburtszeit eingrenzen: Sonnenbogen und langsame Transite auf AC, DC, MC, IC zum Ereigniszeitpunkt
export const EREIGNISSE = {
  umzug: ['Umzug', { IC: 2, MC: 1, AC: 1, DC: 1 }],
  beruf: ['Beruf (Start, Wechsel, Erfolg)', { MC: 2, IC: 1, AC: 1, DC: 0.5 }],
  beziehung: ['Beziehung (Beginn, Heirat, Ende)', { DC: 2, AC: 1.5, MC: 0.5, IC: 0.5 }],
  familie: ['Familie (Geburt, Verlust)', { IC: 2, MC: 1, AC: 1, DC: 1 }],
  selbst: ['Großer Einschnitt für dich selbst', { AC: 2, DC: 1, MC: 1, IC: 1 }],
};
const LANGSAM = ['Jupiter', 'Saturn', 'Uranus', 'Neptun', 'Pluto'];

export function eingrenzen(p, vonZeit, bisZeit, ereignisse) {
  const min = z => +z.slice(0, 2) * 60 + +z.slice(3);
  const text = m => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
  const ev = ereignisse.map(e => {
    const t = Date.parse(e.datum + 'T12:00:00Z');
    return { ...e, t, transite: LANGSAM.map(n => laenge(n, t)) };
  });
  const out = [];
  for (let m = min(vonZeit); m <= min(bisZeit); m += 4) {
    const zeitpunkt = zuUTC(p.datum, text(m), p.tz), g = zeitpunkt.getTime();
    const ax = achsen(zeitpunkt, p.lat, p.lon), natal = positionen(zeitpunkt).filter(x => x.name !== 'Mondknoten');
    const ecken = { AC: ax.asc, DC: mod(ax.asc + 180), MC: ax.mc, IC: mod(ax.mc + 180) };
    let wert = 0;
    const treffer = [];
    for (const e of ev) {
      const bogen = mod(laenge('Sonne', progressionsZeit(g, e.t)) - natal[0].lon);
      for (const [ecke, lon] of Object.entries(ecken)) {
        const gew = EREIGNISSE[e.art][1][ecke];
        const pruefe = (stelle, name, staerke) => {
          const o = Math.abs(diff(stelle, lon));
          if (o < 1) { wert += gew * staerke * (1 - o); treffer.push({ datum: e.datum, name, ecke, orb: o }); }
        };
        natal.forEach(n => pruefe(mod(n.lon + bogen), `Bogen-${n.name}`, 1));
        LANGSAM.forEach((n, i) => pruefe(e.transite[i], `Transit-${n}`, 0.6));
      }
    }
    out.push({ zeit: text(m), wert, treffer, asc: ax.asc });
  }
  return out;
}

// Zusammenhängende Fenster um die besten Zeiten
export function fenster(liste, anzahl = 3) {
  const rest = liste.map((x, i) => ({ ...x, i })).sort((a, b) => b.wert - a.wert);
  const wahl = [];
  for (const x of rest) {
    if (wahl.length >= anzahl || x.wert <= 0) break;
    if (wahl.some(w => Math.abs(w.i - x.i) < 4)) continue;
    wahl.push(x);
  }
  return wahl.map(x => ({ ...x, von: liste[Math.max(0, x.i - 1)].zeit, bis: liste[Math.min(liste.length - 1, x.i + 1)].zeit }));
}

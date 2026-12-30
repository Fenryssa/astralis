// Gewichtung fürs Gesamtportrait. Nur Rechnen und Auswählen, die Texte kommen aus den gelesenen Quellen.
// Die Gewichte selbst sind eine eigene, schlichte Regel und stehen so auch in der App.
import { HERRSCHER } from './texte.js';
import { wuerden, figuren } from './analyse.js';

const zz = lon => Math.floor((((lon % 360) + 360) % 360) / 30);
const PERSOENLICH = ['Sonne', 'Mond', 'Merkur', 'Venus', 'Mars', 'Jupiter', 'Saturn'];
export const punkte = orb => orb < 2 ? 3 : orb < 4 ? 2 : 1;

export function staerkste(planeten, achsen, aspekte) {
  const herr = achsen && HERRSCHER[zz(achsen.asc)];
  return planeten.filter(p => p.name !== 'Mondknoten').map(p => {
    const gruende = [];
    let wert = 0;
    const plus = (n, g) => { wert += n; gruende.push(g); };
    if (p.name === 'Sonne' || p.name === 'Mond') plus(3, 'eines der beiden Lichter');
    if (p.name === herr) plus(3, 'Chart-Herrscher');
    if ([1, 4, 7, 10].includes(p.haus)) plus(2, `im Eckhaus ${p.haus}`);
    for (const w of wuerden(p.name, p.lon)) plus(1, w);
    const eng = aspekte.filter(a => (a.a.name === p.name || a.b.name === p.name) && a.orb < 3).length;
    if (eng) plus(eng, eng === 1 ? 'ein enger Aspekt' : `${eng} enge Aspekte`);
    return { name: p.name, wert, gruende };
  }).sort((a, b) => b.wert - a.wert).slice(0, 3);
}

// Stärken und Herausforderungen mit Intensität von 1 bis 3
export function bilanz(planeten, aspekte) {
  const gut = [], schwer = [];
  for (const a of aspekte) {
    if (!PERSOENLICH.includes(a.a.name) && !PERSOENLICH.includes(a.b.name)) continue;
    if (a.winkel === 0) continue;
    (a.winkel === 90 || a.winkel === 180 ? schwer : gut).push({ titel: `${a.a.name} ${a.name} ${a.b.name}`, stufe: punkte(a.orb), orb: a.orb, aspekt: a });
  }
  for (const p of planeten) for (const w of wuerden(p.name, p.lon))
    (w === 'Domizil' || w === 'Erhöhung' ? gut : schwer).push({ titel: `${p.name}: ${w}`, stufe: 2, orb: 3, wuerde: w });
  for (const f of figuren(planeten)) {
    const ziel = f.art === 'Großes Trigon' ? gut : f.art === 'T-Quadrat' || f.art === 'Großes Kreuz' ? schwer : null;
    if (ziel) ziel.push({ titel: `${f.art}: ${f.planeten.join(', ')}`, stufe: 3, orb: 0, figur: f.art });
  }
  const sortiert = l => l.sort((a, b) => b.stufe - a.stufe || a.orb - b.orb);
  return { gut: sortiert(gut), schwer: sortiert(schwer) };
}

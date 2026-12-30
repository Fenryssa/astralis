// Reiter "Orte": Weltkarte, Relokation, Ortsvergleich und Rangliste
import * as astro from './astro.js';
import * as O from './orte.js';
import * as T from './texte.js';

const { ZEICHEN } = astro;
export const STAEDTE = [['Berlin', 52.52, 13.41], ['Hamburg', 53.55, 9.99], ['München', 48.14, 11.58], ['Köln', 50.94, 6.96], ['Wien', 48.21, 16.37], ['Zürich', 47.37, 8.54], ['London', 51.51, -0.13], ['Paris', 48.86, 2.35], ['Amsterdam', 52.37, 4.9], ['Kopenhagen', 55.68, 12.57], ['Stockholm', 59.33, 18.07], ['Oslo', 59.91, 10.75], ['Reykjavík', 64.15, -21.94], ['Edinburgh', 55.95, -3.19], ['Dublin', 53.35, -6.26], ['Lissabon', 38.72, -9.14], ['Madrid', 40.42, -3.7], ['Barcelona', 41.39, 2.17], ['Rom', 41.9, 12.5], ['Athen', 37.98, 23.73], ['Prag', 50.08, 14.44], ['Istanbul', 41.01, 28.98], ['Marrakesch', 31.63, -7.99], ['Kairo', 30.04, 31.24], ['Kapstadt', -33.92, 18.42], ['Dubai', 25.2, 55.27], ['Mumbai', 19.08, 72.88], ['Bangkok', 13.76, 100.5], ['Bali', -8.41, 115.19], ['Seoul', 37.57, 126.98], ['Tokio', 35.68, 139.69], ['Sydney', -33.87, 151.21], ['Auckland', -36.85, 174.76], ['New York', 40.71, -74.01], ['Los Angeles', 34.05, -118.24], ['Vancouver', 49.28, -123.12], ['Mexiko-Stadt', 19.43, -99.13], ['Rio de Janeiro', -22.91, -43.17], ['Buenos Aires', -34.6, -58.38]];
// Bedeutung der Linien, nach Almanac und Prokerala
const PLANET = { Sonne: 'Selbstvertrauen und das Gefühl, du selbst zu sein', Mond: 'Zuhause, Familie und Gefühle', Merkur: 'Reden, Lernen und Kontakte', Venus: 'Liebe, Schönes und Wohlgefühl', Mars: 'Tatkraft und Ehrgeiz, aber auch Reibung', Jupiter: 'Chancen, Wachstum und Glück', Saturn: 'Pflicht und Disziplin. Eher anstrengend, aber lehrreich', Uranus: 'Freiheit, Wandel und Überraschungen', Neptun: 'Kreatives und Spirituelles, aber auch Weltflucht', Pluto: 'tiefen Wandel, manchmal heftig' };
const WINKELTEXT = { AC: 'wie du auftrittst', DC: 'Beziehungen', MC: 'Beruf und Ansehen', IC: 'Zuhause und Wurzeln' };

let welt = null;
export async function weltLaden() {
  if (!welt) welt = O.weltPfade(await (await fetch('data/welt.json')).json());
}

const km = n => `${Math.round(n / 10) * 10} km`;
const linieText = x => `<div class="termin"><span class="zart">${km(x.km)}</span><span>${x.planet}-${x.winkel}-Linie<br><span class="zart">${PLANET[x.planet]}. Bereich: ${WINKELTEXT[x.winkel]}.</span></span></div>`;

function karte(linienAlle, sicht, ort, geburt) {
  const pfad = pts => pts.map(([lon, lat], i) => `${i && Math.abs(lon - pts[i - 1][0]) < 180 ? 'L' : 'M'}${(lon + 180).toFixed(1)} ${(90 - lat).toFixed(1)}`).join('');
  const punkt = (o, farbe, r = 2) => `<circle cx="${(o.lon + 180).toFixed(1)}" cy="${(90 - o.lat).toFixed(1)}" r="${r}" fill="${farbe}" stroke="#0b0d1a" stroke-width=".5"/>`;
  return `<svg id="welt" viewBox="0 10 360 150" role="img" aria-label="Weltkarte mit Planetenlinien"><path d="${welt || ''}" fill="#2b3058" stroke="#7077a8" stroke-width=".3"/>
  ${linienAlle.filter(l => sicht.includes(l.name)).map(l => ['AC', 'DC', 'MC', 'IC'].map(w => `<path d="${pfad(l[w])}" fill="none" stroke="${l.farbe}" stroke-width=".8"${w === 'DC' || w === 'IC' ? ' stroke-dasharray="2.5 1.5"' : ''}/>`).join('')).join('')}
  ${punkt(geburt, '#e6ebf5')}${ort ? punkt(ort, '#ff4f7a', 2.8) : ''}</svg>`;
}

function relokation(k, ort, linienAlle, quelle) {
  const nah = O.naehe(linienAlle, ort.lat, ort.lon).filter(x => x.km <= 900);
  let haeuser = '<p class="zart">Ohne Geburtszeit lässt sich kein Relokationsbild berechnen.</p>';
  if (!k.p.unbekannt) {
    const ax = astro.achsen(k.zeitpunkt, ort.lat, ort.lon), sp = astro.haeusersystem('placidus', ax);
    haeuser = `<p>Dein Aszendent wäre hier <b>${ZEICHEN[Math.floor(ax.asc / 30)]}</b>, dein MC <b>${ZEICHEN[Math.floor(ax.mc / 30)]}</b>.</p><details data-karte="ort-h"><summary><b>Deine Planeten in den Häusern hier</b></summary>${astro.positionen(k.zeitpunkt).slice(0, 10).map(x => { const h = astro.haus(x.lon, sp); return `<div class="termin"><span class="zart">H${h}</span><span>${x.name}<br><span class="zart">${T.HAUS[h - 1]}</span></span></div>`; }).join('')}</details>`;
  }
  return `<h2 style="margin-top:18px">${ort.name}</h2>${haeuser}<h3>Linien in der Nähe</h3>${nah.map(linieText).join('') || '<p>Keine Linie näher als 900 km. Hier wirkt dein Geburtsbild ohne besondere Betonung.</p>'}${quelle('astrokarte')}${quelle('astrokarte2')}`;
}

export function orteAnsicht({ k, S, ansicht, esc, quelle }) {
  if (k.p.unbekannt) return '<p>Die Weltkarte braucht deine Geburtszeit, weil sich die Linien mit jeder Minute verschieben.</p>';
  const alle = O.linien(k.zeitpunkt);
  const ort = ansicht.ort && { ...ansicht.ort, name: esc(ansicht.ort.name) };
  const orte = [...S.orte, ...STAEDTE.map(([name, lat, lon]) => ({ name, lat, lon }))];
  const rang = orte.map(o => ({ o, ...O.bewerte(O.naehe(alle, o.lat, o.lon), ansicht.ziel) })).filter(x => x.wert > 0).sort((a, b) => b.wert - a.wert).slice(0, 8);
  const kreuz = ort ? O.kreuzungen(alle).filter(x => Math.abs(x.lat - ort.lat) < 1.5).slice(0, 4) : [];
  return `<div class="kartenrahmen">${karte(alle, S.linienPlaneten, ort, k.p)}</div>
  <div class="zeile"><button class="knopf" data-wzoom="-1" aria-label="Karte kleiner">−</button><span class="zart">Auf die Karte tippen wählt einen Ort</span><button class="knopf" data-wzoom="1" aria-label="Karte größer">+</button></div>
  <div class="chips">${O.KOERPER.map(([n, , f]) => `<button data-linie="${n}" aria-pressed="${S.linienPlaneten.includes(n)}" style="--f:${f}">${n}</button>`).join('')}</div>
  <p class="zart">Durchgezogen: AC und MC. Gestrichelt: DC und IC.</p>
  <label for="ortsuche">Ort suchen und merken</label><div class="zeile"><input id="ortsuche" type="text" maxlength="60"><button class="knopf" data-aktion="ort-merken">Suchen</button></div><p id="ortfehler" class="fehler" role="alert"></p>
  ${S.orte.length ? `<div class="chips">${S.orte.map((o, i) => `<button data-gemerkt="${i}">${esc(o.name)}</button>`).join('')}</div>` : ''}
  ${ort ? relokation(k, ort, alle, quelle) + (kreuz.length ? `<h3>Kreuzungen auf diesem Breitengrad</h3>${kreuz.map(x => `<p>${x.a}-${x.wa} kreuzt ${x.b}-${x.wb}: ${PLANET[x.a]} trifft auf ${PLANET[x.b]}.</p>`).join('')}` : '') + (S.orte.some(o => o.name === ansicht.ort.name) ? '<p><button class="knopf" data-aktion="ort-weg">Ort entfernen</button></p>' : '') : ''}
  <h2 style="margin-top:18px">Deine Rangliste</h2><div class="schalter arten">${Object.entries(O.ZIELE).map(([id, [t]]) => `<button data-ziel="${id}" aria-pressed="${ansicht.ziel === id}">${t}</button>`).join('')}</div>
  ${rang.map((r, i) => `<button class="rang" data-stadt="${orte.indexOf(r.o)}"><b>${i + 1}. ${esc(r.o.name)}</b><span class="zart">${r.gruende.map(g => `${g.gut ? '+' : '−'} ${g.planet}-${g.winkel} (${km(g.km)})`).join(' · ')}</span></button>`).join('') || '<p>Keine passende Stadt in der Liste.</p>'}
  <p class="zart">Eine einfache Rechnung: Je näher eine passende Linie liegt, desto höher der Ort. Gemerkte Orte zählen mit.</p>`;
}
export const alleOrte = S => [...S.orte, ...STAEDTE.map(([name, lat, lon]) => ({ name, lat, lon }))];

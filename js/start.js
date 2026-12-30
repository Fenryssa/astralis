// Startseite: frei wählbare Kacheln und kurze Einführung
import * as astro from './astro.js';
import * as Z from './zeit.js';
import * as T from './texte.js';

const { ZEICHEN } = astro;
export const KACHELN = [
  ['heute', 'Dein Tag', 'transite'], ['mond', 'Nächster Neu- und Vollmond', 'transite'], ['portrait', 'Dein Portrait', 'deutung'], ['chart', 'Dein Geburtshoroskop', 'chart'],
  ['jahr', 'Dein Jahr', 'transite'], ['kalender', 'Kalender', 'transite'], ['paare', 'Paare vergleichen', 'paare'], ['orte', 'Deine Orte', 'orte'], ['fragen', 'Frage stellen', 'fragen'], ['stil', 'Dein Stil', 'stil'],
];
export const STANDARD = ['heute', 'mond', 'portrait', 'jahr', 'paare', 'stil'];

function inhalt(id, k) {
  const zeichen = lon => ZEICHEN[Math.floor(lon / 30)];
  if (id === 'heute') {
    const mond = astro.positionen(new Date())[1], h = k.spitzen && astro.haus(mond.lon, k.spitzen);
    return `Der Mond steht in ${zeichen(mond.lon)}${h ? `. Im Vordergrund: ${T.HAUS[h - 1]}` : ''}.`;
  }
  if (id === 'mond') {
    const jetzt = Date.now();
    return Z.mondphasen(jetzt, jetzt + 32 * Z.TAG).slice(0, 2).map(x => `${x.art} am ${new Date(x.t).toLocaleDateString('de-DE', { day: 'numeric', month: 'long' })} in ${zeichen(x.lon)}`).join('<br>');
  }
  if (id === 'portrait') return `Sonne in ${zeichen(k.planeten[0].lon)}, Mond in ${zeichen(k.planeten[1].lon)}${k.achsen ? `, Aszendent ${zeichen(k.achsen.asc)}` : ''}.`;
  return { chart: 'Rad, Positionen, Aspekte und Häuser.', jahr: 'Jahresthema, Solar und innere Entwicklung.', kalender: 'Alle Termine des Jahres mit Filter.', paare: 'Liebe, Freundschaft, Familie und Beruf.', orte: 'Weltkarte und Rangliste.', fragen: 'Stundenfrage, gute Zeiten, Geburtszeit.', stil: 'Moodboards passend zu dir.' }[id];
}

export function startAnsicht(k, S, icon) {
  return `<div class="kacheln">${S.kacheln.map(id => {
    const [, titel] = KACHELN.find(x => x[0] === id);
    return `<button class="kachel${['heute', 'mond'].includes(id) ? ' breit' : ''}" data-kachel="${id}"><b>${titel}</b><span>${inhalt(id, k)}</span></button>`;
  }).join('') || '<p>Noch keine Kachel gewählt.</p>'}</div>
  <p class="mitte"><button class="knopf" data-aktion="startseite">${icon('sliders')} Startseite anpassen</button></p>`;
}

export const anpassen = S => [...S.kacheln, ...KACHELN.map(x => x[0]).filter(id => !S.kacheln.includes(id))].map(id => {
  const [, titel] = KACHELN.find(x => x[0] === id), an = S.kacheln.includes(id);
  return `<div class="ereignis"><label class="haken"><input type="checkbox" data-kachelwahl="${id}"${an ? ' checked' : ''}> ${titel}</label>${an ? `<button class="knopf" data-hoch="${id}" aria-label="${titel} nach oben">↑</button>` : ''}</div>`;
}).join('');

export const EINFUEHRUNG = `<h2>Willkommen bei Astralis</h2>
<p><b>1. Deine Daten.</b> Lege über den Stift dein Profil an: Datum, Uhrzeit und Ort deiner Geburt. Alles bleibt auf deinem Gerät.</p>
<p><b>2. Basis oder Experte.</b> Oben wechselst du zwischen kurz und ausführlich.</p>
<p><b>3. Offline.</b> Deine Horoskope funktionieren auch ohne Internet. Nur die Ortssuche und Pinterest brauchen Netz.</p>`;

// Reiter "Fragen": Stundenfrage, gute Zeiten, Geburtszeit eingrenzen
import * as astro from './astro.js';
import * as W from './wahl.js';
import * as T from './texte.js';
import { STAEDTE } from './orteansicht.js';

const { ZEICHEN } = astro;
export const THEMEN = [[7, 'Liebe und Partnerschaft'], [10, 'Beruf und Erfolg'], [2, 'Geld'], [4, 'Zuhause und Wohnung'], [5, 'Kinder, Flirt, Kreatives'], [6, 'Alltag, Job und Gesundheit'], [9, 'Reisen, Prüfung, Studium'], [11, 'Freunde und Wünsche'], [3, 'Nachricht, Geschwister, Nachbarn'], [8, 'Gemeinsames Geld, Erbe'], [12, 'Verborgenes']];
const URTEIL = {
  ja: ['Eher ja', 'Dein Planet und der Planet des Themas laufen ohne Reibung aufeinander zu.'],
  muehe: ['Ja, aber mit Mühe', 'Die beiden kommen zusammen, aber es braucht Einsatz.'],
  umweg: ['Vielleicht, über einen Umweg', 'Direkt treffen sie sich nicht, aber der Mond verbindet sie. Oft hilft eine dritte Person oder ein Zwischenschritt.'],
  nein: ['Eher nein', 'Die beiden Planeten kommen nicht zusammen, bevor einer das Zeichen wechselt.'],
  selbst: ['Du hast es selbst in der Hand', 'Du und das Thema haben denselben Planeten.'],
};
export const FRAGE_SCHRITTE = [['frage', 'Frage'], ['zeit', 'Gute Zeit'], ['geburt', 'Geburtszeit']];

const speicher = new Map();
const merke = (key, f) => { if (!speicher.has(key)) speicher.set(key, f()); return speicher.get(key); };
const wann = (t, tz) => new Date(t).toLocaleString('de-DE', { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', timeZone: tz });
const select = (id, label, liste, wert) => `<label for="${id}">${label}</label><select id="${id}">${liste.map(([w, t]) => `<option value="${w}"${String(w) === String(wert) ? ' selected' : ''}>${t}</option>`).join('')}</select>`;

function ortWahl(S, ich, esc) {
  const liste = [{ name: `Geburtsort (${ich.ort})`, lat: ich.lat, lon: ich.lon, tz: ich.tz }, ...S.orte, ...STAEDTE.map(([name, lat, lon]) => ({ name, lat, lon }))];
  const wahl = liste.find(o => o.name === S.frageOrt) || liste[0];
  return { wahl, html: select('frageort', 'Wo bist du?', liste.map(o => [esc(o.name), esc(o.name)]), esc(wahl.name)) };
}

function frage({ S, ansicht, ich, esc, quelle }) {
  const ort = ortWahl(S, ich, esc), f = ansicht.frage;
  let ergebnis = '';
  if (f) {
    const h = W.horary(f.t, f.lat, f.lon, f.haus);
    const [kurz, warum] = URTEIL[h.urteil];
    const asp = h.direkt || h.ueberMond;
    ergebnis = `<h2 style="margin-top:18px">${kurz}</h2><p>${warum}</p>${f.text ? `<p class="zart">Deine Frage: ${esc(f.text)}</p>` : ''}
    <p>Für dich steht <b>${h.frager}</b>, für das Thema <b>${h.gefragt}</b>.${asp ? ` ${h.direkt ? 'Sie bilden' : 'Der Mond bildet'} am ${wann(asp.t, ich.tz)} ein ${asp.art}.` : ''}${h.rezeption ? ' Die beiden stehen im Zeichen des jeweils anderen, das hilft.' : ''}</p>
    ${h.leer ? '<p>Achtung: Der Mond ist gerade im Leerlauf. Dann passiert oft wenig.</p>' : ''}
    <p class="zart">Gestellt am ${wann(f.t, ich.tz)}. Aszendent ${ZEICHEN[Math.floor(h.ax.asc / 30)]}. Eine Stundenfrage ist ein Stimmungsbild, keine Gewissheit.</p>${quelle('horary')}${quelle('horary2')}`;
  }
  return `<p>Stell eine klare Frage. Der Himmel in diesem Moment gibt die Antwort.</p>
  <label for="fragetext">Deine Frage</label><input id="fragetext" type="text" maxlength="120" value="${f ? esc(f.text) : ''}">
  ${select('fragehaus', 'Worum geht es?', THEMEN, f?.haus ?? 7)}${ort.html}
  <p><button class="knopf wein" data-aktion="fragen">Frage stellen</button></p>${ergebnis}`;
}

const bewertung = w => w >= 6 ? 'sehr gut' : w >= 3 ? 'gut' : w >= 0 ? 'geht so' : 'eher nicht';
const zeitKarte = (b, tz, titel = '') => `<h3>${titel}${wann(b.t, tz)}: ${bewertung(b.wert)}</h3>${b.plus.length ? `<p>Dafür: ${b.plus.join(', ')}.</p>` : ''}${b.minus.length ? `<p class="zart">Dagegen: ${b.minus.join(', ')}.</p>` : ''}`;

function gutezeit({ S, ansicht, ich, esc, quelle }) {
  const ort = ortWahl(S, ich, esc), tz = ort.wahl.tz || ich.tz, anlass = ansicht.anlassZeit;
  const heute = new Date().toLocaleDateString('sv');
  let ergebnis = '';
  if (ansicht.suche) {
    const s = ansicht.suche;
    const liste = merke(`z|${s.von}|${s.tage}|${ort.wahl.lat}|${ort.wahl.lon}|${anlass}`, () => W.sucheZeiten(s.von, s.tage, ort.wahl.lat, ort.wahl.lon, tz, anlass));
    ergebnis = `<h2 style="margin-top:18px">Die besten Termine</h2>${liste.slice(0, 5).map((b, i) => zeitKarte(b, tz, `${i + 1}. `)).join('')}`;
  }
  const eigene = ansicht.termine.map(x => W.bewerteZeit(astro.zuUTC(x.slice(0, 10), x.slice(11, 16), tz).getTime(), ort.wahl.lat, ort.wahl.lon, anlass)).sort((a, b) => b.wert - a.wert);
  return `${select('anlasszeit', 'Wofür?', Object.entries(W.ANLAESSE).map(([id, a]) => [id, a[0]]), anlass)}${ort.html}
  <label for="suchvon">Ab wann?</label><input id="suchvon" type="date" value="${ansicht.suche?.von ?? heute}">
  ${select('suchtage', 'Wie lange suchen?', [[14, '2 Wochen'], [30, '1 Monat'], [60, '2 Monate']], ansicht.suche?.tage ?? 30)}
  <p><button class="knopf wein" data-aktion="zeiten-suchen">Termine suchen</button></p>${ergebnis}
  <h2 style="margin-top:18px">Eigene Termine vergleichen</h2>
  <label for="termin">Termin</label><input id="termin" type="datetime-local"><p class="zeile"><button class="knopf" data-aktion="termin-dazu">Dazunehmen</button>${eigene.length ? '<button class="knopf" data-aktion="termine-leeren">Leeren</button>' : ''}</p>
  ${eigene.map((b, i) => zeitKarte(b, tz, eigene.length > 1 ? `${i + 1}. ` : '')).join('')}${quelle('wahl')}`;
}

function geburt({ S, ansicht, ich, esc, quelle }) {
  if (ich.id === 'beispiel') return '<p>Lege zuerst dein Profil an, dann kann ich deine Geburtszeit eingrenzen.</p><p><button class="knopf wein" data-aktion="neu">Profil anlegen</button></p>';
  const liste = S.ereignisse[ich.id] || [];
  let ergebnis = '';
  if (ansicht.eingrenzen && liste.length >= 3) {
    const { von, bis } = ansicht.eingrenzen;
    const f = merke(`e|${ich.datum}|${ich.lat}|${ich.lon}|${von}|${bis}|${JSON.stringify(liste)}`, () => W.fenster(W.eingrenzen(ich, von, bis, liste)));
    ergebnis = `<h2 style="margin-top:18px">Mögliche Zeitfenster</h2>${f.map((x, i) => `<h3>${i + 1}. ${x.von} bis ${x.bis} Uhr</h3><p>Aszendent ${ZEICHEN[Math.floor(x.asc / 30)]}. ${x.treffer.length} Treffer zu deinen Ereignissen.</p><details data-karte="g-${i}"><summary><b>Treffer ansehen</b></summary>${x.treffer.map(t => `<div class="termin"><span class="zart">${t.datum.slice(0, 4)}</span><span>${t.name} auf ${t.ecke}</span></div>`).join('')}</details>`).join('') || '<p>Kein Fenster mit Treffern.</p>'}<p>Das sind mögliche Fenster, keine sichere Uhrzeit. Liegen die Fenster weit auseinander, helfen mehr Ereignisse.</p>`;
  }
  const heute = new Date().toLocaleDateString('sv');
  return `<p>Nenne mindestens drei große Ereignisse deines Lebens mit Datum. Je mehr und je genauer, desto besser.</p>
  ${liste.map((e, i) => `<div class="ereignis"><span>${W.EREIGNISSE[e.art][0]}<br><span class="zart">${new Date(e.datum + 'T12:00').toLocaleDateString('de-DE')}</span></span><button class="knopf" data-ereignisweg="${i}" aria-label="Entfernen">✕</button></div>`).join('')}
  ${select('ereignisart', 'Was ist passiert?', Object.entries(W.EREIGNISSE).map(([id, e]) => [id, e[0]]), 'umzug')}
  <label for="ereignisdatum">Wann?</label><input id="ereignisdatum" type="date" min="${ich.datum}" max="${heute}">
  <p><button class="knopf" data-aktion="ereignis-dazu">Ereignis speichern</button></p><p id="ereignisfehler" class="fehler" role="alert"></p>
  <label for="gvon">Geburt frühestens um</label><input id="gvon" type="time" value="${ansicht.eingrenzen?.von ?? '00:00'}">
  <label for="gbis">und spätestens um</label><input id="gbis" type="time" value="${ansicht.eingrenzen?.bis ?? '23:59'}">
  <p><button class="knopf wein" data-aktion="eingrenzen"${liste.length < 3 ? ' disabled' : ''}>Zeit eingrenzen</button></p>${ergebnis}${quelle('rekt')}${quelle('rekt2')}`;
}

export function fragenAnsicht(c) {
  const inhalt = { frage, zeit: gutezeit, geburt };
  return `<div class="reiter" role="tablist">${FRAGE_SCHRITTE.map(([id, t]) => `<button role="tab" data-fragen="${id}" aria-selected="${c.ansicht.fragen === id}">${t}</button>`).join('')}</div>${inhalt[c.ansicht.fragen](c)}`;
}

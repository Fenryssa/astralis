import { STIL, BOARDS, pinSuche, boardUrl } from './stil.js';
import * as astro from './astro.js';
import { orteAnsicht, weltLaden, alleOrte } from './orteansicht.js';
import { ZIELE, KOERPER } from './orte.js';
import { startAnsicht, anpassen, EINFUEHRUNG, KACHELN, STANDARD } from './start.js';
import { fragenAnsicht } from './fragenansicht.js';
import { EREIGNISSE } from './wahl.js';
import { paarAnsicht, ARTEN } from './paaransicht.js';
import { zeitAnsicht } from './zeitansicht.js';
import { rad, stern, icon } from './rad.js';
import * as T from './texte.js';
import { QUELLEN, IM_ZEICHEN, TRANSITE, aspektText } from './deutungen.js';
import { langAspekt } from './lang4.js';
import * as H from './haeuser.js';
import * as A from './analyse.js';
import { ZUSATZ, zusatzpunkte, setzeTabelle } from './punkte.js';
import { BRINGT as ROLLE } from './paaransicht.js';
import * as PT from './punkttexte.js';
import * as AT from './analysetexte.js';
import * as P from './portrait.js';
import { ZEICHEN_H, HAUS_H } from './heindel.js';
import { TRANSIT_HAUS, TRANSIT_LICHT } from './leo.js';
import { PLUTO_HAUS, KNOTEN_HAUS, TRANSIT_BRINGT } from './rest.js';
import { LANG } from './lang.js';
import { LANG_ZEICHEN, LANG_HAUS } from './lang2.js';
import { LANG_ZEICHEN2, LANG_HAUS2 } from './lang3.js';

const { ZEICHEN, ZSYM, mod, gradText } = astro;
const ELEMENT = ['#e98f84', '#93cba8', '#e8c675', '#8fb4ee'];
const BEISPIEL = { id: 'beispiel', name: 'Beispiel', datum: '1994-05-16', zeit: '08:30', unbekannt: false, ort: 'Berlin', lat: 52.524, lon: 13.411, tz: 'Europe/Berlin' };
const KEY = 'astralis.v1';

// Alles, was in HTML eingesetzt wird und von außen kommt, läuft durch esc()
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const sym = (s, farbe = '') => `<span class="sym"${farbe ? ` style="color:${farbe}"` : ''}>${s}\uFE0E</span>`;

function gueltig(p) {
  try {
    if (!p || !/^\d{4}-\d{2}-\d{2}$/.test(p.datum) || !/^\d{2}:\d{2}$/.test(p.zeit)) return false;
    if (!Number.isFinite(p.lat) || !Number.isFinite(p.lon) || Math.abs(p.lat) > 90 || Math.abs(p.lon) > 180) return false;
    new Intl.DateTimeFormat('de', { timeZone: p.tz });
    return typeof p.id === 'string' && typeof p.name === 'string' && typeof p.ort === 'string';
  } catch { return false; }
}

function laden() {
  let s = {};
  try { s = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { /* leer */ }
  return {
    profile: (s.profile || []).filter(gueltig), aktiv: s.aktiv || 'beispiel',
    stufe: s.stufe === 'experte' ? 'experte' : 'basis', schule: s.schule === 'klassisch' ? 'klassisch' : 'modern',
    linien: s.linien !== false, grade: s.grade !== false, eng: s.eng === true,
    haeuser: ['placidus', 'ganz', 'gleich', 'porphyrius'].includes(s.haeuser) ? s.haeuser : 'auto', siderisch: s.siderisch === true,
    punkte: Array.isArray(s.punkte) ? s.punkte.filter(id => ZUSATZ.some(z => z[0] === id)) : ['suedknoten', 'lilith', 'chiron'],
    anlass: s.anlass === 'anlass' ? 'anlass' : 'alltag', richtung: typeof s.richtung === 'string' && s.richtung !== 'dunkel bordeaux gold' ? s.richtung : 'dunkel bordeaux silber',
    orte: (Array.isArray(s.orte) ? s.orte : []).filter(o => o && typeof o.name === 'string' && Number.isFinite(o.lat) && Number.isFinite(o.lon)).slice(0, 30),
    linienPlaneten: Array.isArray(s.linienPlaneten) ? s.linienPlaneten.filter(n => KOERPER.some(x => x[0] === n)) : ['Sonne', 'Mond', 'Venus', 'Jupiter'],
    gesehen: s.gesehen === true,
    kacheln: Array.isArray(s.kacheln) ? s.kacheln.filter(id => KACHELN.some(x => x[0] === id)) : [...STANDARD],
    frageOrt: typeof s.frageOrt === 'string' ? s.frageOrt : '',
    ereignisse: Object.fromEntries(Object.entries(s.ereignisse || {}).map(([id, l]) => [id, (Array.isArray(l) ? l : []).filter(e => e && EREIGNISSE[e.art] && /^\d{4}-\d{2}-\d{2}$/.test(e.datum))])),
    partner: typeof s.partner === 'string' ? s.partner : null, beziehung: ARTEN.some(x => x[0] === s.beziehung) ? s.beziehung : 'liebe',
    boards: { alltag: boardUrl(s.boards?.alltag), anlass: boardUrl(s.boards?.anlass) },
  };
}
const S = laden();
const ansicht = { tab: 'start', liste: 'positionen', filter: '', planet: 'Sonne', deutung: 'portrait', zeit: 'heute', paar: 'vergleich', fragen: 'frage', frage: null, anlassZeit: 'liebe', suche: null, termine: [], eingrenzen: null, ort: null, ziel: 'liebe', wzoom: 2, jahr: new Date().getFullYear(), kalfilter: 'transite', offen: new Set(), tag: new Date().toLocaleDateString('sv') };
const sichern = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* privater Modus */ } };
const profil = () => S.profile.find(p => p.id === S.aktiv) || BEISPIEL;

function berechne() {
  const p = profil();
  const zeitpunkt = astro.zuUTC(p.datum, p.unbekannt ? '12:00' : p.zeit, p.tz);
  const klassisch = S.schule === 'klassisch';
  const alle = astro.positionen(zeitpunkt);
  const planeten = alle.filter((x, i) => !klassisch || i < 7);
  const achsen = p.unbekannt ? null : astro.achsen(zeitpunkt, p.lat, p.lon);
  const wahl = S.haeuser === 'auto' ? (klassisch ? 'ganz' : 'placidus') : S.haeuser;
  const spitzen = achsen ? astro.haeusersystem(wahl, achsen) : null;
  const punkte = zusatzpunkte(zeitpunkt, alle, achsen, p.lat, p.lon).filter(x => S.punkte.includes(x.id));
  // Siderisch: alles um denselben Betrag (Lahiri) zurückdrehen
  if (S.siderisch) {
    const a = astro.ayanamsa(zeitpunkt), dreh = x => { x.lon = mod(x.lon - a); };
    planeten.forEach(dreh); punkte.forEach(dreh);
    if (achsen) { achsen.asc = mod(achsen.asc - a); achsen.mc = mod(achsen.mc - a); }
    if (spitzen) {
      const sys = spitzen.system;
      for (let i = 0; i < 12; i++) spitzen[i] = sys === 'Ganzzeichen' ? mod(Math.floor(achsen.asc / 30) * 30 + i * 30) : mod(spitzen[i] - a);
    }
  }
  if (spitzen) [...planeten, ...punkte].forEach(x => { x.haus = astro.haus(x.lon, spitzen); });
  const system = [spitzen ? spitzen.system : wahl === 'ganz' ? 'Ganzzeichen' : null, S.siderisch ? 'siderisch' : null].filter(Boolean).join(', ');
  return { p, zeitpunkt, planeten, punkte, achsen, spitzen, aspekte: astro.aspekte(planeten.filter(x => x.name !== 'Mondknoten'), S.eng), system };
}

const stelle = (lon, minuten = true) => { const g = gradText(lon); return `${g.grad}°${minuten ? ' ' + String(g.min).padStart(2, '0') + '′' : ''}`; };
const zeichen = lon => gradText(lon).zeichen;
const schalter = (art, werte, aktiv) => `<div class="schalter">${werte.map(([w, t]) => `<button data-${art}="${w}" aria-pressed="${w === aktiv}">${t}</button>`).join('')}</div>`;
const datumText = d => new Date(d + 'T12:00').toLocaleDateString('de-DE', { day: 'numeric', month: 'short', year: 'numeric' });

function kopf() {
  const tabs = [['start', 'home', 'Start'], ['chart', 'compass', 'Chart-Studio'], ['deutung', 'book', 'Deutung'], ['transite', 'orbit', 'Transite'], ['paare', 'heart', 'Paare'], ['orte', 'globe', 'Orte'], ['fragen', 'ask', 'Fragen'], ['stil', 'spark', 'Stil']];
  return `<header><div class="marke"><svg width="38" height="38" viewBox="0 0 38 38" aria-hidden="true"><circle cx="19" cy="19" r="17.500" fill="none" stroke="#c3c9d6"/><text x="19" y="27.500" text-anchor="middle" font-family="AstralisSerif,serif" font-size="27" fill="#dfe4ee">A</text></svg>ASTRALIS</div>
  ${schalter('stufe', [['basis', 'Basis'], ['experte', 'Experte']], S.stufe)}</header>
  <nav role="tablist">${tabs.map(([id, i, t]) => `<button role="tab" data-tab="${id}" aria-selected="${ansicht.tab === id}">${icon(i)}${t}</button>`).join('')}</nav>`;
}

function titel(k, text) {
  const p = k.p;
  return `<div class="titel"><h1>${text}</h1><button class="knopf wein" data-aktion="profile" aria-label="Geburtsdaten bearbeiten">${icon('pen')}</button></div>
  <div class="info"><span class="marker">${esc(p.name)}</span><span>${datumText(p.datum)}</span><span>${p.unbekannt ? 'Zeit unbekannt' : esc(p.zeit) + ' Uhr'}</span><span>${esc(p.ort)}</span></div>`;
}

function listePositionen(k) {
  return k.planeten.map(x => {
    const z = zeichen(x.lon), w = S.stufe === 'experte' ? T.wuerde(x.name, z) : '';
    return `<button data-planet="${x.name}">${sym(x.sym, '#e6ebf5')}<span style="width:92px">${x.name}${x.retro && x.name !== 'Mondknoten' ? ' <span class="zart">℞</span>' : ''}</span>
    <span class="wo">${sym(ZSYM[z], ELEMENT[z % 4])} ${ZEICHEN[z]}</span>${w ? `<span class="chip">${w}</span>` : ''}${x.haus ? `<span class="chip">H${x.haus}</span>` : ''}<span class="wert">${stelle(x.lon)} ›</span></button>`;
  }).join('') + (k.punkte.length ? '<p class="zart">Zusatzpunkte</p>' + k.punkte.map(x => {
    const z = zeichen(x.lon);
    return `<div class="eintrag">${sym(x.sym, '#c3c9d6')}<span style="width:92px">${x.name}</span><span class="wo">${sym(ZSYM[z], ELEMENT[z % 4])} ${ZEICHEN[z]}</span>${x.haus ? `<span class="chip">H${x.haus}</span>` : ''}<span class="wert">${stelle(x.lon)}</span></div>`;
  }).join('') : '');
}
const listeAspekte = k => k.aspekte.map(a => `<div class="eintrag">${sym(a.a.sym, '#e6ebf5')}${sym(a.sym, a.art === 'spannung' ? '#e4687a' : a.art === 'fluss' ? '#7fa8ee' : '#c3c9d6')}${sym(a.b.sym, '#e6ebf5')}<span class="wo">${a.a.name} ${a.name} ${a.b.name}</span><span class="wert">${a.orb.toFixed(1).replace('.', ',')}°</span></div>`).join('') || '<p>Keine engen Aspekte.</p>';
const listeHaeuser = k => k.spitzen ? k.spitzen.map((c, i) => {
  const z = zeichen(c);
  return `<button data-haus="${i + 1}"><span style="width:58px">Haus ${i + 1}</span><span class="wo">${sym(ZSYM[z], ELEMENT[z % 4])} ${ZEICHEN[z]}<br><span class="zart">${T.HAUS[i]}</span></span><span class="wert">${stelle(c)} ›</span></button>`;
}).join('') + `<p class="zart">System: ${k.system}</p>` : '<p>Ohne Geburtszeit lassen sich keine Häuser berechnen.</p>';

function chartAnsicht(k) {
  const lichter = [['Sonne', '☉', k.planeten[0].lon], ['Mond', '☽', k.planeten[1].lon]];
  if (k.achsen) lichter.push(['Aszendent', '↑', k.achsen.asc]);
  const listen = { positionen: listePositionen, aspekte: listeAspekte, haeuser: listeHaeuser };
  return `${titel(k, 'Geburtshoroskop')}
  <section class="panel"><div class="zeile">${schalter('schule', [['klassisch', 'Klassisch'], ['modern', 'Modern']], S.schule)}
  <div class="zeile"><button class="knopf" data-aktion="anzeige" aria-label="Anzeige einstellen">${icon('sliders')}</button><button class="knopf" data-aktion="gross" aria-label="Rad vergrößern">${icon('expand')}</button></div></div>${rad(k, S)}</section>
  <div class="lichter">${lichter.map(([n, s, l]) => `<button data-planet="${n}">${sym(s)}<b>${ZEICHEN[zeichen(l)]}</b><small>${n} · ${stelle(l, false)}</small></button>`).join('')}</div>
  ${k.p.unbekannt ? '<p class="zart" style="padding:0 16px">Zeit unbekannt: berechnet für 12:00 Uhr. Der Mond kann um mehrere Grad abweichen.</p>' : ''}
  <section class="panel"><div class="reiter" role="tablist">${[['positionen', 'Positionen'], ['aspekte', 'Aspekte'], ['haeuser', 'Häuser']].map(([id, t]) => `<button role="tab" data-liste="${id}" aria-selected="${ansicht.liste === id}">${t}</button>`).join('')}</div><label for="filter" class="unsichtbar">Liste durchsuchen</label><input id="filter" type="search" autocomplete="off" placeholder="Suchen: Planet, Zeichen, Haus, Aspekt" value="${esc(ansicht.filter)}">
  <div class="liste">${listen[ansicht.liste](k)}</div></section>`;
}

const quelle = q => `<p class="zart">Quelle: <a href="${QUELLEN[q].url}" target="_blank" rel="noopener">${QUELLEN[q].text}</a></p>`;
const absaetze = t => t.split('\n\n').map(a => `<p>${a}</p>`).join('');
const FEHLT = '<p class="zart">Dafür habe ich noch keine gelesene Quelle, deshalb steht hier kein Text.</p>';

const deutungReiter = () => `<div class="reiter" role="tablist">${[['portrait', 'Portrait'], ['planeten', 'Planeten'], ['haeuser', '12 Häuser'], ['analyse', 'Analyse']].map(([id, t]) => `<button role="tab" data-deutung="${id}" aria-selected="${ansicht.deutung === id}">${t}</button>`).join('')}</div>`;

function hausKarte(k, i, lang) {
  const nr = i + 1, z = zeichen(k.spitzen[i]), herr = T.HERRSCHER[z], h = k.planeten.find(y => y.name === herr);
  const drin = k.planeten.filter(x => x.haus === nr);
  const l = lang ? 1 : 0;
  let html = `<h3>Worum es geht</h3>${absaetze(lang ? H.HAUS_LANG[i] : H.HAUS_KURZ[i])}${quelle('leoHaeuser')}`;
  html += `<h3>${ZEICHEN[z]} an der Spitze</h3>${H.SPITZE[nr] ? `<p>${H.SPITZE[nr][z]}</p>` : ''}<p>${H.ZEICHEN_FARBE[z][l]}</p>${quelle('leoHaeuser')}`;
  html += `<h3>Herrscher: ${herr} im ${h.haus}. Haus</h3><p>`;
  html += h.haus === nr ? `${herr} steht im eigenen Haus. Das gibt diesem Lebensbereich viel Eigenständigkeit.`
    : `Die Themen dieses Hauses werden von hier aus mitgelenkt: ${H.LENKT[h.haus - 1]}.${lang ? ` Anders gesagt: „${H.HAUS_NAME[i]}“ und „${H.HAUS_NAME[h.haus - 1]}“ hängen bei dir eng zusammen.` : ''}`;
  html += `</p>${quelle('zain')}`;
  if (nr === 2) {
    const geld = [...new Set([...drin.map(x => x.name), herr])].filter(n => H.GELD[n]);
    html += `<h3>Wege zum Geld</h3>${geld.map(n => `<p><b>${n}:</b> ${H.GELD[n]}.</p>`).join('')}${quelle('leoHaeuser')}`;
  }
  html += '<h3>Planeten in diesem Haus</h3>';
  if (!drin.length) html += `<p>Keiner. Das Haus ist deshalb nicht unwichtig: Dann zählen vor allem das Zeichen an der Spitze und sein Herrscher.</p>${quelle('leoHaeuser')}`;
  for (const x of drin) {
    const [text, q] = x.name === 'Pluto' ? [PLUTO_HAUS, 'zain'] : x.name === 'Mondknoten' ? [KNOTEN_HAUS[i], 'sibly'] : [(lang && (LANG_HAUS[x.name] || LANG_HAUS2[x.name]) || HAUS_H[x.name])?.[i], 'heindel'];
    html += `<p><b>${x.name}</b></p>${text ? absaetze(text) + quelle(q) : FEHLT}`;
  }
  return `<details data-karte="${nr}"${ansicht.offen.has(nr) ? ' open' : ''}><summary><b>${nr}. Haus · ${H.HAUS_NAME[i]}</b><span class="zart">${ZEICHEN[z]}${drin.length ? ' · ' + drin.map(x => x.name).join(', ') : ' · ohne Planeten'}</span></summary>${html}</details>`;
}

function haeuserAnsicht(k) {
  const lang = S.stufe === 'experte';
  if (!k.spitzen) return `${titel(k, 'Deutung')}<section class="panel">${deutungReiter()}<p>Ohne Geburtszeit lassen sich keine Häuser berechnen.</p></section>`;
  const { asc, mc } = k.achsen;
  const ecken = [asc, mc + 180, asc + 180, mc].map((lon, j) => {
    const l = (lon + 360) % 360, z = zeichen(l), [name, kurz, langText] = H.ECKEN[j];
    return `<h3>${name} in ${ZEICHEN[z]}</h3><p class="zart">${stelle(l)} · Haus ${astro.haus(l + 0.0001, k.spitzen)}</p><p>${lang ? langText : kurz}</p><p>${H.ZEICHEN_FARBE[z][lang ? 1 : 0]}</p>`;
  }).join('');
  return `${titel(k, 'Deutung')}<section class="panel">${deutungReiter()}
  <p class="zart">${lang ? 'Ausführlich. Kurz und leicht: oben auf Basis tippen.' : 'Kurz erklärt. Ausführlich: oben auf Experte tippen.'} System: ${k.system}.</p>
  <h2 style="margin-top:14px">Deine zwölf Häuser</h2><p class="zart">Antippen zum Öffnen.</p>${k.spitzen.map((_, i) => hausKarte(k, i, lang)).join('')}
  <h2 style="margin-top:22px">Die vier Eckpunkte</h2>${ecken}${quelle('leoHaeuser')}
  <p class="zart" style="margin-top:18px">Die Texte sind in eigenen Worten nach alten Büchern zusammengefasst. Deren Aussagen zu Tod, Krankheit und Unglück sind weggelassen. Astrologie ist keine Wissenschaft.</p></section>`;
}

function analyseAnsicht(k) {
  const l = S.stufe === 'experte' ? 1 : 0;
  const { el, qu } = A.verteilung(k.planeten);
  const balance = (namen, gruppen, texte) => {
    const max = Math.max(...gruppen.map(g => g.length));
    return gruppen.map((g, i) => `<p><b>${namen[i]}: ${g.length}</b> <span class="zart">${g.join(', ') || 'keine'}</span></p>`).join('')
      + gruppen.map((g, i) => g.length === max ? `<p><b>Schwerpunkt ${namen[i]}.</b> ${texte[i][l]}</p>` : '').join('') + quelle('leoHaeuser');
  };
  let html = `<h3>Elemente</h3>${balance(A.ELEMENTE, el, AT.ELEMENT_TEXT)}<h3>Qualitäten</h3>${balance(A.QUALITAETEN, qu, AT.QUALITAET_TEXT)}`;

  if (k.achsen) {
    const herr = T.HERRSCHER[zeichen(k.achsen.asc)], h = k.planeten.find(x => x.name === herr);
    html += `<h3>Chart-Herrscher: ${herr}</h3><p>${herr} regiert deinen Aszendenten ${ZEICHEN[zeichen(k.achsen.asc)]} und steht in ${ZEICHEN[zeichen(h.lon)]} im ${h.haus}. Haus. Von dort wird mitgelenkt, wie du auftrittst: ${H.LENKT[h.haus - 1]}.</p>${quelle('zain')}`;
  }

  const w = k.planeten.flatMap(x => A.wuerden(x.name, x.lon).map(art => ({ x, art })));
  html += '<h3>Würden</h3>' + (w.length ? w.map(({ x, art }) => `<p><b>${x.name} in ${ZEICHEN[zeichen(x.lon)]}: ${art}.</b> ${AT.WUERDE_INFO[art]}</p>`).join('') : '<p>Kein Planet steht in Domizil, Erhöhung, Exil oder Fall.</p>') + quelle('leoHaeuser');

  const sonne = k.planeten.find(x => x.name === 'Sonne').lon;
  const tag = k.achsen ? A.taghoroskop(sonne, k.achsen.asc) : true;
  if (k.achsen) {
    html += `<h3>${tag ? 'Taghoroskop' : 'Nachthoroskop'}</h3><p>${AT.SEKTE_TEXT[tag ? 0 : 1][l]}</p>`;
    const mit = k.planeten.filter(x => A.sekte(x.name, x.lon, sonne, tag)).map(x => x.name), ohne = k.planeten.filter(x => A.sekte(x.name, x.lon, sonne, tag) === false).map(x => x.name);
    html += `<p><b>Passt zur Geburtszeit:</b> ${mit.join(', ') || 'keiner'}</p><p><b>Passt weniger:</b> ${ohne.join(', ') || 'keiner'}</p>${quelle('wikiSekte')}`;
    html += '<h3>Feine Würden</h3>' + (l ? `<p class="zart">${AT.FEIN_INFO}</p>` : '');
    html += k.planeten.map(x => [x, A.feinwuerden(x.name, x.lon, tag)]).filter(x => x[1]).map(([x, f]) => `<p><b>${x.name}:</b> ${f.peregrin ? 'ohne Würde (peregrin)' : f.liste.join(', ')}${l ? ` <span class="zart">Grenze: ${f.grenze} · Gesicht: ${f.gesicht}</span>` : ''}</p>`).join('');
    html += quelle('wikiWuerden') + (l ? quelle('augurine') + quelle('kerykeionTripl') : '');
  }

  html += '<h3>Zustand der Planeten</h3>';
  const zu = k.planeten.filter(x => x.name !== 'Mondknoten').map(x => [x, A.zustand(x, sonne)]).filter(x => x[1].length);
  html += zu.map(([x, z]) => `<p><b>${x.name}:</b> ${z.join(', ')}</p>`).join('') || '<p>Nichts Besonderes.</p>';
  const da = new Set(zu.flatMap(x => x[1]));
  html += Object.entries(AT.ZUSTAND_TEXT).filter(([n]) => da.has(n)).map(([n, t]) => `<p class="zart"><b>${n}:</b> ${t[l]}</p>`).join('');
  html += quelle('skyscript') + quelle('obsidian') + (da.has('Rückläufig') ? quelle('nylonRetro') : '');

  if (l) {
    const neben = astro.nebenaspekte(k.planeten.filter(x => x.name !== 'Mondknoten'));
    html += '<h3>Nebenaspekte</h3>' + (neben.length ? neben.map(a => `<p><b>${a.a.name} ${a.name} ${a.b.name}</b> <span class="zart">${a.orb.toFixed(1).replace('.', ',')}°</span></p>`).join('') : '<p>Keine.</p>');
    if (neben.some(a => a.winkel === 45 || a.winkel === 135)) html += `<p>Halbquadrat und Anderthalbquadrat zählen zu den schwierigen Winkeln.</p>${quelle('sepharial')}`;
  }

  const rez = A.rezeptionen(k.planeten);
  html += '<h3>Gegenseitige Rezeption</h3>' + (rez.length ? rez.map(([a, b]) => `<p><b>${a} und ${b}</b> stehen jeweils im Zeichen des anderen. Die Lebensbereiche ihrer Häuser unterstützen sich.</p>`).join('') : '<p>Keine.</p>') + quelle('zain');

  html += '<h3>Aspektfiguren</h3>';
  const fig = A.figuren(k.planeten);
  if (!fig.length) html += '<p>Keine Figur mit den zehn Planeten.</p>';
  const erklaert = new Set();
  for (const f of [...fig].sort((a, b) => a.art.localeCompare(b.art))) {
    const t = AT.FIGUR_TEXT[f.art], neu = !erklaert.has(f.art);
    erklaert.add(f.art);
    html += `<p><b>${f.art}${f.zeichen !== undefined ? ' in ' + ZEICHEN[f.zeichen] : ''}</b> <span class="zart">${f.planeten.join(', ')}${f.spitze ? ' · Spitze: ' + f.spitze : ''}</span></p>${!neu ? '' : t ? `<p>${t[l]}</p>${quelle(f.art === 'Yod' ? 'yod' : f.art === 'Stellium' ? 'stellium' : 'zain')}` : FEHLT}`;
  }

  if (l) html += '<h3>Herrscherketten</h3><p class="zart">Jeder Planet verweist auf den Herrscher seines Zeichens. Die Kette endet, wo sie sich wiederholt.</p>'
    + k.planeten.filter(x => x.name !== 'Mondknoten').map(x => { const c = A.kette(x.name, k.planeten); return `<p>${c.weg.join(' → ')}${c.zurueck === c.weg.at(-1) ? ' <span class="zart">(eigenes Zeichen)</span>' : ` → ${c.zurueck}`}</p>`; }).join('');

  // Fixsterne: nur sehr enge Kontakte (höchstens 1°) zu Planeten, Aszendent und MC
  const sterne = PT.sternKontakte([...k.planeten.filter(x => x.name !== 'Mondknoten'), ...(k.achsen ? [{ name: 'Aszendent', lon: k.achsen.asc }, { name: 'MC', lon: k.achsen.mc }] : [])], k.zeitpunkt.getUTCFullYear(), S.siderisch ? astro.ayanamsa(k.zeitpunkt) : 0);
  html += '<h3>Fixsterne</h3>' + (sterne.length ? sterne.map(x => `<p><b>${x.punkt} bei ${x.stern}</b> <span class="zart">${x.orb.toFixed(1).replace('.', ',')}°</span></p><p>${x.text}</p>`).join('') + quelle('sterne') : `<p>Kein heller Stern steht näher als 1° an einem deiner Planeten.</p>`) + quelle('sterne2');

  return `${titel(k, 'Deutung')}<section class="panel">${deutungReiter()}
  <p class="zart">${l ? 'Ausführlich.' : 'Kurz erklärt. Mehr mit Experte oben.'}${S.schule === 'klassisch' ? ' Klassisch: nur die sieben alten Planeten.' : ''}</p>${html}
  <p class="zart" style="margin-top:18px">Die Texte sind in eigenen Worten nach alten Büchern zusammengefasst. Astrologie ist keine Wissenschaft.</p></section>`;
}

// Texte zu einem Planeten im Zeichen und im Haus, mit ihrer Quelle
function imZeichenText(name, z, lang) {
  const text = (lang && (LANG[name] || LANG_ZEICHEN[name] || LANG_ZEICHEN2[name]) || IM_ZEICHEN[name] || ZEICHEN_H[name])?.[z];
  return [text, name === 'Sonne' ? 'leoSonne' : name === 'Mond' ? 'leoMond' : 'heindel'];
}
function imHausText(name, i, lang) {
  if (name === 'Pluto') return [PLUTO_HAUS, 'zain'];
  if (name === 'Mondknoten') return [KNOTEN_HAUS[i], 'sibly'];
  return [(lang && (LANG_HAUS[name] || LANG_HAUS2[name]) || HAUS_H[name])?.[i], 'heindel'];
}

// Gesamtportrait: Kapitel, die die gelesenen Texte nach Lebensthemen zusammenführen
function portraitAnsicht(k) {
  const lang = S.stufe === 'experte', l = lang ? 1 : 0;
  const gezeigt = new Map();
  let kapitelName = '';
  const block = (titelText, text, q) => {
    if (!text) return '';
    const wo = gezeigt.get(titelText);
    if (wo) return wo === kapitelName ? '' : `<p class="zart">${titelText}: steht oben unter „${wo}“.</p>`;
    gezeigt.set(titelText, kapitelName);
    return `<h3>${titelText}</h3>${absaetze(text)}${quelle(q)}`;
  };
  const planet = n => k.planeten.find(x => x.name === n);
  const zeichenBlock = n => { const x = planet(n); if (!x) return ''; const z = zeichen(x.lon); return block(`${n} in ${ZEICHEN[z]}`, ...imZeichenText(n, z, lang)); };
  const hausBlock = n => { const x = planet(n); return x?.haus ? block(`${n} im ${x.haus}. Haus`, ...imHausText(n, x.haus - 1, lang)) : ''; };
  const spitze = nr => {
    if (!k.spitzen) return '';
    const z = zeichen(k.spitzen[nr - 1]);
    return block(`${nr}. Haus (${H.HAUS_NAME[nr - 1]}) in ${ZEICHEN[z]}`, (H.SPITZE[nr] ? H.SPITZE[nr][z] + '\n\n' : '') + H.ZEICHEN_FARBE[z][l], 'leoHaeuser')
      + k.planeten.filter(x => x.haus === nr).map(x => hausBlock(x.name)).join('');
  };
  const aspekt = a => {
    const x = a.a.name, y = a.b.name, langText = lang ? langAspekt(x, y, a.art) : '';
    return block(`${x} ${a.name} ${y}`, langText || aspektText(x, y, a.art), langText ? 'heindel' : 'sepharial');
  };
  const aspekteVon = (namen, filter = () => true) => k.aspekte.filter(a => (namen.includes(a.a.name) || namen.includes(a.b.name)) && filter(a))
    .sort((a, b) => a.orb - b.orb).slice(0, lang ? 6 : 3).map(aspekt).join('');
  const kapitel = (name, inhalt) => {
    kapitelName = name;
    const html = inhalt();
    return html ? `<details data-karte="p-${name}"${ansicht.offen.has('p-' + name) ? ' open' : ''}><summary><b>${name}</b></summary>${html}</details>` : '';
  };
  const hart = a => a.winkel === 90 || a.winkel === 180;
  const herr = k.achsen && T.HERRSCHER[zeichen(k.achsen.asc)];

  const top = P.staerkste(k.planeten, k.achsen, k.aspekte);
  const b = P.bilanz(k.planeten, k.aspekte);
  const liste = eintraege => eintraege.slice(0, lang ? 10 : 5).map(e => `<p><span class="stufe" aria-label="Intensität ${e.stufe} von 3">${'●'.repeat(e.stufe)}<i>${'●'.repeat(3 - e.stufe)}</i></span> ${e.titel}</p>`).join('') || '<p class="zart">Nichts Auffälliges.</p>';
  const { el, qu } = A.verteilung(k.planeten);
  const vorn = (namen, gruppen) => namen.filter((_, i) => gruppen[i].length === Math.max(...gruppen.map(g => g.length))).join(' und ');

  const teile = [
    kapitel('Persönlichkeit', () => zeichenBlock('Sonne') + hausBlock('Sonne')
      + (k.achsen ? block(`Aszendent ${ZEICHEN[zeichen(k.achsen.asc)]}`, ...imZeichenText('Aszendent', zeichen(k.achsen.asc), lang)) : '')
      + (herr ? hausBlock(herr) : '')),
    kapitel('Gefühle', () => zeichenBlock('Mond') + hausBlock('Mond') + aspekteVon(['Mond'])),
    kapitel('Liebe und Intimität', () => zeichenBlock('Venus') + hausBlock('Venus') + zeichenBlock('Mars') + hausBlock('Mars') + spitze(7) + spitze(5) + spitze(8) + aspekteVon(['Venus'])),
    kapitel('Beruf und Berufung', () => {
      if (!k.achsen) return zeichenBlock('Saturn') + zeichenBlock('Jupiter');
      const mc = zeichen(k.achsen.mc);
      return block(`Medium Coeli in ${ZEICHEN[mc]}`, H.ECKEN[3][l ? 2 : 1] + '\n\n' + H.ZEICHEN_FARBE[mc][l], 'leoHaeuser') + spitze(10) + spitze(6) + hausBlock('Saturn') + hausBlock('Jupiter');
    }),
    kapitel('Schattenseiten und Widersprüche', () => aspekteVon(['Sonne', 'Mond', 'Merkur', 'Venus', 'Mars', 'Jupiter', 'Saturn'], hart) + spitze(12)),
    kapitel('Lebensaufgabe', () => hausBlock('Mondknoten') + zeichenBlock('Saturn') + hausBlock('Saturn') + hausBlock('Sonne')),
  ].join('');

  return `${titel(k, 'Deutung')}<section class="panel">${deutungReiter()}<div id="portrait">
  <h2 style="margin-top:14px">Dein Gesamtportrait</h2>
  ${k.achsen ? '' : '<p class="zart">Ohne Geburtszeit fehlen Aszendent und Häuser.</p>'}
  <h3>Am stärksten bei dir</h3>${top.map(t => `<p><b>${t.name} in ${ZEICHEN[zeichen(planet(t.name).lon)]}</b> <span class="zart">${t.gruende.join(', ')}</span></p>`).join('')}
  <p><b>Schwerpunkt:</b> ${vorn(A.ELEMENTE, el)}, ${vorn(A.QUALITAETEN, qu)}</p>
  <h3>Stärken</h3>${liste(b.gut)}<h3>Herausforderungen</h3>${liste(b.schwer)}
  <p class="zart">Drei Punkte heißt sehr genau, einer heißt locker. Die Gewichtung ist eine einfache eigene Regel.</p>
  <h2 style="margin-top:22px">Kapitel</h2><p class="zart">Antippen zum Öffnen. ${lang ? 'Ausführlich.' : 'Kurz. Mehr mit Experte oben.'}</p>${teile}</div>
  <p style="margin-top:16px"><button class="knopf wein" data-aktion="teilen">Portrait als Text teilen</button></p>
  <p class="zart" style="margin-top:18px">Die Texte sind in eigenen Worten nach alten Büchern zusammengefasst. Welche Stellung in welches Kapitel gehört, ist eine eigene Zuordnung. Deren Aussagen zu Tod, Krankheit und Unglück sind weggelassen. Astrologie ist keine Wissenschaft.</p></section>`;
}

async function teilen() {
  const el = document.getElementById('portrait'), zu = [...el.querySelectorAll('details:not([open])')];
  zu.forEach(d => { d.open = true; });
  const text = el.innerText.replace(/Antippen zum Öffnen\. .*\n/, '').replace(/\n{3,}/g, '\n\n');
  zu.forEach(d => { d.open = false; ansicht.offen.delete(d.dataset.karte); });
  try {
    if (navigator.share) return await navigator.share({ title: 'Astralis Gesamtportrait', text });
  } catch (e) { if (e.name === 'AbortError') return; }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type: 'text/plain' })); a.download = 'astralis-portrait.txt'; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}

// Für Paare ohne eigenen Buchtext: aus den Aufgaben beider Planeten zusammengesetzt
function aspektErsatz(a, b, art) {
  if (!ROLLE[a] || !ROLLE[b]) return '<p class="zart">Noch ohne Quelle.</p>';
  const ton = art === 'spannung' ? 'Das reibt sich und will bewusst verbunden werden.' : art === 'fluss' ? 'Beides unterstützt sich leicht.' : 'Beides verschmilzt und wirkt zusammen.';
  return `<p>Hier treffen ${ROLLE[a]} und ${ROLLE[b]} aufeinander. ${ton}</p>${quelle('overlays')}`;
}

function punktAnsicht(k, x, namen) {
  const z = zeichen(x.lon), teile = [];
  const tabelle = { chiron: [PT.CHIRON_ZEICHEN, 'chiron'], lilith: [PT.LILITH_ZEICHEN, 'lilith'] }[x.id];
  if (tabelle) teile.push(`<h3>Im Zeichen</h3><p>${tabelle[0][z]}</p>${quelle(tabelle[1])}`);
  if (x.id === 'chiron' && x.haus) teile.push(`<h3>Im ${x.haus}. Haus</h3><p>${PT.CHIRON_HAUS[x.haus - 1]}</p>${quelle('chironHaus')}`);
  const kurz = PT.PUNKT_TEXT[x.id];
  if (kurz) teile.push(`<h3>Worum es geht</h3><p>${kurz[0]}</p>${quelle(kurz[1])}${x.haus ? `<h3>Im ${x.haus}. Haus</h3><p>Das zeigt sich vor allem hier: ${T.HAUS[x.haus - 1]}.</p>${quelle('sepharial')}` : ''}`);
  return `${titel(k, 'Deutung')}<section class="panel">${deutungReiter()}
  <label for="wahl">Was möchtest du deuten?</label><select id="wahl">${namen.map(n => `<option${n === x.name ? ' selected' : ''}>${n}</option>`).join('')}</select>
  <h2 style="margin-top:16px">${x.name} in ${ZEICHEN[z]}</h2><p class="zart">${stelle(x.lon)}${x.haus ? ' · Haus ' + x.haus : ''}</p>${teile.join('')}</section>`;
}

function deutungAnsicht(k) {
  if (ansicht.deutung === 'portrait') return portraitAnsicht(k);
  if (ansicht.deutung === 'analyse') return analyseAnsicht(k);
  if (ansicht.deutung === 'haeuser') return haeuserAnsicht(k);
  const namen = k.planeten.map(x => x.name).concat(k.achsen ? ['Aszendent'] : []);
  const extra = k.punkte.map(p => p.name);
  if (![...namen, ...extra].includes(ansicht.planet)) ansicht.planet = 'Sonne';
  if (extra.includes(ansicht.planet)) return punktAnsicht(k, k.punkte.find(p => p.name === ansicht.planet), [...namen, ...extra]);
  const istAsz = ansicht.planet === 'Aszendent';
  const x = istAsz ? { name: 'Aszendent', lon: k.achsen.asc } : k.planeten.find(y => y.name === ansicht.planet);
  const z = zeichen(x.lon);
  // Der Schalter oben wählt die Länge: Basis = kurz, Experte = ausführlich
  const lang = S.stufe === 'experte';
  // Sonne und Mond nach Alan Leo, alle anderen nach Heindel. Pluto kennt keines der Bücher.
  const imZeichen = (lang && (LANG[x.name] || LANG_ZEICHEN[x.name] || LANG_ZEICHEN2[x.name]) || IM_ZEICHEN[x.name] || ZEICHEN_H[x.name])?.[z];
  const q = x.name === 'Sonne' ? 'leoSonne' : x.name === 'Mond' ? 'leoMond' : 'heindel';
  const neu = x.name === 'Pluto' ? [PT.PLUTO_ZEICHEN[z], 'pluto'] : x.name === 'Mondknoten' ? [PT.KNOTEN_ZEICHEN[z], 'knoten'] : null;
  let html = `<h3>Im Zeichen</h3>${neu?.[0] ? absaetze(neu[0]) + quelle(neu[1]) : imZeichen ? `${absaetze(imZeichen)}${quelle(q)}` : FEHLT}`;
  if (x.haus) {
    const [text, hq] = x.name === 'Pluto' ? [PLUTO_HAUS, 'zain'] : x.name === 'Mondknoten' ? [KNOTEN_HAUS[x.haus - 1], 'sibly'] : [(lang && (LANG_HAUS[x.name] || LANG_HAUS2[x.name]) || HAUS_H[x.name])?.[x.haus - 1], 'heindel'];
    html += `<h3>Im ${x.haus}. Haus</h3><p class="zart">Bereich des Hauses nach Sepharial: ${T.HAUS[x.haus - 1]}.</p>` + (text ? `${absaetze(text)}${quelle(hq)}` : FEHLT);
  }
  const herr = T.HERRSCHER[z], h = k.planeten.find(y => y.name === herr);
  html += `<h3>Herrscher</h3><p>${herr} regiert das Zeichen ${ZEICHEN[z]}.`;
  if (k.achsen) html += ` Im Ganzzeichensystem steht ${herr} im ${astro.haus(h.lon, astro.ganzzeichen(k.achsen))}. Haus.`;
  html += `</p>${istAsz ? '' : `<p>${T.WUERDE_TEXT[T.wuerde(x.name, z)]}</p>`}${quelle('sepharial')}`;
  const nah = k.aspekte.filter(a => a.a.name === x.name || a.b.name === x.name);
  const aq = new Set();
  if (nah.length) html += '<h3>Aspekte</h3>' + nah.map(a => {
    const o = a.a.name === x.name ? a.b : a.a, langText = lang ? langAspekt(x.name, o.name, a.art) : '', text = langText || aspektText(x.name, o.name, a.art);
    const block = `<p><b>${a.name} ${o.name}</b>${lang ? ` <span class="zart">Orb ${a.orb.toFixed(1).replace('.', ',')}°</span>` : ''}</p>${text ? absaetze(text) : aspektErsatz(x.name, o.name, a.art)}`;
    if (text) aq.add(langText ? 'heindel' : 'sepharial');
    return block;
  }).join('') + [...aq].map(quelle).join('');
  return `${titel(k, 'Deutung')}<section class="panel">${deutungReiter()}
  <label for="wahl">Was möchtest du deuten?</label><select id="wahl">${[...namen, ...extra].map(n => `<option${n === x.name ? ' selected' : ''}>${n}</option>`).join('')}</select>
  <h2 style="margin-top:16px">${x.name} in ${ZEICHEN[z]}</h2><p class="zart">${stelle(x.lon)}${x.haus ? ' · Haus ' + x.haus : ''}</p><p class="zart">${lang ? 'Ausführliche Erklärung. Kurz und leicht: oben auf Basis tippen.' : 'Kurze Erklärung. Ausführlich: oben auf Experte tippen.'}</p>${html}
  <p class="zart" style="margin-top:18px">Die Texte sind in eigenen Worten nach alten Büchern zusammengefasst. Deren Aussagen zu Tod, Krankheit und Unglück sind weggelassen. Astrologie ist keine Wissenschaft.</p></section>`;
}

const ZEITREITER = [['heute', 'Heute'], ['kalender', 'Kalender'], ['jahr', 'Jahr'], ['phasen', 'Lebensphasen']];
const zeitReiter = () => `<div class="reiter" role="tablist">${ZEITREITER.map(([id, t]) => `<button role="tab" data-zeit="${id}" aria-selected="${ansicht.zeit === id}">${t}</button>`).join('')}</div>`;
const tagFeld = () => `<label for="tag">Datum</label><input id="tag" type="date" value="${ansicht.tag}" min="1800-01-01" max="2200-12-31">`;

// Tageshoroskop: Wo der Mond heute durch dein Geburtsbild läuft
function heuteKurz(k, jetzt) {
  const mond = jetzt[1], h = k.spitzen && astro.haus(mond.lon, k.spitzen);
  return `<h2 style="margin-top:18px">Dein Tag in Kürze</h2><p>Der Mond steht in <b>${ZEICHEN[zeichen(mond.lon)]}</b>${h ? ` und läuft durch dein ${h}. Haus. Im Vordergrund: ${T.HAUS[h - 1]}.` : '.'}</p>${h ? quelle('sepharial') : ''}`;
}

function transitSeite(k) {
  return `${titel(k, 'Transite')}<section class="panel">${zeitReiter()}${ansicht.zeit === 'heute' ? transitAnsicht(k) : (ansicht.zeit === 'kalender' ? '' : tagFeld()) + zeitAnsicht(k, S, ansicht, quelle)}</section>`;
}

function paarSeite(k) {
  return `${titel(k, 'Paare')}<section class="panel">${paarAnsicht({ S, ansicht, profile: [BEISPIEL, ...S.profile].filter(p => p.id !== 'beispiel' || k.p.id === 'beispiel' || !S.profile.some(x => x.id !== k.p.id)), ich: k.p, esc, quelle })}</section>`;
}

const orteSeite = k => `${titel(k, 'Orte')}<section class="panel">${orteAnsicht({ k, S, ansicht, esc, quelle })}</section>`;

// Ortssuche und Karte: Ort wählen, Zoom merken
function waehleOrt(o) { ansicht.ort = o; zeichnen(); }
async function ortMerken() {
  const feld = document.getElementById('ortsuche'), name = feld.value.trim(), fehler = document.getElementById('ortfehler');
  if (name.length < 2) return void (fehler.textContent = 'Bitte gib einen Ortsnamen ein.');
  try {
    const r = await (await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}&count=1&language=de`)).json();
    const t = r.results?.[0];
    if (!t) return void (fehler.textContent = 'Diesen Ort habe ich nicht gefunden.');
    const o = { name: t.name, lat: t.latitude, lon: t.longitude };
    S.orte = [o, ...S.orte.filter(x => x.name !== o.name)].slice(0, 30); sichern(); waehleOrt(o);
  } catch { fehler.textContent = 'Die Suche braucht gerade Internet.'; }
}

const fragenSeite = k => `${titel(k, 'Fragen')}<section class="panel">${fragenAnsicht({ S, ansicht, ich: k.p, esc, quelle })}</section>`;
const wert = id => document.getElementById(id)?.value ?? '';

// Knöpfe im Reiter "Fragen"
function fragenAktion(aktion) {
  const ich = profil();
  if (aktion === 'fragen') {
    const liste = [{ name: `Geburtsort (${ich.ort})`, lat: ich.lat, lon: ich.lon }, ...alleOrte(S)];
    const o = liste.find(x => x.name === wert('frageort')) || liste[0];
    ansicht.frage = { t: Date.now(), lat: o.lat, lon: o.lon, haus: +wert('fragehaus'), text: wert('fragetext').trim() };
  } else if (aktion === 'zeiten-suchen') {
    if (!wert('suchvon')) return;
    ansicht.suche = { von: wert('suchvon'), tage: +wert('suchtage') };
  } else if (aktion === 'termin-dazu') {
    if (wert('termin')) ansicht.termine = [...ansicht.termine, wert('termin')].slice(-4);
  } else if (aktion === 'termine-leeren') ansicht.termine = [];
  else if (aktion === 'ereignis-dazu') {
    const datum = wert('ereignisdatum');
    if (!datum || datum < ich.datum) return void (document.getElementById('ereignisfehler').textContent = 'Bitte wähle ein Datum nach deiner Geburt.');
    S.ereignisse[ich.id] = [...(S.ereignisse[ich.id] || []), { art: wert('ereignisart'), datum }].sort((a, b) => a.datum.localeCompare(b.datum)).slice(0, 30);
    sichern();
  } else if (aktion === 'eingrenzen') ansicht.eingrenzen = { von: wert('gvon') || '00:00', bis: wert('gbis') || '23:59' };
  zeichnen();
}
const FRAGEN_AKTIONEN = ['fragen', 'zeiten-suchen', 'termin-dazu', 'termine-leeren', 'ereignis-dazu', 'eingrenzen'];

const startSeite = k => `${titel(k, 'Heute')}${startAnsicht(k, S, icon)}`;
const startDialog = () => zeige(`<div class="zeile"><h2>Startseite</h2>${zu}</div><p class="zart">Wähle, was du sehen willst, und schiebe Wichtiges nach oben.</p>${anpassen(S)}`);
function kachelOeffnen(id) {
  ansicht.tab = KACHELN.find(x => x[0] === id)[2];
  if (id === 'portrait') ansicht.deutung = 'portrait';
  if (id === 'heute' || id === 'jahr' || id === 'kalender') ansicht.zeit = id;
  if (id === 'mond') { ansicht.zeit = 'kalender'; ansicht.kalfilter = 'mond'; }
  scrollTo(0, 0);
}

function transitAnsicht(k) {
  const jetzt = astro.positionen(astro.zuUTC(ansicht.tag, '12:00', k.p.tz)).slice(0, S.schule === 'klassisch' ? 7 : 10);
  if (S.siderisch) jetzt.forEach(x => { x.lon = mod(x.lon - astro.ayanamsa(k.zeitpunkt)); });
  const treffer = [];
  for (const t of jetzt) for (const n of k.planeten) {
    if (k.p.unbekannt && n.name === 'Mond') continue;
    const a = astro.aspekt(t.lon, n.lon, 2);
    if (a) treffer.push({ ...a, t, n });
  }
  treffer.sort((a, b) => a.orb - b.orb);
  // Alan Leo beschreibt, was Mars, Jupiter, Saturn und Uranus beim Durchlaufen der Häuser anstoßen
  const haeuser = jetzt.filter(t => TRANSIT_HAUS[t.name]).map(t => ({ name: t.name, haus: k.spitzen && astro.haus(t.lon, k.spitzen) })).filter(t => t.haus);
  const imHaus = haeuser.length ? '<h2 style="margin-top:18px">Langsame Planeten in deinen Häusern</h2>' + haeuser.map(t => `<h3>${t.name} im ${t.haus}. Haus</h3><p>${TRANSIT_HAUS[t.name][t.haus - 1]}</p>`).join('') + quelle('leoTransit') : '';
  return `${tagFeld()}${heuteKurz(k, jetzt)}${imHaus}<h2 style="margin-top:18px">Enge Transite</h2>${treffer.map(a => {
    // Sepharial beschreibt die Konjunktion, Alan Leo Übergänge über Sonne und Mond
    let text = a.winkel === 0 ? TRANSITE[`${a.t.name}-${a.n.name}`] : '', q = 'sepharial';
    const licht = (a.n.name === 'Sonne' || a.n.name === 'Mond') && (a.t.name === 'Saturn' ? [0, 90, 180].includes(a.winkel) : a.winkel === 0);
    if (!text && licht && TRANSIT_LICHT[a.t.name]) [text, q] = [TRANSIT_LICHT[a.t.name], 'leoTransit'];
    let inhalt = text ? `<p>Laut Quelle: ${text}</p>${quelle(q)}` : '<p class="zart">Noch ohne Quelle.</p>';
    if (!text && TRANSIT_BRINGT[a.t.name]) inhalt = `<p>${a.t.name} bringt ${TRANSIT_BRINGT[a.t.name]}.${a.n.haus ? ` Spürbar vor allem hier: ${T.HAUS[a.n.haus - 1]}.` : ''}</p>${quelle('zain')}`;
    return `<h3>${a.t.name} ${a.name} Radix-${a.n.name} <span class="zart">${a.orb.toFixed(1).replace('.', ',')}°</span></h3>${inhalt}`;
  }).join('') || '<p>An diesem Tag gibt es keinen engen Transit.</p>'}`;
}

// Pinterests offizielles Board-Widget. Das Skript wird erst geladen, wenn ein Board hinterlegt ist.
function pinsBauen() {
  if (!document.querySelector('[data-pin-do]')) return;
  if (window.astralisPins) return window.astralisPins();
  if (document.getElementById('pinit')) return;
  const s = document.createElement('script');
  s.id = 'pinit'; s.async = true; s.src = 'https://assets.pinterest.com/js/pinit.js'; s.dataset.pinBuild = 'astralisPins';
  s.onerror = () => s.remove();
  document.body.append(s);
}

function pinBoard() {
  const url = S.boards[S.anlass], name = S.anlass === 'anlass' ? 'Besonderer Anlass' : 'Alltag';
  const breite = Math.min(innerWidth, 520) - 54;
  const feld = `<label for="board">Link zu deinem öffentlichen Board „${name}“</label><input id="board" type="text" inputmode="url" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="pinterest.com/dein-name/board-name" value="${esc(url)}">
  <p id="board-fehler" class="fehler" role="alert"></p>
  <p class="zart">Kurze pin.it-Links gehen nicht. Öffne dein Board in Safari und kopiere die lange Adresse, oder tippe „dein-name/board-name“. Der Link bleibt auf diesem Gerät. Zum Anzeigen ruft die App Pinterest auf.</p>`;
  if (!url) return `<details data-pinfeld data-karte="s-board"${ansicht.offen.has('s-board') ? ' open' : ''}><summary><b>Dein Pinterest-Board einbinden</b></summary>${feld}</details>`;
  return `<h2 style="margin-top:18px">Dein Pinterest-Board</h2>
  <div class="pinboard"><a data-pin-do="embedBoard" data-pin-board-width="${breite}" data-pin-scale-width="${Math.floor(breite / 3) - 12}" data-pin-scale-height="520" href="${esc(url)}">Board auf Pinterest öffnen</a></div>
  <details><summary><b>Board-Link ändern</b></summary>${feld}<p class="zart">Feld leeren entfernt das Board.</p></details>`;
}

function stilAnsicht(k) {
  const venus = k.planeten.find(p => p.name === 'Venus');
  const stellen = [['Venus', zeichen(venus.lon)]];
  if (k.achsen) stellen.push(['Aszendent', zeichen(k.achsen.asc)]);
  const raster = namen => `<div class="pins">${namen.map(n => `<img src="img/stil/${n}.webp" alt="" loading="lazy">`).join('')}</div>`;
  const anlass = S.anlass === 'anlass' ? 'besonderer Anlass' : 'Alltag';
  const lang = S.stufe === 'experte';
  const klapp = (nr, titelText, inhalt) => `<details data-karte="${nr}"${ansicht.offen.has(nr) ? ' open' : ''}><summary><b>${titelText}</b></summary>${inhalt}</details>`;
  const karten = stellen.map(([wer, z]) => {
    const s = STIL[z], zeilen = [['Teile', s.teile], ['Stoffe', s.stoffe]].concat(lang ? [['Zubehör', s.zubehoer], ['Haare und Make-up', s.beauty]] : []);
    const knoepfe = ['Outfit', 'Kleider und Stoffe', 'Schmuck', 'Haare und Make-up'].map((t, i) => `<a class="knopf" target="_blank" rel="noopener noreferrer" data-suche="${esc(s.suche[i])}" href="${esc(pinSuche(`${s.suche[i]} ${S.richtung} ${anlass}`))}">${t}</a>`).join('');
    return `<h2 style="margin-top:18px">${wer} in ${ZEICHEN[z]}</h2>
    <div class="farben">${s.farben.map(([n, c]) => `<span><i style="background:${c}"></i>${n.replace('weiss', 'weiß').replace('gruen', 'grün').replace('koenig', 'könig').replace('kuerbis', 'kürbis')}</span>`).join('')}</div>
    ${klapp('s-' + wer, 'Teile, Stoffe und Suche', `${zeilen.map(([t, v]) => `<p><b>${t}:</b> ${v}</p>`).join('')}
    ${BOARDS[z] ? raster(BOARDS[z]) : ''}
    <h3>Auf Pinterest suchen</h3><div class="suchknoepfe">${knoepfe}</div>
    <p class="zart">Moderne Web-Quelle (Trend): <a target="_blank" rel="noopener noreferrer" href="${s.url}">Astrostyle, Stil für ${ZEICHEN[z]}</a></p>`)}`;
  }).join('');
  return `${titel(k, 'Stil')}<section class="panel">
  ${schalter('anlass', [['alltag', 'Alltag'], ['anlass', 'Besonderer Anlass']], S.anlass)}
  <h2 style="margin-top:18px">Dein Moodboard: Mondnacht</h2>${raster(BOARDS[S.anlass].slice(0, 6))}
  ${BOARDS[S.anlass].length > 6 ? klapp('s-bilder', `${BOARDS[S.anlass].length - 6} weitere Bilder`, raster(BOARDS[S.anlass].slice(6))) : ''}${karten}
  <h2 style="margin-top:18px">Mehr</h2>
  ${klapp('s-makeup', 'Make-up und Nägel', raster(BOARDS.makeup))}
  ${klapp('s-haare', 'Haare', raster(BOARDS.haare))}
  ${klapp('s-richtung', 'Pinterest-Suche anpassen', '<label for="richtung">Deine Richtung (kommt in die Suche)</label><input id="richtung" type="text" value="' + esc(S.richtung) + '">')}
  ${pinBoard()}
  <p class="zart" style="margin-top:18px">Die Bilder sind KI-erzeugt und zeigen Stimmungen, keine Produkte. Die Quelle beschreibt Zeichen allgemein; die Anwendung auf Venus und Aszendent ist unsere Entscheidung.${lang ? '' : ' Mehr Details: oben auf Experte tippen.'} Astrologie ist keine Wissenschaft.</p></section>`;
}

let K;
function filtern() {
  const q = ansicht.filter.trim().toLowerCase();
  document.querySelectorAll('#filter ~ .liste > button, #filter ~ .liste > .eintrag').forEach(e => { e.hidden = !!q && !e.textContent.toLowerCase().includes(q); });
}
function zeichnen() {
  K = berechne();
  const ansichten = { start: startSeite, chart: chartAnsicht, deutung: deutungAnsicht, transite: transitSeite, paare: paarSeite, orte: orteSeite, fragen: fragenSeite, stil: stilAnsicht };
  if (ansicht.tab === 'orte') weltLaden().then(() => { const w = document.getElementById('welt')?.firstElementChild; if (w && !w.getAttribute('d')) zeichnen(); }).catch(() => {});
  const links = document.querySelector('.kartenrahmen')?.scrollLeft;
  document.getElementById('app').innerHTML = kopf() + ansichten[ansicht.tab](K);
  const rahmen = document.querySelector('.kartenrahmen');
  if (rahmen) { rahmen.style.setProperty('--zoom', ansicht.wzoom); rahmen.scrollLeft = links ?? (K.p.lon + 180) / 360 * rahmen.scrollWidth - rahmen.clientWidth / 2; }
  filtern();
  pinsBauen();
}

// ---------- Dialoge ----------
const dlg = document.getElementById('dialog');
const zu = '<button class="knopf" data-aktion="zu" aria-label="Schließen">✕</button>';
function zeige(html) { dlg.innerHTML = html; if (!dlg.open) dlg.showModal(); }

function profilDialog() {
  zeige(`<div class="zeile"><h2>Profile</h2>${zu}</div><div class="liste">${[BEISPIEL, ...S.profile].map(p => `<div class="eintrag"><button class="wo" data-waehle="${esc(p.id)}">${p.id === profil().id ? '✦ ' : ''}${esc(p.name)} <span class="zart">${datumText(p.datum)} · ${esc(p.ort)}</span></button>${p.id !== 'beispiel' ? `<button class="knopf" data-bearbeite="${esc(p.id)}" aria-label="Bearbeiten">${icon('pen')}</button>` : ''}</div>`).join('')}</div>
  <p><button class="knopf wein" data-aktion="neu">Neues Profil anlegen</button></p>
  <p class="zeile"><button class="knopf" data-aktion="export">Sicherung speichern</button><label class="knopf" style="margin:0">Sicherung laden<input id="import" type="file" accept="application/json,.json" hidden></label></p>
  <p class="zart">Deine Daten bleiben nur auf diesem Gerät. Die Ortssuche schickt den Ortsnamen an open-meteo.com.</p><p id="meldung" class="fehler" role="alert"></p>`);
}

let ortWahl = null;
let fuerPartner = false;
function formular(id, partner = false) {
  fuerPartner = partner;
  const p = S.profile.find(x => x.id === id);
  ortWahl = p ? { ort: p.ort, lat: p.lat, lon: p.lon, tz: p.tz } : null;
  zeige(`<div class="zeile"><h2>${p ? 'Profil bearbeiten' : 'Neues Profil'}</h2>${zu}</div>
  <form id="formular" data-id="${p ? esc(p.id) : ''}" novalidate>
  <label for="f-name">Name</label><input id="f-name" type="text" value="${p ? esc(p.name) : ''}" maxlength="40">
  <label for="f-datum">Geburtsdatum</label><input id="f-datum" type="date" value="${p ? p.datum : ''}" min="1800-01-01" max="2200-12-31">
  <label for="f-zeit">Geburtszeit</label><input id="f-zeit" type="time" value="${p && !p.unbekannt ? p.zeit : ''}">
  <label class="haken"><input id="f-unbekannt" type="checkbox"${p?.unbekannt ? ' checked' : ''}> Zeit unbekannt</label>
  <label for="f-ort">Geburtsort</label><div class="zeile" style="flex-wrap:nowrap"><input id="f-ort" type="search" value="${p ? esc(p.ort) : ''}" autocomplete="off" enterkeyhint="search"><button type="button" class="knopf" data-aktion="suche">Suchen</button></div>
  <div id="treffer" class="treffer" aria-live="polite"></div><p id="meldung" class="fehler" role="alert"></p>
  <p class="zeile"><button type="submit" class="knopf wein">Speichern</button>${p ? `<button type="button" class="knopf" data-loesche="${esc(p.id)}">Löschen</button>` : ''}</p></form>`);
}

async function ortSuche() {
  const q = document.getElementById('f-ort').value.trim(), box = document.getElementById('treffer');
  if (q.length < 2) { box.textContent = 'Bitte mindestens zwei Buchstaben eingeben.'; return; }
  box.textContent = 'Suche …';
  try {
    const r = await fetch('https://geocoding-api.open-meteo.com/v1/search?count=6&language=de&name=' + encodeURIComponent(q));
    if (!r.ok) throw new Error();
    const liste = (await r.json()).results || [];
    box.textContent = liste.length ? '' : 'Nichts gefunden. Versuch es ohne Zusätze.';
    for (const o of liste) {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = [o.name, o.admin1, o.country].filter(Boolean).join(', ');
      b.onclick = () => { ortWahl = { ort: o.name, lat: o.latitude, lon: o.longitude, tz: o.timezone }; document.getElementById('f-ort').value = o.name; box.textContent = '✓ ' + b.textContent; };
      box.append(b);
    }
  } catch { box.textContent = 'Die Ortssuche ist gerade nicht erreichbar. Bist du online?'; }
}

function speichern(form) {
  const v = id => document.getElementById(id).value.trim(), unbekannt = document.getElementById('f-unbekannt').checked;
  const melde = t => { document.getElementById('meldung').textContent = t; };
  if (!v('f-datum')) return melde('Bitte das Geburtsdatum eintragen.');
  if (!unbekannt && !v('f-zeit')) return melde('Bitte die Uhrzeit eintragen oder „Zeit unbekannt“ anhaken.');
  if (!ortWahl || ortWahl.ort !== v('f-ort')) return melde('Bitte den Ort suchen und aus der Liste antippen.');
  const p = { id: form.dataset.id || Date.now().toString(36), name: v('f-name') || 'Ich', datum: v('f-datum'), zeit: unbekannt ? '12:00' : v('f-zeit').slice(0, 5), unbekannt, ...ortWahl };
  if (!gueltig(p)) return melde('Diese Angaben kann ich nicht verarbeiten.');
  const i = S.profile.findIndex(x => x.id === p.id);
  if (i < 0) S.profile.push(p); else S.profile[i] = p;
  if (fuerPartner) S.partner = p.id; else S.aktiv = p.id;
  sichern(); dlg.close(); zeichnen();
}

function exportieren() {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify({ profile: S.profile }, null, 2)], { type: 'application/json' }));
  a.download = 'astralis-sicherung.json';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

async function importieren(datei) {
  try {
    const neu = JSON.parse(await datei.text()).profile.filter(p => gueltig(p) && p.id !== 'beispiel');
    if (!neu.length) throw new Error();
    for (const p of neu) { const i = S.profile.findIndex(x => x.id === p.id); if (i < 0) S.profile.push(p); else S.profile[i] = p; }
    sichern(); profilDialog();
  } catch { document.getElementById('meldung').textContent = 'Das ist keine gültige Astralis-Sicherung.'; }
}

function anzeigeDialog() {
  const haken = (opt, text) => `<label class="haken"><input type="checkbox" data-option="${opt}"${S[opt] ? ' checked' : ''}> ${text}</label>`;
  const auswahl = [['auto', 'Automatisch (Modern: Placidus, Klassisch: Ganzzeichen)'], ['placidus', 'Placidus'], ['ganz', 'Ganzzeichen'], ['gleich', 'Gleiche Häuser'], ['porphyrius', 'Porphyrius']];
  zeige(`<div class="zeile"><h2>Anzeige</h2>${zu}</div>${haken('linien', 'Aspektlinien')}${haken('grade', 'Gradzahlen im Rad')}${haken('eng', 'Enge Orben: nur sehr genaue Aspekte')}${haken('siderisch', 'Siderischer Tierkreis (Lahiri), an den Sternen ausgerichtet')}
  <label for="haeuserwahl">Häusersystem</label><select id="haeuserwahl">${auswahl.map(([w, t]) => `<option value="${w}"${S.haeuser === w ? ' selected' : ''}>${t}</option>`).join('')}</select>
  <p class="zart" style="margin-top:14px">Zusatzpunkte in Liste und Rad</p>${ZUSATZ.map(([id, name]) => `<label class="haken"><input type="checkbox" data-punkt="${id}"${S.punkte.includes(id) ? ' checked' : ''}> ${name}</label>`).join('')}`);
}

document.addEventListener('click', e => {
  const p = e.target.closest('[data-rad]');
  if (p) { dlg.close(); ansicht.planet = p.dataset.rad; ansicht.tab = 'deutung'; ansicht.deutung = 'planeten'; scrollTo(0, 0); return zeichnen(); }
  const welt = e.target.closest('#welt');
  if (welt) {
    const pkt = new DOMPoint(e.clientX, e.clientY).matrixTransform(welt.getScreenCTM().inverse());
    const lat = Math.max(-66, Math.min(66, 90 - pkt.y)), lon = Math.max(-180, Math.min(180, pkt.x - 180));
    return waehleOrt({ name: `Ort ${Math.abs(lat).toFixed(0)}° ${lat < 0 ? 'Süd' : 'Nord'}, ${Math.abs(lon).toFixed(0)}° ${lon < 0 ? 'West' : 'Ost'}`, lat, lon });
  }
  const b = e.target.closest('button'); if (!b) return;
  const d = b.dataset;
  if (d.tab) ansicht.tab = d.tab;
  else if (d.liste) ansicht.liste = d.liste;
  else if (d.stufe) S.stufe = d.stufe;
  else if (d.anlass) S.anlass = d.anlass;
  else if (d.schule) S.schule = d.schule;
  else if (d.planet) { ansicht.planet = d.planet; ansicht.tab = 'deutung'; ansicht.deutung = 'planeten'; scrollTo(0, 0); }
  else if (d.deutung) ansicht.deutung = d.deutung;
  else if (d.zeit) ansicht.zeit = d.zeit;
  else if (d.paar) ansicht.paar = d.paar;
  else if (d.ziel) ansicht.ziel = d.ziel;
  else if (d.linie) S.linienPlaneten = S.linienPlaneten.includes(d.linie) ? S.linienPlaneten.filter(n => n !== d.linie) : [...S.linienPlaneten, d.linie];
  else if (d.wzoom) ansicht.wzoom = Math.min(4, Math.max(1, ansicht.wzoom + +d.wzoom));
  else if (d.gemerkt) return waehleOrt(S.orte[+d.gemerkt]);
  else if (d.stadt) { waehleOrt(alleOrte(S)[+d.stadt]); return document.querySelector('.kartenrahmen').scrollIntoView(); }
  else if (d.fragen) ansicht.fragen = d.fragen;
  else if (d.kachel) kachelOeffnen(d.kachel);
  else if (d.aktion === 'startseite') return startDialog();
  else if (d.hoch) { const i = S.kacheln.indexOf(d.hoch); if (i > 0) [S.kacheln[i - 1], S.kacheln[i]] = [S.kacheln[i], S.kacheln[i - 1]]; sichern(); zeichnen(); return startDialog(); }
  else if (d.aktion === 'los') { S.gesehen = true; dlg.close(); }
  else if (FRAGEN_AKTIONEN.includes(d.aktion)) return fragenAktion(d.aktion);
  else if (d.ereignisweg) { S.ereignisse[profil().id].splice(+d.ereignisweg, 1); }
  else if (d.aktion === 'ort-merken') return ortMerken();
  else if (d.aktion === 'ort-weg') { S.orte = S.orte.filter(o => o.name !== ansicht.ort.name); ansicht.ort = null; }
  else if (d.beziehung) S.beziehung = d.beziehung;
  else if (d.jahr) ansicht.jahr = Math.min(2100, Math.max(1900, ansicht.jahr + +d.jahr));
  else if (d.haus) {
    ansicht.tab = 'deutung'; ansicht.deutung = 'haeuser'; ansicht.offen.add(+d.haus); sichern(); zeichnen();
    return document.querySelector(`[data-karte="${d.haus}"]`).scrollIntoView();
  }
  else if (d.waehle) { S.aktiv = d.waehle; dlg.close(); }
  else if (d.bearbeite) return formular(d.bearbeite);
  else if (d.loesche) {
    if (b.textContent !== 'Wirklich löschen?') { b.textContent = 'Wirklich löschen?'; return; }
    S.profile = S.profile.filter(p => p.id !== d.loesche); S.aktiv = 'beispiel'; sichern(); zeichnen(); return profilDialog();
  }
  else if (d.aktion === 'teilen') return teilen();
  else if (d.aktion === 'profile') return profilDialog();
  else if (d.aktion === 'neu') return formular();
  else if (d.aktion === 'neu-partner') return formular(undefined, true);
  else if (d.aktion === 'suche') return ortSuche();
  else if (d.aktion === 'export') return exportieren();
  else if (d.aktion === 'zu') return dlg.close();
  else if (d.aktion === 'gross') return zeige(`<div class="zeile"><h2>Radix</h2>${zu}</div><div class="zeile"><button class="knopf" data-zoom="-1" aria-label="Kleiner">−</button><span class="zart">Planet antippen für die Deutung</span><button class="knopf" data-zoom="1" aria-label="Größer">+</button></div><div class="radflaeche" style="--zoom:1">${rad(K, S)}</div><div class="zeile"><button class="knopf" data-dreh="-30" aria-label="Nach links drehen">⟲</button><span class="zart">Drehen</span><button class="knopf" data-dreh="30" aria-label="Nach rechts drehen">⟳</button></div>`);
  else if (d.dreh) {
    const f = document.querySelector('.radflaeche');
    f.dataset.winkel = (+f.dataset.winkel || 0) + +d.dreh;
    return void (f.innerHTML = rad(K, { ...S, dreh: +f.dataset.winkel }));
  }
  else if (d.zoom) {
    const f = document.querySelector('.radflaeche');
    return void f.style.setProperty('--zoom', Math.min(3, Math.max(1, +f.style.getPropertyValue('--zoom') + 0.5 * d.zoom)));
  }
  else if (d.aktion === 'anzeige') return anzeigeDialog();
  else return;
  sichern(); zeichnen();
});
document.addEventListener('input', e => { if (e.target.id === 'filter') { ansicht.filter = e.target.value; filtern(); } });
document.addEventListener('toggle', e => {
  const roh = e.target.dataset?.karte, nr = +roh || roh;
  if (nr) ansicht.offen[e.target.open ? 'add' : 'delete'](nr);
}, true);
document.addEventListener('change', e => {
  const t = e.target;
  if (t.id === 'board') {
    const url = boardUrl(t.value);
    if (t.value.trim() && !url) return void (document.getElementById('board-fehler').textContent = 'Das ist kein Board-Link. Er sieht so aus: pinterest.com/dein-name/board-name');
    S.boards[S.anlass] = url; sichern(); zeichnen();
  }
  else if (t.id === 'richtung') { S.richtung = t.value.slice(0, 80); sichern(); zeichnen(); }
  else if (t.dataset.kachelwahl) {
    const id = t.dataset.kachelwahl;
    S.kacheln = t.checked ? [...S.kacheln, id] : S.kacheln.filter(x => x !== id);
    sichern(); zeichnen(); startDialog();
  }
  else if (t.id === 'frageort') { S.frageOrt = t.value; sichern(); }
  else if (t.id === 'anlasszeit') { ansicht.anlassZeit = t.value; zeichnen(); }
  else if (t.id === 'partner') { S.partner = t.value; sichern(); zeichnen(); }
  else if (t.id === 'kalfilter') { ansicht.kalfilter = t.value; zeichnen(); }
  else if (t.id === 'haeuserwahl') { S.haeuser = t.value; sichern(); zeichnen(); }
  else if (t.dataset.punkt) { S.punkte = ZUSATZ.map(z => z[0]).filter(id => id === t.dataset.punkt ? t.checked : S.punkte.includes(id)); sichern(); zeichnen(); }
  else if (t.id === 'wahl') { ansicht.planet = t.value; zeichnen(); }
  else if (t.id === 'tag' && t.value) { ansicht.tag = t.value; zeichnen(); }
  else if (t.id === 'import' && t.files[0]) importieren(t.files[0]);
  else if (t.dataset.option) { S[t.dataset.option] = t.checked; sichern(); zeichnen(); }
});
document.addEventListener('submit', e => { e.preventDefault(); speichern(e.target); });
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'f-ort') { e.preventDefault(); ortSuche(); } });

document.getElementById('himmel').innerHTML = Array.from({ length: 150 }, (_, i) =>
  `<i style="left:${(i * 137.508 * 1.7 + 25) % 100}%;top:${(i * i * 31.31 + i * 97) % 100}%;width:${i % 9 ? 1 : 2}px;height:${i % 9 ? 1 : 2}px;opacity:${0.15 + (i % 6) / 10}"></i>`).join('');
zeichnen();
if (!S.gesehen) {
  zeige(`${EINFUEHRUNG}<p><button class="knopf wein" data-aktion="los">Los geht’s</button></p>`);
  dlg.addEventListener('close', () => { S.gesehen = true; sichern(); }, { once: true });
}
fetch('data/asteroiden.bin').then(r => r.ok ? r.arrayBuffer() : null).then(b => { if (b) { setzeTabelle(b); zeichnen(); } }).catch(() => {});
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});

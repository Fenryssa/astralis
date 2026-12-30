// Reiter "Paare": Vergleich, Composite, Davison, Gruppe, gemeinsame Zeiten
import * as astro from './astro.js';
import * as P from './paar.js';
import * as T from './texte.js';

const { ZEICHEN, mod } = astro;
export const ARTEN = [['liebe', 'Liebe'], ['freundschaft', 'Freundschaft'], ['familie', 'Familie'], ['beruf', 'Beruf']];
const REITER = [['vergleich', 'Vergleich'], ['composite', 'Composite'], ['davison', 'Davison'], ['gruppe', 'Gruppe'], ['zeiten', 'Zeiten']];
const WICHTIG = {
  liebe: { punkte: ['Sonne', 'Mond', 'Venus', 'Mars', 'Saturn', 'Aszendent'], haeuser: [5, 7, 8] },
  freundschaft: { punkte: ['Sonne', 'Mond', 'Merkur', 'Venus', 'Jupiter'], haeuser: [3, 9, 11] },
  familie: { punkte: ['Sonne', 'Mond', 'Saturn'], haeuser: [4] },
  beruf: { punkte: ['Sonne', 'Merkur', 'Mars', 'Jupiter', 'Saturn', 'MC'], haeuser: [2, 6, 10] },
};
// Was ein Planet in eine Verbindung bringt (nach Augurine und Kerykeion)
export const BRINGT = { Sonne: 'das Selbstbild', Mond: 'die Gefühle', Merkur: 'das Reden und Denken', Venus: 'Zuneigung und Genuss', Mars: 'Antrieb und Reibung', Jupiter: 'Wachstum und Großzügigkeit', Saturn: 'Ernst und Grenzen', Uranus: 'Überraschung und Unruhe', Neptun: 'Träume und Verklärung', Pluto: 'Intensität und Wandel', Aszendent: 'das Auftreten', MC: 'Beruf und öffentliche Rolle' };
const PAARTEXT = {
  'Mond-Sonne': 'Hier geht es darum, ob sich das Zusammensein richtig anfühlt und ihr euch gesehen fühlt.',
  'Mars-Venus': 'Das steht für Anziehung und körperliche Chemie.',
  'Venus-Venus': 'Das zeigt, ob ihr Ähnliches schön findet und genießt.',
  'Mars-Mars': 'Das zeigt, wie ihr mit Streit umgeht und euch durchsetzt.',
  'Saturn-Venus': 'Hier trifft Zuneigung auf Verbindlichkeit.',
};
const SATURN = 'Saturn-Kontakte sind Prüfsteine. Hier kann die Verbindung besonders wachsen.';
// Häuser, wenn die Planeten der anderen Person hineinfallen (Augurine)
const HAUS_PAAR = ['Anziehung und Auftreten', 'Werte, Geld und Genuss', 'Gespräche und geschwisterliche Vertrautheit', 'Zuhause, Familie und Gefühlsboden', 'Spiel, Romantik, Kreatives und Kinder', 'Alltag und ob man zusammen leben kann', 'Partnerschaft zu zweit, auch Projektion', 'Nähe, Sex, geteiltes Geld und Verletzlichkeit', 'Weltbild, Reisen und Lernen', 'Ansehen und Beruf', 'Freundeskreis und gemeinsame Hoffnungen', 'Unbewusstes und Verborgenes'];
const COMPOSITE = { Sonne: 'Worum es bei euch im Kern geht', Mond: 'Eure Gefühlsgewohnheiten und was euch Sicherheit gibt', Venus: 'Wo ihr Zuneigung und Freude findet', Mars: 'Wo euer Antrieb liegt und wo Streit entstehen kann' };
const PERSOENLICH = ['Sonne', 'Mond', 'Merkur', 'Venus', 'Mars'];

const stelle = lon => { const g = astro.gradText(lon); return `${ZEICHEN[g.zeichen]} ${g.grad}°`; };
const zeile = (links, rechts) => `<div class="termin"><span class="zart">${links}</span><span>${rechts}</span></div>`;

// Alles für eine Person: Punkte und Häuser
export function person(p, klassisch) {
  const zeitpunkt = astro.zuUTC(p.datum, p.unbekannt ? '12:00' : p.zeit, p.tz);
  const alle = astro.positionen(zeitpunkt).filter((x, i) => x.name !== 'Mondknoten' && (!klassisch || i < 7));
  const ax = p.unbekannt ? null : astro.achsen(zeitpunkt, p.lat, p.lon);
  const punkte = alle.filter(x => !(p.unbekannt && x.name === 'Mond'));
  if (ax) punkte.push({ name: 'Aszendent', sym: '↑', lon: ax.asc }, { name: 'MC', sym: 'MC', lon: ax.mc });
  return { p, name: p.name, zeitpunkt, lat: p.lat, lon: p.lon, alle, ax, punkte, spitzen: ax ? astro.haeusersystem('placidus', ax) : null };
}

const relevant = (art, x) => WICHTIG[art].punkte.includes(x.a) && WICHTIG[art].punkte.includes(x.b) && [x.a, x.b].some(n => PERSOENLICH.includes(n) || n === 'Aszendent' || n === 'MC');
function aspektKarte(x, esc, a, b) {
  const paar = [x.a, x.b].sort().join('-');
  const ton = x.art === 'spannung' ? 'Das reibt: Hier müsst ihr euch aufeinander einstellen.' : x.art === 'fluss' ? 'Das fließt leicht.' : 'Beides verschmilzt und wirkt besonders stark.';
  const extra = PAARTEXT[paar] || (x.a === 'Saturn' || x.b === 'Saturn' ? SATURN : '');
  return `<h3>${x.a} ${x.name} ${x.b} <span class="zart">${x.orb.toFixed(1).replace('.', ',')}°</span></h3><p><span class="zart">${esc(a.name)}: ${x.a} · ${esc(b.name)}: ${x.b}</span></p><p>Bei ${esc(a.name)} geht es um ${BRINGT[x.a]}, bei ${esc(b.name)} um ${BRINGT[x.b]}. ${ton}${extra ? ' ' + extra : ''}</p>`;
}

function ueberlagerung(von, auf, art, esc) {
  if (!auf.spitzen) return `<p class="zart">Ohne Geburtszeit von ${esc(auf.name)} gibt es keine Häuser.</p>`;
  const rows = von.alle.map(x => ({ x, h: astro.haus(x.lon, auf.spitzen) })).filter(r => !(von.p.unbekannt && r.x.name === 'Mond'));
  const wichtig = rows.filter(r => WICHTIG[art].haeuser.includes(r.h));
  const zeigen = r => zeile(`H${r.h}`, `${r.x.name} bringt ${BRINGT[r.x.name]}<br><span class="zart">Thema: ${HAUS_PAAR[r.h - 1]}</span>`);
  return `${wichtig.map(zeigen).join('') || '<p>Kein Planet in den Häusern, die hierfür besonders zählen.</p>'}
  <details data-karte="o-${esc(auf.p.id)}"><summary><b>Alle Planeten in den Häusern</b></summary>${rows.map(zeigen).join('')}</details>`;
}

function vergleich(a, b, art, esc, quelle) {
  const alle = P.zwischen(a.punkte, b.punkte);
  const wichtig = alle.filter(x => relevant(art, x));
  const gut = alle.filter(x => x.art === 'fluss').length, reib = alle.filter(x => x.art === 'spannung').length;
  return `<p>${alle.length} enge Verbindungen: ${gut} leichte, ${reib} mit Reibung, ${alle.length - gut - reib} verschmelzende.</p>
  <h2 style="margin-top:16px">Wichtig für ${ARTEN.find(x => x[0] === art)[1]}</h2>${wichtig.slice(0, 8).map(x => aspektKarte(x, esc, a, b)).join('') || '<p>Keine engen Verbindungen.</p>'}
  <details data-karte="v-alle"><summary><b>Alle ${alle.length} Verbindungen</b></summary>${alle.map(x => zeile(x.orb.toFixed(1).replace('.', ',') + '°', `${x.a} ${x.name} ${x.b}`)).join('')}</details>${quelle('synastrie')}
  <h2 style="margin-top:18px">${esc(b.name)} in deinen Häusern</h2>${ueberlagerung(b, a, art, esc)}
  <h2 style="margin-top:18px">Du in den Häusern von ${esc(b.name)}</h2>${ueberlagerung(a, b, art, esc)}${quelle('overlays')}`;
}

function gemeinsam(punkte, ac, texte) {
  const haus = lon => ac == null ? null : (Math.floor(lon / 30) - Math.floor(ac / 30) + 12) % 12 + 1;
  return punkte.map(x => { const h = haus(x.lon); return zeile(x.name, `${stelle(x.lon)}${h ? ` · ${h}. Haus` : ''}${texte && COMPOSITE[x.name] ? `<br><span class="zart">${COMPOSITE[x.name]}${h ? `: im Bereich ${HAUS_PAAR[h - 1]}` : ''}.</span>` : ''}`); }).join('');
}
const aspekteListe = punkte => astro.aspekte(punkte, true).map(x => zeile(x.orb.toFixed(1).replace('.', ',') + '°', `${x.a.name} ${x.name} ${x.b.name}`)).join('') || '<p>Keine engen Aspekte.</p>';

function compositeAnsicht(a, b, quelle) {
  const punkte = P.composite(a.alle, b.alle);
  if (a.p.unbekannt || b.p.unbekannt) punkte.splice(punkte.findIndex(x => x.name === 'Mond'), 1);
  const ac = a.ax && b.ax ? P.mitte(a.ax.asc, b.ax.asc) : null;
  return `<p>Das Composite ist das Bild eurer Verbindung: Für jeden Planeten wird die Mitte zwischen euren beiden genommen.</p>${ac != null ? `<p>Composite-Aszendent: <b>${stelle(ac)}</b>. So tretet ihr gemeinsam auf.</p>` : '<p class="zart">Ohne beide Geburtszeiten keine Häuser.</p>'}${gemeinsam(punkte, ac, true)}<h3>Aspekte im Composite</h3>${aspekteListe(punkte)}${quelle('composite')}`;
}
function davisonAnsicht(a, b, quelle) {
  if (a.p.unbekannt || b.p.unbekannt) return '<p>Für das Davison brauchen beide eine Geburtszeit.</p>';
  const d = P.davison(a, b);
  return `<p>Das Davison nimmt die zeitliche und räumliche Mitte eurer Geburten: ein echter Himmel am ${d.zeitpunkt.toLocaleDateString('de-DE')}.</p><p>Aszendent: <b>${stelle(d.achsen.asc)}</b></p>${gemeinsam(d.planeten, d.achsen.asc, true)}<h3>Aspekte im Davison</h3>${aspekteListe(d.planeten)}${quelle('davison')}`;
}

function gruppe(a, andere, art, esc) {
  if (!andere.length) return '';
  const rows = andere.map(b => {
    const w = P.zwischen(a.punkte, b.punkte).filter(x => relevant(art, x));
    return { b, gut: w.filter(x => x.art === 'fluss').length, reib: w.filter(x => x.art === 'spannung').length, fest: w.filter(x => x.winkel === 0).length, eng: w[0] };
  });
  return `<p>Alle gespeicherten Personen im Vergleich mit ${esc(a.name)}, gezählt nach dem, was für ${ARTEN.find(x => x[0] === art)[1]} zählt. Mehr Verbindungen heißt nicht besser.</p>${rows.map(r => `<h3>${esc(r.b.name)}</h3><p>${r.gut} leicht · ${r.reib} Reibung · ${r.fest} verschmelzend</p>${r.eng ? `<p class="zart">Am engsten: ${r.eng.a} ${r.eng.name} ${r.eng.b}</p>` : ''}`).join('')}`;
}

function zeiten(a, b, esc, quelle) {
  const persoenlich = x => x.punkte.filter(y => ['Sonne', 'Mond', 'Venus'].includes(y.name));
  const von = Date.now(), bis = von + 730 * 864e5;
  const liste = P.gemeinsamePhasen(persoenlich(a), persoenlich(b), von, bis);
  return `<p>Monate in den nächsten zwei Jahren, in denen Jupiter oder Saturn bei euch beiden Sonne, Mond oder Venus berührt.</p>${liste.map(x => {
    const monat = new Date(x.monat + '-15').toLocaleDateString('de-DE', { month: 'long', year: 'numeric' });
    const was = l => l.map(y => `${y.art} ${y.punkt}`).join(', ');
    return `<h3>${monat}: ${x.planet === 'Saturn' ? 'eine ernste Zeit' : 'eine Zeit zum Wachsen'}</h3><p>${x.planet === 'Saturn' ? 'Arbeit, Verantwortung und Prüfung' : 'Fülle, Zuversicht und gute Laune'}${x.schwer ? ', mit etwas Spannung' : ''}.</p><p class="zart">${esc(a.name)}: ${was(x.a)} · ${esc(b.name)}: ${was(x.b)}</p>`;
  }).join('') || '<p>Keine gemeinsame Phase in diesem Zeitraum.</p>'}${quelle('zain')}`;
}

export function paarAnsicht({ S, ansicht, profile, ich, esc, quelle }) {
  const andere = profile.filter(p => p.id !== ich.id);
  if (!andere.length) return '<p>Für den Vergleich brauchst du eine zweite Person.</p><p><button class="knopf wein" data-aktion="neu-partner">Person hinzufügen</button></p>';
  const wahl = andere.find(p => p.id === S.partner) || andere[0];
  const klassisch = S.schule === 'klassisch', a = person(ich, klassisch), b = person(wahl, klassisch), art = S.beziehung;
  const inhalt = {
    vergleich: () => vergleich(a, b, art, esc, quelle),
    composite: () => compositeAnsicht(a, b, quelle),
    davison: () => davisonAnsicht(a, b, quelle),
    gruppe: () => gruppe(a, andere.map(p => person(p, klassisch)), art, esc),
    zeiten: () => zeiten(a, b, esc, quelle),
  };
  return `<div class="reiter" role="tablist">${REITER.map(([id, t]) => `<button role="tab" data-paar="${id}" aria-selected="${ansicht.paar === id}">${t}</button>`).join('')}</div>
  <label for="partner">Vergleichen mit</label><select id="partner">${andere.map(p => `<option value="${esc(p.id)}"${p.id === wahl.id ? ' selected' : ''}>${esc(p.name)}</option>`).join('')}</select>
  <p><button class="knopf" data-aktion="neu-partner">Person hinzufügen</button></p>
  <div class="schalter arten">${ARTEN.map(([w, t]) => `<button data-beziehung="${w}" aria-pressed="${w === art}">${t}</button>`).join('')}</div>
  ${S.siderisch ? '<p class="zart">Der Paarvergleich rechnet im tropischen Tierkreis.</p>' : ''}${inhalt[ansicht.paar]()}`;
}

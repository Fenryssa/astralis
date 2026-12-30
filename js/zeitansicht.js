// Transite-Reiter: Kalender, Jahr und Lebensphasen
import * as astro from './astro.js';
import * as Z from './zeit.js';
import * as T from './texte.js';
import { TRANSIT_BRINGT } from './rest.js';
import { zusatzpunkte } from './punkte.js';

const { ZEICHEN, mod } = astro;
const LANGSAM = ['Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptun', 'Pluto'];
export const KALENDER_FILTER = [['alle', 'Alles'], ['transite', 'Transite zu dir'], ['mond', 'Neu- und Vollmonde'], ['finster', 'Finsternisse'], ['rueck', 'Rückläufigkeiten'], ['wechsel', 'Zeichenwechsel']];
// Profektionshäuser, nach Kerykeion
const JAHRESTHEMA = ['du selbst und ein Neuanfang', 'Geld, Besitz und Werte', 'Lernen, Gespräche und dein Umfeld', 'Zuhause und Familie', 'Kreativität, Freude und Kinder', 'Alltag, Arbeit und Gesundheit', 'Partnerschaft und enge Beziehungen', 'Wandel und gemeinsames Geld', 'Reisen, Studium und Weitblick', 'Beruf und Ansehen', 'Freunde und Gemeinschaft', 'Rückzug und Erholung'];
// Herrscher einer Lebensphase, nach Augurine
const PHASE = { Sonne: 'Du wirst gesehen und fragst, wer du bist.', Venus: 'Beziehungen, Freude und Schönes stehen vorne.', Merkur: 'Lernen, Reden und Austausch bestimmen die Zeit.', Mond: 'Gefühle, Familie und Zuhause stehen vorne.', Saturn: 'Aufbau, Pflichten und Grenzen. Das kostet Geduld.', Jupiter: 'Wachstum, neue Chancen und Reisen.', Mars: 'Viel Antrieb, aber auch Reibung.', Nordknoten: 'Eine Zeit, in der du wachsen sollst.', Südknoten: 'Eine Zeit zum Loslassen.' };

const speicher = new Map();
const merke = (key, f) => { if (!speicher.has(key)) speicher.set(key, f()); return speicher.get(key); };
const datum = (t, tz) => new Date(t).toLocaleDateString('de-DE', { day: 'numeric', month: 'short', year: 'numeric', timeZone: tz });
const monat = (t, tz) => new Date(t).toLocaleDateString('de-DE', { month: 'short', year: 'numeric', timeZone: tz });

function grunddaten(k, siderisch) {
  const g = k.zeitpunkt.getTime(), p = k.p;
  const alle = astro.positionen(k.zeitpunkt);
  const ax = p.unbekannt ? null : astro.achsen(k.zeitpunkt, p.lat, p.lon);
  const punkte = k.planeten.filter(x => x.name !== 'Mondknoten' && !(p.unbekannt && x.name === 'Mond')).map(x => ({ name: x.name, lon: alle.find(a => a.name === x.name).lon }));
  if (ax) punkte.push({ name: 'Aszendent', lon: ax.asc }, { name: 'MC', lon: ax.mc });
  const ay = siderisch ? astro.ayanamsa(k.zeitpunkt) : 0;
  return { g, p, tz: p.tz, alle, ax, punkte, ay, key: [p.datum, p.zeit, p.unbekannt, p.lat, p.lon, p.tz, k.planeten.length, siderisch].join('|') };
}
const zeichenNr = (b, lon) => Math.floor(mod(lon - b.ay) / 30);
// Ganzzeichenhaus ab Aszendent, für Orte im Kalender
const hausNr = (k, b, lon) => k.spitzen ? astro.haus(mod(lon - b.ay), k.spitzen) : null;

function kalender(k, b, jahr, filter) {
  const alle = merke(`kal|${b.key}|${jahr}`, () => {
    const von = Date.UTC(jahr, 0, 1), bis = Date.UTC(jahr + 1, 0, 1) - 1;
    return [
      ...Z.transitTermine(LANGSAM, b.punkte, von, bis).map(x => ({ ...x, typ: 'transite' })),
      ...Z.mondphasen(von, bis).map(x => ({ ...x, typ: 'mond' })),
      ...Z.finsternisse(von, bis).map(x => ({ ...x, typ: 'finster' })),
      ...Z.ruecklaeufe(['Merkur', 'Venus', ...LANGSAM], von, bis).map(x => ({ ...x, typ: 'rueck' })),
      ...Z.zeichenwechsel(['Sonne', 'Merkur', 'Venus', ...LANGSAM], von, bis).map(x => ({ ...x, typ: 'wechsel' })),
    ].sort((a, b) => a.t - b.t);
  });
  const zeile = x => {
    const ort = lon => { const h = hausNr(k, b, lon); return `${ZEICHEN[zeichenNr(b, lon)]}${h ? `, dein ${h}. Haus (${T.HAUS[h - 1]})` : ''}`; };
    if (x.typ === 'transite') return [`${x.planet} ${x.art} Radix-${x.punkt}`, `${x.planet} bringt ${TRANSIT_BRINGT[x.planet]}.`];
    if (x.typ === 'mond') return [x.art, ort(x.lon)];
    if (x.typ === 'finster') return [x.art, ort(x.lon)];
    if (x.typ === 'rueck') return [`${x.planet} wird ${x.rueck ? 'rückläufig' : 'wieder direktläufig'}`, ort(x.lon)];
    const z = mod(x.zeichen * 30 - b.ay + 1) / 30 | 0;
    return [`${x.planet} wechselt in ${ZEICHEN[z]}`, ''];
  };
  const liste = alle.filter(x => (filter === 'alle' || x.typ === filter) && !(b.ay && x.typ === 'wechsel'));
  let letzter = '';
  return `<div class="zeile"><button class="knopf" data-jahr="-1" aria-label="Jahr davor">‹</button><b>${jahr}</b><button class="knopf" data-jahr="1" aria-label="Jahr danach">›</button></div>
  <label for="kalfilter">Anzeigen</label><select id="kalfilter">${KALENDER_FILTER.map(([w, t]) => `<option value="${w}"${w === filter ? ' selected' : ''}>${t}</option>`).join('')}</select>
  ${liste.map(x => {
    const [was, mehr] = zeile(x), m = new Date(x.t).toLocaleDateString('de-DE', { month: 'long', timeZone: b.tz });
    const kopf = m === letzter ? '' : `<h3 class="monat">${m}</h3>`;
    letzter = m;
    return `${kopf}<div class="termin"><span class="zart">${new Date(x.t).toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', timeZone: b.tz })}</span><span>${was}${mehr ? `<br><span class="zart">${mehr}</span>` : ''}</span></div>`;
  }).join('') || '<p>Keine Termine.</p>'}
  ${b.ay && (filter === 'wechsel' || filter === 'alle') ? '<p class="zart">Zeichenwechsel gibt es nur im tropischen Tierkreis.</p>' : ''}`;
}

// Zeitstrahl: große Transite zu den persönlichen Punkten über fünf Jahre
function zeitstrahl(b, jahr) {
  const von = Date.UTC(jahr - 1, 0, 1), bis = Date.UTC(jahr + 4, 0, 1);
  const treffer = merke(`strahl|${b.key}|${jahr}`, () => Z.transitTermine(['Jupiter', 'Saturn', 'Uranus', 'Neptun', 'Pluto'], b.punkte.filter(x => ['Sonne', 'Mond', 'Venus', 'Aszendent', 'MC'].includes(x.name)), von, bis).filter(x => [0, 90, 180].includes(x.winkel)));
  const reihen = new Map();
  for (const x of treffer) { const n = `${x.planet} ${x.art} ${x.punkt}`; reihen.set(n, [...(reihen.get(n) || []), x.t]); }
  const pos = t => ((t - von) / (bis - von) * 100).toFixed(1);
  if (!reihen.size) return '<p>In diesem Zeitraum gibt es keinen großen Transit.</p>';
  const heute = Date.now() > von && Date.now() < bis ? `<u style="left:${pos(Date.now())}%"></u>` : '';
  return `<div class="strahl-achse">${[0, 1, 2, 3, 4].map(i => `<span>${jahr - 1 + i}</span>`).join('')}</div>` + [...reihen].map(([n, ts]) => `<div class="strahl"><span>${n}</span><div class="bahn">${ts.map(t => `<i style="left:${pos(t)}%"></i>`).join('')}${heute}</div><span class="zart">${ts.map(t => monat(t, b.tz)).join(' · ')}</span></div>`).join('');
}

const block = (titel, inhalt) => `<h2 style="margin-top:20px">${titel}</h2>${inhalt}`;
const aspektListe = (bewegt, punkte) => {
  const out = [];
  for (const a of bewegt) for (const n of punkte) {
    const t = astro.aspekt(a.lon, n.lon, 1);
    if (t && !(a.name === n.name && t.winkel === 0 && Math.abs(Z.diff(a.lon, n.lon)) < 1e-6)) out.push(`<div class="termin"><span class="zart">${t.orb.toFixed(1).replace('.', ',')}°</span><span>${a.name} ${t.name} Geburts-${n.name}</span></div>`);
  }
  return out.join('') || '<p>Gerade keine genaue Verbindung.</p>';
};

function jahresblick(k, b, tag, quelle) {
  const t = Date.parse(tag + 'T12:00:00Z'), alter = Z.alter(b.g, t), teile = [];
  if (alter < 0) return '<p>Das Datum liegt vor deiner Geburt.</p>';
  if (b.ax) {
    const haus = Z.profektionsHaus(alter), z = (Math.floor(mod(b.ax.asc - b.ay) / 30) + haus - 1) % 12, herr = T.HERRSCHER[z];
    teile.push(block('Dein Jahresthema (Profektion)', `<p>Mit ${alter} Jahren ist dein <b>${haus}. Haus</b> an der Reihe: ${JAHRESTHEMA[haus - 1]}.</p><p>Jahresherrscher ist <b>${herr}</b> (${ZEICHEN[z]}). Achte dieses Jahr besonders auf Transite von und zu ${herr}.</p>${quelle('profektion')}`));
  }
  const sonne = b.alle.find(x => x.name === 'Sonne').lon;
  let jahr = new Date(t).getUTCFullYear(), sr = Z.solar(sonne, b.g, jahr);
  if (sr > t) sr = Z.solar(sonne, b.g, --jahr);
  let solarText = `<p>Dein Solar-Jahr begann am ${datum(sr, b.tz)}. Das nächste beginnt am ${datum(Z.solar(sonne, b.g, jahr + 1), b.tz)}.</p>`;
  if (b.ax) {
    const ax = astro.achsen(new Date(sr), b.p.lat, b.p.lon), sp = astro.haeusersystem('placidus', ax);
    const h = astro.haus(sonne, sp);
    solarText += `<p>Solar-Aszendent: <b>${ZEICHEN[zeichenNr(b, ax.asc)]}</b>. Die Sonne steht im Solar im <b>${h}. Haus</b>. Dort liegt der Schwerpunkt: ${JAHRESTHEMA[h - 1]}.</p><p class="zart">Berechnet für deinen Geburtsort.</p>`;
  }
  teile.push(block('Solar (dein Geburtstagshoroskop)', solarText + quelle('returns')));
  const mond = b.alle.find(x => x.name === 'Mond').lon;
  const naechste = (name, lon, tage, schritt) => merke(`ret|${b.key}|${name}|${tag}`, () => Z.returns(name, lon, t, t + tage * Z.TAG, schritt)[0]);
  const lr = b.p.unbekannt ? null : naechste('Mond', mond, 30, 1);
  const weitere = [['Merkur', 420, 2], ['Venus', 620, 3], ['Mars', 820, 4]].map(([n, d, s]) => [n, naechste(n, b.alle.find(x => x.name === n).lon, d, s)]).filter(x => x[1]);
  teile.push(block('Weitere Returns', `${lr ? `<div class="termin"><span class="zart">Lunar</span><span>${datum(lr, b.tz)}<br><span class="zart">zeigt, was du in diesem Monat für dein Gefühl brauchst</span></span></div>` : ''}${weitere.map(([n, x]) => `<div class="termin"><span class="zart">${n}</span><span>${datum(x, b.tz)}</span></div>`).join('')}<p class="zart">Return heißt: Der Planet steht wieder dort, wo er bei deiner Geburt stand.</p>${quelle('returns')}`));
  const prog = astro.positionen(new Date(Z.progressionsZeit(b.g, t)));
  const ps = prog.find(x => x.name === 'Sonne'), pm = prog.find(x => x.name === 'Mond');
  teile.push(block('Progressionen (innere Entwicklung)', `<p>Ein Tag nach deiner Geburt steht für ein Lebensjahr. Deine progressive Sonne ist in <b>${ZEICHEN[zeichenNr(b, ps.lon)]}</b>${b.p.unbekannt ? '' : `, dein progressiver Mond in <b>${ZEICHEN[zeichenNr(b, pm.lon)]}</b>`}. Das zeigt Tendenzen, keine festen Ereignisse.</p>${aspektListe(prog.filter(x => ['Sonne', 'Mond', 'Merkur', 'Venus', 'Mars'].includes(x.name) && !(b.p.unbekannt && x.name === 'Mond')), b.punkte)}${quelle('progression')}`));
  const bogen = mod(ps.lon - sonne);
  teile.push(block('Sonnenbogen (Solar Arc)', `<p>Alle Punkte rücken um den Weg der progressiven Sonne weiter, gerade ${bogen.toFixed(1).replace('.', ',')}°.</p>${aspektListe(b.punkte.map(x => ({ name: 'Bogen-' + x.name, lon: mod(x.lon + bogen) })), b.punkte)}${quelle('progression')}`));
  return teile.join('');
}

function phasen(k, b, tag, quelle) {
  const t = Date.parse(tag + 'T12:00:00Z'), teile = [];
  const jetzt = x => x.von <= t && t < x.bis;
  const spanne = x => `${monat(x.von, b.tz)} bis ${monat(x.bis, b.tz)}`;
  if (b.ax) {
    // Taggeburt: Sonne über dem Horizont
    const sonne = b.alle.find(x => x.name === 'Sonne').lon, tagg = mod(sonne - b.ax.asc) >= 180;
    const f = Z.firdaria(b.g, tagg), h = f.find(jetzt), teil = h?.teile.find(jetzt);
    teile.push(block('Firdaria (Planeten-Zeitalter)', `${h ? `<p>Jetzt: <b>${h.herr}</b>, ${spanne(h)}. ${PHASE[h.herr]}</p>${teil ? `<p>Unterphase: <b>${teil.herr}</b>, ${spanne(teil)}. ${PHASE[teil.herr]}</p>` : ''}` : ''}
    <details data-karte="z-fird"><summary><b>Alle Phasen</b></summary>${f.filter(x => x.von < b.g + 90 * Z.JAHR).map(x => `<div class="termin${jetzt(x) ? ' jetzt' : ''}"><span class="zart">${new Date(x.von).getUTCFullYear()}</span><span>${x.herr}, ${x.jahre} Jahre</span></div>`).join('')}</details>${quelle('firdaria')}`));
    const punkte = zusatzpunkte(k.zeitpunkt, b.alle, b.ax, b.p.lat, b.p.lon);
    for (const [id, titel, wofuer] of [['geist', 'Beruf und Lebensrichtung', 'Geistpunkt'], ['glueck', 'Lebensumstände', 'Glückspunkt']]) {
      const start = zeichenNr(b, punkte.find(x => x.id === id).lon);
      const zr = Z.releasing(b.g, start), a = zr.find(jetzt), u = a?.teile.find(jetzt);
      const gipfel = z => [0, 3, 6, 9].includes((z - zeichenNr(b, punkte.find(x => x.id === 'glueck').lon) + 12) % 12);
      teile.push(block(`${titel} (Zodiacal Releasing)`, `${a ? `<p>Ab dem ${wofuer}. Jetzt läuft das Kapitel <b>${ZEICHEN[a.zeichen]}</b>, ${spanne(a)}.${gipfel(a.zeichen) ? ' Es gilt als Höhepunkt-Zeit.' : ''}</p>${u ? `<p>Abschnitt: <b>${ZEICHEN[u.zeichen]}</b>, ${spanne(u)}.${gipfel(u.zeichen) ? ' Auch ein Höhepunkt.' : ''}${u.sprung ? ' Hier springt die Folge: Das gilt als Wendepunkt.' : ''}</p>` : ''}
      <details data-karte="z-${id}"><summary><b>Abschnitte in diesem Kapitel</b></summary>${a.teile.map(x => `<div class="termin${jetzt(x) ? ' jetzt' : ''}"><span class="zart">${monat(x.von, b.tz)}</span><span>${ZEICHEN[x.zeichen]}${gipfel(x.zeichen) ? ' · Höhepunkt' : ''}${x.sprung ? ' · Wendepunkt' : ''}</span></div>`).join('')}</details>` : ''}${quelle('releasing')}${quelle('releasing2')}`));
    }
  } else teile.push('<p>Firdaria und Zodiacal Releasing brauchen deine Geburtszeit.</p>');
  const natal = Object.fromEntries(b.alle.map(x => [x.name, x.lon]));
  const zyklen = merke(`zyk|${b.key}`, () => Z.lebenszyklen(natal, b.g));
  const zeile = x => `<div class="termin${x.bis < t ? ' vorbei' : ''}"><span class="zart">${Z.alter(b.g, x.von)} J.</span><span>${x.name}<br><span class="zart">${monat(x.von, b.tz)}${x.bis - x.von > 45 * Z.TAG ? ' bis ' + monat(x.bis, b.tz) : ''} · ${TRANSIT_BRINGT[x.name.split('-')[0]]}</span></span></div>`;
  teile.push(block('Große Lebenszyklen', `<p>Kommende:</p>${zyklen.filter(x => x.bis >= t).slice(0, 4).map(zeile).join('')}<details data-karte="z-rueck"><summary><b>Rückblick</b></summary>${zyklen.filter(x => x.bis < t).map(zeile).join('') || '<p>Noch keiner.</p>'}</details>${quelle('zain')}`));
  return teile.join('');
}

export function zeitAnsicht(k, S, ansicht, quelle) {
  const b = grunddaten(k, S.siderisch);
  if (ansicht.zeit === 'kalender') return kalender(k, b, ansicht.jahr, ansicht.kalfilter) + block('Zeitstrahl: große Transite', zeitstrahl(b, ansicht.jahr));
  if (ansicht.zeit === 'jahr') return jahresblick(k, b, ansicht.tag, quelle);
  return phasen(k, b, ansicht.tag, quelle);
}

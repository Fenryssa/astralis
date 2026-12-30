// Jeder Text hier beruht auf einer gelesenen Quelle und ist in eigenen Worten stark gekürzt.
// Aussagen der alten Bücher zu Tod, Krankheit und Unglück sind weggelassen. Wo nichts steht, fehlt eine Quelle.
export const QUELLEN = {
  leoSonne: { text: 'Alan Leo, Astrology for All (1899), Kapitel IV bis XV (Sonne in den Zeichen)', url: 'https://archive.org/details/bub_gb_8CwSAAAAYAAJ' },
  leoMond: { text: 'Alan Leo, Astrology for All (1899), Kapitel zum Mond in den Zeichen', url: 'https://archive.org/details/bub_gb_8CwSAAAAYAAJ' },
  heindel: { text: 'Max und Augusta Foss Heindel, The Message of the Stars (3. Aufl., 1918)', url: 'https://archive.org/details/messagestarsane00heingoog' },
  leoTransit: { text: 'Alan Leo, The Progressed Horoscope (1906), Kapitel über Transite', url: 'https://archive.org/details/bub_gb_OY7ZLx4jQmcC' },
  zain: { text: 'C. C. Zain, Brotherhood of Light Lessons (Church of Light)', url: 'https://archive.org/details/brotherhood-of-light-21-lessons' },
  sibly: { text: 'Ebenezer Sibly, A New and Complete Illustration of the Celestial Science of Astrology (Ausgabe 1826)', url: 'https://archive.org/details/newcompleteillus00sibluoft' },
  leoHaeuser: { text: 'Alan Leo, How to Judge a Nativity', url: 'https://archive.org/details/howtojudgenativi00leoa' },
  sepharial: { text: 'Sepharial, Astrology: How to Make and Read Your Own Horoscope', url: 'https://www.gutenberg.org/ebooks/46963' },
};

// Reihenfolge: Widder bis Fische
export const IM_ZEICHEN = {
  Sonne: [
    'Kraft und Energie prägen deinen Grundcharakter: ehrgeizig, strebsam, begeisterungsfähig.',
    'Fest, ausdauernd und entschlossen. Du gehst eher langsam, vorsichtig und praktisch vor.',
    'Zwei Seiten in dir, unruhig und reizbar, mit Wünschen, die vor allem geistiger Art sind. Der Wille ist stark.',
    'Sehr empfindsam und gefühlvoll, mit starkem Festhalten an dem, was dir wichtig ist. Du spürst, wie es anderen geht; Selbstvertrauen darf wachsen.',
    'Herzlich und aufrichtig in der Zuneigung, standhaft, selbstständig und großmütig. Herzensthemen spielen eine große Rolle.',
    'Praktisch und unterscheidend: Du prüfst genau. Familie und häusliche Instinkte sind deutlich ausgeprägt.',
    'Harmonisch, mit Gespür für Gerechtigkeit und großer Fähigkeit zu vergleichen. Du nimmst eher wahr, als lange zu grübeln, und hast geistigen Ehrgeiz.',
    'Fest, entschlossen und zurückhaltend, mit Würde und Stolz. Du hast viel Selbstbeherrschung, Unabhängigkeit und Fleiß.',
    'Es zieht dich zu Wissenschaft, Philosophie und Religion. Du bist rege, rastlos, offen, ehrlich, treu und freiheitsliebend.',
    'Ehrgeizig und unabhängig, mit starkem Charakter und Gerechtigkeitssinn. Du willst so weit wie möglich kommen.',
    'Fein und menschenfreundlich: treu, gerecht und mit weitem Mitgefühl für alle.',
    'Gefühlvoll, aufnehmend und nachdenklich, mit einer tiefen inneren Natur und Neigung zum Verborgenen.',
  ],
  Mond: [
    'Du begeisterst dich, bist impulsiv und willst deinen eigenen Weg gehen: unabhängig, auf dich selbst gestellt und wenig konventionell.',
    'Ruhig, beharrlich und bestimmt. Du hältst an Bewährtem fest und hast Sinn für Besitz, Geselligkeit, Musik und Malerei.',
    'Stärkt den Verstand: Liebe zu Büchern und Lernen, beweglich im Kopf und im Körper, geschickt mit den Händen. Dranbleiben ist die Übung.',
    'Häuslich, der Familie verbunden, freundlich, fantasievoll und wandelbar. Du nimmst deine Umgebung stark auf und fühlst mit.',
    'Ehrgeizig und warmherzig, gern in verantwortlicher Rolle. Aufrichtig in der Liebe, mit Sinn für Musik, Dichtung und Schönes.',
    'Gutes Gedächtnis, du lernst leicht. Eher still, gelassen und wenig auftrumpfend, mit vielen Freundschaften.',
    'Beliebt, liebevoll und gesellig, mit Liebe zu Musik und Kunst. Vieles entsteht für dich gemeinsam mit anderen.',
    'Fest, selbstbewusst und geradeheraus, fähig zu harter Arbeit und gern genießend. Achte auf Sturheit und Groll.',
    'Lebhaft und rastlos, gern in Bewegung und auf Reisen. Aufrichtig, gutmütig und eine natürliche Lehrerin.',
    'Du wirst leicht vor Publikum sichtbar und hast Talent zum Leiten. Du rechnest vorsichtig; achte darauf, die Gefühle anderer mitzudenken.',
    'Angezogen vom Ungewöhnlichen, mit weitem Mitgefühl. Gern in Gruppen Gleichgesinnter und zugleich sehr unabhängig.',
    'Still, zurückgezogen und gelassen, zugleich abwechslungsliebend. Fantasie, Dichtung und Musik berühren dich; Mut und Nüchternheit darfst du stärken.',
  ],
};

// Sepharial: Wirkung eines Planeten in gutem bzw. schwierigem Aspekt
export const ASPEKT_GUT = {
  Neptun: 'Genie und Eingebung', Uranus: 'Originalität und Erfindergeist', Saturn: 'Standhaftigkeit und Treue',
  Jupiter: 'Wohlwollen und Heiterkeit', Mars: 'Energie und Tatkraft', Sonne: 'Würde und Unabhängigkeit',
  Venus: 'Liebenswürdigkeit und Kunstsinn', Merkur: 'Wachheit und Einfallsreichtum', Mond: 'Anmut und Idealismus',
};
export const ASPEKT_SCHWER = {
  Neptun: 'fixe Ideen', Uranus: 'Eigensinn und Überspanntheit', Saturn: 'Misstrauen und Unaufrichtigkeit',
  Jupiter: 'Prahlerei und Verschwendung', Mars: 'Heftigkeit und Zerstörungsdrang', Sonne: 'Eitelkeit und Ichbezogenheit',
  Venus: 'Genusssucht und Unordnung', Merkur: 'Neugier und Einmischung', Mond: 'Unbeständigkeit und Ungeschick',
};

// Sepharial beschreibt nur diese Transite
export const TRANSITE = {
  'Uranus-Venus': 'eine Liebesgeschichte, eine romantische Anziehung.', 'Mars-Venus': 'leidenschaftliche Liebe.',
  'Saturn-Venus': 'Enttäuschung oder Verlust in Herzensdingen.', 'Neptun-Venus': 'Verwicklungen, mit der Gefahr, in die Irre geführt zu werden.',
  'Saturn-Merkur': 'Schwermut und Fehlurteile.', 'Mars-Merkur': 'ein erhitzter Kopf: Impulsivität, Ärger und Streitgespräche.',
  'Uranus-Merkur': 'ein eigensinniger Kopf, der sprunghafte Wege geht.', 'Neptun-Merkur': 'Täuschungen, böse Vorahnungen und Hang zur Heimlichkeit.',
};

// Positive Aspekte gut, gespannte schwer; Konjunktion laut Sepharial: mit Mars, Saturn, Uranus, Neptun schwierig
const HART = ['Mars', 'Saturn', 'Uranus', 'Neptun'];
export function aspektText(a, b, art) {
  if (!ASPEKT_GUT[a] || !ASPEKT_GUT[b]) return '';
  const schwer = art === 'spannung' || (art === 'neutral' && (HART.includes(a) || HART.includes(b)));
  const t = schwer ? ASPEKT_SCHWER : ASPEKT_GUT;
  return `${schwer ? 'Schwierig' : 'Günstig'}. ${a}: ${t[a]}. ${b}: ${t[b]}.`;
}

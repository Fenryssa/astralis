// Überblick über die zwölf Häuser. In eigenen Worten nach:
// Alan Leo, How to Judge a Nativity (Bedeutung der Häuser, Zeichen, Zeichen an der 3. und 5. Spitze, 2. Haus und Geld)
// C. C. Zain, Brotherhood of Light Lessons (Herrscher eines Hauses in einem anderen Haus)
// Aussagen zu Tod, Krankheit, Körper, Unglück und Sexualmoral sind weggelassen.

export const HAUS_NAME = ['Persönlichkeit', 'Geld und Besitz', 'Denken und Nahbereich', 'Zuhause und Herkunft', 'Freude und Kinder', 'Arbeit und Alltag',
  'Partnerschaft', 'Erbe und Verborgenes', 'Weltbild und Reisen', 'Beruf und Ansehen', 'Freundschaft und Wünsche', 'Rückzug und Innenwelt'];

export const HAUS_KURZ = [
  'Wer du bist und wie du auf die Welt zugehst.',
  'Wie du zu Geld kommst und was du damit machst.',
  'Dein Alltagsverstand, Lernen, Geschwister und kurze Wege.',
  'Zuhause, Familie, Eltern und deine Wurzeln.',
  'Freude, Verliebtsein, Unternehmungslust und Kinder.',
  'Arbeit, Dienst für andere und Menschen, die dir zuarbeiten.',
  'Bindungen jeder Art: Partnerschaft, Ehe, Verträge.',
  'Erbschaften, Geld anderer, Verborgenes und Erneuerung.',
  'Höheres Wissen, Glaube, Recht und weite Reisen.',
  'Beruf, Ruf und dein Platz in der Öffentlichkeit.',
  'Freundeskreis, Bekannte, Hoffnungen und Wünsche.',
  'Rückzug, Verborgenes und wo du dir selbst im Weg stehen kannst.',
];

export const HAUS_LANG = [
  'Das 1. Haus beginnt am Aszendenten. Es zeigt deine Persönlichkeit, deine natürliche Art, deinen Blick auf die Welt und das, was du mit allen Sinnen erlebst.\n\nEs ist wie das Material, das du nach vorne trägst. Von allen Häusern zieht es am stärksten: Du kehrst immer wieder zu dem zurück, was du selbst bist.',
  'Hier geht es um Geld und Aussichten auf Besitz. Es zeigt, was aus deiner Arbeit finanziell herauskommt, und auch die Wünsche, die dabei mitreden.\n\nFür Geldfragen zählt dieses Haus am meisten, aber nicht allein: Beruf (10.), Arbeit (6.) und das Geld anderer (8.) spielen mit hinein.',
  'Das 3. Haus steht für Verwandte, besonders Geschwister, für kurze Reisen und für das, was du durch Lernen und Lesen aufnimmst.\n\nEs prägt deinen Alltagsverstand: wie du denkst, Eindrücke verarbeitest, sprichst und schreibst.',
  'Hier liegen deine Wurzeln: Zuhause und häusliches Leben, Eltern, Umgebung und das, was du geerbt und mitbekommen hast. Auch Verborgenes aus der Familie gehört dazu.\n\nDas Haus beschreibt außerdem, wie sich die Dinge im späteren Leben gestalten.',
  'Das 5. Haus ist das Haus der Freude: Gefühle, die überfließen, Verliebtsein, Vergnügen, Unternehmungsgeist und Tatkraft. Auch Kinder gehören hierher.\n\nEs zeigt, wie du etwas aus dir selbst heraus erschaffst und genießt.',
  'Hier geht es um Arbeit und Dienst, um Anstellungen und um Menschen, die dir helfen oder zuarbeiten. Es hängt mit dem Beruf im 10. Haus zusammen: Es zeigt den Einsatz, der dafür nötig ist.\n\nAuch Sorgen, die auf das Befinden schlagen, ordnet das Buch hier ein.',
  'Das Gegenüber des 1. Hauses: alle Verbindungen und Partnerschaften, besonders die Ehe. Es zeigt, was in dir zum Vorschein kommt, wenn du dich auf jemanden einlässt.\n\nLeo sieht darin auch deine Menschlichkeit und deine Individualität, also den Teil, der über das bloße Ich hinausgeht.',
  'Das 8. Haus steht für Erbschaften, für Geld, das über andere zu dir kommt, und für Abschlüsse und Neuanfänge.\n\nEs gilt auch als verborgenes, inneres Haus: Hier kann eine Fähigkeit auf eine höhere Stufe gehoben werden.',
  'Das Haus des höheren Denkens: Wissenschaft, Philosophie und Religion, außerdem weite Reisen, Recht, Träume, Vorstellungskraft und Intuition.\n\nWährend das 3. Haus sammelt und lernt, will das 9. verstehen. Es weist eher in die Zukunft und zeigt, was sich noch entfalten kann.',
  'Die Himmelsmitte und der sichtbarste Punkt im Horoskop: Beruf, Geschäftssinn, Ehre, Ruf und dein Stand in der Welt, auch die Verantwortung, die du trägst.\n\nElternhaus und Veranlagung spielen mit hinein. Was du tust, wird hier öffentlich.',
  'Hier stehen Freundinnen, Freunde und Bekannte, dazu Hoffnungen, Wünsche und Ziele.\n\nStehen Planeten darin, sagen sie etwas darüber, welche Menschen dir begegnen. Ist das Haus leer, weisen Zeichen und Herrscher die Richtung.',
  'Das stillste und geheimnisvollste Haus: Rückzug, Verborgenes, das innere Seelenleben und die Empfänglichkeit für das Unsichtbare.\n\nSpannungen können sich hier als heimliche Gegnerschaft oder als Selbstsabotage zeigen. Es kann aber genauso Ruhe und Freude schenken, gerade denen, die gern im Stillen wirken.',
];

// Zeichen, Widder bis Fische: [kurz, ausführlich]
export const ZEICHEN_FARBE = [
  ['Schwung, Tatendrang und Lust, voranzugehen.', 'Widder bringt Impuls, Kraft und Unternehmungsgeist. Hier willst du vorne sein, anführen und Neues beginnen. Es geht schnell und mit viel Energie, nur das Ziel ist nicht immer klar. Etwas Beständigkeit macht den Schwung brauchbar.'],
  ['Beständigkeit, Sinn fürs Praktische und Festhalten.', 'Stier bringt Festigkeit und Ausdauer. Hier sammelst und bewahrst du, gehst praktisch vor und hast ein Gespür für Werte. Was du einmal hast, hältst du gut fest, und oft findet es seinen Ausdruck über die Stimme.'],
  ['Beweglichkeit, Neugier und zwei Seiten.', 'Zwillinge bringt Wechsel und Wissensdurst. Hier springst du gern zwischen Ernst und Spiel, lernst, fragst und vermittelst. Die Zweiseitigkeit kann zerstreuen, aber auch sehr originelle Gedanken hervorbringen.'],
  ['Gefühl, Empfänglichkeit und gutes Gedächtnis.', 'Krebs bringt Empfindsamkeit. Hier nimmst du Eindrücke tief auf, spiegelst deine Umgebung und erinnerst dich lange. Gleichzeitig kannst du sehr beharrlich sein, wenn dir etwas am Herzen liegt.'],
  ['Herz, Lebenskraft und Organisationstalent.', 'Löwe bringt Zentrum, Wärme und Willen. Hier möchtest du geben und gestalten, bist großzügig und loyal und kannst Dinge ordnen und tragen. Die Kraft ist gebündelt und stetig.'],
  ['Sorgfalt, Prüfen und Dienen.', 'Jungfrau bringt Unterscheidungsvermögen. Hier schaust du genau hin, analysierst, liebst Einzelheiten und willst nützlich sein. Im besten Fall wächst daraus Weisheit, weil du das Gute mit Verständnis erkennst.'],
  ['Ausgleich, Vergleich und Verbindung.', 'Waage bringt das Abwägen. Hier suchst du Gleichgewicht zwischen Kopf und Gefühl, vergleichst, willst gerecht sein und gefallen. Verbindung mit anderen ist dir wichtig, im höchsten Sinn als Hingabe.'],
  ['Intensität, Ausdauer und Tiefe.', 'Skorpion bringt Leidenschaft. Nichts läuft hier halbherzig. Du hast Ausdauer, Mut und praktisches Geschick, auch ein Gespür für das Verborgene. Die starke Kraft will bewusst gelenkt werden, sonst kippt sie in Eifersucht oder Groll.'],
  ['Weite, Streben und Lust auf Bewegung.', 'Schütze bringt Aufbruch. Hier zieht es dich zu Höherem, zu Sinn, Sport und Reisen. Du hast Mitgefühl und manchmal eine fast seherische Intuition, pendelst aber zwischen Kopf und Eingebung.'],
  ['Ehrgeiz, Nüchternheit und Umsetzung.', 'Steinbock bringt Sachlichkeit. Hier willst du etwas erreichen, hast Instinkt für Geschäft und Gesellschaft und machst aus Ideen etwas Greifbares. Schritt für Schritt wie beim Klettern.'],
  ['Menschlichkeit, Überblick und gesammelter Geist.', 'Wassermann bringt Interesse am Menschen. Hier denkst du konzentriert, verbindest gern Kunst und Wissenschaft und strebst nach eigener geistiger Entwicklung. Manchmal braucht es einen Anstoß gegen die Trägheit.'],
  ['Mitgefühl, Weichheit und Durchlässigkeit.', 'Fische bringt tiefes Gefühl. Hier fühlst du mit, hilfst gern und lässt Grenzen verschwimmen. Aktiv gelebt wird daraus Nächstenliebe, passiv kann es in Schwermut oder Verlorenheit führen.'],
];

// Alan Leo nennt eigene Wirkungen nur für die Spitze des 3. und des 5. Hauses.
export const SPITZE = {
  3: [
    'Du denkst scharf und schnell, impulsiv und ehrgeizig.', 'Dein Denken ist entschlossen, beharrlich und aufnehmend, mit Sinn für Genuss und Besitz.',
    'Du denkst klug und fein, liebst Einzelheiten und gehst methodisch vor, bleibst aber nicht immer dran.', 'Dein Denken ist sehr sensibel, fantasievoll und leicht zu beeindrucken, manchmal auch träge oder gereizt.',
    'Du denkst ehrgeizig, mutig, leidenschaftlich und unternehmungslustig.', 'Du denkst genau und gründlich, hast Sinn für Wissenschaft und den eigenen Vorteil.',
    'Du denkst ausgewogen, aufrichtig und kunstsinnig und vergleichst gern.', 'Du denkst verschwiegen, scharfsinnig und neugierig auf Geheimnisse, auch stolz und misstrauisch.',
    'Dein Geist ist gebildet, vorausahnend, mitfühlend und auch rebellisch.', 'Du denkst durchdringend, nachdenklich, ehrgeizig und geschickt.',
    'Dein Denken ist verfeinert, konzentriert, beständig und intuitiv.', 'Du nimmst viel auf und verträumst dich leicht. Beim Ausdrücken bleibt manches an der Oberfläche.',
  ],
  5: [
    'Empfindungen werden bei dir schnell zu Impulsen und Ideen.', 'Du fühlst kräftig und sinnlich.',
    'In der Liebe kann es zweigleisig zugehen, und der Kopf will Abstand zum Gefühl.', 'Du bist gefühlsmäßig leicht zu berühren und nimmst die Gefühle anderer auf.',
    'Du liebst leidenschaftlich und erlebst viele Herzensgeschichten.', 'In der Liebe wählst du genau und bist zugleich aufnahmefähig.',
    'Deine Gefühle sind fein und klar.', 'Du zeigst dich beherrscht, hast aber eine stille, starke Anziehung in dir.',
    'Du erlebst zwei Seiten und willst die Sinne selbst lenken.', 'Deine Liebe ist ehrgeizig und nimmt die Gefühle anderer in sich auf.',
    'Du bist in deinen Bindungen sehr treu und beständig.', 'Deine Liebesnatur ist weich und leicht zu formen.',
  ],
};

// Stichwort für das Haus, in dem der Herrscher steht (nach Zain)
export const LENKT = ['deine persönlichen Neigungen', 'Geldfragen', 'Verwandte und Lernen', 'dein Zuhause', 'Kinder, Vergnügen und Wagnisse', 'Arbeit und Menschen, mit denen du arbeitest',
  'Partnerschaften und die Öffentlichkeit', 'Erbschaften und das Geld deiner Partner', 'deine Weltanschauung und das, was offen vertreten wird', 'Beruf und Ruf', 'deine Freundschaften', 'stille Sorgen und feine Einflüsse'];

// 2. Haus: Wege zum Geld nach dem Planeten, der dort steht oder das Haus regiert (Alan Leo)
export const GELD = {
  Sonne: 'verantwortliche Posten, Ämter, Beziehungen und die Familie. Geld geht auch leicht wieder weg',
  Mond: 'Kontakt mit vielen Menschen, die Familie mütterlicherseits und alles rund um Flüssiges. Du gehst eher sparsam damit um',
  Merkur: 'Schreiben, Reden, Reisen, Vermitteln, Handel, Lehren und besondere Fertigkeiten',
  Venus: 'Geselligkeit, Freundschaften, Partnerschaft, Vergnügen und schöne Dinge wie Schmuck oder Kleidung',
  Mars: 'eigenen Einsatz, Technik, Handwerk und kraftvolle Berufe. Du verdienst leicht und gibst auch leicht aus',
  Jupiter: 'Leitung, Recht, Banken, Bildung, Kirche oder wohltätige Einrichtungen, oft mit glücklicher Hand',
  Saturn: 'Fleiß, Methode, Verantwortung, Land, Bau und langfristige Anlagen. Sparsamkeit zahlt sich aus',
  Uranus: 'ungewöhnliche, geistige Berufe, Technik und Erfindungen, Altes und Seltenes oder Astrologie',
  Neptun: 'Seefahrt, öffentliche Einrichtungen und Aufgaben, die im Verborgenen laufen. Schau bei Angeboten genau hin, hier droht Täuschung',
};

export const ECKEN = [
  ['Aszendent (AC)', 'So trittst du auf. Spitze des 1. Hauses.', 'Der Punkt, der bei deiner Geburt am Osthorizont aufging. Leo verbindet ihn mit der Lebenskraft, dem Körperlichen und der Persönlichkeit.'],
  ['Imum Coeli (IC)', 'Deine Wurzeln, Zuhause und Herkunft.', 'Der tiefste Punkt des Himmels. Er steht für Umgebung, Familienleben, Verborgenes und das, woraus du still Kraft sammelst.'],
  ['Deszendent (DC)', 'Dein Gegenüber in Beziehungen.', 'Der Untergangspunkt, gegenüber vom Aszendenten. Er zeigt Verbindung und Partnerschaft: was zwischen dir und anderen entsteht.'],
  ['Medium Coeli (MC)', 'Dein Beruf und dein Ruf.', 'Die Himmelsmitte. Sie steht für Ehre, Beruf und Stellung in der Welt und dafür, wie dein Wollen und dein Denken nach außen wirken.'],
];

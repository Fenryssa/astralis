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
  'Das 1. Haus beginnt am Aszendenten. Es zeigt, wer du bist: deine Art, wie du auf die Welt schaust und was du mit allen Sinnen erlebst.\n\nEs ist das, was man zuerst von dir sieht. Kein Haus zieht so stark: Du kommst immer wieder zu dir selbst zurück.',
  'Hier geht es um Geld und Besitz. Das Haus zeigt, was deine Arbeit dir einbringt und welche Wünsche dabei mitreden.\n\nBei Geldfragen ist es das wichtigste Haus, aber nicht das einzige. Auch Beruf (10.), Arbeit (6.) und das Geld anderer (8.) spielen mit.',
  'Das 3. Haus steht für Verwandte, vor allem Geschwister, für kurze Reisen und für alles, was du durch Lesen und Lernen aufnimmst.\n\nEs prägt deinen Alltagsverstand: wie du denkst, sprichst und schreibst.',
  'Hier liegen deine Wurzeln: dein Zuhause, deine Eltern, deine Umgebung und das, was du mitbekommen hast. Auch Familiengeheimnisse gehören dazu.\n\nDas Haus zeigt außerdem, wie sich die Dinge später im Leben entwickeln.',
  'Das 5. Haus ist das Haus der Freude. Hierher gehören Verliebtsein, Vergnügen, Unternehmungslust und Kinder.\n\nEs zeigt, wie du selbst etwas erschaffst und wie du genießt.',
  'Hier geht es um Arbeit, Anstellung und Menschen, die dir helfen. Das 6. Haus hängt mit dem Beruf im 10. Haus zusammen: Es zeigt, wie viel Einsatz dafür nötig ist.\n\nLaut Quelle gehören auch Sorgen hierher, die dir aufs Befinden schlagen.',
  'Das 7. Haus liegt dem 1. gegenüber. Es steht für Beziehungen und Partnerschaften, besonders die Ehe. Es zeigt, was in dir zum Vorschein kommt, wenn du dich auf jemanden einlässt.\n\nLeo sieht hier auch deine Menschlichkeit, also den Teil von dir, der über das eigene Ich hinausgeht.',
  'Das 8. Haus steht für Erbschaften, für Geld, das durch andere zu dir kommt, und für Enden und Neuanfänge.\n\nEs gilt als verborgenes, inneres Haus. Hier kann eine Fähigkeit auf die nächste Stufe wachsen.',
  'Das 9. Haus ist das Haus der großen Fragen: Wissenschaft, Philosophie, Glaube und Recht. Dazu kommen weite Reisen, Träume, Fantasie und Bauchgefühl.\n\nDas 3. Haus sammelt Wissen, das 9. will es verstehen. Es zeigt, was sich bei dir noch entfalten kann.',
  'Hier liegt die Himmelsmitte, der sichtbarste Punkt im Horoskop. Es geht um Beruf, Ruf, Ansehen und die Verantwortung, die du trägst.\n\nAuch Elternhaus und Veranlagung spielen mit. Was du hier tust, sehen andere.',
  'Hier geht es um Freunde und Bekannte und um deine Hoffnungen, Wünsche und Ziele.\n\nPlaneten in diesem Haus zeigen, welche Menschen dir begegnen. Ist es leer, geben Zeichen und Herrscher die Richtung an.',
  'Das stillste Haus. Es steht für Rückzug, dein inneres Seelenleben und dein Gespür für das Unsichtbare.\n\nSpannungen zeigen sich hier als heimliche Gegner oder als Selbstsabotage. Das Haus kann aber auch Ruhe und Freude schenken, vor allem, wenn du gern im Stillen wirkst.',
];

// Zeichen, Widder bis Fische: [kurz, ausführlich]
export const ZEICHEN_FARBE = [
  ['Schwung, Tatendrang und Lust, voranzugehen.', 'Mit Widder willst du vorne sein und Neues anfangen. Du bist schnell und voller Energie. Das Ziel ist dabei nicht immer klar. Mit etwas Ausdauer bringt dein Schwung richtig viel.'],
  ['Beständig, praktisch und treu zu dem, was zählt.', 'Mit Stier bist du standhaft und ausdauernd. Du gehst praktisch vor und weißt, was etwas wert ist. Was du hast, hältst du gut fest. Oft zeigt sich das auch in deiner Stimme.'],
  ['Beweglich, neugierig und mit zwei Seiten.', 'Mit Zwillinge brauchst du Abwechslung. Du lernst, fragst und vermittelst gern und wechselst zwischen Ernst und Spiel. Das kann dich zerstreuen, bringt aber auch sehr originelle Gedanken.'],
  ['Gefühlvoll, empfänglich und mit gutem Gedächtnis.', 'Mit Krebs fühlst du viel. Du nimmst Eindrücke tief auf und erinnerst dich lange. Liegt dir etwas am Herzen, kannst du sehr hartnäckig sein.'],
  ['Herz, Lebenskraft und Talent zum Organisieren.', 'Mit Löwe willst du geben und gestalten. Du bist warm, großzügig und treu und kannst Dinge ordnen und tragen. Deine Kraft ist gebündelt und bleibt.'],
  ['Sorgfalt, genaues Hinsehen und Helfen.', 'Mit Jungfrau schaust du genau hin. Du liebst Details und willst nützlich sein. Im besten Fall wird daraus Weisheit, weil du das Gute erkennst und verstehst.'],
  ['Ausgleich, Vergleich und Verbindung.', 'Mit Waage wägst du ab. Du suchst das Gleichgewicht zwischen Kopf und Gefühl, willst fair sein und gefallen. Verbindung zu anderen ist dir sehr wichtig.'],
  ['Intensität, Ausdauer und Tiefe.', 'Mit Skorpion machst du nichts halbherzig. Du hast Ausdauer, Mut, praktisches Geschick und ein Gespür für das Verborgene. Lenke diese Kraft bewusst, sonst wird daraus Eifersucht oder Groll.'],
  ['Weite, große Ziele und Lust auf Bewegung.', 'Mit Schütze willst du aufbrechen. Sinn, Sport und Reisen ziehen dich an. Du hast Mitgefühl und oft ein starkes Bauchgefühl, schwankst aber zwischen Kopf und Eingebung.'],
  ['Ehrgeizig, nüchtern und gut im Umsetzen.', 'Mit Steinbock willst du etwas erreichen. Du hast ein Gespür für Geschäft und Gesellschaft und machst aus Ideen etwas Greifbares, Schritt für Schritt wie beim Klettern.'],
  ['Menschlich, mit Überblick und klarem Kopf.', 'Mit Wassermann interessieren dich die Menschen. Du kannst dich gut konzentrieren, verbindest gern Kunst und Wissenschaft und willst geistig wachsen. Manchmal brauchst du einen Schubs, um loszulegen.'],
  ['Mitfühlend, weich und offen für alles.', 'Mit Fische fühlst du mit anderen und hilfst gern. Deine Grenzen verschwimmen leicht. Wenn du aktiv wirst, entsteht daraus Nächstenliebe. Lässt du dich treiben, kannst du schwermütig werden oder dich verloren fühlen.'],
];

// Alan Leo nennt eigene Wirkungen nur für die Spitze des 3. und des 5. Hauses.
export const SPITZE = {
  3: [
    'Du denkst scharf, schnell, impulsiv und ehrgeizig.',
    'Du denkst entschlossen und beharrlich, nimmst viel auf und magst Genuss und Besitz.',
    'Du denkst klug und fein, liebst Details und gehst planvoll vor. Dranbleiben fällt dir aber schwer.',
    'Du denkst sehr sensibel und fantasievoll und bist leicht zu beeindrucken, manchmal auch träge oder gereizt.',
    'Du denkst ehrgeizig, mutig, leidenschaftlich und unternehmungslustig.',
    'Du denkst genau und gründlich, magst Wissenschaft und behältst deinen Vorteil im Blick.',
    'Du denkst ausgewogen, ehrlich und kunstsinnig und vergleichst gern.',
    'Du denkst scharf und verschwiegen und willst Geheimnisse wissen. Du kannst stolz und misstrauisch sein.',
    'Du bist gebildet, ahnst vieles voraus, fühlst mit und kannst rebellisch sein.',
    'Du denkst tief, nachdenklich, ehrgeizig und geschickt.',
    'Du denkst fein, konzentriert, beständig und mit Bauchgefühl.',
    'Du nimmst viel auf und verträumst dich leicht. Beim Ausdrücken bleibt manches an der Oberfläche.',
  ],
  5: [
    'Bei dir werden Gefühle schnell zu Impulsen und Ideen.',
    'Du fühlst kräftig und sinnlich.',
    'In der Liebe kann es zweigleisig werden, und dein Kopf will Abstand zum Gefühl.',
    'Dein Herz ist leicht zu berühren, und du nimmst die Gefühle anderer auf.',
    'Du liebst leidenschaftlich und erlebst viele Herzensgeschichten.',
    'In der Liebe wählst du genau und bist trotzdem offen.',
    'Deine Gefühle sind fein und klar.',
    'Du wirkst beherrscht, hast aber eine stille, starke Anziehung.',
    'Du erlebst zwei Seiten und willst deine Sinne selbst lenken.',
    'Du liebst ehrgeizig und nimmst die Gefühle anderer in dich auf.',
    'In Beziehungen bist du sehr treu und beständig.',
    'Du liebst weich und lässt dich leicht formen.',
  ],
};

// Stichwort für das Haus, in dem der Herrscher steht (nach Zain)
export const LENKT = ['deine persönlichen Neigungen', 'Geldfragen', 'Verwandte und Lernen', 'dein Zuhause', 'Kinder, Vergnügen und Wagnisse', 'Arbeit und Menschen, mit denen du arbeitest',
  'Partnerschaften und die Öffentlichkeit', 'Erbschaften und das Geld deiner Partner', 'deine Weltanschauung und das, was offen vertreten wird', 'Beruf und Ruf', 'deine Freundschaften', 'stille Sorgen und feine Einflüsse'];

// 2. Haus: Wege zum Geld nach dem Planeten, der dort steht oder das Haus regiert (Alan Leo)
export const GELD = {
  Sonne: 'verantwortungsvolle Posten, Ämter, Beziehungen und Familie. Das Geld geht aber auch leicht wieder weg',
  Mond: 'Kontakt mit vielen Menschen, die Familie der Mutter und alles rund um Flüssiges. Du gehst eher sparsam damit um',
  Merkur: 'Schreiben, Reden, Reisen, Vermitteln, Handel, Lehren und besondere Fertigkeiten',
  Venus: 'Geselligkeit, Freunde, Partnerschaft, Vergnügen und schöne Dinge wie Schmuck oder Kleidung',
  Mars: 'eigenen Einsatz, Technik, Handwerk und kraftvolle Berufe. Du verdienst leicht und gibst auch leicht aus',
  Jupiter: 'Leitung, Recht, Banken, Bildung, Kirche oder Hilfsorganisationen, oft mit glücklicher Hand',
  Saturn: 'Fleiß, Methode, Verantwortung, Land, Bau und lange Anlagen. Sparen lohnt sich',
  Uranus: 'ungewöhnliche Kopfberufe, Technik, Erfindungen, Altes und Seltenes oder Astrologie',
  Neptun: 'Seefahrt, öffentliche Einrichtungen und Aufgaben im Verborgenen. Prüf Angebote genau, hier droht Täuschung',
};

export const ECKEN = [
  ['Aszendent (AC)', 'So trittst du auf. Spitze des 1. Hauses.', 'Der Punkt, der bei deiner Geburt am Osthorizont aufging. Leo verbindet ihn mit der Lebenskraft, dem Körperlichen und der Persönlichkeit.'],
  ['Imum Coeli (IC)', 'Deine Wurzeln, Zuhause und Herkunft.', 'Der tiefste Punkt des Himmels. Er steht für Umgebung, Familienleben, Verborgenes und das, woraus du still Kraft sammelst.'],
  ['Deszendent (DC)', 'Dein Gegenüber in Beziehungen.', 'Der Untergangspunkt, gegenüber vom Aszendenten. Er zeigt Verbindung und Partnerschaft: was zwischen dir und anderen entsteht.'],
  ['Medium Coeli (MC)', 'Dein Beruf und dein Ruf.', 'Die Himmelsmitte. Sie steht für Ehre, Beruf und Stellung in der Welt und dafür, wie dein Wollen und dein Denken nach außen wirken.'],
];

// [kurz, ausführlich]. In eigenen Worten.
// Elemente und Qualitäten: Alan Leo, How to Judge a Nativity (Mehrheit der Planeten).
export const ELEMENT_TEXT = [
  ['Feurig: Schwung, Begeisterung und Mut.', 'Mit viel Feuer bist du lebhaft und folgst deinen Idealen. Du hast Kraft, Hoffnung, ein großes Herz und starke Leidenschaft. Meist auch viel Mut. Planeten in Feuerzeichen sind besonders aktiv.'],
  ['Erdig: praktisch, ausdauernd und nüchtern.', 'Mit viel Erde bist du praktisch und sachlich. Du hast Sinn für Wissenschaft oder Geschäft. Du arbeitest gründlich und gibst nicht auf. Eine Theorie glaubst du erst, wenn sie funktioniert. Im echten Leben gibt dir das viel Kraft.'],
  ['Luftig: Ideen, Feinsinn und Geselligkeit.', 'Mit viel Luft bist du ideenreich und künstlerisch. Du hast einen feinen Verstand, guten Geschmack und hohe Ideale und kommst gut mit Menschen aus.'],
  ['Wässrig: Gefühl und feine Antennen.', 'Mit viel Wasser fühlst du viel und nimmst viel auf. Dein Instinkt ist wach, manchmal leidenschaftlich. Deine Umgebung färbt stark auf dich ab.'],
];
export const QUALITAET_TEXT = [
  ['Kardinal: du willst anstoßen und vorankommen.', 'Mit vielen Planeten in kardinalen Zeichen fängst du gern etwas an und willst vorankommen. Du liebst Veränderung, bist selbstständig und gehst voran. Deine Ideale willst du in die Tat umsetzen.'],
  ['Fix: du bleibst dran.', 'Mit vielen Planeten in fixen Zeichen bist du entschlossen und traust dir etwas zu. Man kann sich auf dich verlassen. Mit Geduld und Ausdauer kommst du ans Ziel. Dabei kannst du bestimmend wirken.'],
  ['Veränderlich: du passt dich an und bleibst beweglich.', 'Mit vielen Planeten in veränderlichen Zeichen bist du vielseitig und geistig interessiert. Manchmal fällt dir das Entscheiden schwer, und du bist innerlich unruhig. Du fühlst tief und kommst oft mit anderen zusammen am besten voran.'],
];
// Würden: Alan Leo
export const WUERDE_INFO = {
  Domizil: 'Im eigenen Zeichen hat der Planet Kraft.',
  'Erhöhung': 'In der Erhöhung wirkt der Planet feiner und stärker als anderswo.',
  Exil: 'Gegenüber seinem eigenen Zeichen wirkt der Planet schwächer.',
  Fall: 'Gegenüber seiner Erhöhung wirkt der Planet schwächer.',
};
// Figuren: C. C. Zain; Yod und Stellium nach Astrostyle (moderne Web-Quelle).
export const FIGUR_TEXT = {
  'T-Quadrat': ['Viel Energie, die eine Richtung braucht.', 'Zwei Planeten stehen sich gegenüber, ein dritter steht zu beiden im Quadrat. Darin steckt viel Energie. Laut Zain macht sie Schwierigkeiten, wenn du sie nicht bewusst lenkst. Der Planet an der Spitze zeigt, wo sie sich entlädt.'],
  'Großes Kreuz': ['Starke Spannung aus vier Richtungen.', 'Zwei Gegenüberstellungen kreuzen sich im Quadrat. Zain nennt das die schwierigste Verbindung im Horoskop: Vier Lebensbereiche ziehen gleichzeitig an dir.'],
  Yod: ['Zwei Kräfte zeigen auf eine dritte.', 'Zwei Planeten stehen im Sextil, beide im Quinkunx zu einem dritten. Man nennt das auch „Finger Gottes“. Die Zeichen haben wenig gemeinsam, deshalb musst du dich anpassen. Die Spannung sammelt sich beim Planeten an der Spitze.'],
  Stellium: ['Viel Energie in einem Bereich.', 'Drei oder mehr Planeten stehen im selben Zeichen. Deine Kraft ist dort gebündelt. Welche Planeten es sind und in welchem Haus sie stehen, zeigt, wie sich das äußert.'],
  'Großes Trigon': ['Ein Talent, das leicht fließt.', 'Drei Planeten bilden ein gleichseitiges Dreieck, meist im selben Element. Zain nennt das die günstigste Verbindung, die ein Horoskop haben kann.'],
};
// Sekte: Wikipedia, „Astrology of sect“
export const SEKTE_TEXT = [
  ['Du bist am Tag geboren. Die Sonne gibt den Ton an.', 'Die Sonne stand bei deiner Geburt über dem Horizont. Sie ist dein führendes Licht. Jupiter und Saturn gehören zum Tag und fühlen sich bei dir eher zu Hause.'],
  ['Du bist in der Nacht geboren. Der Mond gibt den Ton an.', 'Die Sonne stand bei deiner Geburt unter dem Horizont. Der Mond ist dein führendes Licht. Venus und Mars gehören zur Nacht und fühlen sich bei dir eher zu Hause.'],
];
export const FEIN_INFO = 'Neben Domizil und Erhöhung gibt es drei kleinere Würden. Triplizität: der Planet herrscht über das Element. Grenze: er herrscht über diesen Gradabschnitt. Gesicht: er herrscht über dieses Zehngradstück, die schwächste Würde. Ohne jede Würde heißt ein Planet peregrin, früher galt das als ungünstig.';
// Zustand: Skyscript-Glossar (Sonnennähe), Sadalsuud (Hausarten), Nylon (rückläufig)
export const ZUSTAND_TEXT = {
  Cazimi: ['Ganz nah an der Sonne: besonders gestärkt.', 'Höchstens 17 Bogenminuten von der Sonne entfernt, „im Herzen der Sonne“. Das stärkt den Planeten.'],
  Verbrannt: ['Sehr nah an der Sonne: schwerer zu sehen.', 'Bis 8,5 Grad neben der Sonne ist der Planet in ihrem Licht verborgen. Alte Astrologie wertet das als deutliche Schwächung. Sein Thema kann überfordern oder im Verborgenen bleiben.'],
  'Unter den Strahlen': ['Nah an der Sonne: etwas gedämpft.', 'Zwischen 8,5 und 17 Grad neben der Sonne. Der Planet ist leicht geschwächt.'],
  'Rückläufig': ['Geht eigene, indirekte Wege.', 'Von der Erde aus scheint der Planet rückwärts zu laufen. Sein Thema entdeckst du eher langsam und auf eigene Art.'],
  Eckhaus: ['Wirkt besonders deutlich.', 'Häuser 1, 4, 7 und 10. Planeten hier zeigen ihre Wirkung am stärksten.'],
  Folgehaus: ['Baut auf und festigt.', 'Häuser 2, 5, 8 und 11. Hier geht es ums Aufbauen, Formen und Festigen.'],
  'Fallendes Haus': ['Wirkt eher im Hintergrund.', 'Häuser 3, 6, 9 und 12. Hier geht es um Verbinden, Abschließen, Nachdenken und Weitergeben.'],
};

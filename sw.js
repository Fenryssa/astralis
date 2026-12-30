// Erst Netz, sonst Zwischenspeicher: Updates kommen sofort an, offline läuft die App trotzdem.
const CACHE = 'astralis-17';
const DATEIEN = ['./', 'index.html', 'css/style.css', 'js/app.js', 'js/astro.js', 'js/rad.js', 'js/texte.js', 'js/deutungen.js', 'js/heindel.js', 'js/leo.js', 'js/rest.js', 'js/lang.js', 'js/lang2.js', 'js/lang3.js', 'js/lang4.js', 'js/haeuser.js', 'js/analyse.js', 'js/analysetexte.js', 'js/stil.js', 'img/stil/mond-auge.webp', 'img/stil/mond-flakons.webp', 'img/stil/mond-himmel.webp', 'img/stil/mond-kerzen.webp', 'img/stil/mond-kette.webp', 'img/stil/mond-naegel.webp', 'img/stil/mond-ohrringe.webp', 'img/stil/mond-perlen.webp', 'img/stil/mond-schal.webp', 'img/stil/mond-schimmer.webp', 'img/stil/perl-bluse.webp', 'img/stil/perl-haar.webp', 'img/stil/perl-kette.webp', 'img/stil/perl-kleid.webp', 'img/stil/perl-muschel.webp', 'img/stil/perl-naegel.webp', 'img/stil/perl-ringe.webp', 'img/stil/perl-seide.webp', 'img/stil/poet-blazer.webp', 'img/stil/poet-buecher.webp', 'img/stil/poet-naegel.webp', 'img/stil/poet-ringe.webp', 'img/stil/poet-streifen.webp', 'img/stil/poet-strick.webp', 'img/stil/poet-tasche.webp', 'img/stil/alltag-strick.webp', 'img/stil/alltag-jeans.webp', 'img/stil/alltag-boots.webp', 'img/stil/alltag-cardigan.webp', 'img/stil/alltag-creolen.webp', 'img/stil/alltag-tasche.webp', 'img/stil/alltag-auge.webp', 'img/stil/alltag-naegel.webp', 'img/stil/alltag-kette.webp', 'img/stil/alltag-mantel.webp', 'img/stil/alltag-haar.webp', 'img/stil/alltag-duft.webp', 'vendor/astronomy.js', 'fonts/serif.woff2', 'fonts/sans.woff2', 'manifest.webmanifest', 'icons/icon-180.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(DATEIEN))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== CACHE).map(n => caches.delete(n))))));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const kopie = r.clone(); caches.open(CACHE).then(c => c.put(e.request, kopie)); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});

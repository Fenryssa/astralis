// Erst Netz, sonst Zwischenspeicher: Updates kommen sofort an, offline läuft die App trotzdem.
const CACHE = 'astralis-14';
const DATEIEN = ['./', 'index.html', 'css/style.css', 'js/app.js', 'js/astro.js', 'js/rad.js', 'js/texte.js', 'js/deutungen.js', 'js/heindel.js', 'js/leo.js', 'js/rest.js', 'js/lang.js', 'js/lang2.js', 'js/lang3.js', 'js/lang4.js', 'js/haeuser.js', 'js/analyse.js', 'js/analysetexte.js', 'vendor/astronomy.js', 'fonts/serif.woff2', 'fonts/sans.woff2', 'manifest.webmanifest', 'icons/icon-180.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(DATEIEN))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== CACHE).map(n => caches.delete(n))))));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const kopie = r.clone(); caches.open(CACHE).then(c => c.put(e.request, kopie)); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});

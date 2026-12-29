// Online immer die neueste Fassung, offline die gespeicherte. Bei neuen Dateien: Liste ergänzen und VERSION erhöhen.
const VERSION = 'pfotenjagd-21';
const FILES = ['./', 'index.html', 'manifest.json', 'three.min.js', 'tiere3d.js', 'fenster.js', 'aussicht-wald.jpg', 'aussicht-riff.jpg', 'aussicht-robbe.jpg', 'aussicht-terra.jpg', 'icon-180.png', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(ks => Promise.all(ks.filter(k => k.startsWith('pfotenjagd') && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const k = r.clone(); e.waitUntil(caches.open(VERSION).then(c => c.put(e.request, k))); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || (e.request.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
});

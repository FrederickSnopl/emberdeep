// Emberdeep offline cache. The build stamps the cache name below with a hash of the game page, so a new build replaces the
// old copy the next time the game is opened with a connection (the new version shows on the launch after that).
const V = 'emberdeep-b55b0d6361a7';
const FILES = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-180.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(ks => Promise.all(ks.filter(k => k.startsWith('emberdeep-') && k !== V).map(k => caches.delete(k))))
  .then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(V).then(c => (e.request.mode === 'navigate' ? c.match('./') : c.match(e.request, { ignoreSearch: true }))
    .then(r => r || fetch(e.request))));
});

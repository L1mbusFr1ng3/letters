// Keeps a full copy of this card on the device, so it opens offline and outlives the website.
const CACHE = 'christmas-b0b1c2d608', FILES = ["./", "manifest.webmanifest", "icon-180.png", "icon-512.png", "card.mp4"];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(keys => Promise.all(keys.filter(k => k.startsWith('christmas-') && k !== CACHE).map(k => caches.delete(k))))
  .then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method === 'GET') e.respondWith(caches.open(CACHE)
    .then(c => c.match(e.request, { ignoreSearch: true })).then(hit => hit || fetch(e.request)));
});

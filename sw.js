const CACHE = 'invest-v1';
const FILES = [
  '/Investtracker/',
  '/Investtracker/index.html',
  '/Investtracker/manifest.json',
  '/Investtracker/icon-192.png',
  '/Investtracker/icon-512.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(clients.claim());
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request))
  );
});

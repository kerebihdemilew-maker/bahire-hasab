const CACHE_NAME = 'bahire-hasab-app-v1';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './bahir_haseb.css',
  './bahir_haseb.js',
  './bahir_haseb_ref.html',
  './bahir_haseb_ref.css',
  './bahir_haseb_ref.js',
  './manifest.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS_TO_CACHE))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((res) => res || fetch(event.request))
  );
});

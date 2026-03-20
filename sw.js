const CACHE_NAME = 'jp-noisic-v1';
const ASSETS_TO_CACHE = [
  './Prueba.html',
  './icono.png',
  './canciones.js',
  './manifest.json'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS_TO_CACHE))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => response || fetch(event.request))
  );
});

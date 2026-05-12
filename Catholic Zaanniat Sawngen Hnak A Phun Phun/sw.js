const CACHE_NAME = 'catholic-zaanniat-v1';
// List all your files here exactly as they are named
const urlsToCache = [
  './',
  './index.html',
  './style.css',
  './images/earth.jpg',
  './images/jesus.jpg',
  './manifest.json'
];

// Install the Service Worker
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Caching files...');
        return cache.addAll(urlsToCache);
      })
  );
});

// Fetch files from cache when offline
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        return response || fetch(event.request);
      })
  );
});
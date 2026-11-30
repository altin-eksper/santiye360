const CACHE_NAME = 'santiye360-v1';

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(clients.claim());
});

self.addEventListener('fetch', (event) => {
  // Ağ öncelikli çalışma (canlı veritabanı ve GPS verileri her zaman güncel kalır)
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
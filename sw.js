const CACHE_NAME = 'budgeting-tip-tracker-v11';
const CORE_ASSETS = [
  '/Budgeting-and-Tip-Tracker/',
  '/Budgeting-and-Tip-Tracker/index.html',
  '/Budgeting-and-Tip-Tracker/manifest.json',
  '/Budgeting-and-Tip-Tracker/icon-192.png',
  '/Budgeting-and-Tip-Tracker/icon-512.png',
  '/Budgeting-and-Tip-Tracker/icon-maskable-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => Promise.allSettled(CORE_ASSETS.map((url) => cache.add(url))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key.startsWith('budgeting-tip-tracker-') && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put('/Budgeting-and-Tip-Tracker/index.html', copy));
          return res;
        })
        .catch(() => caches.match('/Budgeting-and-Tip-Tracker/index.html'))
    );
    return;
  }

  event.respondWith(
    caches.match(req).then((cached) => {
      const fetchPromise = fetch(req)
        .then((res) => {
          if (res && (res.status === 200 || res.type === 'opaque')) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => cached);
      return cached || fetchPromise;
    })
  );
});

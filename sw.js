const CACHE_NAME = 'rogbolt-cloud-v10';
const CORE_ASSETS = [
  '/',
  '/index.html',
  '/offline.html',
  '/manifest.json',
  '/logo-icon.webp',
  '/logo-full.webp',
  '/assistant.js'
];
const SERVICE_PAGES = [
  '/cloud-infrastructure/',
  '/cloud-infrastructure/index.html',
  '/website-development/',
  '/website-development/index.html',
  '/cybersecurity/',
  '/cybersecurity/index.html',
  '/cloud-cost-estimator/',
  '/cloud-cost-estimator/index.html',
  '/dns-email-checker/',
  '/dns-email-checker/index.html',
  '/status/',
  '/status/index.html'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await cache.addAll(CORE_ASSETS);
      await Promise.allSettled(SERVICE_PAGES.map((url) => cache.add(url)));
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Skip Range requests and video files (HTTP 206 cannot be stored via cache.put)
  if (
    req.headers.has('range') ||
    req.destination === 'video' ||
    url.pathname.endsWith('.mp4')
  ) {
    return;
  }

  event.respondWith(
    fetch(req)
      .then((response) => {
        if (response && response.status === 200 && response.type === 'basic') {
          const clone = response.clone();
          caches.open(CACHE_NAME)
            .then((cache) => cache.put(req, clone))
            .catch(() => {});
        }
        return response;
      })
      .catch(async () => {
        const cached = await caches.match(req, { ignoreSearch: true });
        if (cached) return cached;

        if (req.mode === 'navigate') {
          const altPath = url.pathname.endsWith('/')
            ? url.pathname + 'index.html'
            : url.pathname + '/index.html';
          const altCached = await caches.match(altPath, { ignoreSearch: true });
          if (altCached) return altCached;

          const offlinePage = await caches.match('/offline.html');
          if (offlinePage) return offlinePage;
        }
        return new Response('Offline', { status: 503, statusText: 'Offline' });
      })
  );
});

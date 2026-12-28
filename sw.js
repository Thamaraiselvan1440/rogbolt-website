const CACHE_NAME = 'rogbolt-cloud-v13';
const CORE_ASSETS = [
  '/',
  '/index.html',
  '/offline.html',
  '/manifest.json',
  '/assistant.js',
  '/logo-icon.webp',
  '/logo-full.webp'
];

// Install: cache lightweight core files individually so one missing file won't break install
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(
        CORE_ASSETS.map((url) =>
          cache.add(new Request(url, { cache: 'reload' })).catch(() => null)
        )
      )
    ).then(() => self.skipWaiting())
  );
});

// Activate: remove old versions (v10, v11, v12, etc.) immediately
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

// Fetch: keep live API calls & Range/206 media untouched; network-first for HTML/JS
self.addEventListener('fetch', (event) => {
  const { request } = event;

  if (request.method !== 'GET') return;

  // Skip Range requests (media streaming safety)
  if (request.headers.has('range')) return;

  let reqUrl;
  try {
    reqUrl = new URL(request.url);
  } catch (_) {
    return;
  }

  // Never cache cross-origin calls (Google PageSpeed API, Cloudflare DoH, Google DoH, jsPDF CDN, WhatsApp)
  if (reqUrl.origin !== self.location.origin) return;

  // Page navigations: Network-first with offline fallback
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy)).catch(() => null);
          }
          return response;
        })
        .catch(() =>
          caches.match(request).then((cached) => cached || caches.match('/offline.html'))
        )
    );
    return;
  }

  // Images / WebP / Icons: Cache-first with background refresh
  if (/\.(webp|png|jpg|jpeg|svg|ico)$/i.test(reqUrl.pathname)) {
    event.respondWith(
      caches.match(request).then((cached) => {
        const networkFetch = fetch(request)
          .then((response) => {
            if (response && response.status === 200) {
              const copy = response.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(request, copy)).catch(() => null);
            }
            return response;
          })
          .catch(() => cached);
        return cached || networkFetch;
      })
    );
    return;
  }

  // HTML, JS, JSON, CSS: Network-first so updates show immediately
  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response && response.status === 200) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy)).catch(() => null);
        }
        return response;
      })
      .catch(() => caches.match(request))
  );
});

/* sw.js — Network-First App Shell & Offline-Resilient Lazy Chapter Cache for Moryjin Hub */
const CACHE_NAME = 'moryjin-hub-v12';
const APP_SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './styles/tokens.css',
  './styles/layout.css',
  './styles/components.css',
  './styles/reader.css',
  './js/main.js',
  './js/i18n.js',
  './js/theme.js',
  './js/icons.js',
  './js/services/github-releases.js',
  './js/services/sha256-verifier.js',
  './js/services/qr-generator.js',
  './js/services/novels-store.js',
  './js/views/home-view.js',
  './js/views/apps-view.js',
  './js/views/verify-view.js',
  './js/views/novels-view.js',
  './js/views/reader-view.js',
  './data/apps-fallback.json',
  './data/novels-catalog.json',
  './assets/icons/moryjin-hub.svg',
  './assets/covers/valley.svg',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) =>
        Promise.all(
          APP_SHELL.map((url) =>
            fetch(new Request(url, { cache: 'reload' }))
              .then((res) => (res && res.ok ? cache.put(url, res) : null))
              .catch(() => null)
          )
        )
      )
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Network-first with revalidation so live deploys & novel updates appear immediately,
  // while seamlessly falling back to cache when offline.
  event.respondWith(
    fetch(new Request(req, { cache: 'no-cache' }))
      .then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req))
  );
});

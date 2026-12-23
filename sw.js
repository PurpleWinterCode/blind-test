// Service worker : garde l'application et les pochettes disponibles hors connexion.
const APP = 'bt-app-v19';
const IMG = 'bt-img-v1';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './cats.js'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(APP).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== APP && k !== IMG).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET') return;

  // Fichiers de l'application : réseau d'abord, cache si hors connexion.
  if (url.origin === location.origin) {
    e.respondWith(
      fetch(e.request, { cache: 'no-cache' })
        .then(r => { const copy = r.clone(); caches.open(APP).then(c => c.put(e.request, copy)); return r; })
        .catch(() => caches.match(e.request).then(r => r || caches.match('./index.html')))
    );
    return;
  }

  // Pochettes Deezer : cache d'abord.
  if (/dzcdn\.net$/.test(url.hostname) && /\/images\//.test(url.pathname)) {
    e.respondWith(
      caches.open(IMG).then(c => c.match(e.request).then(hit => hit || fetch(e.request).then(r => { c.put(e.request, r.clone()); return r; })))
    );
  }
  // Extraits audio et API : jamais mis en cache (liens temporaires).
});

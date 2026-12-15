// Service worker básico: cachea los archivos para uso offline tras la primera visita.
const CACHE_PREFIX = 'mis-gastos-personal-';
const CACHE = CACHE_PREFIX + 'v90';
const ASSETS = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/maskable-192.png',
  './icons/maskable-512.png',
  './icons/apple-touch-icon-180.png',
  './icons/favicon-32.png',
  './icons/favicon-16.png'
];

// Permite que la página fuerce la activación inmediata de una versión nueva.
self.addEventListener('message', (event) => {
  if (event.data === 'skipWaiting') self.skipWaiting();
});

// Instalar: precachear todos los archivos de la app.
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

// Activar: borrar solo cachés VIEJAS de ESTA app (por prefijo), para no tocar
// las de otra app publicada en el mismo dominio (ej: mis-gastos-timeless).
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((k) => k.startsWith(CACHE_PREFIX) && k !== CACHE).map((k) => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

// Fetch: cache-first. Si está en caché lo sirve; si no, va a la red y lo guarda.
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    // Una apertura con ?gasto=1&... (atajo del iPhone) es la misma página: se ignora la
    // query para servir index.html desde la caché también sin internet.
    caches.match(event.request, event.request.mode === 'navigate' ? { ignoreSearch: true } : undefined).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((response) => {
        // Solo cacheamos respuestas válidas del mismo origen.
        if (response && response.status === 200 && response.type === 'basic' && !(event.request.mode === 'navigate' && event.request.url.indexOf('?') !== -1)) {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put(event.request, copy));
        }
        return response;
      }).catch(() => caches.match('./index.html'));
    })
  );
});

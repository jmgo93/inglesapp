/* Guarda la app para usarla sin conexión.
   Abre al instante desde la copia guardada y descarga la versión nueva por detrás:
   al subir cambios a GitHub, se ven la siguiente vez que abras la app.
   El progreso NO está aquí (vive en localStorage), así que actualizar no lo borra. */
const CACHE = 'ingles-verbos-app';
const FILES = ['./', './diccionario.json', './manifest.json', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', e => {
  const { request } = e;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  const key = request.mode === 'navigate' ? './' : request;
  const fresh = caches.open(CACHE).then(async c => {
    const res = await fetch(request.mode === 'navigate' ? './' : request, { cache: 'no-cache' });
    if (res.ok) await c.put(key, res.clone());
    return res;
  });
  e.waitUntil(fresh.catch(() => {}));
  e.respondWith(caches.open(CACHE).then(c => c.match(key)).then(hit => hit || fresh));
});

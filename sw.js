// Offline cache for The Long Climb. Bump CACHE when you change any file so phones pick up the update.
const CACHE = 'long-climb-v42';
const CORE = ['./', './index.html', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png'];
const OPTIONAL = ['./three.module.js', 'https://unpkg.com/three@0.160.0/build/three.module.js'];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(CORE);
    await Promise.all(OPTIONAL.map((u) => cache.add(new Request(u, { mode: 'cors' })).catch(() => {})));
    self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const isPage = req.mode === 'navigate';
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    if (isPage) {                                   // pages: network first so updates arrive, cache when offline
      try { const res = await fetch(req, { cache: 'no-store' }); cache.put(req, res.clone()); return res; }
      catch (e) { return (await cache.match(req)) || (await cache.match('./index.html')); }
    }
    const hit = await cache.match(req);             // everything else: cache first
    if (hit) return hit;
    try {
      const res = await fetch(req);
      if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone());
      return res;
    } catch (e) { return hit || Response.error(); }
  })());
});

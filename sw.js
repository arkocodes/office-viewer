/* service worker: offline cache + share-target receiver */
const CACHE = 'ov-core-v1';
const ASSETS = ['./', './index.html', './manifest.webmanifest',
  './icon-192.png', './icon-512.png', './icon-512-maskable.png'];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await c.addAll(ASSETS).catch(() => {});
    self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== CACHE && k !== 'ov-shared').map(k => caches.delete(k)));
    self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const req = e.request;
  const url = new URL(req.url);

  /* share target: a file POSTed from the Android share sheet */
  if (req.method === 'POST' && url.pathname.endsWith('/share')) {
    e.respondWith((async () => {
      try {
        const fd = await req.formData();
        const file = fd.get('file');
        if (file && typeof file.arrayBuffer === 'function') {
          const buf = await file.arrayBuffer();
          const cache = await caches.open('ov-shared');
          await cache.put('/__shared', new Response(buf, {
            headers: {
              'x-name': encodeURIComponent(file.name || 'shared'),
              'content-type': 'application/octet-stream'
            }
          }));
        }
      } catch (err) { /* fall through to the normal start page */ }
      return Response.redirect(new URL('./?shared=1', self.registration.scope).href, 303);
    })());
    return;
  }

  if (req.method !== 'GET' || url.origin !== self.location.origin) return;

  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(req, { ignoreSearch: true });
    if (hit) return hit;
    try {
      const res = await fetch(req);
      if (res && res.ok && res.type === 'basic') cache.put(req, res.clone());
      return res;
    } catch (err) {
      const shell = await cache.match('./index.html');
      if (shell) return shell;
      return new Response('Offline and not cached yet.', { status: 503, headers: { 'content-type': 'text/plain' } });
    }
  })());
});

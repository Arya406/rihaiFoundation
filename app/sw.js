// Only cache this app's public static shell. Never cache forms, tracking URLs or API results.
const CACHE = 'rihai-app-v57';
const SHELL = ['/app/', '/app/districts.js', '/app/police.js', '/app/idcard.js', '/app/assign.js', '/app/training.js', '/app/work.js', '/app/visits.js', '/app/access.js', '/app/access.css', '/app/camera.js', '/app/idcard/qrcode.js', '/app/manifest.json', '/app/icon-192.png', '/app/logo-app.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(keys =>
  Promise.all(keys.filter(k => /^rihai-app-v\d+$/.test(k) && k !== CACHE).map(k => caches.delete(k)))
).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const key = u.pathname === '/app' ? '/app/' : u.pathname;
  if (!SHELL.includes(key) || (u.search && key !== '/app/')) return;
  e.respondWith((async () => {
    try {
      const response = await fetch(e.request);
      if (response.ok || response.status < 500) return response;
      return (await (await caches.open(CACHE)).match(key)) || response;
    } catch (err) {
      const cached = await (await caches.open(CACHE)).match(key);
      if (cached) return cached;
      throw err;
    }
  })());
});

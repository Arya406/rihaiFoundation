// Rihai Foundation – notification test service worker (scope: /app-preview/). Test only; the real app's sw.js is untouched.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
function show(d) {
  const n = d.notification || {}, x = d.data || {};
  return self.registration.showNotification(n.title || x.title || 'Rihai Foundation • रिहाई फाउंडेशन', {
    body: n.body || x.body || '',
    icon: '/app/icon-192.png',
    badge: '/app/icon-192.png',
    tag: x.caseId || 'rihai',
    renotify: true,
    vibrate: [200, 100, 200],
    data: { url: x.url || '/app/' }
  });
}
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (err) { d = { notification: { body: e.data ? e.data.text() : '' } }; }
  e.waitUntil(show(d));
});
self.addEventListener('message', e => { if (e.data && e.data.type === 'demo') show(e.data.payload); });
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || '/app/';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => {
    for (const c of cs) { if (c.url.indexOf(url) >= 0 && 'focus' in c) return c.focus(); }
    return self.clients.openWindow(url);
  }));
});

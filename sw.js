/* Tech Doc service worker, retired.
   It no longer touches any page: pages always load straight from the internet.
   On phones that still have the old one, this version clears it out and removes itself. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  try { const keys = await caches.keys(); await Promise.all(keys.map(k => caches.delete(k))); } catch (_) {}
  await self.registration.unregister();
})()));

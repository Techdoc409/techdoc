/* Tech Doc service worker: pages always load fresh from the internet;
   if the phone is offline it shows a friendly message instead of a browser error. Nothing is cached. */
const OFFLINE = '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Tech Doc LLC</title>'
  + '<style>body{margin:0;min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;background:#080808;color:#fff;font:17px/1.5 system-ui,sans-serif;text-align:center;padding:24px}'
  + 'h1{font-size:24px;margin:0}h1 i{color:#e2343b;font-style:normal}button{min-height:48px;padding:0 22px;border:0;border-radius:14px;background:#c62127;color:#fff;font:600 16px system-ui;cursor:pointer}</style></head>'
  + '<body><h1>Tech Doc <i>LLC</i></h1><p>You are offline. Check your connection, then try again.</p><p>Questions? Call or text (701) 651-1858</p>'
  + '<button onclick="location.reload()">Try again</button></body></html>';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  // redirect: 'manual' hands any redirect back to Safari/Chrome to follow itself.
  // (Following it here makes Safari refuse the page: "Response served by service worker has redirections".)
  e.respondWith(fetch(e.request.url, { cache: 'no-store', credentials: 'same-origin', redirect: 'manual' }).catch(() => fetch(e.request)).catch(() => new Response(OFFLINE, { headers: { 'Content-Type': 'text/html; charset=utf-8' } })));
});

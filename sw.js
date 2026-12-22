// Lets the game open with no connection once it has been opened online.
const CACHE = 'cliff-goat-1';
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(['./', 'manifest.json', 'icon-180.png', 'icon-512.png'])).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('cliff-goat-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
// Network first, so a new version shows up straight away; the saved copy is the fallback.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy))); }
    return r;
  }).catch(() => caches.match(e.request).then(r => r || Response.error())));
});

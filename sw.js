// Opens instantly and survives dead zones: the app's own files are cached, live data never is.
const CACHE = 'codriver-1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n !== CACHE).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.search) return;
  const fresh = fetch(e.request).then((r) => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then((x) => x.put(e.request, c)); } return r; });
  // Hashed files never change, so the cached copy is right. The page itself is fetched first.
  e.respondWith(u.pathname.includes('/assets/') ? caches.match(e.request).then((c) => c ?? fresh) : fresh.catch(() => caches.match(e.request).then((c) => c ?? caches.match('./'))));
});

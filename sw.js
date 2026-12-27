// Opens instantly and survives dead zones: the app's own files are cached, live data never is. Map tiles are kept too, so the map stays in a dead zone.
const CACHE = 'codriver-1', MAP = 'codriver-map';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n !== CACHE && n !== MAP && !/^codriver-(art|wall)/.test(n)).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (u.host === 'tiles.openfreemap.org' && e.request.method === 'GET') { e.respondWith(mapPiece(e.request, u)); return; }
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.search) return;
  const fresh = fetch(e.request).then((r) => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then((x) => x.put(e.request, c)); } return r; });
  // Hashed files never change, so the cached copy is right. The page itself is fetched first.
  e.respondWith(u.pathname.includes('/assets/') ? caches.match(e.request).then((c) => c ?? fresh) : fresh.catch(() => caches.match(e.request).then((c) => c ?? caches.match('./'))));
});

/** The map is republished every week under a new address. The saved copy is used when it is this week's, or when there is no signal. */
async function mapPiece(request, u) {
  const c = await caches.open(MAP), key = u.origin + u.pathname.replace(/^\/planet\/[^/]+\//, '/planet/'), old = await c.match(key);
  if (old && u.pathname !== '/planet' && old.url === request.url) return old;
  try {
    const r = await fetch(request);
    if (r.ok) { void c.put(key, r.clone()).catch(() => {}); if (Math.random() < 0.004) void c.keys().then((k) => Promise.all(k.slice(0, Math.max(0, k.length - 5000)).map((x) => c.delete(x)))); }
    return r;
  } catch (err) { if (old) return old; throw err; }
}

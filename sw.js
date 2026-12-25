/* Network first, so updates show when online; cache is the offline fallback. */
const CACHE = 'farmconnect-v36';
const FILES = ["./", "index.html", "assets/js/i18n.js", "assets/js/charts.js", "manifest.webmanifest", "assets/css/styles.css", "assets/images/favicon.svg", "assets/images/logo.svg", "assets/js/account.js", "assets/js/app.js", "assets/js/bookings.js", "assets/js/dashboard.js", "assets/js/data.js", "assets/js/images.js", "assets/js/marketplace.js", "assets/js/pages.js", "assets/js/storage.js", "assets/js/ui.js", "assets/images/baler-a.svg", "assets/images/baler-b.svg", "assets/images/cultivator-a.svg", "assets/images/cultivator-b.svg", "assets/images/drone-a.svg", "assets/images/drone-b.svg", "assets/images/harvester-a.svg", "assets/images/harvester-b.svg", "assets/images/plough-a.svg", "assets/images/plough-b.svg", "assets/images/rotavator-a.svg", "assets/images/rotavator-b.svg", "assets/images/seed-drill-a.svg", "assets/images/seed-drill-b.svg", "assets/images/sprayer-a.svg", "assets/images/sprayer-b.svg", "assets/images/thresher-a.svg", "assets/images/thresher-b.svg", "assets/images/tiller-a.svg", "assets/images/tiller-b.svg", "assets/images/tractor-a.svg", "assets/images/tractor-b.svg", "assets/images/trailer-a.svg", "assets/images/trailer-b.svg", "assets/images/hero.svg"];
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith('farmconnect-') && n !== CACHE).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  const net = fetch(r).then((res) => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(r, copy)); } return res; });
  const cached = () => caches.match(r, { ignoreSearch: true });
  /* On a slow connection, show the saved copy after 3 seconds while the download carries on. */
  const slow = new Promise((res) => setTimeout(res, 3000)).then(cached).then((hit) => hit || net);
  e.waitUntil(net.catch(() => {}));
  e.respondWith(Promise.race([net, slow]).catch(() => cached().then((hit) => hit || Response.error())));
});

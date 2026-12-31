// Network first, so readers get updates when online; the saved copy is used offline.
const CACHE = 'northlight-v1';
const FILES = ['./', 'css/styles.css', 'js/app.js', 'js/data.js', 'js/art.js', 'js/local.js', 'js/i18n.js', 'js/today.js', 'manifest.webmanifest', 'favicon.svg', 'icons/icon-192.png', 'icons/icon-512.png'];

self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); });
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('northlight-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));

self.addEventListener('fetch', e => {
  const { request } = e, url = new URL(request.url);
  if (request.method !== 'GET') return;
  const font = /^fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (!font && url.origin !== location.origin) return;
  const fresh = () => fetch(request).then(res => {
    if (res.ok || res.type === 'opaque') { const copy = res.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(request, copy))); }
    return res;
  });
  const kept = () => caches.match(request, { ignoreSearch: !font });
  e.respondWith(font
    ? kept().then(hit => hit || fresh())
    : fresh().catch(async () => await kept() || (request.mode === 'navigate' && await caches.match('./')) || Response.error()));
});

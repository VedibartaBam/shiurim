/* ודיברת בם – service worker: דפי האתר מהרשת כשיש חיבור, ומהזיכרון כשאין */
const CACHE = 'vedibarta-v1';
const SHELL = ['./', './index.html', './acharei-mitato.html', './rav.jpg', './icons/icon-192.png', './manifest.webmanifest'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())) });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())) });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;   // שמע, דרייב ויוטיוב – תמיד ישירות מהרשת
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)) } return r })
    .catch(() => caches.match(e.request).then(r => r || caches.match('./'))));
});

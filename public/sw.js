// Latihan Inti Pria: bisa dipasang di layar utama dan tetap jalan tanpa internet.
// Halaman, tampilan & kode: ambil versi terbaru dulu, pakai simpanan kalau offline (tidak perlu menaikkan versi di sini).
// Ikon & font: simpanan dulu.
const CACHE = 'latihan-inti-v6';
const SHELL = ['/', '/style.css', '/js/app.js', '/js/data.js', '/js/figure.js', '/manifest.webmanifest', '/icon-192.png', '/icon-512.png', '/apple-touch-icon.png', '/favicon.png'];
const put = (key, res) => { const copy = res.clone(); return caches.open(CACHE).then(c => c.put(key, copy)); };

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url), own = url.origin === location.origin;
  if (req.method !== 'GET') return;
  if (own && !/\.png$/.test(url.pathname)) {
    const key = req.mode === 'navigate' ? '/' : req;
    e.respondWith(fetch(req).then(r => { if (r.ok) e.waitUntil(put(key, r)); return r; }).catch(() => caches.match(key)));
  } else if (own || /^fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => { if (r.ok || r.type === 'opaque') e.waitUntil(put(req, r)); return r; })));
  }
});

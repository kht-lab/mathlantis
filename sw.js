/* Mathlantis service worker: keeps the app files on the iPad so it opens fast.
 * Every release: change VERSION (and add any new file to FILES). Calls to the back end are never cached. */
const VERSION = 'mx-3.7.0';
/* Only the small core is kept at install; seas and pictures are kept the first time they are used (first visit = much less to download). */
const FILES = [
  './', 'index.html', 'manifest.webmanifest',
  'app/config.js', 'app/app.js', 'app/shell.html', 'app/pics/pics.js',
  'app/pics/icon/logo-s.webp', 'app/pics/background/bg-sea.jpg', 'app/pics/background/bg-city.jpg', 'app/pics/background/bg-map.jpg', 'app/pics/background/bg-arena.jpg', 'app/pics/background/bg-storm.jpg', 'app/pics/map/fi-boat.png', 'app/fonts/stix-r7.woff2', 'app/fonts/stix-i7.woff2', 'app/fonts/stix-r4.woff2', 'app/fonts/stix-i4.woff2', 'app/pics/finn/finn-wave.webp',
  'seas/harbour.html',
  'icons/icon-192.png', 'icons/apple-touch-icon.png'
];

self.addEventListener('install', e => {
  // cache: 'reload' = always the newest file from the internet (never an older copy the browser kept)
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))); 
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); });

self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;          // Google sign-in, fonts, the back end: straight to the internet
  const scope = new URL(self.registration.scope).pathname;
  if (req.mode === 'navigate' && (url.pathname === scope || url.pathname === scope + 'index.html')) {   // index.html?sea=… → the same index.html
    e.respondWith(caches.match('index.html').then(r => r || fetch(req)).catch(() => fetch(req)));
    return;
  }
  if (req.mode === 'navigate') return;                                         // other pages: not part of the app
  if (url.pathname.indexOf(scope + 'next/') === 0) return;                    // the test version is never kept
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(r => r || fetch(req).then(res => {
    if (res && res.ok && res.type === 'basic') { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)).catch(() => { }); }
    return res;
  })));
});

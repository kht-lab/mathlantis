/* Mathlantis service worker: keeps the app files on the iPad so it opens fast.
 * Every release: change VERSION (and add any new file to FILES). Calls to the back end are never cached. */
const VERSION = 'mx-2.8.0';
const FILES = [
  './', 'index.html', 'manifest.webmanifest',
  'app/config.js', 'app/app.js', 'app/shell.html',
  'app/pics/a-captain.png', 'app/pics/a-cook.png', 'app/pics/a-deckhand.png', 'app/pics/a-diver.png',
  'app/pics/a-helmsman.png', 'app/pics/a-lookout.png', 'app/pics/a-mapmaker.png', 'app/pics/a-navigator.png',
  'app/pics/a-sailor.png', 'app/pics/a-scholar.png', 'app/pics/a-shipwright.png', 'app/pics/a-storm.png',
  'app/pics/cmb-a.png', 'app/pics/cmb-b.png', 'app/pics/cmb-c.png', 'app/pics/cmb-d.png',
  'app/pics/cmb-e.png', 'app/pics/cmb-f.png', 'app/pics/cmb-g.png', 'app/pics/cmb-h.png',
  'app/pics/finn-h.png', 'app/pics/finn-o.png', 'app/pics/finn-s.png', 'app/pics/finn.png',
  'app/pics/fr-coral.png', 'app/pics/fr-gold.png', 'app/pics/fr-rope.png', 'app/pics/fr-shell.png',
  'app/pics/fr-silver.png', 'app/pics/fr-trident.png', 'app/pics/isl-long.png', 'app/pics/isl-round.png',
  'app/pics/isl-wide.png', 'app/pics/logo-s.png', 'app/pics/logo.png', 'app/pics/pics.js',
  'app/pics/sea.jpg', 'app/pics/word-bar.png', 'app/pics/word.png', 'app/pics/waves.png', 'app/pics/key-gold.png',
  'app/pics/finn-think.webp', 'app/pics/finn-cheer.webp', 'app/pics/finn-wave.webp', 'app/pics/finn-happy.webp', 'app/pics/finn-combo.webp', 'app/pics/finn-oops.webp', 'app/pics/boss-guardian.png', 'app/pics/boss-kraken.png', 'app/pics/kraken-t1.png', 'app/pics/kraken-t2.png', 'app/pics/kraken-t3.png', 'app/pics/kraken-t4.png', 'app/pics/kraken-t5.png', 'app/pics/kraken-t6.png', 'app/pics/kraken-t7.png', 'app/pics/kraken-t8.png', 'app/pics/word-scroll.webp', 'app/pics/wsc-new.webp', 'app/pics/wsc-fix.webp', 'app/pics/wsc-got.webp',
  'seas/harbour.html', 'seas/s3ch4.html', 'seas/s3ch6.html', 'seas/s4ch2.html', 'seas/s4ch3.html', 'seas/s4ch4.html',
  'seas/s4ch5.html', 'seas/s5ch2.html', 'seas/s5ch6.html',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'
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
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(r => r || fetch(req)));
});

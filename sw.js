/* Mathlantis service worker: keeps the app files on the iPad so it opens fast.
 * Every release: change VERSION (and add any new file to FILES). Calls to the back end are never cached. */
const VERSION = 'mx-2.0.1';
const FILES = [
  './', 'index.html', 'manifest.webmanifest',
  'app/config.js', 'app/app.js', 'app/shell.html',
  'app/pics/Assets.html', 'app/pics/Scenery.html', 'app/pics/Avatars.html', 'app/pics/Frames.html',
  'seas/harbour.html', 'seas/s3ch4.html', 'seas/s4ch2.html', 'seas/s4ch3.html', 'seas/s4ch4.html',
  'seas/s4ch5.html', 'seas/s5ch2.html', 'seas/s5ch6.html',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)));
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
  if (req.mode === 'navigate') return;                                         // other pages (e.g. login-test.html): not part of the app
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(r => r || fetch(req)));
});

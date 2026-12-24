/* Mathlantis moved to https://play.mathlantis.workers.dev/ . This only clears the old kept copy on each iPad. */
const VERSION = 'moved-closed';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => /^mx-/.test(x)).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); });

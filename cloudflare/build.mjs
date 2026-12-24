/* Puts the site together: dist/ (app files, back end = /api) and src/logic.js (backend/Code.gs as a module). */
import fs from 'node:fs';
import path from 'node:path';
const here = import.meta.dirname, root = path.join(here, '..'), dist = path.join(here, 'dist');
const code = fs.readFileSync(path.join(root, 'backend/Code.gs'), 'utf8');
fs.writeFileSync(path.join(here, 'src/logic.js'), `/* MADE BY build.mjs from backend/Code.gs. Do not edit here. */
import { SpreadsheetApp, PropertiesService, CacheService, LockService, Session, ScriptApp, Utilities, UrlFetchApp, Logger, HtmlService, ContentService } from './gas.js';
${code}
export function reset_() { PASS_EMAIL_ = ''; OPEN_MAP_ = null; STORM_SET_ = null; STORM_SRC_ = null; }
export { api, login_, passEmail_, makePass_, isTeacherEmail_, levelOf_, levels_, seaOpen_, hkDay_, SEAS };
`);
fs.rmSync(dist, { recursive: true, force: true }); fs.mkdirSync(dist);
for (const f of ['app', 'seas', 'icons', 'index.html', 'manifest.webmanifest', 'sw.js']) fs.cpSync(path.join(root, f), path.join(dist, f), { recursive: true });
const cfg = path.join(dist, 'app/config.js'), a = fs.readFileSync(cfg, 'utf8'), b = a.replace(/API_URL: '[^']*'/, "API_URL: '/api'");
if (a === b) throw new Error('API_URL not found in app/config.js');
fs.writeFileSync(cfg, b);
/* Cloudflare sends index.html on to "/", and Safari refuses a kept page that was sent on. So here the app is kept as "./". */
const swf = path.join(dist, 'sw.js'); let sw = fs.readFileSync(swf, 'utf8');
for (const [from, to] of [
  ["'./', 'index.html',", "'./',"],
  ["caches.match('index.html').then(r => r || fetch(req))", "caches.open(VERSION).then(c => c.match('./')).then(r => r && !r.redirected ? r : fetch(req))"],
  [/const VERSION = '([^']+)'/, "const VERSION = '$1-cf2'"],
  ["self.addEventListener('install', e => {", "self.addEventListener('install', e => {\n  e.waitUntil(caches.match('index.html').then(r => { if (r && r.redirected) return self.skipWaiting(); }));   // an iPad stuck on the first test version: take over at once"]
]) { const next = sw.replace(from, to); if (next === sw) throw new Error('sw.js changed: ' + from); sw = next; }
fs.writeFileSync(swf, sw);
fs.cpSync(path.join(here, 'static'), dist, { recursive: true });
console.log('built');

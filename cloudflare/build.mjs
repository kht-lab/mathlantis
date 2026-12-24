/* Puts the site together: dist/ (app files, back end = /api) and src/logic.js (backend/Code.gs as a module). */
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
const here = import.meta.dirname, root = path.join(here, '..'), dist = path.join(here, 'dist');
let code = fs.readFileSync(path.join(root, 'backend/Code.gs'), 'utf8');
/* Kraken numbers: D1 adds up the rounds first (db.js loadStormLog). Such a line has [tries, right, questions, rushed] in its last cell. */
for (const [from, to] of [
  ["if (!stormHonest_(f, q, Number(r[14]) || 0)) { junk++; return; }", "const g = Array.isArray(r[18]) ? r[18] : null; if (g) junk += g[3];\n    if (g ? !g[0] : !stormHonest_(f, q, Number(r[14]) || 0)) { if (!g) junk++; return; }"],
  ["x.tries++; x.f += f; x.q += q;", "x.tries += g ? g[0] : 1; x.f += g ? g[1] : f; x.q += g ? g[2] : q;"]
]) { if (code.split(from).length !== 2) throw new Error('Code.gs changed: ' + from); code = code.replace(from, () => to); }
fs.writeFileSync(path.join(here, 'src/logic.js'), `/* MADE BY build.mjs from backend/Code.gs. Do not edit here. */
import { SpreadsheetApp, PropertiesService, CacheService, LockService, Session, ScriptApp, Utilities, UrlFetchApp, Logger, HtmlService, ContentService } from './gas.js';
${code}
export function reset_() { PASS_EMAIL_ = ''; OPEN_MAP_ = null; STORM_SET_ = null; STORM_SRC_ = null; }
/** The Teacher page on the teacher's own iPad: nobody else's data is in that browser, so no pass is needed here. */
export function analyticsFor_(email, level) { PASS_EMAIL_ = email; try { return getAnalytics(level === undefined ? '*' : level); } finally { PASS_EMAIL_ = ''; } }
export { STORM, api, login_, passEmail_, makePass_, isTeacherEmail_, levelOf_, levels_, seaOpen_, hkDay_, SEAS };
`);
fs.rmSync(dist, { recursive: true, force: true }); fs.mkdirSync(dist);
for (const f of ['app', 'seas', 'icons', 'index.html', 'manifest.webmanifest', 'sw.js']) fs.cpSync(path.join(root, f), path.join(dist, f), { recursive: true });
/* app/shell/ (one small file per page) → app/shell.html. page.html is the list: each "@include file   what it is" line is replaced by that file, in that order. */
const sdir = path.join(root, 'app/shell'), used = new Set();
const shell = fs.readFileSync(path.join(sdir, 'page.html'), 'utf8').replace(/^@include (\S+).*$/gm, (m, f) => {
  if (used.has(f)) throw new Error('page.html: ' + f + ' is there twice'); used.add(f);
  return fs.readFileSync(path.join(sdir, f), 'utf8').replace(/\n$/, '');
});
for (const f of fs.readdirSync(sdir, { recursive: true }).map(f => f.replaceAll('\\', '/'))) if (/\.(js|css)$/.test(f) && !used.has(f)) throw new Error('app/shell/' + f + ' is not in page.html');
fs.rmSync(path.join(dist, 'app/shell'), { recursive: true });
fs.writeFileSync(path.join(dist, 'app/shell.html'), shell);
/* Every picture that is named must be there. Old addresses (all pictures in one folder, before 24 Dec 2026) still work for iPads with an older copy. */
const shown = new Set(), pics = fs.readdirSync(path.join(dist, 'app/pics'), { recursive: true }).map(f => f.replaceAll('\\', '/')).filter(f => /^[\w-]+\/.+\./.test(f));
for (const f of ['index.html', 'sw.js', ...fs.readdirSync(path.join(dist, 'app')).filter(f => /\.(html|js)$/.test(f)).map(f => 'app/' + f), 'app/pics/pics.js', ...fs.readdirSync(path.join(root, 'seas')).map(f => 'seas/' + f)])
  for (const [m] of fs.readFileSync(path.join(dist, f), 'utf8').matchAll(/app\/pics\/[\w\/-]+\.(webp|png|jpg)/g)) { shown.add(m.slice(9)); if (!fs.existsSync(path.join(root, m))) throw new Error(f + ': no picture ' + m); }
for (const f of ['app/shell.html', 'app/app.js', 'seas/core.html'])                                  // names put together in the code: 'app/pics/icon/ic-' + name
  for (const [, m] of fs.readFileSync(path.join(dist, f), 'utf8').matchAll(/app\/pics\/([\w\/-]+)' \+/g)) { const hit = pics.filter(x => x.startsWith(m)); if (!hit.length) throw new Error(f + ': no pictures ' + m); hit.forEach(x => shown.add(x)); }
for (const f of pics) if (!shown.has(f)) console.warn('not used: app/pics/' + f);
fs.writeFileSync(path.join(dist, '_redirects'), pics.map(f => `/app/pics/${f.split('/').pop()} /app/pics/${f} 301`).join('\n') + '\n');
const cfg = path.join(dist, 'app/config.js'), a = fs.readFileSync(cfg, 'utf8'), b = a.replace(/API_URL: '[^']*'/, "API_URL: '/api'");
if (a === b) throw new Error('API_URL not found in app/config.js');
fs.writeFileSync(cfg, b);
/* Teacher page: the numbers are worked out on the teacher's own iPad (client/teacher.js), with the same Code.gs. */
fs.mkdirSync(path.join(dist, 'cf'));
for (const [from, to] of [['client/teacher.js', 'teacher.js'], ['src/logic.js', 'logic.js'], ['src/gas.js', 'gas.js']]) fs.copyFileSync(path.join(here, from), path.join(dist, 'cf', to));
const apf = path.join(dist, 'app/app.js'); let ap = fs.readFileSync(apf, 'utf8');
for (const [from, to] of [
  ["  function api(fn, args) {\n", "  function api(fn, args) {\n    if (fn === 'getAnalytics') return import(base + 'cf/teacher.js').then(m => m.analytics((f, a) => api(f, a), (getPass() || {}).email || '', args && args[0]));\n"],
  ["  function signOut() {\n", "  function signOut() {\n    try { indexedDB.deleteDatabase('mathlantis-teacher'); } catch (e) { }\n"]
]) { const next = ap.replace(from, to); if (next === ap) throw new Error('app.js changed: ' + from); ap = next; }
fs.writeFileSync(apf, ap);
/* Cloudflare sends index.html on to "/", and Safari refuses a kept page that was sent on. So here the app is kept as "./". */
const swf = path.join(dist, 'sw.js'); let sw = fs.readFileSync(swf, 'utf8');
for (const [from, to] of [
  ["'./', 'index.html',", "'./',"],
  ["caches.match('index.html').then(r => r || fetch(req))", "caches.open(VERSION).then(c => c.match('./')).then(r => r && !r.redirected ? r : fetch(req))"],
  [/const VERSION = '([^']+)'/, "const VERSION = '$1-@HASH@'"],
  ["self.addEventListener('install', e => {", "self.addEventListener('install', e => {\n  e.waitUntil(caches.match('index.html').then(r => { if (r && r.redirected) return self.skipWaiting(); }));   // an iPad stuck on the first test version: take over at once"]
]) { const next = sw.replace(from, to); if (next === sw) throw new Error('sw.js changed: ' + from); sw = next; }
if (!process.argv.includes('--live')) fs.cpSync(path.join(here, 'static'), dist, { recursive: true });   // the invented accounts: test site only
const hash = createHash('sha256').update(sw);                     // any changed file = a new version on every iPad
for (const f of fs.readdirSync(dist, { recursive: true }).sort()) { const x = path.join(dist, f); if (f !== 'sw.js' && fs.statSync(x).isFile()) hash.update(f).update(fs.readFileSync(x)); }
fs.writeFileSync(swf, sw.replace('@HASH@', hash.digest('hex').slice(0, 8)));
console.log('built');

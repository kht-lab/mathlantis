/* Plays the same made-up game on the ORIGINAL Code.gs (with a tiny pretend Google Sheet) and on the Cloudflare version,
 * and compares every answer and, at the end, every table. All names are invented. */
import fs from 'node:fs'; import vm from 'node:vm'; import crypto from 'node:crypto'; import path from 'node:path';
import { execFileSync } from 'node:child_process'; import { Miniflare, convertV4MiniflareOptions } from 'miniflare';
import { COLS, kept } from '../src/gas.js';
import { analytics } from '../client/teacher.js';
const here = import.meta.dirname, root = path.join(here, '..');
let seed = Number(process.argv[2]) || 7; const rnd = () => (seed = (seed * 48271) % 2147483647) / 2147483647, ri = n => Math.floor(rnd() * n), pick = a => a[ri(a.length)];
const T = 'demo.teacher@test.invalid', SECRET = 'test-secret';

/* ---- the original, on a plain pretend sheet ---- */
const tabs = {}, props = { MX_SECRET: SECRET }, cache = {};
const strip = x => typeof x === 'string' && x[0] === "'" ? x.slice(1) : x == null ? '' : x;
const mk = n => { const d = tabs[n] = [COLS[n].slice()], w = COLS[n].length;
  return { getLastRow: () => d.length, getLastColumn: () => w, getDataRange: () => ({ getValues: () => d.map(r => r.slice()) }),
    appendRow: v => { const r = Array(w).fill(''); v.forEach((x, k) => r[k] = strip(x)); d.push(r); },
    getRange: (r, c, nr = 1, nc = 1) => { const set = v => v.forEach((l, i) => { d[r - 1 + i] ||= Array(w).fill(''); l.forEach((x, k) => d[r - 1 + i][c - 1 + k] = strip(x)); });
      return { getValues: () => d.slice(r - 1, r - 1 + nr).map(l => l.slice(c - 1, c - 1 + nc)), setValues: set, setValue: v => set([[v]]) }; } }; };
const sheets = Object.fromEntries(Object.keys(COLS).map(n => [n, mk(n)]));
const cc = { get: k => k.startsWith('sheets_ok') ? '1' : cache[k] ?? null, put: (k, v) => { cache[k] = v; }, remove: k => { delete cache[k]; }, removeAll: a => a.forEach(k => delete cache[k]) };
const ctx = vm.createContext({ console, Date, SpreadsheetApp: { getActive: () => ({ getSheetByName: n => sheets[n], getUrl: () => '' }) }, CacheService: { getScriptCache: () => cc },
  PropertiesService: { getScriptProperties: () => ({ getProperty: k => props[k] ?? null, setProperty: (k, v) => { props[k] = v; } }) }, LockService: { getScriptLock: () => ({ waitLock() { }, releaseLock() { } }) },
  Session: { getActiveUser: () => ({ getEmail: () => '' }), getEffectiveUser: () => ({ getEmail: () => T }) }, ScriptApp: { getService: () => ({ getUrl: () => 'http://x' }) },
  Utilities: { computeHmacSha256Signature: (t, k) => crypto.createHmac('sha256', k).update(t).digest(), base64EncodeWebSafe: b => Buffer.from(b).toString('base64url') },
  ContentService: { MimeType: {}, createTextOutput: t => ({ setMimeType: () => t }) } });
vm.runInContext(fs.readFileSync(path.join(root, '../backend/Code.gs'), 'utf8') + ';this.X={doPost,makePass_,SEAS,SHOP,CLASSES,WORD_CH,reset(){OPEN_MAP_=null}}', ctx);
const X = ctx.X, old = b => { X.reset(); return JSON.parse(X.doPost({ postData: { contents: JSON.stringify(b) } })); };

/* ---- the Cloudflare version, on a local D1 ---- */
const out = path.join(root, '.wrangler/test-out');
execFileSync('npx', ['wrangler', 'deploy', '--dry-run', '--outdir', out], { cwd: root, stdio: 'ignore' });
const mf = new Miniflare(convertV4MiniflareOptions({ modules: true, scriptPath: path.join(out, 'worker.js'), compatibilityDate: '2026-12-01', compatibilityFlags: ['nodejs_compat'], d1Databases: ['DB'], bindings: { DEMO: '1' } }));
const DB = await mf.getD1Database('DB');
for (const s of fs.readFileSync(path.join(root, 'schema.sql'), 'utf8').replace(/--.*$/gm, '').split(';').map(x => x.trim().replace(/\s+/g, ' ')).filter(Boolean)) await DB.prepare(s).run();
for (const [k, v] of [['MX_SECRET', SECRET], ['OWNER', T], ['DEMO_KEY', 'k']]) await DB.prepare('INSERT INTO Props VALUES (?,?)').bind(k, v).run();
const cf = async b => (await mf.dispatchFetch('http://x/api', { method: 'POST', body: JSON.stringify(b) })).json();
const put = async (t, rows) => { rows.forEach(r => tabs[t].push(r.slice()));
  for (let i = 0; i < rows.length; i += 500) await DB.prepare(`INSERT INTO ${t} (${COLS[t].filter(c => kept(t, c)).join(',')}) SELECT ${COLS[t].flatMap((c, k) => kept(t, c) ? [`value ->> ${k}`] : []).join(',')} FROM json_each(?) ORDER BY key`).bind(JSON.stringify(rows.slice(i, i + 500).map(r => r.map(x => x instanceof Date ? x.getTime() : x)))).run(); };

/* ---- compare: times may differ by a moment ---- */
const norm = x => typeof x === 'number' && x > 1.5e12 ? 'T' : Array.isArray(x) ? x.map(norm) : x instanceof Date ? 'T' : x && typeof x === 'object' ? Object.fromEntries(Object.keys(x).sort().map(k => [k, norm(x[k])])) : x;
let n = 0, bad = 0; const seen = {}, okd = {};
async function both(who, fn, args) {
  const b = { fn, args, pass: X.makePass_(who, 5) }, a = old(b), c = await cf(b), p = JSON.stringify(norm(a)), q = JSON.stringify(norm(c));
  n++; seen[fn] = (seen[fn] || 0) + 1; if (a.ok) okd[fn] = (okd[fn] || 0) + 1;
  if (p !== q) { bad++; if (bad < 6) { let i = 0; while (p[i] === q[i]) i++; console.log('DIFF', fn, who, JSON.stringify(args).slice(0, 200), '\n old …' + p.slice(Math.max(0, i - 80), i + 160), '\n new …' + q.slice(Math.max(0, i - 80), i + 160)); } }
  return a;
}
/* the Teacher page's own sums (client/teacher.js) against the original getAnalytics */
let tn = 0, sent = [];
async function teacherSame() {
  Object.keys(cache).forEach(k => { if (k.startsWith('storm2_')) delete cache[k]; });
  const a = old({ fn: 'getAnalytics', args: ['*'], pass: X.makePass_(T, 5) }).data;
  const c = await analytics(async (fn, args) => { const r = await cf({ fn, args, pass: X.makePass_(T, 5) }); if (!r.ok) throw new Error(r.message); sent.push(JSON.stringify(r).length); return r.data; }, T, '*');
  Object.keys(cache).forEach(k => { if (k.startsWith('storm2_')) delete cache[k]; }); await DB.prepare("DELETE FROM Cache WHERE k LIKE 'storm2_%'").run();
  const p = JSON.stringify(norm(a)), q = JSON.stringify(norm(c)); tn++;
  if (p !== q) { bad++; let i = 0; while (p[i] === q[i]) i++; console.log('TEACHER DIFF\n old …' + p.slice(Math.max(0, i - 100), i + 150), '\n new …' + q.slice(Math.max(0, i - 100), i + 150)); }
}
const kids = [], seas = Object.keys(X.SEAS);
for (let i = 0; i < 40; i++) kids.push({ e: `kid${i}@test.invalid`, cls: X.CLASSES[i % 5], no: i % 40 + 1, name: '測試' + String.fromCharCode(0x4e00 + i) });
for (const k of kids) { await both(k.e, 'getMe', ['']); await both(k.e, 'register', [{ cls: k.cls, no: k.no, name: k.name }]); }
/* rounds from earlier days */
const DAY = 864e5, hist = [];
for (let i = 0; i < 2500; i++) { const k = pick(kids), sea = pick(seas.filter(s => X.SEAS[s].level === 'S' + k.cls[0])), isl = ri(X.SEAS[sea].islands.length), q = 8 + ri(5), f = ri(q + 1);
  hist.push([new Date(Date.now() - DAY * (2 + rnd() * 30)), k.e, k.cls, k.no, k.name, sea, isl + 1, X.SEAS[sea].islands[isl], ri(4), f, q, Math.round(f / q * 100), 20, 3, 20 + ri(150), 'old' + i, '', 30, rnd() < .4 ? JSON.stringify([['Q' + ri(4), 'w' + ri(3), 'r']]) : '']); }
hist.sort((a, b) => a[0] - b[0]); await put('Log', hist);
const st = {}; let id = 0;
const state = (k, sea) => st[k.e + sea] ||= { unlocked: [], seen: [], stars: X.SEAS[sea].islands.map(() => Number(k.no) % 2 ? 1 : 0), q: X.SEAS[sea].islands.map(() => 0), first: X.SEAS[sea].islands.map(() => 0), rounds: X.SEAS[sea].islands.map(() => 0), coins: 999999, bestCombo: 0, acc: 0, since: 1.7e12 };
for (const x of seas) await both(T, 'setStorm', [x, X.SEAS[x].level, { mode: 'on' }]);
const STEPS = Number(process.argv[3]) || 1500;
for (let i = 0; i < STEPS; i++) {
  if (i % 100 === 0) await teacherSame();
  const k = pick(kids), sea = rnd() < .93 ? pick(seas.filter(s => X.SEAS[s].level === 'S' + k.cls[0])) : pick(seas), r = rnd(), nI = X.SEAS[sea].islands.length;
  if (r < .42) { const s = state(k, sea), isl = ri(nI), q = 8 + ri(5), f = Math.max(0, q - ri(6)), stars = ri(4); s.unlocked[isl] = true; s.stars[isl] = Math.max(s.stars[isl], stars); s.q[isl] += q; s.first[isl] += f; s.rounds[isl]++; s.acc += 60000;
    const rd = { id: rnd() < .08 && k.last ? k.last : (k.last = 'r' + (++id)), island: isl, stars, first: f, n: q, best: ri(9), sec: ri(200), skills: { 'a.b': [q, f], '=bad key': [1, 1] }, wrongs: [['x  y', '=1+1', 'z']] };
    await both(k.e, 'saveProgress', [sea, s, rnd() < .05 ? null : rd]); }
  else if (r < .52) await both(k.e, 'getMe', [pick([sea, ''])]);
  else if (r < .60) await both(k.e, 'buyItem', [rnd() < .05 ? 'nope' : pick(X.SHOP).id]);
  else if (r < .64) await both(k.e, 'useItem', [pick(X.SHOP).id]);
  else if (r < .70) await both(k.e, 'getLeaderboard', [pick(['ALL', sea])]);
  else if (r < .77) { const d = await both(k.e, 'getDaily', []); if (d.ok && d.data.sea) await both(k.e, 'saveDaily', [{ day: d.data.day, sea: d.data.sea, items: d.data.items, first: ri(9), n: 8, sec: 50, id: rnd() < .2 ? 'd' + k.e : 'd' + i, wrongs: [] }]); }
  else if (r < .84) { const g = await both(k.e, 'getStorm', [sea]); if (g.ok) await both(k.e, 'saveStorm', [{ sea, concepts: g.data.concepts, first: 4 + ri(7), n: 10, sec: 99, hearts: ri(6), id: 's' + i, by: g.data.concepts.map(c => [c, ri(3), 2]), wrongs: [['p', 'a', 'b']] }]); }
  else if (r < .92) { const w = pick(Object.keys(X.WORD_CH)); await both(k.e, 'getWords', []); await both(k.e, 'saveWords', [{ sea: w, id: 'w' + i, sec: 9, items: Array.from({ length: 6 }, () => [pick(['slope', 'mean', '=x']), pick(['match', 'spell', 'zz']), ri(2), pick(['', '+1', 'mode'])]) }]); }
  else if (r < .94) await both(T, 'grantIslands', [sea, kids.filter(() => rnd() < .4).map(x => x.e), 1 + ri(nI)]);
  else if (r < .95) await both(T, 'setOpenSea', [sea, pick(['S3', 'S4', 'S5', 'S9']), rnd() < .6]);
  else if (r < .96) await both(T, 'setStorm', [sea, X.SEAS[sea].level, { mode: pick(['on', 'on', 'on', 'on', 'auto', 'off']) }]);
  else if (r < .965) await both(T, 'setWordOpen', [pick(Object.keys(X.WORD_CH)), pick(['S3', 'S4', 'S5']), rnd() < .7]);
  else if (r < .97) await both(T, 'setWordSpell', ['S4-CH2', ['Slope', ' x ']]);
  else if (r < .975) await both(T, 'getOpenSeas', []);
  else if (r < .98) await both(T, pick(['buyItem', 'getMe', 'getStorm']), [pick([sea, 'a-cook'])]);
  else if (r < .985) await both(T, 'getLeaderboard', [pick(['ALL', sea]), pick(['S3', 'S4', 'S5', ''])]);
  else if (r < .99) await both(k.e, pick(['getAnalytics', 'setStorm', 'grantIslands', 'getTeacherData', 'nope']), ['*', [k.e], 3]);   // students must be refused
  else if (r < .995) await both(T, 'getTeacherData', [sea]); else await both(T, 'getAnalytics', ['*']);
}
await teacherSame(); console.log('teacher page:', tn, 'times checked, first', Math.round(sent[0] / 1024) + ' KB, then', Math.round(sent.slice(1).reduce((a, b) => a + b, 0) / (sent.length - 1) / 1024) + ' KB each');
const no = await cf({ fn: 'teacherRows', args: [{}], pass: X.makePass_(kids[0].e, 5) }); if (no.ok) { bad++; console.log('a student got the teacher rows!'); }
await both(T, 'getAnalytics', ['*']);
for (const t of Object.keys(COLS)) {
  const { results } = await DB.prepare(`SELECT ${COLS[t].filter(c => kept(t, c)).join(',')} FROM ${t} ORDER BY id`).all(), b = results.map(r => norm(COLS[t].filter(c => kept(t, c)).map(c => r[c]))),
    a = tabs[t].slice(1).filter(r => t !== 'Students' || r[0] !== T || b.some(x => x[0] === T)).map(r => norm(r.filter((_, k) => kept(t, COLS[t][k]))));   // the old one leaves an empty teacher row when a purchase fails
  let d = Math.abs(a.length - b.length); a.forEach((x, i) => { const f = y => JSON.stringify(y ?? null).replace(/\\"since\\":\d+/, ''); if (f(x) !== f(b[i])) { if (!d++) console.log('TABLE', t, i, f(x), f(b[i])); } });
  bad += d; console.log(t, a.length, 'rows', d ? d + ' DIFFERENT' : 'same');
}
/* many saves at the same moment: nothing may get lost, nothing may count twice */
const kid = kids[0], xp = async e => (await DB.prepare('SELECT xp FROM Students WHERE email = ?').bind(e).first('xp')) || 0, x0 = await xp(kid.e), sea = 'S3-CH4', s = state(kid, sea);
const go = id => cf({ fn: 'saveProgress', args: [sea, s, { id, island: 0, stars: 0, first: 5, n: 10 }], pass: X.makePass_(kid.e, 5) });
const rs = await Promise.all([...Array.from({ length: 6 }, (_, i) => go('p' + i)), go('p0'), go('p1')]);
const good = rs.filter(r => r.ok && r.data.logged), gain = good.reduce((a, r) => a + r.data.award.xp, 0), got = await xp(kid.e) - x0;
console.log('8 at once:', good.length, 'counted,', rs.filter(r => !r.ok).map(r => r.error).join() || 'no errors', '| XP', got, '=', gain); if (got !== gain) bad++;
const e = await cf({ fn: 'getMe', args: [''], pass: 'a@b.c|9999999999999|x' }); if (e.error !== 'expired') { bad++; console.log('fake pass got in!'); }
const l = await cf({ fn: 'login', token: 'a.b.c' }); if (l.ok) { bad++; console.log('fake login got in!'); }
console.log(n, 'calls,', bad, 'differences'); console.log('worked / asked:', Object.keys(seen).map(f => f + ' ' + (okd[f] || 0) + '/' + seen[f]).join(', '));
/* speed of the heavy teacher call */
for (const f of ['getAnalytics', 'getLeaderboard']) { const t = performance.now(); for (let i = 0; i < 5; i++) await cf({ fn: f, args: ['*'], pass: X.makePass_(T, 5) }); console.log(f, Math.round((performance.now() - t) / 5) + ' ms'); }
await mf.dispose(); process.exit(bad ? 1 : 0);

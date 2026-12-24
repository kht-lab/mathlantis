/* Rehearsal of the move: a pretend Google Sheet with odd lines (doubles, blanks, capitals, dates) → move.gs → a shut, empty site. */
import fs from 'node:fs'; import vm from 'node:vm'; import path from 'node:path'; import { execFileSync } from 'node:child_process'; import { Miniflare, convertV4MiniflareOptions } from 'miniflare';
import { COLS } from '../src/gas.js';
const root = path.join(import.meta.dirname, '..'), out = path.join(root, '.wrangler/test-out');
execFileSync('npx', ['wrangler', 'deploy', '--dry-run', '--outdir', out], { cwd: root, stdio: 'ignore' });
const mf = new Miniflare(convertV4MiniflareOptions({ modules: true, scriptPath: path.join(out, 'worker.js'), compatibilityDate: '2026-12-01', compatibilityFlags: ['nodejs_compat'], d1Databases: ['DB'], bindings: {} }));
const DB = await mf.getD1Database('DB'), T = 'Boss@Test.invalid';
await DB.prepare('CREATE TABLE Props (k TEXT PRIMARY KEY, v TEXT) WITHOUT ROWID').run();
await DB.prepare("INSERT INTO Props VALUES ('IMPORT_KEY','k1'),('IMPORT_ROOM','90000'),('MX_SECRET','s')").run();
const now = Date.now(), tabs = Object.fromEntries(Object.keys(COLS).map(n => [n, []])), st = c => JSON.stringify({ v: 1, unlocked: [true, true], stars: [3, 1], q: [9, 8], first: [7, 7], rounds: [1, 1], coins: c });
for (let i = 0; i < 95; i++) { const e = `kid${i}@test.invalid`;
  tabs.Students.push([i % 9 ? e : e.toUpperCase() + ' ', ['3C', '4E', '5D'][i % 3], i % 40 + 1, `${['3C', '4E', '5D'][i % 3]} 0${i % 9} CHAN 測試${i} 26-27`, new Date(now), new Date(now), i * 3, i % 5 ? '' : 'a-lookout', '{}', i * 10]);
  ['S3-CH4', 'S4-CH2', 'S5-CH2'].forEach((s, k) => k === i % 3 && tabs.Progress.push([e, s, 4, 100 + i, 17, 14, 82, 2, 3, 2, 5, new Date(now), st(100 + i), new Date(now - 5), now - 9])); }
tabs.Students.push(['kid3@test.invalid', '3C', 9, 'double', '', '', 999, '', '', 999], ['', '', '', '', '', '', '', '', '', '']);
tabs.Progress.push(['KID3@test.invalid', 'S3-CH4', 99, 9999, 1, 1, 1, 1, 1, 1, 1, '', '{}', '', '']);
for (let i = 0; i < 4200; i++) tabs.Log.push([new Date(now - i * 1e5), `kid${i % 95}@test.invalid`, '3C', 1, '測試', 'S3-CH4', i % 9 + 1, 'x', 2, 5, 8, 63, 20, 1, 60, i % 7 ? 'r' + i : 123456 + i, '', 25, '[["a","=1+1","c"]]'].slice(0, i < 2000 ? 19 : 19));
tabs.Daily.push([new Date(now), '2026-12-23', 'kid1@test.invalid', '4E', 1, 'x', 'S4-CH2', 13, 5, 8, 63, 60, 50, 30, 'd1', '']);
tabs.Storm.push([new Date(now), 'kid1@test.invalid', '4E', 1, 'x', 'S4-CH2', 'S4', 123, 5, 8, 63, 60, 60, 40, 's1', '', '1:2/2', 4]);
for (let i = 0; i < 1300; i++) tabs.Words.push([new Date(now), `kid${i % 95}@test.invalid`, '4E', 1, 'x', 'S4-CH2', 'slope', 'match', i % 2, '', 'w' + (i >> 3)]);
const calls = [], log = []; let i = 0;
const ctx = vm.createContext({ Date, Logger: { log: x => log.push(x) }, Session: { getEffectiveUser: () => ({ getEmail: () => T }) }, PropertiesService: { getScriptProperties: () => ({ getProperty: k => k === 'OPEN_SEAS' ? '{"S4-CH2":["S5"]}' : null }) },
  SpreadsheetApp: { getActive: () => ({ getSheetByName: n => ({ getLastRow: () => tabs[n].length + 1, getLastColumn: () => COLS[n].length, getRange: (r, c, nr, nc) => ({ getValues: () => tabs[n].slice(r - 2, r - 2 + nr).map(x => x.slice(0, nc)) }) }) }) },
  UrlFetchApp: { fetch: (u, o) => { calls.push([u, o]); const x = answers[i++]; if (!x) throw new Error('NEXT'); return { getResponseCode: () => 200, getContentText: () => x }; } } });
const src = fs.readFileSync(path.join(root, '../backend/Code.gs'), 'utf8') + '\n' + fs.readFileSync(path.join(root, 'move.gs'), 'utf8').replace('PASTE_KEY_HERE', 'k1');
vm.runInContext(src + ';this.go=moveToCloudflare', ctx);
const answers = [];                                               // UrlFetchApp waits, fetch does not: replay the script, one more answer each time
for (;;) { i = 0; calls.length = 0; log.length = 0; try { ctx.go(); break; } catch (e) { if (e.message !== 'NEXT') { console.log(e.message); process.exit(1); } const [u, o] = calls.at(-1); answers.push(await (await mf.dispatchFetch('http://x/import', { method: 'POST', headers: o.headers, body: o.payload })).text()); } }
console.log(log.join('\n'), '\ncalls', calls.length);
const api = async (b) => (await mf.dispatchFetch('http://x/api', { method: 'POST', body: JSON.stringify(b) })).json();
const { createHmac } = await import('node:crypto'), pass = e => { const b = e + '|' + (now + 1e8); return b + '|' + createHmac('sha256', 's').update(b).digest('base64url'); };
const kid = await api({ fn: 'getMe', args: [''], pass: pass('kid4@test.invalid') }), boss = await api({ fn: 'getMe', args: [''], pass: pass('boss@test.invalid') });
console.log('shut: student', kid.ok, kid.message, '| teacher', boss.ok && boss.data.teacher);
const wrong = await (await mf.dispatchFetch('http://x/import', { method: 'POST', headers: { 'x-key': 'no', 'x-step': 'begin' }, body: '{}' })).json();
await DB.prepare("INSERT INTO Props VALUES ('OPEN','1')").run();
const k2 = await api({ fn: 'getMe', args: ['S4-CH2'], pass: pass('kid4@test.invalid') }), k9 = await api({ fn: 'getMe', args: [''], pass: pass('kid9@test.invalid') });
const late = await (await mf.dispatchFetch('http://x/import', { method: 'POST', headers: { 'x-key': 'k1', 'x-step': 'begin' }, body: '{}' })).json(), demo = await api({ fn: 'demoLogin', who: 's3', key: 'k' });
console.log('open: kid4', k2.data.profile, 'stars', k2.data.state.stars, 'xp', k2.data.level.xp, 'coins', k2.data.seas.find(s => s.id === 'S4-CH2').coins, '| capitals kid9:', k9.data.profile && k9.data.profile.name);
console.log('refused: wrong key', !wrong.ok, 'after opening', !late.ok, 'demo', !demo.ok, 'demo page', (await mf.dispatchFetch('http://x/api')).status);
await mf.dispose();

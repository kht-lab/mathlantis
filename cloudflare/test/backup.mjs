/* The weekly backup: copy → break the data → put it back → everything must be the same. All data is invented. */
import fs from 'node:fs'; import path from 'node:path'; import { Miniflare, convertV4MiniflareOptions } from 'miniflare';
import { COLS } from '../src/gas.js'; import { backup } from '../src/backup.js';
const root = path.join(import.meta.dirname, '..');
const mf = new Miniflare(convertV4MiniflareOptions({ modules: true, script: 'export default { fetch() { return new Response("") } }', compatibilityDate: '2026-12-01', d1Databases: ['DB', 'BACKUP'] }));
const DB = await mf.getD1Database('DB'), BACKUP = await mf.getD1Database('BACKUP'), env = { DB, BACKUP }, DAY = 864e5, T0 = 1.7e12;
for (const s of fs.readFileSync(path.join(root, 'schema.sql'), 'utf8').replace(/--.*$/gm, '').split(';').map(x => x.trim().replace(/\s+/g, ' ')).filter(Boolean)) await DB.prepare(s).run();
await DB.prepare("INSERT INTO Props VALUES ('MX_SECRET','hush'),('DEMO_KEY','hush'),('OPEN','1')").run();
await DB.prepare(`WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i + 1 FROM n WHERE i < 2500) INSERT INTO Log (time, email, class, sea, island, stars, skills, wrongs, xp) SELECT 1700000000000 + i, 'kid' || (i % 40) || '@test.invalid', '3C', 'S3-CH4', i % 9, i % 4, '{"a":[1,2]}', '[["“x” ≥ ''1''","−3"]]', CASE WHEN i % 3 THEN '' WHEN i % 5 THEN NULL ELSE i / 2.0 END FROM n`).run();
await DB.prepare("INSERT INTO Students (email, class, class_no, name, xp) VALUES ('kid1@test.invalid', '3C', 1, '測試一', 20), ('kid2@test.invalid', '3C', '2', '', '')").run();
await DB.prepare("INSERT INTO Progress (email, sea, stars, state) VALUES ('kid1@test.invalid', 'S3-CH4', 3, '{\"v\":1,\"stars\":[3,0]}')").run();
let bad = 0; const ok = (what, x) => { if (!x) bad++; console.log(x ? 'ok ' : 'BAD', what); };
const all = async t => JSON.stringify((await DB.prepare(`SELECT * FROM ${t}`).all()).results), T = [...Object.keys(COLS), 'Props'], before = {};
for (const t of T) before[t] = await all(t);
ok('first night: a copy', await backup(env, T0) > 2500);
ok('next night: nothing to do', await backup(env, T0 + DAY) === null);
const text = JSON.stringify((await BACKUP.prepare('SELECT * FROM Backups').all()).results);
ok('no secret in the copy', !text.includes('hush') && text.includes('OPEN'));
await DB.batch([DB.prepare('DELETE FROM Log WHERE id > 100'), DB.prepare("UPDATE Students SET xp = 0, name = 'x'"), DB.prepare('DELETE FROM Progress')]);
for (const t of Object.keys(COLS)) {
  const { results } = await BACKUP.prepare('SELECT cols, data FROM Backups WHERE at = ? AND tbl = ? ORDER BY part').bind(T0, t).all();
  await DB.batch([DB.prepare(`DELETE FROM ${t}`), ...results.map(r => DB.prepare(`INSERT INTO ${t} (${r.cols}) SELECT ${r.cols.split(',').map((_, k) => `value ->> ${k}`).join()} FROM json_each(?)`).bind(r.data))]);
}
for (const t of T) ok('put back: ' + t, await all(t) === before[t]);
for (let i = 1; i <= 10; i++) await backup(env, T0 + i * 7 * DAY);
const left = (await BACKUP.prepare("SELECT at FROM Backups WHERE tbl = 'done' ORDER BY at").all()).results;
ok('only the newest 8 stay', left.length === 8 && left[7].at === T0 + 70 * DAY && (await BACKUP.prepare('SELECT min(at) a FROM Backups').first('a')) === left[0].at);
await mf.dispose(); if (bad) process.exit(1);

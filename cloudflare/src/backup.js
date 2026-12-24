/* A copy of all student data once a week, in another D1 database (binding BACKUP, table Backups). The newest KEEP copies stay.
 * Looked at every night: if the last good copy is a week old (or a night went wrong), a new one is made. How to put a copy back: README.md. */
import { COLS, kept } from './gas.js';
const KEEP = 8, WEEK = 6.5 * 864e5, PART = 1000;
const NOT_COPIED = ['MX_SECRET', 'DEMO_KEY', 'IMPORT_KEY'];                                        // secrets never leave the main database
const TABLE = 'CREATE TABLE IF NOT EXISTS Backups (at INTEGER, tbl TEXT, part INTEGER, cols TEXT, n INTEGER, data TEXT, PRIMARY KEY (at, tbl, part)) WITHOUT ROWID';

export async function backup(env, now = Date.now()) {
  if (!env.BACKUP) return null;
  await env.BACKUP.prepare(TABLE).run();
  const last = await env.BACKUP.prepare("SELECT max(at) a FROM Backups WHERE tbl = 'done'").first('a');
  if (last && now - last < WEEK) return null;
  const want = Object.entries(COLS).map(([t, c]) => [t, ['id', ...c.filter(x => kept(t, x))], '']);
  want.push(['Props', ['k', 'v'], `WHERE k NOT IN (${NOT_COPIED.map(k => `'${k}'`).join()})`]);
  /* one batch = one moment in time; D1 makes the text itself, the Worker only passes it on */
  const res = await env.DB.batch(want.map(([t, c, where]) => { const p = c[0] === 'id' ? `id / ${PART}` : '0';
    return env.DB.prepare(`SELECT ${p} part, count(*) n, json_group_array(json_array(${c.join(',')})) data FROM ${t} ${where} GROUP BY part`); }));
  const add = (...a) => env.BACKUP.prepare('INSERT INTO Backups (at, tbl, part, cols, n, data) VALUES (?, ?, ?, ?, ?, ?)').bind(now, ...a);
  let rows = 0; const q = [];
  want.forEach(([t, c], i) => res[i].results.forEach(r => { rows += r.n; q.push(add(t, r.part, c.join(), r.n, r.data)); }));
  q.push(add('done', 0, '', rows, ''));                                                            // all or nothing: no "done" line = no copy
  q.push(env.BACKUP.prepare("DELETE FROM Backups WHERE at < (SELECT min(at) FROM (SELECT at FROM Backups WHERE tbl = 'done' ORDER BY at DESC LIMIT ?))").bind(KEEP));
  await env.BACKUP.batch(q);
  console.log('backup', rows);
  return rows;
}

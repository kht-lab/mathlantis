/* D1 <-> book: load only the rows one call needs, then save what changed. */
import { COLS, newBook } from './gas.js';

const TIMES = new Set(['Students.joined', 'Students.last_seen', 'Progress.updated', 'Log.time', 'Grants.time', 'Daily.time', 'Storm.time', 'Words.time']);
const toCell = (t, c, x) => x == null ? '' : TIMES.has(t + '.' + c) && typeof x === 'number' ? new Date(x) : x;
const toDb = x => x instanceof Date ? x.getTime() : typeof x === 'boolean' ? (x ? 1 : 0) : x === undefined ? '' : x;

export async function loadProps(env, book) {
  const { results } = await env.DB.prepare('SELECT k, v FROM Props').all();
  results.forEach(r => { book.props[r.k] = r.v; });
  book.owner = String(book.props.OWNER || '').trim().toLowerCase();
  if (!book.props.MX_SECRET) {                                    // the very first request makes the key that signs the passes
    const s = crypto.randomUUID() + crypto.randomUUID();
    await env.DB.prepare('INSERT OR IGNORE INTO Props (k, v) VALUES (?, ?)').bind('MX_SECRET', s).run();
    book.props.MX_SECRET = await env.DB.prepare("SELECT v FROM Props WHERE k = 'MX_SECRET'").first('v');
  }
}
/** wants: [[table, where, [values], without the State column?], …] */
export async function loadRows(env, book, wants) {
  if (!wants.length) return;
  const res = await env.DB.batch(wants.map(([t, where, args]) => env.DB.prepare(`SELECT * FROM ${t}${where ? ' WHERE ' + where : ''} ORDER BY id`).bind(...(args || []))));
  wants.forEach(([t], i) => {
    const sh = book.sheets[t];
    res[i].results.forEach(r => {
      if (sh.at[r.id]) return;
      const row = { id: r.id, v: COLS[t].map(c => toCell(t, c, r[c])), dirty: new Set() };
      sh.at[r.id] = row; sh.rows.push(row);
    });
    sh.rows.sort((x, y) => x.id - y.id);                          // always the order of the table (ties on the leaderboard)
  });
}
export async function loadCache(env, book, keys) {
  if (!keys.length) return;
  const { results } = await env.DB.prepare(`SELECT k, v FROM Cache WHERE exp > ? AND k IN (${keys.map(() => '?').join(',')})`).bind(Date.now(), ...keys).all();
  results.forEach(r => { book.cache[r.k] = r.v; });
}
export async function loadLocks(env, keys) {
  const out = {};
  const { results } = await env.DB.prepare('SELECT k, n FROM Locks WHERE k IN (SELECT value FROM json_each(?))').bind(JSON.stringify(keys)).all();
  results.forEach(r => { out[r.k] = r.n; });
  return out;
}
/** One transaction. If another save got in first, the lock line fails, nothing is written, and the caller starts again.
 *  Rows of one kind go in one statement (as a JSON list): opening an island for a whole class stays far below the D1 limits. */
export async function save(env, book, locks) {
  const q = [], P = (sql, ...a) => q.push(env.DB.prepare(sql).bind(...a));
  const names = Object.keys(locks || {});
  for (const [t, sh] of Object.entries(book.sheets)) {
    const fresh = [], groups = {};
    for (const row of sh.rows) {
      if (!row.dirty.size) continue;
      if (row.id === null) fresh.push(row.v.map(toDb));
      else { const c = [...row.dirty].sort((x, y) => x - y); (groups[c.join()] ||= { c, list: [] }).list.push([row.id, ...c.map(k => toDb(row.v[k]))]); }
    }
    if (fresh.length) P(`INSERT INTO ${t} (${COLS[t].join(',')}) SELECT ${COLS[t].map((_, k) => `value ->> ${k}`).join(',')} FROM json_each(?) ORDER BY key`, JSON.stringify(fresh));
    for (const { c, list } of Object.values(groups)) P(`UPDATE ${t} SET ${c.map((k, i) => `${COLS[t][k]} = j.value ->> ${i + 1}`).join(', ')} FROM json_each(?) AS j WHERE ${t}.id = j.value ->> 0`, JSON.stringify(list));
  }
  for (const [k, v] of Object.entries(book.propsDirty)) P('INSERT INTO Props (k, v) VALUES (?, ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v', k, v);
  const real = q.length > 0;
  for (const [k, [v, exp]] of Object.entries(book.cacheSet)) P('INSERT INTO Cache (k, v, exp) VALUES (?, ?, ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v, exp = excluded.exp', k, v, exp);
  if (book.cacheDel.size) P('DELETE FROM Cache WHERE k IN (SELECT value FROM json_each(?))', JSON.stringify([...book.cacheDel]));
  if (!q.length) return true;
  if (real && names.length) q.unshift(env.DB.prepare('INSERT INTO Locks (k, n) SELECT value ->> 0, (value ->> 1) + 1 FROM json_each(?) WHERE true ON CONFLICT(k) DO UPDATE SET n = CASE WHEN Locks.n = excluded.n - 1 THEN excluded.n ELSE NULL END').bind(JSON.stringify(names.map(k => [k, locks[k]]))));
  try { await env.DB.batch(q); return true; }
  catch (e) { if (/constraint/i.test(String(e && e.message))) return false; throw e; }
}
export { newBook };

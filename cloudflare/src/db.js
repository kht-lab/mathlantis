/* D1 <-> book: load only the rows one call needs, then save what changed. */
import { COLS, newBook, bookRow } from './gas.js';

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
/* D1 hands the rows over as ready-made JSON text, 1000 lines at a time: far less work for the Worker (10 ms on the free plan). */
const packed = (t, from, cols) => `SELECT json_group_array(json_array(id,${COLS[t].map(c => cols && !cols.includes(c) ? 'NULL' : c).join(',')})) AS j FROM ${from} GROUP BY id / 1000 ORDER BY id / 1000`;
/** wants: [[table, where, [values], only these columns?], …] */
export async function loadRows(env, book, wants) {
  if (!wants.length) return;
  const res = await env.DB.batch(wants.map(([t, where, args, cols]) => env.DB.prepare(packed(t, t + (where ? ' WHERE ' + where : ''), cols)).bind(...(args || []))));
  wants.forEach(([t], i) => {
    const sh = book.sheets[t];
    for (const { j } of res[i].results) for (const a of JSON.parse(j)) {
      if (sh.at[a[0]]) continue;
      sh.rows.push(sh.at[a[0]] = bookRow(t, a));
    }
    sh.rows.sort((x, y) => x.id - y.id);                          // always the order of the table (ties on the leaderboard)
  });
}
/** Teacher page: only the lines this iPad does not have yet, passed on as text (the numbers are worked out on the iPad). */
export async function teacherRows(env, book, have) {
  const MAX = 8000, num = x => Math.max(0, Math.floor(Number(x) || 0)), H = have || {};
  const q = [['Students', 'Students', []], ['Progress', 'Progress WHERE updated >= ?', [num(H.Progress)]]]
    .concat(['Log', 'Daily', 'Storm', 'Words'].map(t => [t, `(SELECT * FROM ${t} WHERE id > ? ORDER BY id LIMIT ${MAX})`, [num(H[t])]]));
  const res = await env.DB.batch(q.map(([t, from, a]) => env.DB.prepare(packed(t, from)).bind(...a)));
  const props = Object.fromEntries(['OPEN_SEAS', 'STORM_SET', 'WORD_OPEN', 'WORD_SPELL'].filter(k => k in book.props).map(k => [k, book.props[k]]));
  return '{"ok":true,"data":{"max":' + MAX + ',"now":' + Date.now() + ',"props":' + JSON.stringify(props) + ',"rows":{' +
    q.map(([t], i) => `"${t}":[${res[i].results.map(r => r.j).join(',')}]`).join(',') + '}}}';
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
      if (!row.dirty) continue;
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

/* Moving house, once: the Google Sheet's own script (move.gs) sends every table here.
 * Works only with the secret IMPORT_KEY (Props) and only while the site is still shut (OPEN is not 1). */
import { COLS, kept } from './gas.js';
import { SCHEMA } from './schema.js';
const DATA = ['Students', 'Progress', 'Log', 'Grants', 'Daily', 'Storm', 'Words'];
const SETTINGS = ['OPEN_SEAS', 'STORM_SET', 'WORD_OPEN', 'WORD_SPELL'];
const WRITES = { Students: 2, Progress: 2, Log: 3, Grants: 1, Daily: 2, Storm: 3, Words: 2 };   // a line + its indexes
const TEXT = new Set(['email', 'sea', 'day', 'islands', 'concepts', 'by_concept', 'word', 'picked', 'round_id', 'state', 'name', 'class']);

export async function importData(req, env) {
  const prop = async k => env.DB.prepare('SELECT v FROM Props WHERE k = ?').bind(k).first('v');
  const key = await prop('IMPORT_KEY');
  if (req.method !== 'POST' || !key || req.headers.get('x-key') !== key || await prop('OPEN') === '1') return { ok: false, message: 'Closed.' };
  const step = req.headers.get('x-step') || '', put = (k, v) => env.DB.prepare('INSERT INTO Props (k, v) VALUES (?, ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v').bind(k, String(v));
  try {
    if (step === 'begin') {
      const b = await req.json(), need = DATA.reduce((a, t) => a + (Number(b.counts[t]) || 0) * WRITES[t], 0), room = Number(await prop('IMPORT_ROOM')) || 0;
      if (need > room) return { ok: false, message: 'Too much for today: needs ' + need + ', room ' + room, need };
      await env.DB.batch(DATA.concat('Cache', 'Locks').map(t => env.DB.prepare('DROP TABLE IF EXISTS ' + t)).concat(SCHEMA.map(x => env.DB.prepare(x)),
        put('OWNER', String(b.owner || '').trim().toLowerCase()), SETTINGS.filter(k => b.props && b.props[k]).map(k => put(k, b.props[k]))));
      return { ok: true, need };
    }
    if (DATA.includes(step)) {
      const cols = COLS[step], text = await req.text();           // a JSON list of lines, handed to D1 as it is
      const put = cols.map((c, k) => [c, k]).filter(([c]) => kept(step, c)), v = put.map(([c, k]) => c === 'email' || c === 'teacher' ? `lower(trim(value ->> ${k}))` : TEXT.has(c) ? `CAST(value ->> ${k} AS TEXT)` : `value ->> ${k}`);
      const r = await env.DB.prepare(`INSERT OR IGNORE INTO ${step} (${put.map(([c]) => c).join(',')}) SELECT ${v.join(',')} FROM json_each(?) WHERE trim(coalesce(value ->> ${cols.indexOf('email')}, '')) <> '' ORDER BY key`).bind(text).run();
      return { ok: true, added: r.meta.changes };
    }
    if (step === 'end') {
      const q = await env.DB.batch(DATA.map(t => env.DB.prepare('SELECT count(*) n FROM ' + t)).concat(
        env.DB.prepare('SELECT sum(xp + 0) a, sum(coins_spent + 0) b FROM Students'), env.DB.prepare('SELECT sum(stars + 0) a, sum(coins + 0) b FROM Progress')));
      const out = Object.fromEntries(DATA.map((t, i) => [t, q[i].results[0].n]));
      const s = q[7].results[0], p = q[8].results[0];
      Object.assign(out, { xp: s.a || 0, spent: s.b || 0, stars: p.a || 0, coins: p.b || 0 });
      await put('IMPORTED_AT', Date.now()).run();
      return { ok: true, sums: out };
    }
  } catch (e) { return { ok: false, message: String(e && e.message).slice(0, 200) }; }
  return { ok: false, message: 'Unknown step.' };
}

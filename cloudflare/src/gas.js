/* Stand-ins for the Google services that backend/Code.gs was written for (Sheets, cache, properties, lock).
 * One request: db.js loads the rows it needs into a "book"; Code.gs runs on the book (no waiting inside);
 * then db.js writes only what changed to D1, all or nothing. */
let hmac = null;                                                  // set by worker.js (only the server signs passes)
export const useHmac = f => { hmac = f; };

export const COLS = {
  Students: ['email', 'class', 'class_no', 'name', 'joined', 'last_seen', 'coins_spent', 'owned', 'using_items', 'xp'],
  Progress: ['email', 'sea', 'stars', 'coins', 'questions', 'first_try', 'first_pct', 'rounds', 'best_combo', 'islands_unlocked', 'active_min', 'updated', 'state', 'stars_at', 'coins_at'],
  Log: ['time', 'email', 'class', 'class_no', 'name', 'sea', 'island', 'island_name', 'stars', 'first_try', 'questions', 'first_pct', 'coins', 'best_combo', 'seconds', 'round_id', 'skills', 'xp', 'wrongs'],
  Grants: ['time', 'teacher', 'email', 'class', 'class_no', 'name', 'sea', 'up_to', 'opened'],
  Daily: ['time', 'day', 'email', 'class', 'class_no', 'name', 'sea', 'islands', 'first_try', 'questions', 'first_pct', 'seconds', 'xp', 'coins', 'round_id', 'wrongs'],
  Storm: ['time', 'email', 'class', 'class_no', 'name', 'sea', 'level', 'concepts', 'first_try', 'questions', 'first_pct', 'seconds', 'xp', 'coins', 'round_id', 'wrongs', 'by_concept', 'hearts'],
  Words: ['time', 'email', 'class', 'class_no', 'name', 'sea', 'word', 'mode', 'right_', 'picked', 'round_id']
};
/* Code.gs still writes these into every record, but they are kept only in Students (one place, one way of writing). */
const NOT_KEPT = ['class_no', 'name'];
export const kept = (t, c) => t === 'Students' || !NOT_KEPT.includes(c);
const TIMES = { Students: [4, 5], Progress: [11], Log: [0], Grants: [0], Daily: [0], Storm: [0], Words: [0] };   // columns kept as milliseconds
/** One stored line [id, …columns] → a row of the book. */
export function bookRow(t, a) {
  const v = a.slice(1).map(x => x == null ? '' : x);
  for (const k of TIMES[t]) if (typeof v[k] === 'number') v[k] = new Date(v[k]);
  return { id: a[0], v, dirty: null };
}
const cell = x => x == null ? '' : typeof x === 'string' && x[0] === "'" ? x.slice(1) : x;   // a leading ' only means "text" in a sheet

class Sheet {
  constructor(name) { this.name = name; this.w = COLS[name].length; this.rows = []; this.at = {}; }
  getLastRow() { return this.rows.length + 1; }
  getLastColumn() { return this.w; }
  getDataRange() { return this.getRange(1, 1, this.rows.length + 1, this.w); }
  appendRow(v) { this.write(this.rows.length + 2, 1, [v]); }
  getRange(r, c, nr = 1, nc = 1) {
    return {
      getValues: () => { const out = []; for (let i = r; i < r + nr; i++) out.push(i === 1 ? COLS[this.name].slice(c - 1, c - 1 + nc) : this.rows[i - 2].v.slice(c - 1, c - 1 + nc)); return out; },
      setValues: v => this.write(r, c, v),
      setValue: v => this.write(r, c, [[v]])
    };
  }
  write(r, c, vals) {
    vals.forEach((line, i) => {
      let row = this.rows[r - 2 + i];
      if (!row) { row = { id: null, v: Array(this.w).fill(''), dirty: null }; this.rows.push(row); }
      row.dirty ||= new Set();
      line.forEach((x, k) => { row.v[c - 1 + k] = cell(x); row.dirty.add(c - 1 + k); });
    });
  }
}
let B = null;                                                     // the book of the request that is running now
export function newBook() {
  return { sheets: Object.fromEntries(Object.keys(COLS).map(n => [n, new Sheet(n)])), props: {}, propsDirty: {}, cache: {}, cacheSet: {}, cacheDel: new Set(), owner: '', origin: '', google: null };
}
export const useBook = b => { B = b; };

export const SpreadsheetApp = { getActive: () => ({ getSheetByName: n => B.sheets[n] || null, getUrl: () => '' }) };
export const PropertiesService = { getScriptProperties: () => ({
  getProperty: k => k in B.props ? B.props[k] : null,
  setProperty: (k, v) => { B.props[k] = String(v); B.propsDirty[k] = String(v); }
}) };
/* Only answers that save real work are kept. Round ids are checked in the tables themselves; krakens are always counted fresh. */
const KEEP = /^(lb_|dp_|gn_|storm2_)/;
export const CacheService = { getScriptCache: () => ({
  get: k => k.startsWith('sheets_ok') ? '1' : B.cache[k] ?? null,
  put: (k, v, s) => { if (KEEP.test(k)) { B.cache[k] = v; B.cacheSet[k] = [v, Date.now() + s * 1000]; B.cacheDel.delete(k); } },
  remove: k => { if (KEEP.test(k)) { delete B.cache[k]; delete B.cacheSet[k]; B.cacheDel.add(k); } },
  removeAll(ks) { ks.forEach(k => this.remove(k)); }
}) };
export const LockService = { getScriptLock: () => ({ waitLock() { }, releaseLock() { } }) };
export const Session = { getActiveUser: () => ({ getEmail: () => '' }), getEffectiveUser: () => ({ getEmail: () => B.owner }) };
export const ScriptApp = { getService: () => ({ getUrl: () => B.origin }) };
export const Utilities = {
  getUuid: () => crypto.randomUUID(),
  computeHmacSha256Signature: (t, k) => hmac(t, k),
  base64EncodeWebSafe: b => Buffer.from(b).toString('base64').replace(/\+/g, '-').replace(/\//g, '_')
};
/* login_ asks Google about the token; worker.js has already checked its signature and left the answer here. */
export const UrlFetchApp = { fetch: () => ({ getResponseCode: () => B.google ? 200 : 400, getContentText: () => JSON.stringify(B.google || {}) }) };
export const Logger = { log() { } }, HtmlService = {}, ContentService = {};

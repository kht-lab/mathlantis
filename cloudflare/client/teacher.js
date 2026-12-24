/* Teacher page numbers, worked out on the teacher's own iPad.
 * The server only sends new lines (teacherRows). The copy is kept in this browser (IndexedDB) and goes away with Sign out.
 * The sums are Code.gs getAnalytics itself, so they are always the same as before. */
const lib = () => typeof window === 'undefined' ? Promise.all([import('../src/gas.js'), import('../src/logic.js')]) : Promise.all([import('./gas.js'), import('./logic.js')]);
const LISTS = ['Log', 'Daily', 'Storm', 'Words'], NAME = 'mathlantis-teacher', FORM = 1;
let mem = null, busy = null;

function store(mode, f) {                                         // no IndexedDB (or a full iPad): just work without a kept copy
  return new Promise(res => {
    try {
      const o = indexedDB.open(NAME, 1);
      o.onupgradeneeded = () => o.result.createObjectStore('s');
      o.onerror = () => res(null);
      o.onsuccess = () => { const db = o.result; db.onversionchange = () => db.close();
        try { const t = db.transaction('s', mode), r = f(t.objectStore('s')); t.oncomplete = () => { db.close(); res(r.result); }; t.onerror = t.onabort = () => { db.close(); res(null); }; } catch (e) { db.close(); res(null); } };
    } catch (e) { res(null); }
  });
}
async function refresh(api, email) {
  if (!mem || mem.email !== email) {
    const c = await store('readonly', s => s.get('copy'));
    mem = c && c.email === email && c.form === FORM ? c : { form: FORM, email, rows: {}, progAt: 0 };
  }
  for (;;) {
    const last = t => { const a = mem.rows[t]; return a && a.length ? a[a.length - 1][0] : 0; };
    const have = { Progress: Math.max(0, mem.progAt - 120000) }; LISTS.forEach(t => { have[t] = last(t); });
    const d = await api('teacherRows', [have]), flat = t => [].concat(...d.rows[t]);
    let more = false, news = 0;
    mem.props = d.props; mem.rows.Students = flat('Students');
    const pg = new Map((mem.rows.Progress || []).map(r => [r[0], r]));
    flat('Progress').forEach(r => { pg.set(r[0], r); mem.progAt = Math.max(mem.progAt, Number(r[12]) || 0); });
    mem.rows.Progress = [...pg.values()].sort((a, b) => a[0] - b[0]);
    LISTS.forEach(t => { const add = flat(t); news += add.length; mem.rows[t] = (mem.rows[t] || []).concat(add); if (add.length >= d.max) more = true; });
    if (more) continue;
    if (news) await store('readwrite', s => s.put(mem, 'copy'));
    return;
  }
}
export function analytics(api, email, level) {
  email = String(email || '').trim().toLowerCase();
  if (!busy) busy = refresh(api, email).finally(() => { busy = null; });
  return busy.then(lib).then(([G, L]) => {
    const book = G.newBook(); book.owner = email; book.props = { ...mem.props };
    for (const [t, list] of Object.entries(mem.rows)) book.sheets[t].rows = list.map(a => G.bookRow(t, a));
    G.useBook(book); L.reset_();
    try { return L.analyticsFor_(email, level); } finally { G.useBook(null); }
  });
}

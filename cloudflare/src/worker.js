/* Mathlantis on Cloudflare: the app files (dist/) + the back end (POST /api).
 * The rules (XP, coins, stars, Kraken …) are backend/Code.gs, word for word; build.mjs copies it into src/logic.js. */
import { createHmac } from 'node:crypto';
import { useBook, useHmac } from './gas.js';
import { newBook, loadProps, loadRows, loadCache, loadLocks, save, teacherRows, loadStormLog } from './db.js';
import * as L from './logic.js';
import { DEMO, demoLogin } from './demo.js';
import { backup } from './backup.js';

useHmac((t, k) => createHmac('sha256', k).update(t).digest());
const json = o => new Response(typeof o === 'string' ? o : JSON.stringify(o), { headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
const fail = (error, message) => ({ ok: false, error, message });
const SELF = new Set(['register', 'saveProgress', 'buyItem', 'useItem', 'saveDaily', 'saveStorm', 'saveWords']);   // calls that change one student
const PROPS = new Set(['setOpenSea', 'setStorm', 'setWordOpen', 'setWordSpell']);                                 // calls that change a teacher setting

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname === '/api') {
      if (req.method !== 'POST') return new Response('POST only', { status: 405 });
      return json(await handle(req, env, url.origin));
    }
    return env.ASSETS.fetch(req);
  },
  async scheduled(_, env) {                                      // every night at 04:00 Hong Kong time
    await env.DB.prepare('DELETE FROM Cache WHERE exp < ?').bind(Date.now()).run();
    await backup(env);
  }
};

async function handle(req, env, origin) {
  let body;
  try { const t = await req.text(); if (t.length > 200000) throw 0; body = JSON.parse(t); } catch (e) { return fail('error', 'Something went wrong.'); }
  const fn = String(body.fn || ''), args = Array.isArray(body.args) ? body.args : [];
  console.log(fn.slice(0, 20));                                   // only the name of the call, never who
  try {
    for (let t = 0; t < 5; t++) {
      const book = newBook(); book.origin = origin;
      await loadProps(env, book);
      const out = await once(env, book, fn, args, body);
      if (out) return out;                                        // null = somebody else saved first: read again
      await new Promise(r => setTimeout(r, 20 + Math.random() * 60 * (t + 1)));
    }
    return fail('busy', 'Busy. Trying again.');
  } catch (e) {
    const msg = String((e && e.message) || e);
    if (/D1_|SQLITE|network|storage|exceeded/i.test(msg)) { console.error(fn, msg); return fail('busy', 'Busy. Trying again.'); }
    return fail('error', msg.slice(0, 200));
  }
}

/** Run a piece of Code.gs on a book. No await in here: two requests can never mix. */
function run(book, f) { useBook(book); L.reset_(); try { return f(); } finally { useBook(null); } }

/** The real site stays shut for students until the data has been moved and checked (Props OPEN = 1). */
const shut = (env, book) => !DEMO(env) && book.props.OPEN !== '1';
const MOVING = 'Mathlantis is moving to a new home. Please come back later.';

async function once(env, book, fn, args, body) {
  if (fn === 'demoLogin') return DEMO(env) ? { ok: true, data: run(book, () => demoLogin(book, body, L)) } : fail('error', 'Unknown call.');
  if (fn === 'login') {
    book.google = await googleToken(String(body.token || ''));
    const email = String((book.google || {}).email || '').trim().toLowerCase();
    if (DEMO(env) && !run(book, () => L.isTeacherEmail_(email))) return fail('error', 'This is only a test site. Please use the real Mathlantis.');
    if (shut(env, book) && !run(book, () => L.isTeacherEmail_(email))) return fail('error', MOVING);
    const n = (await loadLocks(env, [email]))[email] || 0;
    await loadRows(env, book, [['Students', 'email = ?', [email]]]);
    const data = run(book, () => L.login_(body.token));
    return await save(env, book, { [email]: n }) ? { ok: true, data } : null;
  }
  const pass = String(body.pass || ''), me = run(book, () => L.passEmail_(pass));
  if (!me) return fail('expired', 'Please sign in again.');

  if (shut(env, book) && !run(book, () => L.isTeacherEmail_(me))) return fail('error', MOVING);
  if (fn === 'teacherRows') return run(book, () => L.isTeacherEmail_(me)) ? await teacherRows(env, book, args[0]) : fail('error', 'Teachers only.');
  const a0 = String(args[0] ?? '');
  let keys = SELF.has(fn) ? [me] : PROPS.has(fn) ? ['*props'] : [];
  if (fn === 'grantIslands') keys = [...new Set((Array.isArray(args[1]) ? args[1] : [args[1]]).map(e => String(e || '').trim().toLowerCase()).filter(Boolean))].slice(0, 200);
  const have = keys.length ? await loadLocks(env, keys) : {}, locks = {};
  keys.forEach(k => { locks[k] = have[k] || 0; });
  if (PROPS.has(fn)) await loadProps(env, book);                  // settings again, after the lock number
  await loadFor(env, book, fn, args, a0, me);
  const data = run(book, () => L.api(pass, fn, args));
  return await save(env, book, keys.length ? locks : null) ? { ok: true, data } : null;
}

/** Which rows does this call need? Students: only their own. */
async function loadFor(env, book, fn, args, a0, me) {
  const mine = t => [t, 'email = ?', [me]], all = t => [t, '', []];
  const teacher = run(book, () => L.isTeacherEmail_(me));
  const load = w => loadRows(env, book, w);
  const r = args[0] && typeof args[0] === 'object' ? args[0] : {};
  switch (fn) {
    case 'getMe': case 'buyItem': case 'useItem': return load([mine('Students'), mine('Progress'), mine('Storm')]);
    case 'register': await loadCache(env, book, ['gn_' + me]); return load([mine('Students')]);
    case 'saveProgress': {
      const id = String((args[2] && args[2].id) || '').slice(0, 40);
      return load([mine('Students'), mine('Progress')].concat(id ? [['Log', 'email = ? AND round_id = ?', [me, id]]] : []));
    }
    case 'getDaily': case 'saveDaily': {
      const ck = 'dp_' + me + '_' + L.hkDay_(new Date());
      await loadCache(env, book, [ck]);
      return load([mine('Students'), mine('Progress'), mine('Daily')].concat(book.cache[ck] ? [] : [mine('Log')]));
    }
    case 'getWords': case 'saveWords': return load([mine('Students'), mine('Progress'), mine('Words')]);
    case 'getLeaderboard': {
      await load([mine('Students')]);
      const lv = teacher ? '' : run(book, () => { const row = book.sheets.Students.rows[0]; return row ? L.levelOf_(row.v[1]) : ''; });
      const lvs = teacher ? run(book, () => L.levels_()) : [lv], scope = args[0] === 'ALL' ? ['ALL'] : ['ALL', a0], want = teacher && lvs.includes(String(args[1])) ? String(args[1]) : lvs[0];
      await loadCache(env, book, scope.map(s => 'lb_' + s + '_' + want));
      const eff = run(book, () => args[0] !== 'ALL' && L.seaOpen_(a0, want) ? a0 : 'ALL');
      if (book.cache['lb_' + eff + '_' + want]) return;
      return load([all('Students'), ['Progress', '', [], ['email', 'sea', 'stars', 'coins', 'stars_at', 'coins_at']]]);
    }
    case 'getStorm': case 'saveStorm': case 'setStorm': {
      const sea = fn === 'saveStorm' ? String(r.sea || '') : a0;
      if (!L.SEAS[sea]) return load([mine('Students')]);
      await load([mine('Students'), mine('Progress'), mine('Storm')]);
      let lv = String(args[1] || '');
      if (fn !== 'setStorm') {
        const row = book.sheets.Students.rows[0];
        lv = run(book, () => { let l = row ? L.levelOf_(row.v[1]) : ''; if (teacher && !L.seaOpen_(sea, l)) l = L.SEAS[sea].level; return l; });
        await loadCache(env, book, ['storm2_' + sea + '_' + lv]);
        if (book.cache['storm2_' + sea + '_' + lv]) return;
      }
      await Promise.all([loadStormLog(env, book, sea, lv, L.SEAS[sea].islands.length, L.STORM.minSec),
        load([['Students', '', [], ['email', 'class']], ['Progress', 'sea = ?', [sea], ['email', 'sea', 'state']], ['Storm', 'sea = ?', [sea]]])]);
      return;
    }
    case 'getOpenSeas': case 'setOpenSea': case 'setWordOpen': case 'setWordSpell': return;
    case 'grantIslands': return teacher ? load([all('Students'), ['Progress', 'sea = ?', [a0]]]) : undefined;
    case 'getTeacherData': return teacher ? load([all('Students'), all('Progress'), all('Log')]) : undefined;
    case 'getAnalytics':
      if (teacher) await loadCache(env, book, L.levels_().flatMap(l => Object.keys(L.SEAS).map(id => 'storm2_' + id + '_' + l)));
      return teacher ? load(['Students', 'Progress', 'Log', 'Daily', 'Storm', 'Words'].map(all)) : undefined;
  }
}

/* ---------- Google sign-in: check the signature with Google's public keys (Code.gs login_ checks the rest) ---------- */
const bytes = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
async function googleToken(tok) {
  try {
    const [h, p, s] = tok.split('.'), dec = x => JSON.parse(new TextDecoder().decode(bytes(x))), head = dec(h);
    if (tok.length > 5000 || head.alg !== 'RS256') return null;
    const { keys } = await (await fetch('https://www.googleapis.com/oauth2/v3/certs', { cf: { cacheTtl: 3600 } })).json();
    const k = keys.find(x => x.kid === head.kid); if (!k) return null;
    const alg = { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, key = await crypto.subtle.importKey('jwk', k, alg, false, ['verify']);
    return await crypto.subtle.verify(alg, key, bytes(s), new TextEncoder().encode(h + '.' + p)) ? dec(p) : null;
  } catch (e) { return null; }
}

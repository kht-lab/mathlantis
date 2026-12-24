/* 搬屋（只用一次）：將呢個 Google Sheet 嘅資料抄去 Cloudflare。Sheet 只會讀，唔會改。 */
const MOVE_URL = 'https://play.mathlantis.workers.dev/import';
const MOVE_KEY = 'PASTE_KEY_HERE';
function moveToCloudflare() {
  const ask = function (step, body) {
    const r = UrlFetchApp.fetch(MOVE_URL, { method: 'post', contentType: 'text/plain', headers: { 'x-key': MOVE_KEY, 'x-step': step }, payload: body || '', muteHttpExceptions: true });
    let o; try { o = JSON.parse(r.getContentText()); } catch (e) { o = { ok: false, message: 'HTTP ' + r.getResponseCode() }; }
    if (!o.ok) throw new Error('❌ 停咗喺「' + step + '」：' + o.message);
    return o;
  };
  const ss = SpreadsheetApp.getActive(), names = Object.keys(HEAD), data = {}, counts = {};
  const num = function (x) { return Number(x) || 0; }, sum = function (rows, k) { return rows.reduce(function (a, r) { return a + num(r[k]); }, 0); };
  names.forEach(function (n) {
    const sh = ss.getSheetByName(n), w = HEAD[n].length, mail = HEAD[n].indexOf('Email'), last = sh ? sh.getLastRow() : 0;
    const seen = {}, two = n === 'Progress';
    data[n] = last < 2 ? [] : sh.getRange(2, 1, last - 1, Math.min(w, sh.getLastColumn())).getValues().map(function (r) {
      while (r.length < w) r.push('');
      return r.map(function (x) { return x instanceof Date ? x.getTime() : x; });
    }).filter(function (r) {
      const e = String(r[mail]).trim().toLowerCase(); if (!e) return false;
      if (n !== 'Students' && !two) return true;
      const k = two ? e + '|' + r[1] : e; if (seen[k]) return false; seen[k] = 1; return true;   // same line twice: the game always used the first one
    });
    counts[n] = data[n].length;
  });
  const sp = PropertiesService.getScriptProperties(), props = {};
  ['OPEN_SEAS', 'STORM_SET', 'WORD_OPEN', 'WORD_SPELL'].forEach(function (k) { const v = sp.getProperty(k); if (v) props[k] = v; });
  ask('begin', JSON.stringify({ counts: counts, props: props, owner: Session.getEffectiveUser().getEmail() }));
  names.forEach(function (n) { for (let i = 0; i < data[n].length; i += 500) ask(n, JSON.stringify(data[n].slice(i, i + 500))); });
  const got = ask('end').sums, want = Object.assign({}, counts, { xp: sum(data.Students, 9), spent: sum(data.Students, 6), stars: sum(data.Progress, 2), coins: sum(data.Progress, 3) });
  const bad = Object.keys(want).filter(function (k) { return Math.abs(want[k] - got[k]) > 0.001; });
  Object.keys(want).forEach(function (k) { Logger.log((bad.indexOf(k) < 0 ? '✅ ' : '❌ ') + k + '：Sheet ' + want[k] + '，Cloudflare ' + got[k]); });
  Logger.log(bad.length ? '❌ 有數唔啱，唔好開新站，cap 圖畀 Claude。' : '🎉 全部一樣，搬完喇！');
}

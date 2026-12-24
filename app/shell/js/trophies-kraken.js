  /* ===================== Trophies (Dec 2026): every Temple Guardian leaves a gold cup. Yours = its Boss island has a star, so nothing new is saved ===================== */
  const RELIC = (() => {
    const BOSS = nm => /^Boss\b/.test(String(nm || '')), pic = () => '<img src="' + ((window.MX_PICS || {})['cup-gold'] || '') + '" alt="">';
    const ch = x => String((x && x.title) || '').split('·')[0].trim().replace(/^JF\s*(\d+)/i, 'JF $1').replace(/Ch\s*(\d)/, 'Ch $1');
    const of = (sea, n) => ({ name: ch(seas().find(x => x.id === sea)) + (n ? ' ' + 'I'.repeat(n + 1) : ''), pic: pic() });     // a second Guardian in one sea: 4A Ch 3 II
    /* every trophy of the seas you can open, in order */
    const all = () => { const out = []; seas().forEach(x => { let n = 0; x.islands.forEach((nm, i) => { if (!BOSS(nm)) return; out.push(Object.assign(of(x.id, n++), { sea: x, i, got: (x.stars[i] || 0) > 0 })); }); }); return out; };
    return { of, all };
  })();
  /* ===================== The Kraken on Home (Dec 2026): asks the server only for a sea with enough islands cleared, and keeps the answer for 2 hours ===================== */
  const krkKey = id => 'mx-krk:' + String(BOOT.email || '').toLowerCase() + ':' + id;
  const krkOn = id => { const c = lsGet(krkKey(id)); return !!(c && c.on && Date.now() - c.t < 26 * 3600e3); };
  const krkSave = (id, I) => { if (I) lsSet(krkKey(id), { t: Date.now(), on: !!(I.open && I.canFight && I.firstReward && (I.concepts || []).length) }); };
  const krkSea = () => { const L = seas(), y = L[homeIdx]; return (y && krkOn(y.id) ? y : L.find(q => krkOn(q.id))) || null; };
  let krkBusy = false;
  function krkLoad() {
    if (!API || krkBusy) return;
    const hs = (seas()[homeIdx] || {}).id, L = seas().filter(x => { const no = x.islands.map(nm => /^Boss\b/.test(nm)), c = x.stars.filter((q, i) => q > 0 && !no[i]).length; if (c < Math.ceil(no.filter(q => !q).length / 2)) return false; const k = lsGet(krkKey(x.id)); return !k || Date.now() - k.t > 2 * 3600e3; }).sort((a, b) => (b.id === hs) - (a.id === hs)).slice(0, 3);
    if (!L.length) return;
    krkBusy = true; const was = (krkSea() || {}).id;
    const next = () => { const x = L.shift(); if (!x) { krkBusy = false; if (screen === 'home' && (krkSea() || {}).id !== was) renderHome(); return; } call('getStorm', x.id).then(I => { krkSave(x.id, I); next(); }, () => { L.length = 0; next(); }); };
    setTimeout(next, 1200);
  }
  const BOLT = '<svg viewBox="0 0 120 260"><path d="M70 0L26 118H58L18 260L104 92H66L96 0Z" fill="#FFF6C9" stroke="#8C7BD0" stroke-width="5" stroke-linejoin="round"/></svg>';
  /* chapters by book (4A, 5A, JF): the buttons show only when there are two books or more */
  const bookOf = x => { const t = String((x && x.title) || ''), m = t.match(/^(\w+)\s+Ch/i); return /^JF/i.test(t) ? 'JF' : m ? m[1] : '?'; };
  let homeBook = '';

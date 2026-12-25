  /* ===================== Teacher page (opened from Settings): Unlock · Progress ===================== */
  const TP = { page: 'unlock', lv: '', levels: [], data: {}, at: {}, sea: {}, isl: {}, pick: {}, sort: 'no', dir: 1, rep: null, timer: 0, busy: false, err: '' };
  const TPD = 864e5, TP_LIVE = 15 * 6e4;
  const tpChap = t => { const c = String(t || '').split(' · '); if (c.length > 1) return c[0].replace(/Ch\s+/i, 'Ch'); const jf = String(t || '').match(/^JF\s*(\d+)/i); if (jf) return 'JF' + jf[1]; const m = String(t || '').match(/^(\d[A-Z])\s*Ch\s*(\d+)/i); return m ? m[1] + ' Ch' + m[2] : String(t || ''); };
  const tpPct = x => x == null || isNaN(x) ? '–' : Math.round(x * 100) + '%';
  const tpAcc = rs => { let f = 0, q = 0; rs.forEach(r => { f += r.f; q += r.q; }); return q ? f / q : null; };
  const tpSecQ = rs => { let s = 0, q = 0; rs.forEach(r => { s += r.sec; q += r.q; }); return q ? s / q : null; };
  const tpMins = s => { const m = Math.round(s / 60); return m < 60 ? m + ' min' : (m / 60).toFixed(m < 600 ? 1 : 0) + ' h'; };
  const tpAgo = (t, now, short) => {
    if (!t) return '–';
    const m = Math.max(0, Math.round((now - t) / 6e4));
    if (m < 1) return 'now';
    if (m < 60) return m + (short ? ' min' : ' min ago');
    const h = Math.round(m / 60);
    if (h < 24) return h + (short ? ' h' : ' h ago');
    const d = Math.round(h / 24);
    return d === 1 ? 'yesterday' : d + (short ? ' days' : ' days ago');
  };
  const tpDay = t => new Date(t).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
  const tpStars = n => '<span class="tp-st">' + n + smallStar(true) + '</span>';
  const tpHK = t => new Date(t + 8 * 3600e3).toISOString().slice(0, 10);     // Hong Kong day
  const tpDaily7 = (s, now) => { const d = {}; (s.dailies || []).forEach(x => { if (now - x.t < 7 * TPD) d[tpHK(x.t)] = 1; }); return Object.keys(d).length; };
  const tpDailyToday = (s, now) => (s.dailies || []).some(x => tpHK(x.t) === tpHK(now));
  const tpN = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');
  const tpMed = a => { const b = a.filter(x => x != null).sort((x, y) => x - y); return b.length ? b[Math.floor(b.length / 2)] : null; };

  function openTeacher() { if (ME && ME.teacher) show('teach'); }
  /* one level's numbers, worked out once per download */
  function tpModel(D) {
    if (D.__m) return D.__m;
    const S = D.students.map((s, i) => Object.assign({ i, st: {}, rounds: [] }, s));
    D.prog.forEach(p => { if (S[p[0]]) S[p[0]].st[p[1]] = { u: String(p[2]).split('').map(c => c === '1'), s: String(p[3]).split('').map(Number), upd: p[4] }; });
    const R = D.log.map(r => ({ t: r[0], si: r[1], k: r[2], isl: r[3], stars: r[4], f: r[5], q: r[6], sec: r[7] })).filter(r => S[r.si] && D.seas[r.k]).sort((a, b) => a.t - b.t);
    R.forEach(r => S[r.si].rounds.push(r));
    S.forEach(s => { s.dailies = []; });
    (D.daily || []).forEach(r => { if (S[r[1]]) S[r[1]].dailies.push({ t: r[0], k: r[2], f: r[3], q: r[4], rw: r[5] }); });
    S.sort((a, b) => String(a.cls).localeCompare(String(b.cls)) || (Number(a.no) || 99) - (Number(b.no) || 99) || String(a.name).localeCompare(b.name));
    D.__m = { S, R };
    return D.__m;
  }
  function tpState(s, k, n) {
    const x = s.st[k], u = [], st = [];
    for (let j = 0; j < n; j++) { u.push(j === 0 || !!(x && x.u[j])); st.push(x ? Number(x.s[j]) || 0 : 0); }
    return { u, s: st };
  }
  /* everything about one student in one chapter */
  function tpStu(s, D, k, now) {
    const n = D.seas[k].islands.length, st = tpState(s, k, n), rk = s.rounds.filter(r => r.k === k);
    const stars = st.s.reduce((a, b) => a + b, 0), cleared = st.s.filter(x => x > 0).length;
    return { s, k, n, st, rk, stars, max: 3 * n, cleared, finished: cleared === n, started: rk.length > 0 || stars > 0,
      acc: tpAcc(rk), secq: tpSecQ(rk), time: rk.reduce((a, r) => a + r.sec, 0), last: rk.length ? rk[rk.length - 1].t : 0, upTo: st.u.lastIndexOf(true) + 1 };
  }
  /* who needs the teacher, most urgent first */
  function tpFlags(x, D, medSecQ, now, withSea) {
    const out = [], isl = j => 'Island ' + (j + 1) + ' ' + D.seas[x.k].islands[j], where = withSea ? tpChap(D.seas[x.k].title) + ' · ' : '';
    if (!x.started) return withSea ? out : [{ sev: 1, tag: 'Not started', cls: 'info', why: 'No rounds in this chapter yet' }];
    for (let j = 0; j < x.n; j++) {
      const rj = x.rk.filter(r => r.isl === j);
      if (rj.length >= 3 && x.st.s[j] <= 1 && !x.st.u[j + 1]) out.push({ sev: 4, tag: 'Stuck', cls: 'bad', why: where + isl(j) + ' · ' + tpN(rj.length, 'round') + ' · best ' + x.st.s[j] + '★' });
    }
    const l5 = x.rk.slice(-5), a5 = tpAcc(l5);
    if (l5.length >= 3 && a5 < 0.5) out.push({ sev: 3, tag: 'Low accuracy', cls: 'bad', why: where + tpPct(a5) + ' first try in the last ' + l5.length + ' rounds' });
    if (x.rk.length >= 3 && medSecQ && x.secq < medSecQ * 0.45 && x.acc < 0.6) out.push({ sev: 2, tag: 'Rushing', cls: 'warn', why: where + Math.round(x.secq) + ' s per question (group ' + Math.round(medSecQ) + ' s) · ' + tpPct(x.acc) + ' first try' });
    if (!x.finished && x.last && now - x.last >= 7 * TPD) out.push({ sev: 2, tag: 'Inactive', cls: 'warn', why: where + 'Last played ' + tpAgo(x.last, now) + ' · open to Island ' + x.upTo });
    return out;
  }
  const TP_ICON = {
    bad: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.5l7 12.5H1z" fill="currentColor"/><path d="M8 6v4M8 11.6v.6" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/></svg>',
    warn: '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 4.5V8l2.5 1.6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    info: '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="3 2"/></svg>',
    live: '<i class="tp-dot"></i>',
    ref: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.3-5.6M20 4v4.5h-4.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>',
    tick: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };
  const tpPill = f => '<span class="tp-pill ' + f.cls + '">' + TP_ICON[f.cls] + f.tag + '</span>';

  /* every level comes in one call; the last copy is kept on this iPad so the page opens at once next time */
  const tpKey = () => 'mx-tp:' + String((ME && ME.email) || '').toLowerCase();
  function tpApply(d, at) {
    if (!d.parts && d.level) d = { levels: d.levels, now: d.now, parts: [d] };   // an older back end answers one level at a time
    TP.levels = d.levels || [];
    (d.parts || []).forEach(p => { p.now = d.now; TP.data[p.level] = p; TP.at[p.level] = at; });
    if (!TP.lv || !TP.data[TP.lv]) {                      // start on the level played most recently
      let best = '', t = -1;
      (d.parts || []).forEach(p => p.log.forEach(r => { if (r[0] > t) { t = r[0]; best = p.level; } }));
      TP.lv = best || TP.levels[0] || '';
    }
  }
  function tpLoad(lv, quiet) {
    if (!API) { TP.err = 'The teacher page needs the internet.'; renderTeach(); return; }
    if (TP.busy) return;
    TP.busy = true;
    if (!quiet) renderTeach();
    call('getAnalytics', '*').then(d => {
      TP.busy = false; TP.err = '';
      const at = Date.now();
      tpApply(d, at);
      try { const j = JSON.stringify({ at, d }); if (j.length < 2500000) localStorage.setItem(tpKey(), j); else localStorage.removeItem(tpKey()); } catch (e) { }
      if (screen === 'teach') renderTeach();
    }, e => { TP.busy = false; if (!TP.data[TP.lv]) TP.err = (e && e.message) || 'Could not load.'; if (screen === 'teach') renderTeach(); });
  }
  /* teachers: get the Teacher page numbers ready in the background (at most every 5 minutes) */
  function tpWarm() {
    if (!API || TP.busy || screen === 'teach') return;
    const c = lsGet(tpKey());
    if (c && Date.now() - (c.at || 0) < 5 * 6e4) return;
    tpLoad('', true);
  }
  function tpLoadOne(lv) {                                // only with an older back end (no "every level" answer)
    TP.busy = true; renderTeach();
    call('getAnalytics', lv).then(d => { TP.busy = false; tpApply(d, Date.now()); if (screen === 'teach') renderTeach(); }, () => { TP.busy = false; if (screen === 'teach') renderTeach(); });
  }
  function tpTick() {
    clearInterval(TP.timer);
    TP.timer = setInterval(() => {
      if (screen !== 'teach') { clearInterval(TP.timer); TP.timer = 0; return; }
      if (TP.page === 'progress' && !document.hidden) tpLoad('', true);
    }, 30000);
  }

  function renderTeach() {
    if (!ME || !ME.teacher) { show('set'); return; }
    if (!TP.timer) tpTick();
    if (!TP.levels.length && !TP.busy) { const c = lsGet(tpKey()); if (c && c.d && c.d.parts) { tpApply(c.d, c.at || 0); tpLoad('', true); } }   // last copy first, then the new one
    const R = $('#mxTeach'), D = TP.data[TP.lv];
    const keep = { main: R.querySelector('.tp-main') ? R.querySelector('.tp-main').scrollTop : 0, rep: R.querySelector('.tp-rep .tp-rb') ? R.querySelector('.tp-rep .tp-rb').scrollTop : 0 };
    const seg = '<div class="tp-seg" role="tablist">' + ['unlock', 'progress', 'seas', 'gloss'].map(p => '<button role="tab" data-p="' + p + '" aria-selected="' + (TP.page === p) + '"' + (TP.page === p ? ' class="on"' : '') + '>' + ({ unlock: 'Unlock', seas: 'Seas', gloss: 'Glossary' }[p] || 'Progress') + '</button>').join('') + '</div>';
    const meta = TP.page === 'progress' && D ? '<span class="tp-meta">' + TP_ICON.live + 'Live · updated ' + new Date(TP.at[TP.lv]).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' }) +
      '<button class="tp-ref" aria-label="Refresh">' + TP_ICON.ref + '</button></span>' : '';
    let body;
    if (TP.page === 'seas') body = tpSeasPage();
    else if (TP.page === 'gloss') body = tpGlossPage();
    else if (!D) body = '<div class="empty tp-empty">' + esc(TP.err || 'Loading…') + (TP.err ? '<button class="btn tp-retry">Try again</button>' : '') + '</div>';
    else {
      if (TP.sea[TP.lv] == null) { const R0 = tpModel(D).R; TP.sea[TP.lv] = R0.length ? R0[R0.length - 1].k : 0; }   // start on the chapter played last
      let k = TP.sea[TP.lv];
      if (k === 'all') { if (TP.page === 'unlock') k = 0; }
      else if (typeof k !== 'number' || k >= D.seas.length) k = TP.sea[TP.lv] = 0;
      const lvRow = '<div class="tp-row"><span class="tp-lab">Level</span>' + TP.levels.map(l => '<button class="tp-chip tp-lv' + (l === TP.lv ? ' on' : '') + '" data-lv="' + esc(l) + '">' + esc(l) + '</button>').join('') + '</div>';
      const chRow = '<div class="tp-row tp-chs"><span class="tp-lab">Chapter</span>' + (TP.page === 'progress' ? '<button class="tp-chip tp-ch' + (k === 'all' ? ' on' : '') + '" data-k="all"><b class="tp-all">All</b>All chapters</button>' : '') +
        D.seas.map((x, i) => { const bc = bookColor(x.title); return '<button class="tp-chip tp-ch' + (k === i ? ' on' : '') + '" data-k="' + i + '" style="--bc:' + (bc ? bc.p : '#3E8EDE') + '"><b>' + esc(tpChap(x.title)) + '</b>' + esc(x.name) + '</button>'; }).join('') + '</div>';
      body = lvRow + chRow + (TP.page === 'unlock' ? tpUnlock(D, k) : k === 'all' ? tpAll(D) : tpSea(D, k));
    }
    R.innerHTML = '<div class="band tp-band"><button class="tp-back" aria-label="Back to Settings">' + TP_ICON.back + '</button><h1>Teacher</h1>' + seg + meta + '</div>' +
      '<main class="tp-main' + (TP.page === 'unlock' ? ' tp-un' : '') + '">' + body + '</main>' + (TP.rep != null && D ? tpReport(D) : '');
    const main = $('.tp-main', R); main.scrollTop = keep.main;
    const rb = $('.tp-rep .tp-rb', R); if (rb) rb.scrollTop = keep.rep;
    tpWire(R, D);
    if (!D && !TP.busy && !TP.err) tpLoad('', true);   // nothing yet: ask the back end
  }


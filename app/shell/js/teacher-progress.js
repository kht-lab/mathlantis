  /* ---------- Unlock: pick an island, then tick students ---------- */
  function tpUnlock(D, k) {
    const sea = D.seas[k], n = sea.islands.length, key = TP.lv + ':' + k, up = TP.isl[key] || 0, pick = TP.pick[key] || (TP.pick[key] = {});
    const { S } = tpModel(D);
    const isl = '<section class="tp-card"><h2><span class="tp-n">1</span>Open up to island</h2><div class="tp-isls">' +
      sea.islands.map((nm, j) => '<button class="tp-isl' + (up === j + 1 ? ' on' : '') + (up && j < up ? ' in' : '') + '" data-up="' + (j + 1) + '"><b>' + (j + 1) + '</b><span>' + esc(nm) + '</span></button>').join('') + '</div></section>';
    const rows = S.map(s => {
      const st = tpState(s, k, n), done = up && st.u.slice(0, up).every(Boolean), on = !done && !!pick[s.email];
      const dots = st.u.map((u, j) => '<i class="' + (!u ? 'lk' : st.s[j] ? 's' + st.s[j] : 'op') + (up && j < up && !u ? ' will' : '') + '"></i>').join('');
      return '<button class="tp-who' + (on ? ' on' : '') + (done ? ' done' : '') + '" data-e="' + esc(s.email) + '" role="checkbox" aria-checked="' + on + '"' + (done ? ' disabled' : '') + '>' +
        '<span class="tp-box">' + TP_ICON.tick + '</span><span class="tp-cn">' + esc(s.cls) + (s.no !== '' ? ' · ' + esc(s.no) : '') + '</span><span class="tp-nm">' + esc(s.name) + '</span>' +
        '<span class="tp-dots" aria-hidden="true">' + dots + '</span><span class="tp-sub">' + (done ? 'Already open' : 'Open to Island ' + (st.u.lastIndexOf(true) + 1)) + '</span></button>';
    }).join('');
    const can = S.filter(s => !(up && tpState(s, k, n).u.slice(0, up).every(Boolean))), nPick = can.filter(s => pick[s.email]).length, all = can.length && nPick === can.length;
    const who = '<section class="tp-card"><h2><span class="tp-n">2</span>Who<span class="tp-cnt">' + nPick + ' picked</span>' +
      '<button class="tp-all-b' + (all ? ' on' : '') + '"' + (can.length ? '' : ' disabled') + ' role="checkbox" aria-checked="' + !!all + '"><span class="tp-box">' + TP_ICON.tick + '</span>Select all</button></h2>' +
      (rows ? '<div class="tp-whos">' + rows + '</div>' : '<div class="empty">No students in ' + esc(TP.lv) + ' yet.</div>') +
      '<div class="tp-key"><i class="s3"></i>stars <i class="op"></i>open <i class="lk"></i>locked <i class="lk will"></i>will open</div></section>';
    const go = '<div class="tp-go"><button class="btn tp-open"' + (up && nPick ? '' : ' disabled') + '>' +
      (!up ? 'Pick an island first' : !nPick ? 'Pick students' : 'Open ' + (up > 1 ? 'Islands 1–' + up : 'Island 1') + ' for ' + nPick + (nPick > 1 ? ' students' : ' student')) + '</button></div>';
    return isl + who + go;
  }
  function tpGrant(D, k) {
    const key = TP.lv + ':' + k, up = TP.isl[key], sea = D.seas[k], pick = TP.pick[key] || {};
    const { S } = tpModel(D), list = S.filter(s => pick[s.email] && !tpState(s, k, sea.islands.length).u.slice(0, up).every(Boolean));
    if (!up || !list.length) return;
    pop({ title: 'Open islands?', mark: 'info', body: '<p class="cl-q">Open <b>' + (up > 1 ? 'Islands 1–' + up : 'Island 1') + '</b> of ' + esc(tpChap(sea.title)) + ' for <b>' + list.length + (list.length > 1 ? ' students' : ' student') + '</b>?</p>' +
        '<p class="cl-note">' + esc(list.slice(0, 6).map(s => s.name).join(', ') + (list.length > 6 ? ' and ' + (list.length - 6) + ' more' : '')) + '</p><p class="cl-note">Stars, coins and XP stay the same.</p>',
      acts: [{ id: 'no', t: 'Cancel', cls: 'cream' }, { id: 'yes', t: 'Open' }],
      on: { yes: () => {
        closeModal();
        call('grantIslands', sea.id, list.map(s => s.email), up).then(r => {
          const got = (r.changed || []).filter(c => c.opened > 0).length;
          toast(got ? 'Opened for ' + got + (got > 1 ? ' students' : ' student') : 'Already open', got ? 'ok' : 'info');
          TP.pick[key] = {}; tpLoad(TP.lv, true);
        }, e => toast((e && e.message) || 'Could not open. Try again.', 'bad'));
      } } });
  }

  const tpNone = () => '<section class="tp-card"><p class="tp-none">No ' + esc(TP.lv) + ' students have joined yet. They appear here after they sign in and pick their class.</p></section>';
  /* ---------- Progress: one chapter ---------- */
  function tpKpi(label, val, sub, bar) {
    return '<div class="tp-kpi"><span class="kl">' + label + '</span><b class="kv">' + val + '</b>' + (bar != null ? '<span class="tp-bar"><i style="width:' + Math.round(Math.max(0, Math.min(1, bar)) * 100) + '%"></i></span>' : '') + (sub ? '<span class="ks">' + sub + '</span>' : '') + '</div>';
  }
  function tpLive(D, rs, now) {
    const { S } = tpModel(D), t0 = new Date(now), multi = new Set(rs.map(r => r.k)).size > 1; t0.setHours(0, 0, 0, 0);
    const recent = rs.filter(r => now - r.t <= TP_LIVE), today = rs.filter(r => r.t >= t0.getTime());
    const on = {};
    recent.forEach(r => { on[r.si] = r; });
    S.forEach(s => { if (!on[s.i] && s.lastSeen && now - s.lastSeen <= TP_LIVE) on[s.i] = { t: s.lastSeen, app: true }; });
    const ids = Object.keys(on).sort((a, b) => on[b].t - on[a].t);
    const nowList = ids.length ? ids.map(i => { const r = on[i], s = S.find(x => x.i === +i); return '<button class="tp-lv-r" data-s="' + i + '">' + TP_ICON.live + '<span class="nm">' + esc(s.name) + '</span><span class="tp-mut">' +
        (r.app ? 'in the app' : (multi ? esc(tpChap(D.seas[r.k].title)) + ' · ' : '') + 'Island ' + (r.isl + 1) + ' · ' + r.stars + '★ · ' + tpPct(r.q ? r.f / r.q : null)) + '</span><span class="tp-ago">' + tpAgo(r.t, now, true) + '</span></button>'; }).join('')
      : '<p class="tp-none">Nobody right now.</p>';
    const feed = rs.slice(-6).reverse().map(r => { const s = S.find(x => x.i === r.si); return '<button class="tp-feed" data-s="' + r.si + '"><span class="tp-ago">' + tpAgo(r.t, now, true) + '</span><span class="nm">' + esc(s.name) + '</span><span class="tp-mut">' +
      (multi ? esc(tpChap(D.seas[r.k].title)) + ' · ' : '') + 'Island ' + (r.isl + 1) + '</span>' + tpStars(r.stars) + '<b>' + tpPct(r.q ? r.f / r.q : null) + '</b></button>'; }).join('');
    const todayS = {}; today.forEach(r => { todayS[r.si] = 1; });
    return '<section class="tp-card tp-live"><h2>' + TP_ICON.live + 'Live</h2><div class="tp-today"><span><b>' + ids.length + '</b> playing now</span><span><b>' + today.length + '</b> rounds today</span><span><b>' + Object.keys(todayS).length + '</b> students today</span><span><b>' + S.filter(s => tpDailyToday(s, now)).length + '<small>/' + S.length + '</small></b> daily review today</span><span><b>' + tpPct(tpAcc(today)) + '</b> first try today</span></div>' +
      '<div class="tp-lvl">' + nowList + '</div>' + (feed ? '<h3>Latest rounds</h3><div class="tp-feeds">' + feed + '</div>' : '') + '</section>';
  }
  function tpAttn(items, now) {
    items.sort((a, b) => b.f.sev - a.f.sev || String(a.s.name).localeCompare(b.s.name));
    const shown = items.slice(0, 10);
    return '<section class="tp-card tp-attn"><h2>Needs attention<span class="tp-cnt">' + items.length + '</span></h2>' +
      (shown.length ? '<div class="tp-at">' + shown.map(x => '<button class="tp-at-r" data-s="' + x.s.i + '">' + tpPill(x.f) + '<span class="nm">' + esc(x.s.name) + ' <span class="tp-mut">' + esc(x.s.cls) + '</span></span><span class="why">' + esc(x.f.why) + '</span></button>').join('') + '</div>' +
        (items.length > shown.length ? '<p class="tp-none">+ ' + (items.length - shown.length) + ' more in the student table</p>' : '') : '<p class="tp-none">' + TP_ICON.tick + ' Everyone is on track.</p>') + '</section>';
  }
  function tpSea(D, k) {
    const { S, R } = tpModel(D), now = D.now + (Date.now() - TP.at[TP.lv]), sea = D.seas[k], n = sea.islands.length;
    if (!S.length) return tpNone();
    const X = S.map(s => tpStu(s, D, k, now)), rs = R.filter(r => r.k === k), r7 = rs.filter(r => now - r.t <= 7 * TPD);
    const N = X.length, started = X.filter(x => x.started), med = tpMed(started.map(x => x.secq));
    const avgStars = N ? X.reduce((a, x) => a + x.stars, 0) / N : 0, time = rs.reduce((a, r) => a + r.sec, 0);
    const kpis = '<div class="tp-kpis">' +
      tpKpi('Started', started.length + '<small>/' + N + '</small>', N - started.length ? (N - started.length) + ' not started' : 'everyone', N ? started.length / N : 0) +
      tpKpi('Average stars', avgStars.toFixed(1) + '<small>/' + 3 * n + '</small>', 'per student', avgStars / (3 * n)) +
      tpKpi('Finished', X.filter(x => x.finished).length + '<small>/' + N + '</small>', 'a star on every island', N ? X.filter(x => x.finished).length / N : 0) +
      tpKpi('First-try accuracy', tpPct(tpAcc(rs)), 'last 7 days: ' + tpPct(tpAcc(r7))) +
      tpKpi('Rounds', rs.length, 'last 7 days: ' + r7.length) +
      tpKpi('Time played', tpMins(time), started.length ? '≈ ' + tpMins(time / started.length) + ' per student' : '') + '</div>';
    // islands
    const all = tpAcc(rs), rows = sea.islands.map((nm, j) => {
      const rj = rs.filter(r => r.isl === j), pl = {}; rj.forEach(r => { pl[r.si] = (pl[r.si] || 0) + 1; });
      const players = Object.keys(pl).length, cleared = X.filter(x => x.st.s[j] > 0).length, three = X.filter(x => x.st.s[j] === 3).length;
      const stuck = X.filter(x => (pl[x.s.i] || 0) >= 3 && x.st.s[j] <= 1 && !x.st.u[j + 1]).length;
      return { j, nm, rj, players, cleared, three, stuck, acc: tpAcc(rj), rpp: players ? rj.length / players : null, secq: tpSecQ(rj) };
    });
    const elig = rows.filter(r => r.players >= 3 && r.acc != null), hard = elig.length > 1 ? elig.reduce((a, b) => b.acc < a.acc ? b : a) : null;
    const bott = rows.filter(r => r.stuck >= 2).sort((a, b) => b.stuck - a.stuck)[0];
    const itab = '<section class="tp-card"><h2>Islands<span class="tp-sub2">whole ' + esc(TP.lv) + ' group · first try = right on the first answer</span></h2><div class="tp-tw"><table class="tp-t tp-it"><thead><tr><th class="l">Island</th><th>Played</th><th>Cleared</th><th>3★</th><th class="l w">First-try accuracy</th><th>Rounds<br>per player</th><th>Sec per<br>question</th><th class="l">Note</th></tr></thead><tbody>' +
      rows.map(r => '<tr data-tip="' + esc('Island ' + (r.j + 1) + ' ' + r.nm + ': ' + r.players + ' played, ' + r.cleared + ' cleared, ' + r.three + ' with 3★, ' + tpN(r.rj.length, 'round')) + '"><td class="l"><span class="tp-in">' + (r.j + 1) + '</span>' + esc(r.nm) + '</td><td>' + r.players + '</td><td>' + r.cleared + '</td><td>' + r.three + '</td>' +
        '<td class="l w">' + (r.acc == null ? '<span class="tp-mut">no rounds</span>' : '<span class="tp-hb"><i style="width:' + Math.round(r.acc * 100) + '%"></i>' + (all != null ? '<u style="left:' + Math.round(all * 100) + '%"></u>' : '') + '</span><b>' + tpPct(r.acc) + '</b>') + '</td>' +
        '<td>' + (r.rpp == null ? '–' : r.rpp.toFixed(1)) + '</td><td>' + (r.secq == null ? '–' : Math.round(r.secq)) + '</td><td class="l">' +
        (hard && hard.j === r.j ? '<span class="tp-pill bad">' + TP_ICON.bad + 'Hardest</span>' : '') + (r.stuck ? '<span class="tp-pill warn">' + TP_ICON.warn + r.stuck + ' stuck</span>' : '') + '</td></tr>').join('') +
      '</tbody></table></div><p class="tp-foot">The thin line in each bar is the chapter average (' + tpPct(all) + ').' +
      (hard ? ' Hardest island: <b>' + (hard.j + 1) + ' ' + esc(hard.nm) + '</b> (' + tpPct(hard.acc) + ').' : '') + (bott ? ' Most students stuck on <b>Island ' + (bott.j + 1) + '</b>.' : '') + '</p></section>';
    const attn = []; X.forEach(x => tpFlags(x, D, med, now, false).forEach(f => attn.push({ s: x.s, f })));
    return kpis + '<div class="tp-two">' + tpAttn(attn, now) + tpLive(D, rs, now) + '</div>' + itab + tpMist(D, k) + tpStorm(D, k) + tpWords(D, k) + tpTable(D, X, k, now, med);
  }
  /* sortable student table; tap a row for the report */
  /* Kraken: a student's best stars in one chapter (hearts left, 0–5); −1 = never fought (needs the new Code.gs) */
  const tpKst = (D, s, k) => { const v = (D.kstars || {})[s.i + '_' + k]; return v == null ? -1 : v; };
  function tpTable(D, X, k, now, med) {
    const key = TP.sort, dir = TP.dir, val = x => key === 'name' ? String(x.s.name) : key === 'stars' ? x.stars : key === 'acc' ? (x.acc == null ? -1 : x.acc) : key === 'rounds' ? x.rk.length : key === 'time' ? x.time : key === 'last' ? x.last : key === 'daily' ? tpDaily7(x.s, now) : key === 'kraken' ? tpKst(D, x.s, k) : null;
    const list = X.slice();
    if (key !== 'no') list.sort((a, b) => { const p = val(a), q = val(b); return (typeof p === 'string' ? p.localeCompare(q) : p - q) * dir; });
    else if (dir < 0) list.reverse();
    const th = (id, t, cls) => '<th class="tp-sort' + (cls ? ' ' + cls : '') + (key === id ? ' on' : '') + '" data-sort="' + id + '" aria-sort="' + (key === id ? (dir > 0 ? 'ascending' : 'descending') : 'none') + '">' + t + (key === id ? '<i>' + (dir > 0 ? '▲' : '▼') + '</i>' : '') + '</th>';
    const isAll = k === 'all';
    const cols = isAll ? D.seas.map(x => '<th class="tp-ch-h">' + esc(tpChap(x.title)) + '</th>').join('') : D.seas[k].islands.map((nm, j) => '<th class="tp-ih" title="' + esc(nm) + '">' + (j + 1) + '</th>').join('') + th('kraken', 'Kraken', 'tp-kh');
    const rows = list.map(x => {
      let cells;
      if (isAll) cells = x.per.map(p => { const f = p.max ? p.stars / p.max : 0; return '<td class="tp-chc" data-tip="' + esc(tpChap(D.seas[p.k].title) + ': ' + p.stars + '/' + p.max + ' stars · ' + tpN(p.rk.length, 'round') + ' · ' + tpPct(p.acc) + ' first try') + '"><span class="tp-mb"><i style="width:' + Math.round(f * 100) + '%"></i></span><span class="v">' + (p.started ? Math.round(f * 100) + '%' : '–') + '</span></td>'; }).join('');
      else cells = x.st.u.map((u, j) => { const rj = x.rk.filter(r => r.isl === j), sj = x.st.s[j];
        const c = !u ? 'lk' : sj ? 's' + sj : rj.length ? 's0' : 'op';
        return '<td class="tp-hc"><span class="tp-h ' + c + '" data-tip="' + esc('Island ' + (j + 1) + ' ' + D.seas[k].islands[j] + ' · ' + (!u ? 'locked' : sj + '★ · ' + tpN(rj.length, 'round') + (rj.length ? ' · ' + tpPct(tpAcc(rj)) + ' first try' : ''))) + '">' + (c === 'lk' ? '' : c === 'op' ? '' : sj) + '</span></td>'; }).join('');
      if (!isAll) { const ks = tpKst(D, x.s, k); cells += '<td class="tp-kc">' + (ks < 0 ? '<span class="tp-mut">–</span>' : '<span class="tp-kst" data-tip="' + esc('Kraken: best ' + ks + ' of 5 stars') + '">' + ks + '<small>/5</small><i>★</i></span>') + '</td>'; }
      const old = x.last && now - x.last >= 7 * TPD;
      return '<tr class="tp-sr" data-s="' + x.s.i + '"><td class="tp-cn">' + esc(x.s.cls) + (x.s.no !== '' ? ' · ' + esc(x.s.no) : '') + '</td><td class="l tp-nmc">' + esc(x.s.name) + '</td>' + cells +
        '<td><b>' + x.stars + '</b><small>/' + x.max + '</small></td><td>' + tpPct(x.acc) + '</td><td class="tp-rnd">' + x.rk.length + '</td><td class="tp-time">' + (x.time ? tpMins(x.time) : '–') + '</td><td>' + (tpDaily7(x.s, now) ? tpDaily7(x.s, now) + '<small>/7</small>' : '<span class="tp-mut">–</span>') + '</td><td class="' + (old ? 'tp-old' : '') + '">' + (old ? TP_ICON.warn : '') + tpAgo(x.last, now, true) + '</td></tr>';
    }).join('');
    return '<section class="tp-card"><h2>Students<span class="tp-sub2">tap a student for the full report · tap a heading to sort</span></h2><div class="tp-tw"><table class="tp-t tp-stab' + (isAll ? ' all' : '') + '"><thead><tr>' + th('no', 'Class') + th('name', 'Name', 'l') + cols +
      th('stars', 'Stars') + th('acc', 'First try') + th('rounds', 'Rounds', 'tp-rnd') + th('time', 'Time', 'tp-time') + th('daily', 'Daily<br>7 days') + th('last', 'Last active') + '</tr></thead><tbody>' + (rows || '<tr><td colspan="20" class="tp-none">No students yet.</td></tr>') + '</tbody></table></div>' +
      (isAll ? '' : '<div class="tp-key"><i class="s1"></i>1★ <i class="s2"></i>2★ <i class="s3"></i>3★ <i class="s0"></i>played, no star <i class="op"></i>open <i class="lk"></i>locked</div>') + '</section>';
  }
  /* ---------- Progress: all chapters of the level ---------- */
  function tpAll(D) {
    const { S, R } = tpModel(D), now = D.now + (Date.now() - TP.at[TP.lv]), N = S.length;
    if (!N) return tpNone();
    const per = S.map(s => D.seas.map((_, k) => tpStu(s, D, k, now)));
    const r7 = R.filter(r => now - r.t <= 7 * TPD), act7 = {}; r7.forEach(r => { act7[r.si] = 1; });
    const totStars = per.reduce((a, p) => a + p.reduce((b, x) => b + x.stars, 0), 0), maxStars = D.seas.reduce((a, x) => a + 3 * x.islands.length, 0);
    const kpis = '<div class="tp-kpis">' +
      tpKpi('Students', N, Object.keys(act7).length + ' active in the last 7 days', N ? Object.keys(act7).length / N : 0) +
      tpKpi('Stars collected', N ? Math.round(totStars / N) + '<small>/' + maxStars + '</small>' : '0', 'average per student', N ? totStars / N / maxStars : 0) +
      tpKpi('First-try accuracy', tpPct(tpAcc(R)), 'last 7 days: ' + tpPct(tpAcc(r7))) +
      tpKpi('Rounds', R.length, 'last 7 days: ' + r7.length) +
      tpKpi('Time played', tpMins(R.reduce((a, r) => a + r.sec, 0)), 'all chapters') +
      tpKpi('Finished a chapter', per.filter(p => p.some(x => x.finished)).length + '<small>/' + N + '</small>', 'a star on every island', N ? per.filter(p => p.some(x => x.finished)).length / N : 0) + '</div>';
    const crow = D.seas.map((sea, k) => {
      const X = per.map(p => p[k]), st = X.filter(x => x.started), rk = R.filter(r => r.k === k), avg = N ? X.reduce((a, x) => a + x.stars, 0) / N / (3 * sea.islands.length) : 0;
      let hard = null;
      sea.islands.forEach((nm, j) => { const rj = rk.filter(r => r.isl === j), pl = {}; rj.forEach(r => { pl[r.si] = 1; }); const a = tpAcc(rj); if (Object.keys(pl).length >= 3 && a != null && (!hard || a < hard.a)) hard = { j, nm, a }; });
      const bc = bookColor(sea.title);
      return '<tr class="tp-cr" data-k="' + k + '"><td class="l"><span class="tp-cb" style="--bc:' + (bc ? bc.p : '#3E8EDE') + '">' + esc(tpChap(sea.title)) + '</span>' + esc(sea.name) + '</td><td>' + st.length + '<small>/' + N + '</small></td>' +
        '<td class="l w"><span class="tp-hb"><i style="width:' + Math.round(avg * 100) + '%"></i></span><b>' + tpPct(avg) + '</b></td><td class="tp-fin">' + X.filter(x => x.finished).length + '</td><td>' + tpPct(tpAcc(rk)) + '</td><td>' + rk.filter(r => now - r.t <= 7 * TPD).length + '</td>' +
        '<td class="l">' + (hard ? '<span class="tp-in">' + (hard.j + 1) + '</span>' + esc(hard.nm) + ' <span class="tp-mut">' + tpPct(hard.a) + '</span>' : '<span class="tp-mut">–</span>') + '</td></tr>';
    }).join('');
    const ctab = '<section class="tp-card"><h2>Chapters<span class="tp-sub2">tap a chapter to open it</span></h2><div class="tp-tw"><table class="tp-t"><thead><tr><th class="l">Chapter</th><th>Started</th><th class="l w">Stars collected (average)</th><th class="tp-fin">Finished</th><th>First try</th><th>Rounds<br>last 7 days</th><th class="l">Hardest island</th></tr></thead><tbody>' + crow + '</tbody></table></div></section>';
    const attn = [], meds = D.seas.map((_, k) => tpMed(per.map(p => p[k]).filter(x => x.started).map(x => x.secq)));
    S.forEach((s, i) => {
      const p = per[i], last = s.rounds.length ? s.rounds[s.rounds.length - 1].t : 0;
      if (!s.rounds.length) { attn.push({ s, f: { sev: 1, tag: 'Not started', cls: 'info', why: 'No rounds in any chapter yet' } }); return; }
      if (now - last >= 7 * TPD) attn.push({ s, f: { sev: 2, tag: 'Inactive', cls: 'warn', why: 'Last played ' + tpAgo(last, now) } });
      p.forEach((x, k) => tpFlags(x, D, meds[k], now, true).filter(f => f.tag !== 'Inactive').forEach(f => attn.push({ s, f })));
    });
    const X = S.map((s, i) => { const p = per[i], rk = s.rounds; return { s, per: p, rk, stars: p.reduce((a, x) => a + x.stars, 0), max: maxStars, acc: tpAcc(rk), time: rk.reduce((a, r) => a + r.sec, 0), last: rk.length ? rk[rk.length - 1].t : 0 }; });
    return kpis + '<div class="tp-two">' + tpAttn(attn, now) + tpLive(D, R, now) + '</div>' + ctab + tpTable(D, X, 'all', now);
  }

  /* ---------- one student's report ---------- */
  function tpTrend(rs, avg) {
    if (!rs.length) return '<p class="tp-none">No rounds yet.</p>';
    const W = 520, H = 180, L = 46, Rr = 80, T = 12, B = 26, w = W - L - Rr, h = H - T - B, n = rs.length;
    const X = i => L + (n === 1 ? w / 2 : i * w / (n - 1)), Y = v => T + h * (1 - v);
    let g = '';
    [0, 0.5, 1].forEach(v => { g += '<line x1="' + L + '" x2="' + (L + w) + '" y1="' + Y(v) + '" y2="' + Y(v) + '" class="gr"/><text x="' + (L - 6) + '" y="' + (Y(v) + 4) + '" class="ax" text-anchor="end">' + Math.round(v * 100) + '%</text>'; });
    if (avg != null) g += '<line x1="' + L + '" x2="' + (L + w) + '" y1="' + Y(avg) + '" y2="' + Y(avg) + '" class="ref"/><text x="' + (L + w + 6) + '" y="' + (Y(avg) + 4) + '" class="ax">group ' + tpPct(avg) + '</text>';
    const pts = rs.map((r, i) => [X(i), Y(r.q ? r.f / r.q : 0)]);
    g += '<polyline points="' + pts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ') + '" class="ln"/>';
    g += rs.map((r, i) => '<circle cx="' + pts[i][0].toFixed(1) + '" cy="' + pts[i][1].toFixed(1) + '" r="4.5" class="pt"/><rect x="' + (pts[i][0] - Math.max(8, w / n / 2)).toFixed(1) + '" y="' + T + '" width="' + Math.max(16, w / n).toFixed(1) + '" height="' + h + '" class="hit" data-tip="' + esc(tpDay(r.t) + ' · Island ' + (r.isl + 1) + ' · ' + r.stars + '★ · ' + tpPct(r.q ? r.f / r.q : 0) + ' first try') + '"/>').join('');
    g += '<text x="' + L + '" y="' + (H - 6) + '" class="ax">' + esc(tpDay(rs[0].t)) + '</text><text x="' + (L + w) + '" y="' + (H - 6) + '" class="ax" text-anchor="end">' + esc(tpDay(rs[n - 1].t)) + '</text>';
    return '<svg class="tp-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="First-try accuracy of the last ' + n + ' rounds">' + g + '</svg>';
  }
  function tpDays(rs, now) {
    const W = 520, H = 180, L = 28, Rr = 8, T = 14, B = 26, w = W - L - Rr, h = H - T - B, days = [];
    const d0 = new Date(now); d0.setHours(0, 0, 0, 0);
    for (let i = 13; i >= 0; i--) { const a = d0.getTime() - i * TPD; days.push({ a, n: rs.filter(r => r.t >= a && r.t < a + TPD).length }); }
    const mx = Math.max(1, ...days.map(d => d.n)), bw = w / 14;
    let g = '<line x1="' + L + '" x2="' + (L + w) + '" y1="' + (T + h) + '" y2="' + (T + h) + '" class="gr"/><text x="' + (L - 6) + '" y="' + (T + 4) + '" class="ax" text-anchor="end">' + mx + '</text><text x="' + (L - 6) + '" y="' + (T + h + 4) + '" class="ax" text-anchor="end">0</text>';
    days.forEach((d, i) => {
      const x = L + i * bw + 1, bwid = bw - 2, bh = d.n ? Math.max(4, h * d.n / mx) : 0, y = T + h - bh, rr = Math.min(4, bh);
      if (bh) g += '<path d="M' + x.toFixed(1) + ' ' + (T + h) + 'V' + (y + rr).toFixed(1) + 'Q' + x.toFixed(1) + ' ' + y.toFixed(1) + ' ' + (x + rr).toFixed(1) + ' ' + y.toFixed(1) + 'H' + (x + bwid - rr).toFixed(1) + 'Q' + (x + bwid).toFixed(1) + ' ' + y.toFixed(1) + ' ' + (x + bwid).toFixed(1) + ' ' + (y + rr).toFixed(1) + 'V' + (T + h) + 'Z" class="bar"/>';
      g += '<rect x="' + (L + i * bw) + '" y="' + T + '" width="' + bw + '" height="' + h + '" class="hit" data-tip="' + esc(tpDay(d.a) + ' · ' + d.n + (d.n === 1 ? ' round' : ' rounds')) + '"/>';
      if (i % 2 === 1 || i === 13) g += '<text x="' + (L + i * bw + bw / 2).toFixed(1) + '" y="' + (H - 6) + '" class="ax" text-anchor="middle">' + new Date(d.a).getDate() + '</text>';
    });
    return '<svg class="tp-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Rounds per day, last 14 days">' + g + '</svg>';
  }
  function tpReport(D) {
    const { S, R } = tpModel(D), s = S.find(x => x.i === TP.rep);
    if (!s) return '';
    const now = D.now + (Date.now() - TP.at[TP.lv]), k = TP.sea[TP.lv] === 'all' ? 'all' : TP.sea[TP.lv] || 0;
    const rs = k === 'all' ? s.rounds : s.rounds.filter(r => r.k === k), grs = k === 'all' ? R : R.filter(r => r.k === k);
    const acc = tpAcc(rs), gacc = tpAcc(grs), last = rs.length ? rs[rs.length - 1].t : 0, finds = [];
    let tiles, table;
    if (k === 'all') {
      const per = D.seas.map((_, kk) => tpStu(s, D, kk, now)), st = per.reduce((a, x) => a + x.stars, 0), mx = per.reduce((a, x) => a + x.max, 0);
      tiles = tpKpi('Stars', st + '<small>/' + mx + '</small>', 'all chapters', mx ? st / mx : 0);
      table = '<table class="tp-t"><thead><tr><th class="l">Chapter</th><th class="l w">Stars</th><th>Rounds</th><th>First try</th><th>Time</th><th>Last played</th></tr></thead><tbody>' +
        per.map(x => '<tr><td class="l"><span class="tp-cb" style="--bc:' + ((bookColor(D.seas[x.k].title) || {}).p || '#3E8EDE') + '">' + esc(tpChap(D.seas[x.k].title)) + '</span>' + esc(D.seas[x.k].name) + '</td><td class="l w"><span class="tp-hb"><i style="width:' + Math.round(x.stars / x.max * 100) + '%"></i></span><b>' + x.stars + '/' + x.max + '</b></td><td>' + x.rk.length + '</td><td>' + tpPct(x.acc) + '</td><td>' + (x.time ? tpMins(x.time) : '–') + '</td><td>' + tpAgo(x.last, now, true) + '</td></tr>').join('') + '</tbody></table>';
      per.forEach(x => tpFlags(x, D, null, now, true).forEach(f => { if (f.tag !== 'Rushing') finds.push(f); }));
    } else {
      const x = tpStu(s, D, k, now), sea = D.seas[k], med = tpMed(S.map(y => tpStu(y, D, k, now)).filter(y => y.started).map(y => y.secq));
      tiles = tpKpi('Stars', x.stars + '<small>/' + x.max + '</small>', x.cleared + ' of ' + x.n + ' islands cleared', x.stars / x.max);
      table = '<table class="tp-t"><thead><tr><th class="l">Island</th><th>Stars</th><th>Rounds</th><th class="l w">First try (all rounds)</th><th>Best round</th><th>Sec per<br>question</th><th>Last played</th></tr></thead><tbody>' +
        sea.islands.map((nm, j) => { const rj = x.rk.filter(r => r.isl === j), a = tpAcc(rj), gj = tpAcc(grs.filter(r => r.isl === j)), best = rj.length ? Math.max(...rj.map(r => r.q ? r.f / r.q : 0)) : null;
          return '<tr class="' + (x.st.u[j] ? '' : 'tp-lkr') + '"><td class="l"><span class="tp-in">' + (j + 1) + '</span>' + esc(nm) + '</td><td>' + (x.st.u[j] ? '<span class="tp-h ' + (x.st.s[j] ? 's' + x.st.s[j] : rj.length ? 's0' : 'op') + '">' + (x.st.s[j] || (rj.length ? '0' : '')) + '</span>' : '<span class="tp-h lk"></span>') + '</td><td>' + rj.length + '</td>' +
            '<td class="l w">' + (a == null ? '<span class="tp-mut">' + (x.st.u[j] ? 'not played' : 'locked') + '</span>' : '<span class="tp-hb"><i style="width:' + Math.round(a * 100) + '%"></i>' + (gj != null ? '<u style="left:' + Math.round(gj * 100) + '%"></u>' : '') + '</span><b>' + tpPct(a) + '</b>') + '</td>' +
            '<td>' + tpPct(best) + '</td><td>' + (rj.length ? Math.round(tpSecQ(rj)) : '–') + '</td><td>' + (rj.length ? tpAgo(rj[rj.length - 1].t, now, true) : '–') + '</td></tr>'; }).join('') + '</tbody></table><p class="tp-foot">The thin line in each bar is the group average for that island.</p>';
      tpFlags(x, D, med, now, false).forEach(f => finds.push(f));
      // weakest island vs group, a clear trend, and what went well
      let weak = null;
      sea.islands.forEach((nm, j) => { const rj = x.rk.filter(r => r.isl === j), a = tpAcc(rj), gj = tpAcc(grs.filter(r => r.isl === j)); if (rj.length && a != null && gj != null && gj - a >= 0.1 && (!weak || gj - a > weak.d)) weak = { j, nm, a, gj, d: gj - a }; });
      if (weak) finds.push({ sev: 1, tag: 'Weakest', cls: 'warn', why: 'Island ' + (weak.j + 1) + ' ' + weak.nm + ': ' + tpPct(weak.a) + ' first try (group ' + tpPct(weak.gj) + ')' });
      const three = x.st.s.map((v, j) => v === 3 ? j + 1 : 0).filter(Boolean);
      if (three.length) finds.push({ sev: 0, tag: 'Strong', cls: 'good', why: '3★ on ' + (three.length === x.n ? 'every island' : 'Island ' + three.join(', ')) });
    }
    const l10 = rs.slice(-10);
    if (l10.length >= 6) { const a1 = tpAcc(l10.slice(0, Math.floor(l10.length / 2))), a2 = tpAcc(l10.slice(Math.floor(l10.length / 2))); if (Math.abs(a2 - a1) >= 0.1) finds.push({ sev: 0, tag: a2 > a1 ? 'Improving' : 'Dropping', cls: a2 > a1 ? 'good' : 'warn', why: 'First try ' + tpPct(a1) + ' → ' + tpPct(a2) + ' over the last ' + l10.length + ' rounds' }); }
    const d7 = tpDaily7(s, now);
    finds.push(d7 >= 4 ? { sev: 0, tag: 'Daily review', cls: 'good', why: 'Done on ' + d7 + ' of the last 7 days' } : d7 ? { sev: 0, tag: 'Daily review', cls: 'info', why: 'Done on ' + d7 + ' of the last 7 days' } : { sev: 1, tag: 'Daily review', cls: 'warn', why: 'Not done in the last 7 days' });
    if (!rs.length) finds.push({ sev: 1, tag: 'Not started', cls: 'info', why: k === 'all' ? 'No rounds yet' : 'No rounds in this chapter yet' });
    const good = '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="7" fill="currentColor"/><path d="M4.6 8.3l2.2 2.2 4.6-4.8" fill="none" stroke="#fff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    const pill = f => '<span class="tp-pill ' + f.cls + '">' + (f.cls === 'good' ? good : TP_ICON[f.cls]) + f.tag + '</span>';
    finds.sort((a, b) => b.sev - a.sev);
    const recent = rs.slice(-8).reverse().map(r => '<tr><td class="l">' + esc(tpDay(r.t)) + ' <span class="tp-mut">' + new Date(r.t).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }) + '</span></td><td class="l">' + (k === 'all' ? esc(tpChap(D.seas[r.k].title)) + ' · ' : '') + 'Island ' + (r.isl + 1) + ' ' + esc(D.seas[r.k].islands[r.isl] || '') + '</td><td>' + tpStars(r.stars) + '</td><td>' + r.f + '/' + r.q + '</td><td>' + tpMins(r.sec) + '</td></tr>').join('');
    return '<div class="tp-rep" role="dialog" aria-label="Student report"><div class="tp-rh"><div><h2>' + esc(s.name) + '</h2><p>' + esc(s.cls) + (s.no !== '' ? ' · No. ' + esc(s.no) : '') + ' · ' + esc(k === 'all' ? 'All chapters' : tpChap(D.seas[k].title) + ' ' + D.seas[k].name) + '</p></div>' +
      '<button class="tp-x" aria-label="Close">' + TP_ICON.x + '</button></div><div class="tp-rb">' +
      '<div class="tp-kpis">' + tiles + tpKpi('First-try accuracy', tpPct(acc), 'group ' + tpPct(gacc)) + tpKpi('Rounds', rs.length, rs.filter(r => now - r.t <= 7 * TPD).length + ' in the last 7 days') + tpKpi('Time played', tpMins(rs.reduce((a, r) => a + r.sec, 0)), rs.length ? Math.round(tpSecQ(rs)) + ' s per question' : '') + tpKpi('Last active', tpAgo(Math.max(last, s.lastSeen || 0), now, true), last ? 'last round ' + tpAgo(last, now) : 'no rounds') + tpKpi('Level', 'Lv ' + s.level, s.xp + ' XP in total') + '</div>' +
      '<section class="tp-card"><h2>Findings</h2>' + (finds.length ? '<div class="tp-finds">' + finds.map(f => '<div class="tp-fd">' + pill(f) + '<span>' + esc(f.why) + '</span></div>').join('') + '</div>' : '<p class="tp-none">Nothing stands out.</p>') + '</section>' +
      '<div class="tp-two"><section class="tp-card"><h2>First-try accuracy<span class="tp-sub2">' + (rs.length === 1 ? 'one round' : 'last ' + Math.min(20, rs.length) + ' rounds') + '</span></h2>' + tpTrend(rs.slice(-20), gacc) + '</section><section class="tp-card"><h2>Rounds per day<span class="tp-sub2">last 14 days</span></h2>' + tpDays(rs, now) + '</section></div>' +
      '<section class="tp-card"><h2>' + (k === 'all' ? 'Chapters' : 'Islands') + '</h2><div class="tp-tw">' + table + '</div></section>' +
      (recent ? '<section class="tp-card"><h2>Recent rounds</h2><div class="tp-tw"><table class="tp-t"><thead><tr><th class="l">When</th><th class="l">Island</th><th>Stars</th><th>First try</th><th>Time</th></tr></thead><tbody>' + recent + '</tbody></table></div></section>' : '') +
      '</div></div>';
  }

  /* ---------- taps ---------- */
  function tpWire(R, D) {
    $('.tp-back', R).addEventListener('click', () => { TP.rep = null; show('set'); });
    $$('.tp-op:not(.own)', R).forEach(b => b.addEventListener('click', () => tpOpenSet(b.dataset.sea, b.dataset.lv, !b.classList.contains('on'))));
    $$('.tp-spw', R).forEach(b => b.addEventListener('click', () => {
      const id = b.dataset.sea, set = (WORD_SETS[id] || []).map(o => o.w), M = (TP.open && TP.open.spell) || {}, cur = Array.isArray(M[id]) ? M[id] : wSpellDef(id), w = b.dataset.w;
      tpSpellSet(id, set.filter(x => x === w ? cur.indexOf(x) < 0 : cur.indexOf(x) >= 0));
    }));
    $$('.tp-wo', R).forEach(b => b.addEventListener('click', () => tpWordOpenSet(b.dataset.ch, b.dataset.lv, !b.classList.contains('on'))));
    $$('.tp-spall', R).forEach(b => b.addEventListener('click', () => tpSpellSet(b.dataset.sea, b.dataset.all === '1' ? (WORD_SETS[b.dataset.sea] || []).map(o => o.w) : [])));
    $$('.tp-seg button', R).forEach(b => b.addEventListener('click', () => { if (TP.page === b.dataset.p) return; TP.page = b.dataset.p; TP.rep = null; renderTeach(); $('.tp-main', R).scrollTop = 0; if (TP.page === 'progress') tpLoad('', true); }));
    const ref = $('.tp-ref', R); if (ref) ref.addEventListener('click', () => tpLoad(TP.lv, true));
    const rt = $('.tp-retry', R); if (rt) rt.addEventListener('click', () => tpLoad(TP.lv));
    $$('.tp-lv', R).forEach(b => b.addEventListener('click', () => { const l = b.dataset.lv; if (l === TP.lv) return; TP.lv = l; TP.rep = null; renderTeach(); $('.tp-main', R).scrollTop = 0; if (!TP.data[l] && !TP.busy) tpLoadOne(l); }));
    $$('.tp-ch', R).forEach(b => b.addEventListener('click', () => { TP.sea[TP.lv] = b.dataset.k === 'all' ? 'all' : +b.dataset.k; TP.rep = null; renderTeach(); }));
    $$('.tp-cr', R).forEach(b => b.addEventListener('click', () => { TP.sea[TP.lv] = +b.dataset.k; renderTeach(); $('.tp-main', R).scrollTop = 0; }));
    if (!D) return;
    const k = TP.sea[TP.lv], key = TP.lv + ':' + k;
    $$('.tp-isl', R).forEach(b => b.addEventListener('click', () => { TP.isl[key] = +b.dataset.up; renderTeach(); }));
    $$('.tp-who', R).forEach(b => b.addEventListener('click', () => { const p = TP.pick[key] || (TP.pick[key] = {}); p[b.dataset.e] = !p[b.dataset.e]; renderTeach(); }));
    const ab = $('.tp-all-b', R); if (ab) ab.addEventListener('click', () => {
      const p = TP.pick[key] || (TP.pick[key] = {}), on = ab.classList.contains('on');
      $$('.tp-who:not(.done)', R).forEach(b => { p[b.dataset.e] = !on; });
      renderTeach();
    });
    const go = $('.tp-open', R); if (go) go.addEventListener('click', () => tpGrant(D, k));
    $$('.tp-sm', R).forEach(b => b.addEventListener('click', () => tpStormSet(+b.dataset.k, { mode: b.dataset.mode })));
    $$('.tp-sn', R).forEach(b => b.addEventListener('click', () => tpStormSet(+b.dataset.k, { need: +b.dataset.need })));
    $$('.tp-sort', R).forEach(h => h.addEventListener('click', () => { const s = h.dataset.sort; if (TP.sort === s) TP.dir = -TP.dir; else { TP.sort = s; TP.dir = s === 'no' || s === 'name' ? 1 : -1; } renderTeach(); }));
    $$('[data-s]', R).forEach(b => b.addEventListener('click', () => { TP.rep = +b.dataset.s; renderTeach(); }));
    const x = $('.tp-x', R); if (x) x.addEventListener('click', () => { TP.rep = null; renderTeach(); });
  }
  /* one small tooltip for every number on the page (mouse hover, or a tap on the iPad) */
  (function () {
    let tip = null, hideT = 0;
    const put = (el, e) => {
      if (!tip) { tip = document.createElement('div'); tip.className = 'tp-tip'; document.body.appendChild(tip); }
      tip.textContent = el.dataset.tip; tip.hidden = false;
      const b = document.body.getBoundingClientRect(), z = (b.width / document.body.offsetWidth) || 1;
      const x = (e.clientX - b.left) / z, y = (e.clientY - b.top) / z, w = tip.offsetWidth, W = document.body.offsetWidth;
      tip.style.left = Math.max(8, Math.min(W - w - 8, x - w / 2)) + 'px'; tip.style.top = Math.max(8, y - tip.offsetHeight - 14) + 'px';
      clearTimeout(hideT); if (e.pointerType !== 'mouse') hideT = setTimeout(() => { tip.hidden = true; }, 2600);
    };
    document.addEventListener('pointerover', e => { const el = e.target.closest && e.target.closest('#mxTeach [data-tip]'); if (el && e.pointerType === 'mouse') put(el, e); else if (tip && e.pointerType === 'mouse') tip.hidden = true; });
    document.addEventListener('pointerdown', e => { const el = e.target.closest && e.target.closest('#mxTeach [data-tip]'); if (el) put(el, e); else if (tip) tip.hidden = true; }, true);
    document.addEventListener('scroll', () => { if (tip) tip.hidden = true; }, true);
  })();

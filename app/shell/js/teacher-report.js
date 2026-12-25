  /* ===================== Teacher page: one student's report ===================== */
  function tpTrend(rs, avg) {
    if (!rs.length) return '<p class="tp-none">No rounds yet.</p>';
    const W = 520, H = 180, L = 46, Rr = 80, T = 12, B = 26, w = W - L - Rr, h = H - T - B, n = rs.length;
    const X = i => L + (n === 1 ? w / 2 : i * w / (n - 1)), Y = v => T + h * (1 - v);
    let g = '';
    [0, 0.5, 1].forEach(v => { g += '<line x1="' + L + '" x2="' + (L + w) + '" y1="' + Y(v) + '" y2="' + Y(v) + '" class="gr"/><text x="' + (L - 6) + '" y="' + (Y(v) + 4) + '" class="ax" text-anchor="end">' + Math.round(v * 100) + '%</text>'; });
    if (avg != null) g += '<line x1="' + L + '" x2="' + (L + w) + '" y1="' + Y(avg) + '" y2="' + Y(avg) + '" class="ref"/><text x="' + (L + w + 6) + '" y="' + (Y(avg) + 4) + '" class="ax">group ' + tpPct(avg) + '</text>';
    const pts = rs.map((r, i) => [X(i), Y(r.q ? r.f / r.q : 0)]);
    g += '<polyline points="' + pts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ') + '" class="ln"/>';
    g += rs.map((r, i) => '<circle cx="' + pts[i][0].toFixed(1) + '" cy="' + pts[i][1].toFixed(1) + '" r="4.5" class="pt"/><rect x="' + (pts[i][0] - Math.max(8, w / n / 2)).toFixed(1) + '" y="' + T + '" width="' + Math.max(16, w / n).toFixed(1) + '" height="' + h + '" class="hit" data-tip="' + esc(tpDay(r.t) + ', Island ' + (r.isl + 1) + ', ' + r.stars + '★, ' + tpPct(r.q ? r.f / r.q : 0) + ' first try') + '"/>').join('');
    g += '<text x="' + L + '" y="' + (H - 6) + '" class="ax">' + esc(tpDay(rs[0].t)) + '</text><text x="' + (L + w) + '" y="' + (H - 6) + '" class="ax" text-anchor="end">' + esc(tpDay(rs[n - 1].t)) + '</text>';
    return '<svg class="tp-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="First-try accuracy of the last ' + n + ' rounds">' + g + '</svg>';
  }
  function tpDays(rs, now, who) {                             // who: students each day, else rounds each day
    const W = 520, H = 180, L = 28, Rr = 8, T = 14, B = 26, w = W - L - Rr, h = H - T - B, days = [];
    const d0 = new Date(now); d0.setHours(0, 0, 0, 0);
    for (let i = 13; i >= 0; i--) { const a = d0.getTime() - i * TPD; const d = rs.filter(r => r.t >= a && r.t < a + TPD); days.push({ a, n: who ? new Set(d.map(r => r.si)).size : d.length }); }
    const mx = Math.max(1, ...days.map(d => d.n)), bw = w / 14;
    let g = '<line x1="' + L + '" x2="' + (L + w) + '" y1="' + (T + h) + '" y2="' + (T + h) + '" class="gr"/><text x="' + (L - 6) + '" y="' + (T + 4) + '" class="ax" text-anchor="end">' + mx + '</text><text x="' + (L - 6) + '" y="' + (T + h + 4) + '" class="ax" text-anchor="end">0</text>';
    days.forEach((d, i) => {
      const x = L + i * bw + 1, bwid = bw - 2, bh = d.n ? Math.max(4, h * d.n / mx) : 0, y = T + h - bh, rr = Math.min(4, bh);
      if (bh) g += '<path d="M' + x.toFixed(1) + ' ' + (T + h) + 'V' + (y + rr).toFixed(1) + 'Q' + x.toFixed(1) + ' ' + y.toFixed(1) + ' ' + (x + rr).toFixed(1) + ' ' + y.toFixed(1) + 'H' + (x + bwid - rr).toFixed(1) + 'Q' + (x + bwid).toFixed(1) + ' ' + y.toFixed(1) + ' ' + (x + bwid).toFixed(1) + ' ' + (y + rr).toFixed(1) + 'V' + (T + h) + 'Z" class="bar"/>';
      g += '<rect x="' + (L + i * bw) + '" y="' + T + '" width="' + bw + '" height="' + h + '" class="hit" data-tip="' + esc(tpDay(d.a) + ', ' + tpN(d.n, who ? 'student' : 'round')) + '"/>';
      if (i % 2 === 1 || i === 13) g += '<text x="' + (L + i * bw + bw / 2).toFixed(1) + '" y="' + (H - 6) + '" class="ax" text-anchor="middle">' + new Date(d.a).getDate() + '</text>';
    });
    return '<svg class="tp-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Rounds per day, last 14 days">' + g + '</svg>';
  }
  function tpReport(D) {
    const G = tpGroup(D), l = G.people, at = l.findIndex(p => p.s.i === TP.rep); if (at < 0) return '';
    const p = l[at], s = p.s, now = G.now, gacc = tpAcc(G.R), step = d => l[(at + d + l.length) % l.length].s.i, W = (D.wordStu || []).find(w => w[0] === s.i);
    const nm = x => tpChap(D.seas[x.k].title) + ' ' + x.nm, low = p.low.filter(x => !x.boss), good = p.good.filter(x => !x.boss).sort((a, b) => b.a - a.a || b.t - a.t);
    /* in one or two sentences */
    const say = !p.rs.length ? 'Has not played yet.' : (p.r7.length ? 'Played on <b>' + tpN(p.d7, 'day') + '</b> this week (' + tpN(p.r7.length, 'round') + ').' : 'Has not played for <b>' + tpAgo(p.last, now).replace(' ago', '') + '</b>.') +
      ' Gets <b>' + tpPct(p.a5) + '</b> right at the first try now' + (p.trend == null || Math.abs(p.trend) < .1 ? '' : p.trend > 0 ? ', going up' : ', going down') + ' (group ' + tpPct(gacc) + ').' + (low.length ? ' Practise next: <b>' + esc(nm(low[0])) + '</b>.' : '');
    /* a short Chinese note for WhatsApp, a report or a parent */
    const note = s.name + '（' + s.cls + (s.no !== '' ? ' ' + s.no + ' 號' : '') + '）\n' + (!p.rs.length ? '仍未開始使用 Mathlantis。' : '過去 7 日：玩了 ' + p.d7 + ' 天，共 ' + p.r7.length + ' 個回合。\n最近 5 個回合首次答對率：' + tpPct(p.a5) + '（全組平均 ' + tpPct(gacc) + '）。' +
      (good.length ? '\n做得好：' + good.slice(0, 3).map(nm).join('、') + '。' : '') + (low.length ? '\n需要多練習：' + low.slice(0, 3).map(nm).join('、') + '。' : ''));
    const kp = '<div class="tp-kpis tn-k6">' + tpKpi('First try now', tpPct(p.a5), 'group ' + tpPct(gacc), p.a5 || 0) + tpKpi('Days this week', p.d7 + '<small>/7</small>', tpN(p.r7.length, 'round'), p.d7 / 7) + tpKpi('Stars', p.stars + '<small>/' + p.max + '</small>', '', p.max ? p.stars / p.max : 0) + tpKpi('Daily Review', p.daily + '<small>/7</small>', 'days this week', p.daily / 7) + tpKpi('Words known', W ? W[2] + '<small>/' + W[1] + '</small>' : '–', W ? 'words tried' : 'not played', W ? W[2] / W[1] : null) + tpKpi('Level', s.level, s.xp + ' XP') + '</div>';
    const li = (a, none) => a.length ? '<div class="tn-sl">' + a.slice(0, 6).map(x => '<div><em class="tn-c ' + tpGrade(x.a) + '">' + tpPct(x.a) + '</em>' + tpBook(D.seas[x.k].title) + '<b>' + esc(x.nm) + '</b><small>' + tpN(x.n, 'round') + '</small></div>').join('') + '</div>' : '<p class="tp-none">' + none + '</p>';
    const mis = tpAskGroups(G.wrong.filter(w => w[0] === s.i), 8);
    const mx = Math.max(...D.seas.map(x => x.islands.length));
    const grid = D.seas.map((sea, k) => { const st = tpState(s, k, sea.islands.length), some = sea.islands.some((_, j) => G.sk(s.i, k, j)); if (!some && !st.s.some(Boolean)) return ''; return '<tr><td class="l">' + tpBook(sea.title) + '</td>' + st.u.map((u, j) => { const v = G.sk(s.i, k, j); return '<td><span class="tn-c ' + (!u ? 'lk' : v && v.a != null ? tpGrade(v.a) : 'no') + '" data-tip="' + esc((j + 1) + ' ' + sea.islands[j] + ': ' + (!u ? 'locked' : v ? tpPct(v.a) + ' now, ' + tpN(v.n, 'round') + ', ' + st.s[j] + '★' : 'not played')) + '">' + (v && v.a != null ? Math.round(v.a * 100) : '') + '</span></td>'; }).join('') + '<td></td>'.repeat(mx - st.u.length) + '</tr>'; }).join('');
    const recent = p.rs.slice(-8).reverse().map(r => '<tr><td class="l">' + esc(tpDay(r.t)) + '</td><td class="l">' + tpBook(D.seas[r.k].title) + esc(tpSkill(D, r.k, r.isl)) + '</td><td>' + tpStars(r.stars) + '</td><td>' + r.f + '/' + r.q + '</td><td class="tn-hp">' + (r.q && r.sec ? Math.round(r.sec / r.q) + ' s' : '–') + (tpRushed(r) ? ' ' + tpTag({ tag: 'Too fast', cls: 'warn' }) : '') + '</td></tr>').join('');
    return '<div class="tp-rep" role="dialog" aria-label="Student report"><div class="tp-rh"><button class="tn-st" data-step="' + step(-1) + '" aria-label="Student before">' + ARROW('l') + '</button><div><h2>' + esc(s.name) + '</h2><p>' + esc(s.cls) + (s.no !== '' ? ' No. ' + esc(s.no) : '') + '</p></div><button class="tn-st" data-step="' + step(1) + '" aria-label="Next student">' + ARROW('r') + '</button><button class="tp-x" aria-label="Close">' + TP_ICON.x + '</button></div><div class="tp-rb">' +
      '<section class="tp-card tn-sum"><h2>' + (p.why.length ? 'In short' : tpTag(p.tag)) + '<button class="tn-copy" data-copy="' + esc(note) + '">Copy Chinese note</button></h2><p class="tn-say">' + say + '</p>' + (p.why.length ? '<div class="tp-finds">' + p.why.slice(0, 4).map(w => '<div class="tp-fd">' + tpTag(w) + '<span>' + esc(w.t) + '</span></div>').join('') + '</div>' : '') + '</section>' + kp +
      '<div class="tp-two"><section class="tp-card"><h2>Practise next</h2>' + li(low, 'No weak skill now.') + '</section><section class="tp-card"><h2>Good at</h2>' + li(good, 'Nothing at 80% yet.') + '</section></div>' +
      (mis.length ? '<section class="tp-card"><h2>Where this student goes wrong<span class="tp-sub2">most often first</span></h2>' + mis.map(m => tpMisRow(m, D)).join('') + '</section>' : '') +
      '<div class="tp-two"><section class="tp-card"><h2>First try<span class="tp-sub2">last ' + Math.min(20, p.rs.length) + ' rounds</span></h2>' + tpTrend(p.rs.slice(-20), gacc) + '</section><section class="tp-card"><h2>Rounds each day<span class="tp-sub2">last 14 days</span></h2>' + tpDays(p.rs, now) + '</section></div>' +
      (grid ? '<section class="tp-card"><h2>All islands<span class="tp-sub2">first try (%) of the last 2 rounds</span></h2><div class="tp-tw"><table class="tp-t tn-map"><thead><tr><th class="l">Chapter</th>' + Array.from({ length: mx }, (_, i) => '<th>' + (i + 1) + '</th>').join('') + '</tr></thead><tbody>' + grid + '</tbody></table></div><div class="tn-key"><span><i class="low"></i>Weak</span><span><i class="mid"></i>Almost</span><span><i class="good"></i>Good</span><span><i class="no"></i>Not played</span><span><i class="lk"></i>Locked</span></div></section>' : '') +
      (recent ? '<section class="tp-card"><h2>Latest rounds</h2><table class="tp-t"><thead><tr><th class="l">Day</th><th class="l">Island</th><th>Stars</th><th>First try</th><th class="tn-hp">Each question</th></tr></thead><tbody>' + recent + '</tbody></table></section>' : '') + '</div></div>';
  }

  /* ===================== Teacher page, Progress: Overview, Teach, Students, Words ===================== */
  function tpKpi(label, val, sub, bar) {
    return '<div class="tp-kpi"><span class="kl">' + label + '</span><b class="kv">' + val + '</b>' + (bar != null ? '<span class="tp-bar"><i style="width:' + Math.round(Math.max(0, Math.min(1, bar)) * 100) + '%"></i></span>' : '') + (sub ? '<span class="ks">' + sub + '</span>' : '') + '</div>';
  }
  const TP_GOODI = '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="7" fill="currentColor"/><path d="M4.6 8.3l2.2 2.2 4.6-4.8" fill="none" stroke="#fff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const tpTag = f => '<span class="tp-pill ' + f.cls + '">' + (f.cls === 'good' ? TP_GOODI : TP_ICON[f.cls]) + esc(f.tag) + '</span>';
  const tpBook = t => { const bc = bookColor(t); return '<span class="tp-cb" style="--bc:' + (bc ? bc.p : '#3E8EDE') + '">' + esc(tpChap(t)) + '</span>'; };
  const tpWho = (l, max) => l.slice(0, max).map(x => '<button class="tn-nm" data-s="' + x.s.i + '">' + esc(x.s.name) + '</button>').join('') + (l.length > max ? '<span class="tp-mut">+' + (l.length - max) + '</span>' : '');
  const tpDelta = (d, unit) => d == null || isNaN(d) ? '' : '<span class="tn-d ' + (d > 0 ? 'up' : d < 0 ? 'dn' : '') + '">' + (d > 0 ? '▲ ' : d < 0 ? '▼ ' : '') + (d ? Math.abs(d) + (unit || '') : 'same') + '</span>';
  /* good / almost / weak as one bar with the numbers inside */
  function tpSplit(x) {
    const seg = (c, l, w) => l.length ? '<i class="' + c + '" style="flex:' + l.length + '" data-tip="' + esc(l.length + ' ' + w + ': ' + l.map(v => v.s.name).join(', ')) + '">' + l.length + '</i>' : '';
    return '<span class="tn-sp">' + seg('low', x.low, 'weak') + seg('mid', x.mid, 'almost there') + seg('good', x.good, 'good') + '</span>';
  }
  const TP_KEY = '<div class="tn-key"><span><i class="low"></i>Weak (under 60%)</span><span><i class="mid"></i>Almost (60–79%)</span><span><i class="good"></i>Good (80%+)</span></div>';
  const tpMisRow = (m, D) => '<div class="tn-mis">' + (D ? tpBook(D.seas[m.k].title) : '') + '<b>' + esc(m.p) + '</b><small>' + (D ? tpN(m.t, 'time') : tpN(m.n, 'student')) + '</small>' + (m.why ? '<em>Mostly: ' + esc(m.why) + '</em>' : '') + (m.ex[4] ? '<span class="tn-eg">e.g. <span class="tn-w">✗ ' + esc(m.ex[4]) + '</span>' + (m.ex[5] ? '<span class="tn-r">✓ ' + esc(m.ex[5]) + '</span>' : '') + '</span>' : '') + '</div>';
  /* one skill to teach: how many are weak, the wrong answer they pick, and who */
  function tpGapCard(G, x, i, names, one) {                // one: inside one chapter, so no chapter tag
    const mis = tpMistakes(G, x.k, x.j, 2);
    return '<article class="tn-gap"><header>' + (i == null ? '' : '<span class="tp-n">' + (i + 1) + '</span>') + (one ? '' : tpBook(G.D.seas[x.k].title)) + '<b>' + esc(x.nm) + '</b><span class="tn-of">' + (x.low.length ? '<em>' + x.low.length + '</em> of ' + x.n + ' weak' : x.n ? 'nobody weak' : 'not played') + '</span></header>' +
      (x.n ? tpSplit(x) : '') + (mis.length ? '<div class="tn-ml"><span class="tn-l">Where they go wrong</span>' + mis.map(m => tpMisRow(m)).join('') + '</div>' : '') +
      (x.low.length ? '<div class="tn-who"><span class="tn-l">Weak</span>' + tpWho(x.low, names || 8) + '</div>' : '') + '</article>';
  }

  function tpProgress(D, lvRow) {
    const G = tpGroup(D), sub = TP.sub;
    const cls = G.classes.length > 1 ? '<span class="tp-lab tn-cl">Class</span>' + [''].concat(G.classes).map(c => '<button class="tp-chip tn-cls' + ((TP.cls[TP.lv] || '') === c ? ' on' : '') + '" data-c="' + esc(c) + '">' + (c ? esc(c) : 'All') + '</button>').join('') : '';
    const tabs = '<div class="tn-tabs" role="tablist">' + [['over', 'Overview'], ['teach', 'What to teach'], ['stu', 'Students'], ['words', 'Words']].map(([k, t]) => '<button role="tab" data-sub="' + k + '" aria-selected="' + (sub === k) + '"' + (sub === k ? ' class="on"' : '') + '>' + t + '</button>').join('') + '</div>';
    const top = lvRow.replace(/<\/div>$/, cls + '</div>') + tabs;
    if (!G.S.length) return top + tpNone();
    return top + (sub === 'teach' ? tpTeachTab(G) : sub === 'stu' ? tpStuTab(G) : sub === 'words' ? tpWordTab(G) : tpOver(G));
  }
  /* chapter buttons: only the code, the name is in the heading */
  function tpChRow(G) {
    const k = tpCh(G), one = (id, code, bc) => '<button class="tn-ch' + (String(k) === String(id) ? ' on' : '') + '" data-ch="' + id + '" style="--bc:' + (bc ? bc.p : '#3E8EDE') + '">' + esc(code) + '</button>';
    return '<div class="tn-chs">' + '<button class="tn-ch all' + (k === 'all' ? ' on' : '') + '" data-ch="all">All chapters</button>' + G.D.seas.map((x, i) => one(i, tpChap(x.title), bookColor(x.title))).join('') + '</div>';
  }
  const tpCh = G => { const k = TP.ch[TP.lv]; return k == null || k === 'all' || !G.D.seas[k] ? 'all' : k; };

  /* ---------- Overview: what happened, who and what needs the teacher ---------- */
  function tpOver(G) {
    const D = G.D, N = G.S.length, d = TP.per || 7, P = tpPeriod(G, d), a = P.now, b = P.was, w = d === 7 ? 'week' : '30 days';
    const help = G.people.filter(p => p.help).sort((x, y) => y.why[0].sev - x.why[0].sev || (x.a5 || 0) - (y.a5 || 0)), off = G.people.filter(p => !p.r7.length), gap = G.gaps[0];
    const say = [];
    say.push(a.who ? '<b>' + a.who + ' of ' + N + '</b> students played in the last ' + d + ' days' + (b.who ? ' (' + b.who + ' in the ' + d + ' days before)' : '') + '.' : 'Nobody played in the last ' + d + ' days.');
    if (a.acc != null) { const df = b.acc == null ? 0 : Math.round((a.acc - b.acc) * 100); say.push('They got <b>' + tpPct(a.acc) + '</b> right at the first try' + (b.acc == null ? '' : Math.abs(df) < 3 ? ', about the same as before' : df > 0 ? ', ' + df + ' points better than before' : ', ' + -df + ' points lower than before') + '.'); }
    if (gap) say.push('Teach again first: <b>' + esc(tpChap(D.seas[gap.k].title) + ' ' + gap.nm) + '</b>, ' + gap.low.length + ' of ' + gap.n + ' students are weak.');
    say.push(help.length ? '<b>' + tpN(help.length, 'student') + '</b> ' + (help.length === 1 ? 'needs' : 'need') + ' your help now.' : 'No student is in trouble now.');
    const sum = '<section class="tp-card tn-sum"><h2>In short' + '<span class="tn-per">' + [7, 30].map(x => '<button data-per="' + x + '"' + (d === x ? ' class="on"' : '') + '>' + x + ' days</button>').join('') + '</span></h2><ul>' + say.map(t => '<li>' + t + '</li>').join('') + '</ul></section>';
    const dl = new Set(); G.S.forEach(s => (s.dailies || []).forEach(x => { if (G.now - x.t < d * TPD) dl.add(s.i); }));
    const kp = '<div class="tp-kpis tn-k4">' +
      tpKpi('Students playing', a.who + '<small>/' + N + '</small>' + (b.who ? tpDelta(a.who - b.who) : ''), '', a.who / N) +
      tpKpi('Right at first try', tpPct(a.acc) + (a.acc != null && b.acc != null ? tpDelta(Math.round((a.acc - b.acc) * 100), ' pts') : ''), '', a.acc || 0) +
      tpKpi('Rounds', a.R.length + (b.R.length ? tpDelta(a.R.length - b.R.length) : ''), a.who ? (a.R.length / a.who).toFixed(1) + ' for each player' : '') +
      tpKpi('Daily Review', dl.size + '<small>/' + N + '</small>', 'students did it', dl.size / N) + '</div>';
    const more = TP.more.help, hs = more ? help : help.slice(0, 6);
    const hc = '<section class="tp-card"><h2>Students who need you<span class="tp-cnt">' + help.length + '</span></h2>' + (help.length ? '<div class="tn-hl">' + hs.map(p => '<button class="tn-h" data-s="' + p.s.i + '"><span class="tn-hn">' + esc(p.s.name) + '<small>' + esc(p.s.cls) + '</small></span><span class="tn-ht">' + p.tags.slice(0, 2).map(tpTag).join('') + '</span><span class="tn-hw">' + p.why.slice(0, 2).map(w => esc(w.t)).join('<br>') + '</span></button>').join('') + '</div>' +
      (help.length > 6 ? '<button class="tn-more" data-more="help">' + (more ? 'Show less' : 'Show all ' + help.length) + '</button>' : '') : '<p class="tp-none">' + TP_ICON.tick + ' Everybody is fine.</p>') +
      '<h3 class="tn-h3">Not played in 7 days<span class="tp-cnt">' + off.length + '</span>' + (off.length ? '<button class="tn-copy" data-copy="' + esc(off.map(p => p.s.cls + (p.s.no !== '' ? ' (' + p.s.no + ')' : '') + ' ' + p.s.name).join('\n')) + '">Copy names</button>' : '') + '</h3>' + (off.length ? '<div class="tn-who">' + tpWho(off, 40) + '</div>' : '<p class="tp-none">' + TP_ICON.tick + ' Everybody played.</p>') + '</section>';
    const gc = '<section class="tp-card"><h2>Teach again first<button class="tn-go" data-go="teach">See all</button></h2>' + (G.gaps.length ? TP_KEY + G.gaps.slice(0, 3).map((x, i) => tpGapCard(G, x, i, 6)).join('') : '<p class="tp-none">' + TP_ICON.tick + ' No weak skill in the group. (A skill shows here when 3 students or more played it.)</p>') + '</section>';
    return sum + kp + tpNowRow(G) + '<div class="tp-two">' + hc + gc + '</div><div class="tp-two"><section class="tp-card"><h2>Students playing each day<span class="tp-sub2">last 14 days</span></h2>' + tpDays(G.R, G.now, true) + '</section>' + tpChTable(G) + '</div>';
  }
  function tpNowRow(G) {
    const on = {}; G.R.forEach(r => { if (G.now - r.t <= TP_LIVE) on[r.si] = r; });
    G.S.forEach(s => { if (!on[s.i] && s.lastSeen && G.now - s.lastSeen <= TP_LIVE) on[s.i] = { t: s.lastSeen, app: true }; });
    const ids = Object.keys(on).sort((a, b) => on[b].t - on[a].t); if (!ids.length) return '';
    return '<section class="tp-card tn-now"><h2>' + TP_ICON.live + 'Playing now<span class="tp-cnt">' + ids.length + '</span></h2><div class="tn-nl">' + ids.map(i => { const r = on[i]; return '<button data-s="' + i + '"><b>' + esc(G.by[i].name) + '</b><span>' + (r.app ? 'in the app' : esc(tpChap(G.D.seas[r.k].title) + ' ' + tpSkill(G.D, r.k, r.isl))) + '</span>' + (r.app ? '' : '<em class="tn-c ' + tpGrade(r.q ? r.f / r.q : null) + '">' + tpPct(r.q ? r.f / r.q : null) + '</em>') + '</button>'; }).join('') + '</div></section>';
  }
  function tpChTable(G) {
    const D = G.D, N = G.S.length;
    return '<section class="tp-card"><h2>Chapters<span class="tp-sub2">tap one to open it</span></h2><table class="tp-t tn-ct"><thead><tr><th class="l">Chapter</th><th>Played</th><th class="l w">Stars</th><th>First try</th></tr></thead><tbody>' + D.seas.map((sea, k) => {
      const rs = G.R.filter(r => r.k === k), who = new Set(rs.map(r => r.si)).size, n = sea.islands.length, st = G.S.reduce((a, s) => a + tpState(s, k, n).s.reduce((x, y) => x + y, 0), 0) / N / (3 * n);
      return { k, who, h: '<tr class="tn-cr" data-go="teach" data-ch="' + k + '"><td class="l">' + tpBook(sea.title) + '<span class="tn-cn">' + esc(sea.title.replace(/^.*·\s*/, '')) + '</span></td><td>' + who + '<small>/' + N + '</small></td><td class="l w"><span class="tp-hb"><i style="width:' + Math.round(st * 100) + '%"></i></span><b>' + tpPct(st) + '</b></td><td>' + tpPct(tpAcc(rs)) + '</td></tr>' };
    }).filter((x, i, a) => x.who || !a.some(y => y.who)).map(x => x.h).join('') + '</tbody></table>' + (D.seas.length > new Set(G.R.map(r => r.k)).size ? '<p class="tp-foot">Chapters nobody has played are not shown.</p>' : '') + '</section>';
  }

  /* ---------- What to teach ---------- */
  function tpTeachTab(G) {
    const D = G.D, k = tpCh(G), row = tpChRow(G);
    if (k === 'all') {
      const l = TP.more.gaps ? G.gaps : G.gaps.slice(0, 6), mx = Math.max(...D.seas.map(s => s.islands.length));
      const map = D.seas.map((sea, kk) => { const xs = G.skills.filter(x => x.k === kk); if (!xs.some(x => x.n)) return ''; return '<tr class="tn-cr" data-go="teach" data-ch="' + kk + '"><td class="l">' + tpBook(sea.title) + '</td>' + xs.map(x => '<td><span class="tn-c ' + (x.n ? tpGrade(x.acc) : 'no') + '" data-tip="' + esc((x.j + 1) + ' ' + x.nm + ': ' + (x.n ? x.low.length + ' weak, ' + x.mid.length + ' almost, ' + x.good.length + ' good' : 'not played')) + '">' + (x.n ? Math.round(x.acc * 100) : '') + '</span></td>').join('') + '<td></td>'.repeat(mx - xs.length) + '</tr>'; }).join('');
      return row + '<section class="tp-card"><h2>Teach again, in this order<span class="tp-sub2">how students do now: their last 2 rounds</span></h2>' + (l.length ? TP_KEY + '<div class="tn-gaps">' + l.map((x, i) => tpGapCard(G, x, i)).join('') + '</div>' + (G.gaps.length > 6 ? '<button class="tn-more" data-more="gaps">' + (TP.more.gaps ? 'Show less' : 'Show all ' + G.gaps.length) + '</button>' : '') : '<p class="tp-none">' + TP_ICON.tick + ' No weak skill yet.</p>') + '</section>' +
        '<section class="tp-card"><h2>Skill map<span class="tp-sub2">average first try (%) on each island</span></h2>' + (map ? '<div class="tp-tw"><table class="tp-t tn-map"><thead><tr><th class="l">Chapter</th>' + Array.from({ length: mx }, (_, i) => '<th>' + (i + 1) + '</th>').join('') + '</tr></thead><tbody>' + map + '</tbody></table></div><p class="tp-foot">Tap a box for its name and numbers, or a chapter to open it.</p>' : '<p class="tp-none">No rounds yet.</p>') + '</section>';
    }
    const sea = D.seas[k], xs = G.skills.filter(x => x.k === k), rs = G.R.filter(r => r.k === k), who = new Set(rs.map(r => r.si)).size, n = sea.islands.length;
    const done = G.S.filter(s => tpState(s, k, n).s.every(v => v > 0)).length;
    return row + '<div class="tn-title">' + tpBook(sea.title) + '<h2>' + esc(sea.title.replace(/^.*·\s*/, '')) + '</h2></div><div class="tp-kpis tn-k4">' + tpKpi('Played', who + '<small>/' + G.S.length + '</small>', '', who / G.S.length) + tpKpi('Finished', done + '<small>/' + G.S.length + '</small>', 'a star on every island', done / G.S.length) + tpKpi('Right at first try', tpPct(tpAcc(rs)), '', tpAcc(rs) || 0) + tpKpi('Rounds', rs.length, rs.filter(r => G.now - r.t < 7 * TPD).length + ' in the last 7 days') + '</div>' +
      '<section class="tp-card"><h2>Every island<span class="tp-sub2">how students do now: their last 2 rounds</span></h2>' + TP_KEY + '<div class="tn-gaps">' + xs.map(x => tpGapCard(G, x, x.j, 8, true)).join('') + '</div></section>' + tpStorm(D, k);
  }

  /* ---------- Students ---------- */
  function tpStuTab(G) {
    const D = G.D, k = tpCh(G), F = { all: () => true, help: p => p.help, off: p => !p.r7.length, well: p => p.tag.cls === 'good' }, key = TP.sort, dir = TP.dir;
    const flt = '<div class="tn-flt">' + [['all', 'All'], ['help', 'Need help'], ['off', 'Not playing'], ['well', 'Doing well']].map(([f, t]) => '<button data-flt="' + f + '"' + (TP.flt === f ? ' class="on"' : '') + '>' + t + '<b>' + G.people.filter(F[f]).length + '</b></button>').join('') + '</div>';
    const n = k === 'all' ? 0 : D.seas[k].islands.length, st = p => tpState(p.s, k, n), sum = a => a.reduce((x, y) => x + y, 0);
    const val = { name: p => String(p.s.name), days: p => p.d7, rounds: p => p.r7.length, acc: p => p.a5 == null ? -1 : p.a5, skills: p => p.low.length * 100 - p.good.length, stars: p => k === 'all' ? p.stars : sum(st(p).s), last: p => p.last, kraken: p => tpKst(D, p.s, k) }[key];
    const l = G.people.filter(F[TP.flt] || F.all);
    if (val) l.sort((a, b) => { const x = val(a), y = val(b); return (typeof x === 'string' ? x.localeCompare(y) : x - y) * dir; }); else if (dir < 0) l.reverse();
    const th = (id, t, c) => '<th class="tp-sort' + (c ? ' ' + c : '') + (key === id ? ' on' : '') + '" data-sort="' + id + '">' + t + (key === id ? '<i>' + (dir > 0 ? '▲' : '▼') + '</i>' : '') + '</th>';
    const head = th('no', 'No.') + th('name', 'Name', 'l') + (k === 'all' ? '<th class="l">Now</th>' + th('days', 'Days played<br>this week', 'tn-hp') + th('acc', 'First try<br>now') + th('skills', 'Weak / almost / good<br>skills', 'tn-hp') + th('stars', 'Stars', 'tn-hp') + th('last', 'Last round')
      : D.seas[k].islands.map((nm, j) => '<th data-tip="' + esc(nm) + '">' + (j + 1) + '</th>').join('') + th('stars', 'Stars', 'tn-hp') + th('kraken', 'Kraken', 'tn-hp'));
    const rows = l.map(p => '<tr class="tp-sr" data-s="' + p.s.i + '"><td class="tp-cn">' + esc(p.s.cls) + (p.s.no !== '' ? ' ' + esc(p.s.no) : '') + '</td><td class="l tp-nmc">' + esc(p.s.name) + '</td>' + (k === 'all'
      ? '<td class="l">' + tpTag(p.tag) + '</td><td class="tn-hp"><span class="tn-dots">' + p.days7.map(x => '<i' + (x ? ' class="on"' : '') + '></i>').join('') + '</span></td><td>' + (p.a5 == null ? '–' : '<span class="tn-c ' + tpGrade(p.a5) + '">' + tpPct(p.a5) + '</span>') + '</td><td class="tn-hp">' + (p.low.length + p.mid.length + p.good.length ? '<span class="tn-sp sm">' + [['low', p.low], ['mid', p.mid], ['good', p.good]].map(([c, a]) => a.length ? '<i class="' + c + '" style="flex:' + a.length + '">' + a.length + '</i>' : '').join('') + '</span>' : '–') + '</td><td class="tn-hp"><b>' + p.stars + '</b><small>/' + p.max + '</small></td><td>' + tpAgo(p.last, G.now, true).replace('yesterday', '1 day') + '</td>'
      : (s => s.u.map((u, j) => { const v = G.sk(p.s.i, k, j); return '<td><span class="tn-c ' + (!u ? 'lk' : v && v.a != null ? tpGrade(v.a) : 'no') + '" data-tip="' + esc((j + 1) + ' ' + D.seas[k].islands[j] + ': ' + (!u ? 'locked' : v ? tpPct(v.a) + ' now, ' + tpN(v.n, 'round') + ', ' + s.s[j] + '★' : 'not played')) + '">' + (v && v.a != null ? Math.round(v.a * 100) : '') + '</span></td>'; }).join('') + '<td class="tn-hp"><b>' + sum(s.s) + '</b><small>/' + 3 * n + '</small></td><td class="tn-hp">' + (tpKst(D, p.s, k) < 0 ? '–' : tpKst(D, p.s, k) + '★') + '</td>')(st(p))) + '</tr>').join('');
    return tpChRow(G) + (k === 'all' ? '' : '<div class="tn-title">' + tpBook(D.seas[k].title) + '<h2>' + esc(D.seas[k].title.replace(/^.*·\s*/, '')) + '</h2></div>') + '<section class="tp-card">' + flt + (rows ? '<div class="tp-tw"><table class="tp-t tn-st"><thead><tr>' + head + '</tr></thead><tbody>' + rows + '</tbody></table></div>' : '<p class="tp-none">No students here.</p>') +
      (k === 'all' ? '' : '<div class="tn-key"><span><i class="low"></i>Weak</span><span><i class="mid"></i>Almost</span><span><i class="good"></i>Good</span><span><i class="no"></i>Not played</span><span><i class="lk"></i>Locked</span></div>') + '<p class="tp-foot">Tap a student for the full report. Tap a heading to sort.' + (k === 'all' ? ' First try now = the last 5 rounds.' : ' The number is the first try (%) of the last 2 rounds.') + '</p></section>';
  }
  /* Kraken: a student's best stars in one chapter (0–5); −1 = never fought */
  const tpKst = (D, s, k) => { const v = (D.kstars || {})[s.i + '_' + k]; return v == null ? -1 : v; };

  /* ---------- Words ---------- */
  function tpWordTab(G) {
    const D = G.D, all = D.wordsAll || [], MN = { match: 'Match', cloze: 'Fill the gap', spell: 'Build the word', pick: 'Spelling' }, W = {}; (D.wordStu || []).forEach(w => { W[w[0]] = w; });
    const used = G.S.filter(s => W[s.i]), hard = all.filter(w => w[3] >= 2 && w[3] / w[2] >= .25).sort((a, b) => b[3] / b[2] * Math.min(1, b[4] / 3) - a[3] / a[2] * Math.min(1, a[4] / 3) || b[3] - a[3]);
    if (!all.length) return '<section class="tp-card"><p class="tp-none">Nobody has played Word Scrolls yet.</p></section>';
    const zh = w => { const o = (WORD_SETS[w[0]] || []).find(x => x.w === w[1]); return o ? o.zh.replace(/（.*?）/g, '') : ''; }, l = TP.more.words ? hard : hard.slice(0, 15);
    const tr = all.reduce((a, w) => a + w[2], 0), wr = all.reduce((a, w) => a + w[3], 0), byM = {}; all.forEach(w => Object.keys(w[5]).forEach(m => { byM[m] = (byM[m] || 0) + w[5][m]; }));
    const top = Object.keys(byM).sort((a, b) => byM[b] - byM[a])[0];
    return '<div class="tp-kpis tn-k4">' + tpKpi('Students playing', used.length + '<small>/' + G.S.length + '</small>', '', used.length / G.S.length) + tpKpi('Words tried', all.length, 'in ' + new Set(all.map(w => w[0])).size + ' lists') + tpKpi('Right answers', tpPct(1 - wr / tr), '', 1 - wr / tr) + tpKpi('Hardest game', top ? MN[top] || top : '–', top ? byM[top] + ' wrong answers' : '') + '</div>' +
      '<div class="tp-two tn-wt"><section class="tp-card"><h2>Words to teach again<span class="tp-sub2">whole ' + esc(TP.lv) + '</span></h2>' + (l.length ? '<table class="tp-t"><thead><tr><th class="l">Word</th><th class="l">List</th><th>Wrong</th><th class="l tn-hp">Picked</th></tr></thead><tbody>' + l.map(w => '<tr><td class="l"><b>' + esc(w[1]) + '</b><small class="tn-zh">' + esc(zh(w)) + '</small></td><td class="l">' + tpBook((WORD_CH[w[0]] || {}).title || w[0]) + '</td><td><span class="tn-c ' + tpGrade(1 - w[3] / w[2]) + '" data-tip="' + esc(w[3] + ' wrong of ' + tpN(w[2], 'try').replace('trys', 'tries') + ', ' + tpN(w[4], 'student')) + '">' + tpPct(w[3] / w[2]) + '</span></td><td class="l tn-hp">' + (w[6] || []).slice(0, 2).map(p => esc(p[0])).join(', ') + '</td></tr>').join('') + '</tbody></table>' + (hard.length > 15 ? '<button class="tn-more" data-more="words">' + (TP.more.words ? 'Show less' : 'Show all ' + hard.length) + '</button>' : '') : '<p class="tp-none">' + TP_ICON.tick + ' No hard words.</p>') + '</section>' +
      '<section class="tp-card"><h2>Students</h2><table class="tp-t"><thead><tr><th>No.</th><th class="l">Name</th><th>Words known</th><th>Last played</th></tr></thead><tbody>' + G.S.slice().sort((a, b) => ((W[b.i] || [])[2] || 0) - ((W[a.i] || [])[2] || 0)).map(s => { const w = W[s.i]; return '<tr class="tp-sr" data-s="' + s.i + '"><td class="tp-cn">' + esc(s.cls) + ' ' + esc(s.no) + '</td><td class="l tp-nmc">' + esc(s.name) + '</td><td>' + (w ? '<b>' + w[2] + '</b><small>/' + w[1] + '</small>' : '–') + '</td><td>' + (w ? tpAgo(w[5], G.now, true) : '–') + '</td></tr>'; }).join('') + '</tbody></table></section></div>';
  }

  /* ---------- taps ---------- */
  function tpWireProg(R, D) {
    const top = () => { $('.tp-main', R).scrollTop = 0; }, on = (q, f) => $$(q, R).forEach(b => b.addEventListener('click', e => f(b, e)));
    on('.tn-tabs button', b => { TP.sub = b.dataset.sub; renderTeach(); });
    on('.tn-cls', b => { TP.cls[TP.lv] = b.dataset.c; renderTeach(); });
    on('.tn-per button', b => { TP.per = +b.dataset.per; renderTeach(); });
    on('[data-go]', (b, e) => { if (e.target.closest('.tn-c')) return; TP.sub = b.dataset.go; TP.ch[TP.lv] = b.dataset.ch == null ? 'all' : +b.dataset.ch; renderTeach(); top(); });
    on('.tn-ch', b => { TP.ch[TP.lv] = b.dataset.ch === 'all' ? 'all' : +b.dataset.ch; renderTeach(); });
    on('.tn-flt button', b => { TP.flt = b.dataset.flt; renderTeach(); });
    on('.tn-more', b => { TP.more[b.dataset.more] = !TP.more[b.dataset.more]; renderTeach(); });
    on('.tp-sort', h => { const s = h.dataset.sort; if (TP.sort === s) TP.dir = -TP.dir; else { TP.sort = s; TP.dir = s === 'no' || s === 'name' ? 1 : -1; } renderTeach(); });
    on('.tn-copy', b => tpCopy(b.dataset.copy));
    on('[data-step]', b => { TP.rep = +b.dataset.step; renderTeach(); const r = $('.tp-rb', R); if (r) r.scrollTop = 0; });
  }
  function tpCopy(t) {
    const old = () => { const a = document.createElement('textarea'); a.value = t; a.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(a); a.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (e) { } a.remove(); return ok ? Promise.resolve() : Promise.reject(); };
    (navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(t).catch(old) : old()).then(() => toast('Copied', 'ok'), () => toast('Could not copy.', 'bad'));
  }

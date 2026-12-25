  /* ===================== Teacher page, Progress: the sums =====================
     A skill = one island. How a student does NOW = first-try accuracy of the last 2 rounds on that island (rushed rounds left out), so old mistakes that are fixed do not count.
     good: 80% or more, almost: 60–79%, weak: under 60%. */
  const TP_GOOD = .8, TP_OK = .6;
  const tpGrade = a => a == null ? 'no' : a >= TP_GOOD ? 'good' : a >= TP_OK ? 'mid' : 'low';
  const tpRushed = r => r.sec > 0 && r.q > 0 && r.sec / r.q < 2 && r.f / r.q < .5;
  const tpBoss = (D, k, j) => D.seas[k].islands[j] === 'Boss' || D.seas[k].islands[j] === 'Boss II';
  const tpSkill = (D, k, j) => D.seas[k].islands[j] || 'Island ' + (j + 1);
  /* the group on the screen: one level, or one class of it */
  function tpGroup(D) {
    const c = TP.cls[TP.lv] || '', key = c + '|' + TP.at[TP.lv];
    if (D.__g && D.__g.key === key) return D.__g;
    const { S: S0, R: R0 } = tpModel(D), S = c ? S0.filter(s => s.cls === c) : S0, inn = {}; S.forEach(s => { inn[s.i] = s; });
    const R = c ? R0.filter(r => inn[r.si]) : R0, now = D.now + (Date.now() - TP.at[TP.lv]);
    const now2 = {};                                           // 'student_sea_island' → { a: accuracy now, n: rounds, t: last time }
    R.forEach(r => { const q = r.si + '_' + r.k + '_' + r.isl, x = now2[q] || (now2[q] = { rs: [], n: 0, t: 0 }); x.n++; x.t = r.t; if (!tpRushed(r)) x.rs.push(r); });
    Object.keys(now2).forEach(q => { const x = now2[q]; x.a = tpAcc(x.rs.slice(-2)); });
    const wrong = (D.wrong || []).filter(w => inn[w[0]]);
    const G = { key, D, S, R, now, by: inn, classes: [...new Set(S0.map(s => s.cls))].filter(Boolean), sk: (si, k, j) => now2[si + '_' + k + '_' + j] || null, wrong };
    /* skills: who is good, almost there, weak */
    G.skills = [];
    D.seas.forEach((sea, k) => sea.islands.forEach((nm, j) => {
      const x = { k, j, nm, good: [], mid: [], low: [] };
      S.forEach(s => { const v = G.sk(s.i, k, j); if (v && v.a != null) x[tpGrade(v.a)].push({ s, a: v.a, n: v.n }); });
      x.low.sort((a, b) => a.a - b.a); x.mid.sort((a, b) => a.a - b.a);
      x.n = x.good.length + x.mid.length + x.low.length; x.acc = x.n ? [].concat(x.good, x.mid, x.low).reduce((a, v) => a + v.a, 0) / x.n : null;
      G.skills.push(x);
    }));
    /* what to teach again first: most weak students, then the bigger share. A Boss mixes every skill, so it is not a skill to teach. */
    const min = Math.min(3, Math.max(1, S.length));
    G.gaps = G.skills.filter(x => !tpBoss(D, x.k, x.j) && x.n >= min && (x.low.length >= 2 || x.low.length / x.n >= .3)).sort((a, b) => (b.low.length + b.mid.length * .3) - (a.low.length + a.mid.length * .3) || b.low.length / b.n - a.low.length / a.n);
    G.people = S.map(s => tpPerson(G, s));
    D.__g = G;
    return G;
  }
  /* Wrong answers. The numbers in the questions are random, so the same wrong answer seldom comes twice: they are grouped by the QUESTION (step), and by what went wrong. */
  const tpAsk = p => String(p || 'Question').replace(/\b[A-Z]′/g, 'the new point').replace(/\b[A-Z][₁₂]?\s*\(.*?\)/g, 'the point').trim();
  function tpSlip(w, r) {
    const n = x => String(x).replace(/\s/g, ''), a = n(w), b = n(r), un = x => x.replace(/[−+-]/g, ''), so = x => un(x).split('').sort().join('');
    if (!a || !b || a === b) return '';
    if (un(a) === un(b)) return 'sign';
    const sw = x => x.replace(/[<>≤≥]/g, '#');
    if (sw(a) === sw(b)) return /[≤≥]/.test(a + b) && a.replace(/≤/g, '<').replace(/≥/g, '>') === b.replace(/≤/g, '<').replace(/≥/g, '>') ? 'equal' : 'way';
    if (so(a) === so(b) && un(a).length > 2) return 'order';
    return '';
  }
  const TP_SLIP = { sign: 'wrong + or − sign', order: 'right numbers, wrong place', way: 'wrong way round (< or >)', equal: '< mixed up with ≤' };
  function tpAskGroups(list, max) {                          // list = rows [student, chapter, island, question, picked, right, times, last time]
    const m = {};
    list.forEach(w => { const q = tpAsk(w[3]), x = m[q] || (m[q] = { p: q, k: w[1], j: w[2], who: {}, t: 0, slip: {}, ex: null }); x.who[w[0]] = 1; x.t += w[6]; const sl = tpSlip(w[4], w[5]); if (sl) x.slip[sl] = (x.slip[sl] || 0) + w[6];
      if (!x.ex || w[6] > x.ex[6] || (w[6] === x.ex[6] && (sl ? 1 : 0) * 1e15 + w[7] > (tpSlip(x.ex[4], x.ex[5]) ? 1 : 0) * 1e15 + x.ex[7])) x.ex = w; });
    return Object.keys(m).map(q => { const x = m[q], sl = Object.keys(x.slip).sort((a, b) => x.slip[b] - x.slip[a])[0]; x.n = Object.keys(x.who).length; x.why = sl && x.t >= 2 && x.slip[sl] / x.t >= .4 ? TP_SLIP[sl] : ''; return x; }).sort((a, b) => b.n - a.n || b.t - a.t).slice(0, max || 3);
  }
  const tpMistakes = (G, k, j, max) => tpAskGroups(G.wrong.filter(w => w[1] === k && w[2] === j), max);
  /* one student: numbers, and the one word that sums it up */
  function tpPerson(G, s) {
    const D = G.D, now = G.now, rs = s.rounds, r7 = rs.filter(r => now - r.t < 7 * TPD), last = rs.length ? rs[rs.length - 1].t : 0;
    const p = { s, rs, r7, last, seen: Math.max(last, s.lastSeen || 0), acc: tpAcc(rs), good: [], mid: [], low: [], stars: 0, max: 0, why: [] };
    D.seas.forEach((sea, k) => {
      const n = sea.islands.length, st = tpState(s, k, n); p.max += 3 * n; p.stars += st.s.reduce((a, b) => a + b, 0);
      sea.islands.forEach((nm, j) => { const v = G.sk(s.i, k, j); if (v && v.a != null) p[tpGrade(v.a)].push({ k, j, nm, a: v.a, n: v.n, t: v.t, boss: tpBoss(D, k, j) }); });
    });
    p.low.sort((a, b) => a.a - b.a || b.t - a.t);
    const l5 = rs.slice(-5), b5 = rs.slice(-10, -5); p.a5 = tpAcc(l5); p.trend = l5.length === 5 && b5.length >= 3 ? p.a5 - tpAcc(b5) : null;
    const days = new Set(r7.map(r => tpHK(r.t))); p.days7 = Array.from({ length: 7 }, (_, i) => days.has(tpHK(now - (6 - i) * TPD)));
    p.d7 = days.size; p.daily = tpDaily7(s, now);
    p.rush = l5.filter(tpRushed).length;
    /* stuck: 3 rounds or more on one island and still 0–1 star, next one closed */
    D.seas.forEach((sea, k) => { const st = tpState(s, k, sea.islands.length); sea.islands.forEach((nm, j) => { const v = G.sk(s.i, k, j); if (v && v.n >= 3 && st.s[j] === 0 && now - v.t < 21 * TPD) p.why.push({ sev: 5, tag: 'Stuck', cls: 'bad', t: tpChap(sea.title) + ' ' + nm + ': ' + v.n + ' rounds, no star yet' }); }); });
    if (p.rush >= 3) p.why.push({ sev: 4, tag: 'Guessing', cls: 'bad', t: p.rush + ' of the last 5 rounds were very fast with many wrong answers' });
    if (l5.length >= 3 && p.a5 < .5) p.why.push({ sev: 4, tag: 'Finding it hard', cls: 'bad', t: tpPct(p.a5) + ' right at first try in the last ' + l5.length + ' rounds' });
    if (p.trend != null && p.trend <= -.2) p.why.push({ sev: 3, tag: 'Going down', cls: 'warn', t: 'First try ' + tpPct(p.a5 - p.trend) + ' → ' + tpPct(p.a5) });
    if (!rs.length) p.why.push({ sev: 2, tag: 'Not started', cls: 'info', t: 'No rounds yet' });
    else if (now - last >= 7 * TPD) p.why.push({ sev: 2, tag: 'Not playing', cls: 'warn', t: 'Last round ' + tpAgo(last, now) });
    p.why.sort((a, b) => b.sev - a.sev);
    p.help = p.why.some(w => w.sev >= 3);
    p.tag = p.why[0] || (p.trend != null && p.trend >= .15 ? { tag: 'Going up', cls: 'good' } : p.a5 != null && p.a5 >= TP_GOOD ? { tag: 'Doing well', cls: 'good' } : p.a5 < TP_OK ? { tag: 'Needs practice', cls: 'warn' } : { tag: 'On track', cls: 'info' });
    p.tags = p.why.filter((w, i, a) => a.findIndex(x => x.tag === w.tag) === i);
    return p;
  }
  /* this period and the one before: 7 or 30 days */
  function tpPeriod(G, d) {
    const cut = (a, b) => { const R = G.R.filter(r => G.now - r.t < a * TPD && G.now - r.t >= b * TPD); return { R, who: new Set(R.map(r => r.si)).size, acc: tpAcc(R), sec: R.reduce((a, r) => a + r.sec, 0) }; };
    return { now: cut(d, 0), was: cut(2 * d, d) };
  }

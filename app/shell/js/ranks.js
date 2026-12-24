   
  let lbScope = 'ALL', lbTab = 'stars', lbLevel = '', lbData = null, lbKey = '';
  function boardSeas() {
    const all = seas();
    const mine = levelOf(ME.profile && ME.profile.cls);
    if (!lbLevel) { const here = all.find(x => x.id === OPTS.sea); lbLevel = !ME.teacher && mine ? mine : here ? here.level : mine || (all[0] && all[0].level) || ''; }   // students: always their own level
    return all.filter(x => (x.levels || [x.level]).indexOf(lbLevel) >= 0);   // every sea open to this level (the teacher can open seas of other levels)
  }
  function openBoard() { renderBoard(); loadBoard(); }
  function loadBoard() {
    const key = lbScope + '|' + lbLevel;
    lbKey = key; lbData = lsGet(lbKeyOf(lbScope, lbLevel)); renderBoard();
    if (!API) {   
      const t = lbScope === 'ALL' ? totals() : (seas().find(x => x.id === lbScope) || { total: 0, coins: 0 }), u = shopData().using;
      lbData = [{ cls: (ME.profile && ME.profile.cls) || 'You', no: 0, name: (ME.profile && ME.profile.name) || 'You', lv: myLevel().level, stars: lbScope === 'ALL' ? t.stars : t.total, coins: t.coins, sa: 0, ca: 0, a: u.avatar, f: u.frame, c: u.color, t: u.title, me: true }];
      renderBoard(); return;
    }
    call('getLeaderboard', lbScope, lbLevel).then(r => { lsSet(lbKeyOf(lbScope, lbLevel), r.rows); if (lbKey !== key) return; lbData = r.rows; if (screen === 'board') renderBoard(); },
      () => { if (lbKey !== key || Array.isArray(lbData)) return; lbData = { error: 1 }; if (screen === 'board') renderBoard(); });
  }
  
  function ranked(rows, key) {
    const at = key === 'stars' ? 'sa' : key === 'coins' ? 'ca' : 'zz';
    const list = rows.filter(r => r[key] > 0).sort((a, b) => (b[key] - a[key]) || ((a[at] || 0) - (b[at] || 0)) || String(a.cls).localeCompare(String(b.cls)) || ((Number(a.no) || 0) - (Number(b.no) || 0)));
    let rank = 0, prev = null;
    list.forEach((r, k) => { if (r[key] !== prev) { rank = k + 1; prev = r[key]; } r.rk = rank; });
    return list;
  }
  /* your plate starts where you were last time and passes the others, one by one */
  function rankUp(by) {
    const me = $('#mxBoard .lgrid .np.me'); if (!me || fxCalm()) return;
    const rows = $$('#mxBoard .lgrid>.np'), i = rows.indexOf(me), n = Math.min(by, rows.length - 1 - i); if (i < 0 || n < 1) return;
    const step = k => rows[k].offsetTop - rows[i].offsetTop, E = 'cubic-bezier(.34,1.3,.64,1)', kf = [], T = 480 * n;
    me.style.position = 'relative'; me.style.zIndex = 5;
    for (let k = n; k >= 0; k--) kf.push({ transform: 'translateY(' + step(i + k) + 'px) scale(1.02)', offset: (n - k) / n, easing: E });
    kf[n].transform = 'none';
    fxA(me, kf, { d: T, dl: 420, e: 'linear', f: 'backwards' }).onfinish = () => { me.style.zIndex = me.style.position = ''; const p = fxAt(me); fxSprite('gold', p.x + p.w / 2 - 50, p.y, { h: 120, fps: 18 }); };
    for (let k = 1; k <= n; k++) fxA(rows[i + k], [{ transform: 'translateY(' + (rows[i + k - 1].offsetTop - rows[i + k].offsetTop) + 'px)' }, { transform: 'none' }], { d: 480, dl: 420 + (n - k) * 480, e: E, f: 'backwards' });
  }
  function renderBoard() {
    if (lbTab === 'coins') lbTab = 'stars';        // Dec 2026: no coin ranking (coins are for spending)
    const sl = boardSeas();
    if (lbScope !== 'ALL' && !sl.some(x => x.id === lbScope)) lbScope = 'ALL';
    const isLv = lbTab === 'xp';
    if (isLv && lbScope !== 'ALL') { lbScope = 'ALL'; loadBoard(); return; }
    const seg = '<div class="seg" role="tablist" aria-label="Rank by">' +
      '<button role="tab" data-t="stars"' + (lbTab === 'stars' ? ' class="on"' : '') + '>' + STAR + 'Stars</button>' +
      '<button role="tab" data-t="xp"' + (isLv ? ' class="on"' : '') + '>' + lvRing(myLevel(), 24).replace(/<b[^>]*>.*?<\/b>/, '') + 'Level</button></div>';
    const T = totals(), my = x => lbTab === 'coins' ? '' : '★ ' + (x ? x.total : T.stars);
    let aside = '';
    if (ME.teacher) aside += '<div class="navlist row" id="mxLbLevels" style="flex-direction:row;flex-wrap:wrap"></div>';
    if (!isLv) aside += '<p class="label">Sea</p><div class="navlist row" id="mxLbScope">' +
      '<button class="navbtn' + (lbScope === 'ALL' ? ' on' : '') + '" data-s="ALL"><span class="emb">' + ALLEMB + '</span>All seas<span class="n">' + my(null) + '</span></button>' +
      sl.map(x => '<button class="navbtn' + (lbScope === x.id ? ' on' : '') + '" data-s="' + esc(x.id) + '">' + chapTag(x) + '' + esc(x.name) + '<span class="n">' + my(x) + '</span></button>').join('') + '</div>';
    let list = '', goal = '';
    if (!lbData) list = '<div class="empty">Loading…</div>';
    else if (lbData.error) list = '<div class="empty">Ranks need the internet. Try again later.</div>';
    else {
      const all = ranked(lbData, lbTab), ic = lbTab === 'stars' ? STAR : lbTab === 'coins' ? COIN : '';
      const row = r => { const h = plate(r, { rank: r.rk, val: isLv ? (r.xp || 0).toLocaleString('en') + ' XP' : ic + (r[lbTab] || 0) }); return r.rk <= 3 ? h.replace('class="mx-lbrow np ', 'class="mx-lbrow np rk' + r.rk + ' ') : h; };
      const top = all.filter(r => r.rk <= TOP_N), me = all.find(r => r.me), meRaw = lbData.find(r => r.me);
      list = top.length ? '<div class="lgrid">' + top.map(row).join('') + '</div>' : '<div class="empty">Be the first!</div>';
      if (meRaw && !top.some(r => r.me)) list += (top.length ? '<div class="lgap" aria-hidden="true">• • •</div>' : '') + '<div class="lme">' + row(me || meRaw) + '</div>';
      const unit = lbTab === 'stars' ? ' ★' : lbTab === 'coins' ? ' coins' : ' XP', key = isLv ? 'xp' : lbTab;
      if (me && me.rk) { const rk = 'mx-rk:' + lbTab + ':' + lbScope; let was = 0; try { was = +localStorage.getItem(rk) || 0; localStorage.setItem(rk, me.rk); } catch (e) { }
        if (was && me.rk < was) { setTimeout(rankUp, 60, was - me.rk); if (window.finnSay) setTimeout(() => finnSay('combo', 'You moved up! #' + me.rk, 2800), 900); } }
      if (me && me.rk === 1) goal = 'You are #1!';
      else if (me) { const above = all.filter(r => r.rk < me.rk).pop(); if (above) goal = ((above[key] || 0) - (me[key] || 0) + 1) + unit + ' to pass #' + above.rk; }
      else if (meRaw) goal = 'Get 1' + unit + ' to join!';
    }
    aside = '<div class="lbhead">' + seg + (goal ? '<div class="goalcard">' + PICI('i-up') + '<span>' + goal + '</span></div>' : '') + '</div>' + aside;
    $('#mxBoard').innerHTML =
      '<main class="page boardpage" style="grid-template-columns:300px minmax(0,1fr)"><aside class="boardaside" style="display:flex;flex-direction:column;gap:12px;min-width:0">' + aside + '</aside>' +
      '<section style="display:flex;flex-direction:column;gap:12px;min-width:0;min-height:0;overflow-y:auto;overflow-x:hidden;padding-right:6px"><p class="label">Top ' + TOP_N + '</p>' + list + '</section></main>';
    if (ME.teacher) levelRow('#mxLbLevels', lbLevel, l => { lbLevel = l; lbScope = 'ALL'; loadBoard(); });
    $$('#mxLbScope .navbtn').forEach(b => b.addEventListener('click', () => { lbScope = b.dataset.s; loadBoard(); }));
    $$('#mxBoard .seg button').forEach(b => b.addEventListener('click', () => { lbTab = b.dataset.t; renderBoard(); }));
    MO.board();
  }

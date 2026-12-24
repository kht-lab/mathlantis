  const TROPHY = PICI('i-cup');
  const shortName = n => { const w = String(n || '').trim().split(/\s+/); return w.length > 1 ? w[0] + ' ' + w.slice(1).map(x => x[0] + '.').join('') : w[0] || ''; };
  const myLevelTag = () => levelOf(ME.profile && ME.profile.cls) || ((seas()[0] || {}).level) || '';
  function nextIsland(x) {
    let i = x.islands.findIndex((_, k) => x.unlocked[k] && !x.stars[k]);
    if (i < 0) i = x.islands.findIndex((_, k) => x.unlocked[k] && x.stars[k] < 3);
    if (i < 0) i = x.unlocked.lastIndexOf(true);
    return Math.max(0, i);
  }
  /* another chapter in the middle: the scroll shows a word of that chapter */
  function homeRefreshWords() { const f = $('#mxHomeR .hc-w .fl'), id = (seas()[homeIdx] || {}).id, set = WORD_SETS[id]; if (!f || !set || !set.length || !wordSeas().some(x => x.id === id)) return; HW.set = set; HW.i = 0; f.innerHTML = hwFace(set[0]); fxA(f, [{ transform: 'rotateX(-80deg)', opacity: .2 }, { transform: 'none', opacity: 1 }], { d: 260 }); MO.words(); }
  function loadHomeRanks() {
    const lv = myLevelTag(), key = 'xp|' + lv;
    if (!API || homeLvKey === key) return;
    homeLvKey = key; homeLv = null;
    const ck = lbKeyOf('ALL', lv), old = lsGet(ck);
    if (Array.isArray(old)) { homeLv = ranked(old, 'xp'); homeLv.all = old; }      // last known ranks at once
    call('getLeaderboard', 'ALL', lv).then(r => { lsSet(ck, r.rows || []); homeLv = ranked(r.rows || [], 'xp'); homeLv.all = r.rows || []; homeRefreshRight(); },
      () => { if (!homeLv) homeLv = { error: 1 }; homeRefreshRight(); });
  }
  /* ---------- Daily review (Home, top of the right column) ---------- */
  let homeDaily = null, homeDailyAsked = false;
  const hkToday = () => new Date(Date.now() + 8 * 3600e3).toISOString().slice(0, 10);   // Hong Kong day (UTC+8)
  const dailyKey = () => 'mx-daily:' + String(BOOT.email || '').toLowerCase();
  function loadDaily() {
    const c = lsGet(dailyKey());
    homeDaily = c && c.day === hkToday() ? c : null;          // today's copy at once
    dailyFlush();
    if (!API || homeDailyAsked) return;
    homeDailyAsked = true;
    call('getDaily').then(d => {
      const loc = lsGet(dailyKey());
      if (!d.done && loc && loc.day === d.day && loc.done) d.done = loc.done;   // finished here, not saved yet
      homeDaily = d; lsSet(dailyKey(), d); homeRefreshRight();
    }, () => { if (!homeDaily) homeDaily = { error: 1 }; homeRefreshRight(); });
  }
  function dailyFlush() {                                    // a finished review that could not be sent before
    const k = 'mx-daily-pend:' + String(BOOT.email || '').toLowerCase(), p = lsGet(k);
    if (!p || !API) return;
    call('saveDaily', p).then(() => { try { localStorage.removeItem(k); } catch (e) { } }, () => { });
  }
  function dailyGo() {
    const d = homeDaily;
    if (!d || !d.sea || !(d.items || []).length) return;
    const u = seaUrl(d.sea);
    if (!u) { toast('Coming soon', 'info'); return; }
    goPage(u + '&daily=' + encodeURIComponent(d.day + ':' + d.items.map(x => x[0] + 'x' + x[1]).join(',')));
  }
  const CAL = PICI('i-cal', 'dic');
  function renderHome() {
    const L = seas(), pr = ME.profile || {}, LL = myLevel(), T = totals();
    if (homeIdx < 0 || homeIdx >= L.length) { const last = APP && APP.lastSea ? APP.lastSea() : ''; homeIdx = Math.max(0, L.findIndex(x => x.id === (OPTS.sea || last))); }
    const x = L[homeIdx];
    const chap = k => { const t = String((L[k] || {}).title || ''), jf = t.match(/^JF\s*(\d+)/i), m = t.match(/^(\w+)\s+Ch\s*(\d+)/i); if (jf) return { book: 'Review', ch: 'JF' + jf[1], jf: true, topic: t.split('·').slice(1).join('·').trim() }; return m ? { book: m[1], ch: m[2], topic: t.split('·').slice(1).join('·').trim() } : { book: '', ch: '?', topic: t }; };
    const pic = (k, big) => { const c = chap(k); return '<span class="chap' + (big ? ' big' : '') + '" style="' + chapStyle((L[k] || {}).title, (L[k] || {}).color) + '"><small>' + esc(c.book) + '</small><b>' + (c.jf ? '' : 'Ch ') + esc(c.ch) + '</b></span>'; };
    const PX = k => (window.MX_PICS || {})[k] || '', KS = krkSea(), books = L.map(bookOf).filter((b, i, a) => a.indexOf(b) === i);
    if (homeBook && (books.length < 2 || (L[homeIdx] && bookOf(L[homeIdx]) !== homeBook))) homeBook = '';
    const cardOf = k => {
      const y = L[k], ni = nextIsland(y), pct = y.max ? Math.round(y.total / y.max * 100) : 0;
      const c = chap(k), bc = bookColor(y.title), all = y.islands.length && y.stars.every(q => q > 0), kr = krkOn(y.id), dg = String(c.ch).replace(/\D/g, '') || '0';
      return '<div class="card seacard isle" data-k="' + k + '"><div class="ia' + (kr ? ' krk' : '') + '"><span class="rp"></span>' + (kr ? '<img class="kt a" src="' + PX('kraken-t1') + '" alt=""><img class="kt b" src="' + PX('kraken-t2') + '" alt="">' : '') + '<div class="stn n' + dg.length + '"><span class="dg">' + dg.split('').map(q => '<img src="' + ((window.MX_PICS || {})['st-' + q] || '') + '" alt="' + q + '">').join('') + '</span></div><img class="wv" src="' + ((window.MX_PICS || {})['fi-wave'] || '') + '" alt=""></div>' +
        '<div class="bk" style="--cb:' + ((bc && bc.p) || y.color || '#3E8EDE') + ';--cd:' + ((bc && bc.d) || '#1B5E7A') + '"><b>' + esc(c.jf ? 'JF' : c.book) + '</b><span>' + (c.jf ? dg : 'Ch ' + dg) + '</span></div><div class="pl">' + esc(c.topic) + (all ? '<i class="dn">' + ICON.tick + '</i>' : '') + '</div><div class="st">★ ' + y.total + ' / ' + y.max + '</div></div>';
    };
    const card = L.length ? '<div class="ctrack">' + L.map((_, k) => cardOf(k)).join('') + '</div>' : '<div class="empty">No seas yet.</div>';
    const nm = pr.name ? String(pr.name).trim().split(/\s+/).slice(-2).join(' ') : '';
    if (window.__fcAway === undefined) { let last = 0; try { last = +localStorage.getItem('mx-lastseen') || 0; localStorage.setItem('mx-lastseen', Date.now()); } catch (e) { } window.__fcAway = !!last && Date.now() - last > 3 * 864e5; }
    const homeLeft = y => { const isl = y.stars.filter(q => !q).length, st = y.max - y.total;   // how much is left in this chapter
      return '<small>' + (isl ? '<span class="hl">' + isl + ' island' + (isl > 1 ? 's' : '') + '</span> and <span class="hl">' + st + ' ★</span> to go!' : st ? 'Only <span class="hl">' + st + ' ★</span> to go!' : '<span class="hl">You got every ★!</span>') + '</small>'; };
    const hello = k => { const y = L[k], n = y ? nextIsland(y) : 0; return '<i class="hi-tag">FINN</i>' + (nm ? '<b class="hi-n">Hi, ' + esc(nm) + '!</b> ' : '') + '<span class="hi-q">' + (y && krkOn(y.id) ? 'The Kraken is here!' : window.__fcAway ? 'I missed you!' : 'Ready to sail?') + '</span>' + (y ? homeLeft(y) : ''); };
    setTimeout(() => { const hf = document.getElementById('mxHomeFinn'); if (!hf || !window.finnPlay) return; if (window.__fcAway && !window.__fcAwayDone) { window.__fcAwayDone = 1; finnPlay(hf, 'happy'); setTimeout(() => hf.isConnected && finnLoop(hf, 'wave', 1600), 2200); } else finnLoop(hf, 'wave', 1600); hf.onclick = () => finnPlay(hf, 'happy', true); }, 400);
    const dailyCard = () => {
      const d = homeDaily, k = d && d.sea ? L.findIndex(y => y.id === d.sea) : -1;
      let body, key = 'wait';
      const day = hkToday(), mon = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'][+day.slice(5, 7) - 1];
      if (!d) body = '<span class="tx">' + (API ? 'Loading…' : 'Needs the internet') + '</span>';
      else if (d.error) body = '<span class="tx">Needs the internet</span>';
      else if (d.done) { key = 'done'; body = '<div class="rw"><span class="tx">' + d.done.f + ' / ' + d.done.q + ' right<small>New tomorrow</small></span></div>' + HA.stamp + (k >= 0 ? '<div class="rw"><button class="btn cream dagain">Practice</button></div>' : ''); }
      else if (d.none || k < 0) { key = 'none'; body = '<div class="lockd">' + HA.isle + '<span>Clear an island first.</span></div>'; }
      else { key = 'go'; body = '<div class="rw"><span class="tx">' + d.n + ' questions<small>' + esc(String(L[k].title || '').split('·')[0].trim()) + '</small></span><button class="btn dgo">Start</button></div>' +
        '<div class="rw"><span class="drw">+' + d.reward.xp + ' XP</span><span class="drw">' + COIN + '+' + d.reward.coins + '</span></div>'; }
      return '<div class="card dly hc hc-d" data-key="' + key + '">' + HA.cal + '<div class="in"><h2 class="cz">DAILY REVIEW</h2><div class="day"><b>' + (+day.slice(8)) + '</b><span>' + mon + '</span></div><div class="bd">' + body + '</div></div></div>';
    };
    const stat = (ic, b, l) => '<div class="stat">' + ic + '<div><b>' + b + '</b><span class="l">' + l + '</span></div></div>';
    const amb = '<div class="mx-amb" aria-hidden="true">' + [8, 19, 31, 47, 62, 74, 88].map((x, i) => '<i class="bb" style="left:' + x + '%;animation-delay:' + (i * .9).toFixed(1) + 's;animation-duration:' + (5 + (i % 3) * 1.3).toFixed(1) + 's;width:' + (8 + (i % 3) * 4) + 'px;height:' + (8 + (i % 3) * 4) + 'px"></i>').join('') +
      [12, 28, 55, 70, 91].map((x, i) => '<i class="du" style="left:' + x + '%;top:' + (15 + (i * 17) % 60) + '%;animation-delay:' + (i * .7).toFixed(1) + 's"></i>').join('') + '</div>';
    $('#mxHome').innerHTML = amb + '<main class="page home">' +
      '<section style="display:flex;flex-direction:column;gap:10px;min-width:0">' +
        '<div class="hello"><div class="hbw"><div class="hboat"><img src="' + ((window.MX_PICS || {})['fi-boat'] || '') + '" alt="">' + ((window.MX_PICS || {})['finn-wave'] ? '<div class="gator fc-spr" id="mxHomeFinn" style="background-image:url(' + window.MX_PICS['finn-wave'] + ');background-size:500% 100%;background-repeat:no-repeat"></div>' : gator('look')) + '</div></div><div class="bubble">' + hello(homeIdx) + '</div></div>' +
        '<div class="h-row">' + (KS ? '<button class="krk-al" id="mxKrk"><img src="' + PX('boss-kraken') + '" alt=""><b>The Kraken is awake!</b><span>FIGHT ›</span></button>' : '<h2 class="h-sec">Pick a chapter</h2>') +
          (books.length > 1 ? '<div class="h-books" role="tablist" aria-label="Book">' + [''].concat(books).map(b => { return '<button role="tab" data-b="' + esc(b) + '"' + (b === homeBook ? ' class="on"' : '') + '>' + (b ? esc(b) : 'All') + '</button>'; }).join('') + '</div>' : '') + '</div>' +
        '<div class="carousel" id="mxCar">' + card + (L.length > 1 ? '<button class="icon l" data-d="-1" aria-label="Previous sea">' + ARROW('l') + '</button><button class="icon r" data-d="1" aria-label="Next sea">' + ARROW('r') + '</button>' : '') + '</div>' +
        (x ? '<button class="btn play" id="mxPlay">PLAY ›<i class="shine" aria-hidden="true"></i></button>' : '') +
      '</section>' +
      '<section id="mxHomeR" style="display:flex;flex-direction:column;gap:14px;min-width:0">' + homeRight() + '</section></main>';
    function homeRight() {
      // you + top voyagers (Level board of your form)
      let rk = '–', voy = '<div class="empty" style="color:#fff;align-self:center">' + (API ? 'Loading…' : 'Ranks need the internet') + '</div>', goal = '';
      if (homeLv && !homeLv.error) {
        const me = homeLv.find(r => r.me) || (homeLv.all || []).find(r => r.me);
        if (me && me.rk) rk = '#' + me.rk;
        const top = homeLv.slice(0, 3), by = k => top.find(r => r.rk === k) || top[k - 1];
        voy = top.length ? hcCol(by(2), 2) + hcCol(by(1), 1) + hcCol(by(3), 3) : '<div class="empty" style="color:#fff;align-self:center">Be the first!</div>';
        if (me) {
          const above = me.rk > 1 ? homeLv.filter(r => r.rk < me.rk).pop() : null;
          goal = me.rk === 1 ? 'You are #1!' : above ? ((above.xp || 0) - (me.xp || 0) + 1) + ' XP to pass #' + above.rk : '';
        }
      }
      return '<div class="dw' + (wordSeas().length ? '' : ' one') + '">' + wordsCard() + dailyCard() + '</div><div class="stats4">' +
          stat(STAR, T.stars + '<small>/' + T.max + '</small>', 'Stars') + stat(TROPHY, rk, 'in ' + esc(myLevelTag())) + '</div>' +
        hcPodium(voy, goal);
    }
    homeRightFn = homeRight;
    { const r = $('#mxHomeR'), fresh = MO.fresh(); if (fresh && !fxCalm()) $$('.hc-w,.hc-v .cols,.hc-d', r).forEach(e => { e.style.visibility = 'hidden'; }); MO.seen(() => { if (!r.isConnected) return; r.__go = 1; if (!fresh) return; $$('.hc-w,.hc-v .cols,.hc-d', r).forEach(e => { e.style.visibility = ''; }); MO.cards(); const c = HC && HC.mid && HC.mid(); if (c) MO.landed(c); }); MO.words(); const yk = L[homeIdx], kr = !!(yk && krkOn(yk.id)); if (KS && window.Image) { const im = new Image(); im.src = 'app/pics/background/bg-storm.jpg'; if (im.decode) im.decode().catch(() => { }); } if (kr) MO.stormSoon(true); else MO.storm(false); }
    homeCarousel(L, hello, k => { const p = $('#mxHome .hello .bubble'); if (p) { p.innerHTML = hello(k); highlight(p); } });
    const kb = $('#mxKrk'); if (kb) kb.addEventListener('click', () => { const y = krkSea(), u = y && seaUrl(y.id); if (u) goPage(u + '&kraken=1'); });
    $$('#mxHome .h-books button').forEach(b => b.addEventListener('click', () => {
      homeBook = b.dataset.b;
      if (homeBook && bookOf(L[homeIdx]) !== homeBook) { const mine = L.map((q, i) => i).filter(i => bookOf(L[i]) === homeBook); homeIdx = mine.find(i => L[i].stars.some(q => q) && L[i].total < L[i].max) ?? mine[0]; }
      renderHome(); const cr = $('#mxCar'); if (cr) fxA(cr, [{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { d: 260, e: EZ.out });
    }));
    const pb = $('#mxPlay');
    if (pb) pb.addEventListener('click', () => {
      const x = L[homeIdx]; if (!x) return;
      if (x.id === OPTS.sea) { close(); if (OPTS.openMap) OPTS.openMap(); return; }
      const u = seaUrl(x.id); if (u) MO.sail(() => goPage(u)); else toast('Coming soon', 'info');
    });
    wLoad();
    loadHomeRanks();
    loadDaily();
    krkLoad();
    const hr = $('#mxHomeR');
    if (hr) hr.addEventListener('click', e => { if (e.target.closest('.dgo,.dagain')) dailyGo(); });
  }
  /* L6: a soft gold highlight sweeps under the key words (e.g. "Island 3") */
  function highlight(root) { $$('.hl', root).forEach(h => fxA(h, [{ backgroundSize: '0% 42%' }, { backgroundSize: '100% 42%' }], { d: 520, dl: 150, e: EZ.out, f: 'backwards' })); }
  /* F: the voyage cards follow the finger and settle with a spring; side cards are smaller, tilted, with depth */
  function homeCarousel(L, hello, onPick) {
    const car = $('#mxCar'); if (!car || !L.length) return;
    // side cards peek out a little behind the middle one (Dec 2026: narrower); 3+ seas go round and round
    const IX = L.map((_, i) => i).filter(i => !homeBook || bookOf(L[i]) === homeBook), all = $$('.seacard', car), cards = IX.map(i => all[i]), n = IX.length, W0 = cards[0] ? cards[0].offsetWidth : 360, GAP = Math.round(W0 * (document.documentElement.classList.contains('mx-phone') ? .92 : 1.08));
    all.forEach((c, i) => { if (IX.indexOf(i) < 0) c.style.display = 'none'; });
    if (n < 2) $$('.icon', car).forEach(b => { b.style.display = 'none'; });
    const loop = n >= 3, mod = x => ((x % n) + n) % n, wrap = d => loop ? mod(d + n / 2) - n / 2 : d;
    if (HC && HC.stop) HC.stop();
    HC = { p: Math.max(0, IX.indexOf(homeIdx)), stop: null, drag: null, k: Math.max(0, IX.indexOf(homeIdx)) };
    const LY = cards.map(c => [$('.dg', c), $('.wv', c), $('.bk', c), $('.pl', c)]); let lp = HC.p, lv = 0; const calm = fxCalm();
    const render = () => {
      const mv = HC.p - lp; lp = HC.p; lv += ((Math.abs(mv) > .8 ? 0 : mv) * 9 - lv) * .35;
      cards.forEach((c, i) => {
        const d = wrap(i - HC.p), ad = Math.abs(d);
        if ((ad < 1.7 || !c.__in) && !calm) { c.__in = 1;
          const [dg, wv, bk, pl] = LY[i], s = Math.min(1, ad);
          if (dg) dg.style.transform = 'translateY(' + (s * 15).toFixed(1) + '%) rotate(' + (Math.max(-1, Math.min(1, lv)) * -7 + Math.max(-1, Math.min(1, d)) * 5).toFixed(2) + 'deg)';
          if (bk) bk.style.transform = 'translateX(' + (d * 16).toFixed(1) + 'px)'; if (pl) pl.style.transform = 'translateX(' + (d * 30).toFixed(1) + 'px)';
        }
        if (c.__mid !== ad < .5) { c.__mid = ad < .5; c.classList.toggle('mid', c.__mid); }
        c.style.transform = 'translate(-50%,-50%) translateX(' + (d * GAP).toFixed(1) + 'px) scale(' + Math.max(.72, 1 - ad * .15).toFixed(3) + ')';
        c.style.opacity = (ad <= 2 ? 1 - ad * .12 : Math.max(0, .76 - (ad - 2) * 2)).toFixed(3);   // side cards .65 (art direction)
        c.style.zIndex = 20 - Math.round(ad * 4);
        c.style.visibility = ad > 2.45 ? 'hidden' : '';
        const t = $('.top', c); if (t) t.style.transform = 'translateX(' + (-d * 20).toFixed(1) + 'px)';   // depth: content drifts a little, the card background stays
      });
      const k = loop ? mod(Math.round(HC.p)) : Math.round(Math.max(0, Math.min(n - 1, HC.p)));
      const l = $('.icon.l', car), r = $('.icon.r', car);
      if (l) l.hidden = !loop && k <= 0; if (r) r.hidden = !loop && k >= n - 1;
      MO.lean(lv);
    };
    HC.mid = () => cards[HC.k];
    const settle = to => {
      const k = loop ? mod(to) : to; MO.stormSoon(krkOn((L[IX[k]] || {}).id)); lv = 0; lp = HC.p; MO.calmBoat();
      if (loop && !HC.drag) HC.p = mod(HC.p);                     // keep the numbers small; looks the same
      if (k === HC.k) return;
      lp = HC.p; HC.k = k; homeIdx = IX[k]; onPick(homeIdx); MO.landed(cards[k]);
      homeRefreshWords();
      const ch = $('.chap', cards[k]); if (ch) fxA(ch, [{ transform: 'scale(1)' }, { transform: 'scale(1.18) rotate(-6deg)', offset: .4 }, { transform: 'scale(1)' }], { d: 440, e: EZ.out });
    };
    const go = (to, v) => {
      if (!loop) to = Math.max(0, Math.min(n - 1, to));
      if (HC.stop) HC.stop();
      MO.stormWait();
      HC.stop = fxSpring({ from: HC.p, to, v: v || 0, k: 210, c: 24, set: x => { HC.p = x; render(); if (Math.abs(x - to) < .05) settle(to); }, done: () => { HC.stop = null; settle(to); } });
      if (fxCalm()) settle(to);
    };
    HC.go = go;
    const z = () => (car.getBoundingClientRect().width / car.offsetWidth) || 1;
    car.addEventListener('pointerdown', e => {
      if (e.button > 0 || e.target.closest('.icon')) return;
      MO.stormWait();
      if (HC.stop) HC.stop();
      HC.drag = { x: e.clientX, p: HC.p, t: performance.now(), lx: e.clientX, v: 0, moved: false, id: e.pointerId };
    });
    car.addEventListener('pointermove', e => {
      const d = HC.drag; if (!d) return;
      const dx = (e.clientX - d.x) / z();
      if (!d.moved) { if (Math.abs(dx) < 8) return; d.moved = true; try { car.setPointerCapture(d.id); } catch (x) { } }
      let p = d.p - dx / GAP;
      if (!loop) { if (p < 0) p = p * .35; else if (p > n - 1) p = n - 1 + (p - n + 1) * .35; }     // rubber band at the ends (only 2 seas)
      const now = performance.now(), dt = Math.max(.008, (now - d.t) / 1000);
      d.v = d.v * .3 + (-(e.clientX - d.lx) / z() / GAP / dt) * .7; d.t = now; d.lx = e.clientX;
      HC.p = p; render();
    });
    const up = e => {
      const d = HC.drag; HC.drag = null; if (!d) return;
      if (!d.moved) {                       // a tap on a side card brings it to the middle
        const c = e.target.closest && e.target.closest('.seacard');
        const ck = c ? IX.indexOf(+c.dataset.k) : -1; if (ck >= 0 && ck !== HC.k) go(loop ? Math.round(HC.p) + wrap(ck - Math.round(HC.p)) : ck);
        return;
      }
      if (performance.now() - d.t > 120) d.v = 0;
      let to = Math.round(HC.p + d.v * .12);
      to = Math.max(Math.round(d.p) - 2, Math.min(Math.round(d.p) + 2, to));
      go(to, d.v);
    };
    car.addEventListener('pointerup', up); car.addEventListener('pointercancel', up);
    let wt = 0;
    car.addEventListener('wheel', e => {
      const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (Math.abs(d) < 4) return;
      e.preventDefault();
      const now = performance.now(); if (now - wt < 380) return; wt = now;
      go(Math.round(HC.p) + (d > 0 ? 1 : -1));
    }, { passive: false });
    $$('.icon[data-d]', car).forEach(b => b.addEventListener('click', () => go(Math.round(HC.p) + (+b.dataset.d))));
    render();
  }

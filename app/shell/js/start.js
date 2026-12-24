   
  // Dec 2026: students see only the Chinese name ("3A 01 CHAN TAI MING 陳大明 26-27" → 陳大明); same rule as schoolName_ in Code.gs
  function dispName(n) {
    n = String(n || '').replace(/\s+/g, ' ').trim().slice(0, 40);
    if (!n) return '';
    const han = n.match(/[㐀-鿿豈-﫿\u{20000}-\u{2FA1F}]+(?:[·・][㐀-鿿]+)*/gu);
    if (han) return han.join('');
    return n.replace(/^\d[A-Za-z]\s*\d{0,2}\s+/, '').replace(/\s+\d{2}\s*[-–]\s*\d{2}$/, '').trim() || n;
  }
  function openRegister(done) {
    let cls = '';
    const gname = (window.MX_APP && MX_APP.googleName && MX_APP.googleName()) || '';
    const nos = Array.from({ length: 40 }, (_, k) => '<option value="' + (k + 1) + '">' + (k + 1) + '</option>').join('');
    pop({ title: 'Welcome!', finn: 'wave', close: false, sticky: true,
      body: '<p class="lbl">1 · Your class</p><div class="choices">' + (ME.classes || []).map(c => '<button class="choice mx-clsbtn" data-c="' + esc(c) + '">' + esc(c) + '</button>').join('') + '</div>' +
        '<p class="lbl">2 · Class number</p><select class="field" id="mxRegNo"><option value="">–</option>' + nos + '</select>' +
        (gname ? '<p class="lbl">3 · Your name</p><div class="field mx-gname">' + esc(dispName(gname)) + '</div>'
          : '<p class="lbl">3 · Full name</p><input class="field" id="mxRegName" maxlength="40" placeholder="e.g. Chan Tai Man" autocomplete="off">') +
        '<p class="msg" id="mxRegMsg"></p>',
      acts: [{ t: 'Start!', id: 'go' }],
      on: { go: (sh, go) => {
        const no = $('#mxRegNo', sh).value, name = gname || $('#mxRegName', sh).value.trim(), msg = $('#mxRegMsg', sh);
        if (!cls) { msg.className = 'msg bad'; msg.textContent = 'Choose your class.'; return; }
        if (!no) { msg.className = 'msg bad'; msg.textContent = 'Choose your class number.'; return; }
        if (name.length < 2) { msg.className = 'msg bad'; msg.textContent = 'Type your full name.'; return; }
        msg.className = 'msg'; msg.textContent = 'Saving…'; go.disabled = true;
        call('register', { cls, no: +no, name }).then(() => call('getMe', OPTS.sea || '')).then(me => { ME = me; closeModal(); done(); },
          err => { go.disabled = false; msg.className = 'msg bad'; msg.textContent = (err && err.message) || 'Cannot save. Try again.'; });
      } } }, sh => {
      $$('.mx-clsbtn', sh).forEach(b => b.addEventListener('click', () => { cls = b.dataset.c; $$('.mx-clsbtn', sh).forEach(x => x.classList.toggle('on', x === b)); }));
    });
    const go = $('#mxModal [data-a="go"]'); if (go) go.id = 'mxRegGo';
  }
   
  /* ---------- quick start: show the last known data at once, then bring it up to date in the background ---------- */
  const lsGet = k => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } };
  const meKey = () => 'mx-me:' + String(BOOT.email || '').toLowerCase() + ':' + (OPTS.sea || '');
  const lbKeyOf = (scope, lv) => 'mx-lb:' + String(BOOT.email || '').toLowerCase() + ':' + scope + ':' + (lv || '');
  /* the story screen with the 2-second minimum only shows once each time the app is opened */
  function bootSeen() { try { return sessionStorage.getItem('mx-booted') === '1'; } catch (e) { return false; } }
  function bootMark() { try { sessionStorage.setItem('mx-booted', '1'); } catch (e) { } }
  function start(opts) {
    OPTS = opts || {};
    applyPrefs();
    const ready = () => { bootMark(); if (ME && ME.teacher && !OPTS.sea) setTimeout(tpWarm, 4000); if (APP && APP.prefetch) setTimeout(() => APP.prefetch((ME && ME.seas || []).map(x => x.id)), 2500); if (!ME.profile) ME.profile = { cls: '', no: '', name: ME.teacher ? ((window.MX_APP && MX_APP.googleName && MX_APP.googleName()) || 'Teacher') : '' }; paint(); if (OPTS.onReady) OPTS.onReady(ME); };
    if (!API) {
      bootLoading();
      ME = { ok: true, email: 'local', teacher: true, profile: { cls: '', no: '', name: 'Preview' }, classes: [], seas: [], url: '', teacherUrl: '', state: null };
      bootFinish(ready); return;
    }
    const old = BOOT.email ? lsGet(meKey()) : null;
    const oldJson = old ? JSON.stringify(Object.assign({}, old, { __t: 0 })) : '';
    const quick = old && old.ok && (old.profile || old.teacher) && Date.now() - (old.__t || 0) < 21 * 864e5;
    if (quick) {                                      // known player: straight in, no waiting for the back end
      ME = old; $('#mxBoot').hidden = true; bootStop(); ready();
    } else bootLoading();
    call('getMe', OPTS.sea || '').then(me => {
      if (!me || !me.ok) { ME = me || null; try { localStorage.removeItem(meKey()); } catch (e) { } bootError(me && me.error, me && me.email); return; }
      lsSet(meKey(), Object.assign({}, me, { __t: Date.now() }));
      seedSeas(me);
      if (quick) { if (JSON.stringify(Object.assign({}, me, { __t: 0 })) !== oldJson) fresh(me); return; }
      ME = me;
      if (!me.profile && !me.teacher) {
        if (OPTS.sea) { bootError('register'); return; }
        bootFinish(() => openRegister(ready));
        return;
      }
      bootFinish(ready);
    }, () => { if (!quick) bootError('network'); });
  }
  /* every sea's numbers come with getMe: keep a copy for each sea, so the first visit to a sea opens at once too */
  function seedSeas(me) {
    if (!me || !me.ok || !Array.isArray(me.seas)) return;
    const t = Date.now(), who = String(BOOT.email || '').toLowerCase();
    me.seas.forEach(x => {
      if (x.id === OPTS.sea || !Array.isArray(x.unlocked)) return;
      const k = 'mx-me:' + who + ':' + x.id, had = lsGet(k);
      if (had && had.__t > t - 60000) return;
      lsSet(k, Object.assign({}, me, { __t: t, state: { unlocked: x.unlocked, seen: x.seen || [], stars: x.stars, q: x.q, first: x.first, rounds: x.rounds || [], coins: x.coins, acc: x.acc, bestCombo: x.best, extraQ: x.extraQ, extraF: x.extraF } }));
    });
  }
  /* leaving the page (Map ↔ Home): keep what this page knows now, so the next page starts from the newest numbers */
  function keepNow() {
    if (!API || !ME || !ME.ok || !BOOT.email) return;
    try {
      const t = Date.now(), list = seas(), who = String(BOOT.email).toLowerCase();
      const now = Object.assign({}, ME, { seas: list, __t: t });
      if (OPTS.sea && OPTS.getLocal) {
        const L = OPTS.getLocal();
        now.state = Object.assign({}, ME.state || {}, { unlocked: L.unlocked, stars: L.stars, q: L.q, first: L.first, coins: L.coins, acc: L.acc, bestCombo: L.best, extraQ: L.extraQ, extraF: L.extraF });
        const hk = 'mx-me:' + who + ':', home = lsGet(hk);
        if (home && home.ok) lsSet(hk, Object.assign({}, home, { seas: list, level: ME.level, shop: ME.shop, __t: t }));
      }
      lsSet(meKey(), now);
    } catch (e) { }
  }
  window.addEventListener('pagehide', keepNow);
  document.addEventListener('visibilitychange', () => { if (document.hidden) keepNow(); });
  /* newer numbers arrived after the page was already showing the old ones */
  function fresh(me) {
    const prev = ME;
    ME = me;
    if (!ME.profile) ME.profile = prev && prev.profile && !me.teacher ? prev.profile : { cls: '', no: '', name: ME.teacher ? (dispName(window.MX_APP && MX_APP.googleName && MX_APP.googleName()) || 'Teacher') : '' };
    paint();
    if (OPTS.onFresh) { try { OPTS.onFresh(me); } catch (e) { } }
    if (screen === 'home') renderHome(); else if (screen === 'me') renderMe(); else if (screen === 'set') renderSet();
  }

  return {
    start, show, close, setTab, paint, status, toast, pop, closeModal, levelUp, previewXp, bookColor, fx, openWords, hasWords, gator, onFinn, onCombo, isle, ISA, onScene, relic: RELIC.of, krkSave, call, seaUrl, harbourUrl, boot: BOOT, api: API,
    soundOn: () => prefs.sound !== false,
    me: () => ME, screen: () => screen,
    
    _t: { seas, totals, ranked, openStars, renderHome: () => renderHome(), renderBoard: () => renderBoard(), setLb: (s, t) => { lbScope = s; lbTab = t; }, coinsLeft, shopData, renderShop: () => renderShop() }
  };
})();

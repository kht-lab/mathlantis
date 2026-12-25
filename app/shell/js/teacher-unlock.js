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
    $$('.tp-ch', R).forEach(b => b.addEventListener('click', () => { TP.sea[TP.lv] = +b.dataset.k; renderTeach(); }));
    if (!D) return;
    tpWireProg(R, D);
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

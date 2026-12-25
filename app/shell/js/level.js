  /* Level: the same rule as levelInfo_ in Code.gs (the server decides; this only draws it) */
  const LV = { base: 100, step: 50, titles: ['Deckhand', 'Sailor', 'Navigator', 'Captain', 'Sea Legend'] };
  function levelOfXp(xp) {
    xp = Math.max(0, Math.floor(Number(xp) || 0));
    let lv = 1, into = xp, need = LV.base;
    while (into >= need && lv < 999) { into -= need; lv++; need = LV.base + LV.step * (lv - 1); }
    return { xp, level: lv, into, need, title: LV.titles[Math.min(LV.titles.length - 1, Math.floor((lv - 1) / 5))] };
  }
  const myLevel = () => (ME && ME.level && ME.level.level ? ME.level : levelOfXp(0));
  function lvRing(L, px) {
    const r = 15, c = 2 * Math.PI * r, f = L.need ? Math.min(1, L.into / L.need) : 0;
    return '<span class="mx-lv" style="width:' + px + 'px;height:' + px + 'px"><svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15" fill="#F6EBD0" stroke="#24405E" stroke-width="5"/>' +
      '<circle cx="18" cy="18" r="15" fill="none" stroke="#F4B63F" stroke-width="5" stroke-dasharray="' + (c * f).toFixed(1) + ' ' + c.toFixed(1) + '" transform="rotate(-90 18 18)"/><circle cx="18" cy="18" r="17.4" fill="none" stroke="#0A1726" stroke-width="1.2"/></svg>' +
      '<b style="font-size:' + Math.max(14, Math.round(px / 2.6)) + 'px">' + L.level + '</b></span>';
  }
  /* Oxford book colours: S1-S3 six colours, S4-S6 three colours, by chapter */
  const BOOK_COLORS = {
    junior: [{ p: '#E65572', l: '#F497A9', d: '#B83B54' }, { p: '#EA8200', l: '#F8B659', d: '#BD6500' }, { p: '#8DC21F', l: '#BEE072', d: '#699612' },
      { p: '#009EB0', l: '#5CC4D1', d: '#007582' }, { p: '#00B9F2', l: '#70D6F7', d: '#008AB8' }, { p: '#8E82B8', l: '#B9B1D6', d: '#675B91' }],
    senior: [{ p: '#D9531E', l: '#F0B98D', d: '#9E0B0F' }, { p: '#6392C7', l: '#85D6F2', d: '#215E96' }, { p: '#29A329', l: '#A9D994', d: '#005A00' }]
  };
  const JF_COLOR = { p: '#C8912A', l: '#E9C77A', d: '#8A5E10' };   // JF junior review seas (e.g. JF14): one gold colour
  function bookColor(title) {
    if (/^J[FN]\s*\d+/i.test(String(title || ''))) return JF_COLOR;
    const m = String(title || '').match(/^S?(\d)[A-Z]?\s*Ch\s*(\d+)/i);
    if (!m) return null;
    const pal = +m[1] <= 3 ? BOOK_COLORS.junior : BOOK_COLORS.senior;
    return pal[(Math.max(1, +m[2]) - 1) % pal.length];
  }
  function chapStyle(title, fallback) {
    const c = bookColor(title);
    return c ? 'background:' + c.p + ';--chapD:' + c.d : 'background:' + esc(fallback || '#2E86AB');
  }
  /* chapter tag in the book colour, e.g. 4A / Ch 2 (instead of the round sea emblem) */
  function chapTag(x, size) {
    const c = bookColor(x && x.title), jf = String((x && x.title) || '').match(/^JF\s*(\d+)/i);
    if (jf) return '<span class="chtag" style="background:' + c.p + ';--chapD:' + c.d + (size ? ';--cs:' + size + 'px' : '') + '"><small>Review</small><b>JF' + esc(jf[1]) + '</b></span>';
    const m = String((x && x.title) || '').match(/^(\d[A-Z])\s*Ch\s*(\d+)/i);
    if (!m) return '<span class="emb"' + (size ? ' style="width:' + size + 'px;height:' + size + 'px"' : '') + '>' + emblem((x && x.icon) || '?', x && x.color) + '</span>';
    return '<span class="chtag" style="background:' + (c ? c.p : '#2E86AB') + ';--chapD:' + (c ? c.d : '#1B5E7A') + (size ? ';--cs:' + size + 'px' : '') + '"><small>' + esc(m[1]) + '</small><b>Ch ' + esc(m[2]) + '</b></span>';
  }
  let paintCoins = null;
  function paint() {
    const t = totals(), L = myLevel(), c = ME ? coinsLeft() : t.coins, el = $('#mxCoinNum');
    if (paintCoins != null && c !== paintCoins && el.offsetParent !== null) {
      fxRoll(el, paintCoins, c);
      if (c > paintCoins) { const pill = el.closest('.mxu-pill') || el; fxA(pill, [{ transform: 'scale(1)' }, { transform: 'scale(1.12)', offset: .3 }, { transform: 'scale(1)' }], { d: 420 }); fxA(el, [{ color: '#7CF0AE' }, { color: 'inherit' }], { d: 1000, e: EZ.out }); }
    } else el.textContent = c.toLocaleString('en');
    paintCoins = c;
    $('#mxLv').outerHTML = lvRing(L, 38).replace('class="mx-lv"', 'class="mx-lv" id="mxLv"');
    $('#mxLvNum').textContent = 'Lv ' + L.level;
    $('#mxStarBtn').setAttribute('aria-label', 'Level ' + L.level + ', ' + L.into + ' of ' + L.need + ' XP');
  }
  /* After a round is saved: fill the XP line of the round-end card (its space is already there), then the level-up moment */
  function onSaved(r) {
    if (!r || !r.level || !ME) return;
    const a = r.award, slot = document.getElementById('rXp');
    // the card already showed the same XP (worked out at once with the server's rules): only update the numbers
    if (slot && slot.dataset.pxp != null && Number(slot.dataset.pxp) === ((a && a.xp) || 0) && Number(slot.dataset.plv) === r.level.level) { ME.level = r.level; paint(); return; }
    if (slot) { delete slot.dataset.pxp; delete slot.dataset.plv; }
    const before = myLevel();
    ME.level = r.level; paint();
    const pct = L => L && L.need ? Math.max(0, Math.min(100, L.into / L.need * 100)) : 0;
    if (!slot) {
      if (a && a.xp) toast('+' + a.xp + ' XP');
      if (a && a.levelUp) setTimeout(() => levelUp(r.level, a.levelCoins), 300);
      return;
    }
    const bar = slot.querySelector('.rc-bar i'), lv = slot.querySelector('.lv'), gain = slot.querySelector('.gain');
    const up = !!(a && a.levelUp), xp = (a && a.xp) || 0;
    lv.textContent = 'Lv ' + (up ? before.level : r.level.level);
    gain.textContent = '+' + xp + ' XP';
    bar.style.transition = 'none'; bar.style.width = (up ? pct(before) : xp ? pct(before) : pct(r.level)).toFixed(1) + '%';
    void bar.offsetWidth; bar.style.transition = '';
    const shine = () => {
      const sh = slot.querySelector('.rc-bar .shn'), d = slot.ownerDocument;
      if (!sh || !sh.animate || d.documentElement.classList.contains('calm') || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      sh.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(' + (sh.parentNode.offsetWidth + 120) + 'px)' }], { duration: 700, easing: 'cubic-bezier(.4,0,.2,1)' });
    };
    setTimeout(() => {
      if (!up) { bar.style.width = pct(r.level).toFixed(1) + '%'; setTimeout(shine, 750); return; }
      bar.style.width = '100%';
      setTimeout(() => {
        if (!slot.isConnected) return;
        slot.classList.add('up'); lv.textContent = 'Lv ' + r.level.level;
        bar.style.transition = 'none'; bar.style.width = '0%'; void bar.offsetWidth; bar.style.transition = '';
        bar.style.width = pct(r.level).toFixed(1) + '%';
        levelUp(r.level, a.levelCoins);
      }, 1000);
    }, 350);
  }

  /* Round end: show the XP at once (same rule as Code.gs: roundXp_, levelInfo_, LEVEL.coins = 50); onSaved only corrects it if the server says otherwise */
  function previewXp(xp) {
    const slot = document.getElementById('rXp');
    if (!slot || !ME || !(xp >= 0)) return;
    const before = myLevel(), after = levelOfXp((before.xp || 0) + xp), up = after.level > before.level;
    const keep = ME.level;
    ME.level = before;                                  // onSaved draws from "before" to "after"
    onSaved({ level: after, award: { xp, levelUp: up ? after.level : 0, levelCoins: up ? (after.level - before.level) * 50 : 0 } });
    ME.level = keep; paint();                           // the real level changes when the server answers
    slot.dataset.pxp = xp; slot.dataset.plv = after.level;
  }
  /* the level medal: gold ring with a Greek key, laurel leaves */
  const MEDAL = lv => {
    const I = '#0A1726'; let p = '', key = '';
    for (let i = 0; i < 7; i++) { const d = 118 + i * 20, a = d * Math.PI / 180; p += '<path d="M0 -15C10 -7 10 7 0 15C-10 7 -10 -7 0 -15Z" transform="translate(' + (100 + Math.cos(a) * 88).toFixed(1) + ' ' + (100 + Math.sin(a) * 88).toFixed(1) + ') rotate(' + (d - 28) + ')" fill="' + (i % 2 ? '#48B99A' : '#6FD3B4') + '" stroke="' + I + '" stroke-width="4"/>'; }
    for (let i = 0; i < 20; i++) key += '<path d="M-7 5V-5H7V2H0" transform="rotate(' + i * 18 + ' 100 100) translate(100 40)" fill="none" stroke="#8A5A16" stroke-width="3"/>';
    return '<svg viewBox="0 0 200 200" role="img" aria-label="Level ' + (lv + 1) + '"><g class="lf"><g>' + p + '</g></g><g class="lf" transform="translate(200 0) scale(-1 1)"><g>' + p + '</g></g><circle cx="100" cy="100" r="74" fill="' + I + '"/><circle cx="100" cy="100" r="69" fill="#F4B63F"/><path d="M41 74A64 64 0 0 1 100 36" fill="none" stroke="#FFE9AE" stroke-width="5" stroke-linecap="round"/>' + key +
      '<circle cx="100" cy="100" r="49" fill="#FFF4DC" stroke="' + I + '" stroke-width="5"/><text class="lt" x="100" y="79" text-anchor="middle">LEVEL</text><text class="ln" x="100" y="' + (lv > 98 ? 121 : 126) + '" text-anchor="middle"' + (lv > 98 ? ' style="font-size:42px"' : '') + '>' + lv + '</text></svg>';
  };
  function levelUp(L, coins) {
    const el = document.createElement('div');
    el.className = 'mxu-lvup'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Level up');
    el.innerHTML = '<div class="in"><div class="mdl">' + MEDAL(Math.max(1, L.level - 1)) + '<div class="fc-spr lvf"></div></div><h2>Level up!</h2>' +
      (coins ? '<div class="c">' + COIN + '+' + coins + ' coins</div>' : '') + '<div class="k">Tap to continue</div></div>';
    let ready = false; setTimeout(() => { ready = true; }, fxCalm() ? 0 : 900);
    el.addEventListener('click', () => { if (!ready) return; ready = false; fxA(el, [{ opacity: 1 }, { opacity: 0 }], { d: 220, f: 'forwards' }).onfinish = () => el.remove(); });
    document.body.appendChild(el);
    try { if (OPTS.onLevelUp) OPTS.onLevelUp(L); } catch (e) { }
    const m = $('.mdl', el), sv = $('svg', m), num = $('.ln', el), f = $('.lvf', el), later = $$('h2,.c,.k', el), sz = m.offsetWidth;
    if (window.finnPlay) finnPlay(f, 'wave');
    if (fxCalm()) { num.textContent = L.level; if (window.finnPlay) finnPlay(f, 'cheer'); return; }
    [sv, f].concat(later).forEach(n => { n.style.opacity = 0; });
    const at = (ms, fn) => setTimeout(() => { if (el.isConnected) fn(); }, ms);
    at(180, () => fxSprite('swirl', sz / 2, sz / 2, { h: sz * 1.75, fps: 13, into: m, first: true, z: 0 }));
    at(330, () => {                                               // the medal comes up out of the water
      sv.style.opacity = '';
      fxA(sv, [{ transform: 'translateY(46%) scale(.35)' }, { transform: 'translateY(-7%) scale(1.1)', offset: .55 }, { transform: 'scale(.97)', offset: .8 }, { transform: 'none' }], { d: 620 });
      $$('.lf>g', sv).forEach(g => fxA(g, [{ transform: 'rotate(-70deg)', opacity: 0 }, { transform: 'rotate(6deg)', opacity: 1, offset: .7 }, { transform: 'none', opacity: 1 }], { d: 700, dl: 260, f: 'backwards' }));
    });
    at(1090, () => {
      fxA(num, [{ transform: 'none', opacity: 1 }, { transform: 'translateY(-26px)', opacity: 0 }], { d: 170 }).onfinish = () => {
        num.textContent = L.level;
        fxA(num, [{ transform: 'scale(2.2)', opacity: 0 }, { transform: 'scale(.9)', opacity: 1, offset: .6 }, { transform: 'none', opacity: 1 }], { d: 340 });
        fxSprite('gold', sz / 2, sz / 2, { h: sz * 1.5, fps: 18, into: m, first: true, z: 0 });
      };
    });
    at(1200, () => { f.style.opacity = ''; fxA(f, [{ transform: 'translateY(60%) scale(.6)', opacity: 0 }, { transform: 'none', opacity: 1 }], { d: 420, e: EZ.back }); if (window.finnLoop) finnLoop(f, 'cheer', 900); });
    later.forEach((n, i) => at(1250 + i * 130, () => { n.style.opacity = ''; fxA(n, [{ transform: 'translateY(18px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { d: 360 }); }));
  }
  function status(k) {
    const el = $('#mxSync');
    if (!API || k === 'local') { el.hidden = true; return; }
    el.hidden = false; el.className = 'icon dark mx-sync ' + k; el.dataset.state = k;
    el.innerHTML = cloudSVG(k);
    const t = k === 'saving' ? 'Saving…' : k === 'offline' ? 'Not saved yet. Kept on this iPad.' : 'Saved to your school account';
    el.setAttribute('aria-label', t); el.title = t;
  }
  $('#mxSync').addEventListener('click', () => { const s = $('#mxSync').dataset.state; toast(s === 'offline' ? 'No internet · saved on this iPad' : s === 'saving' ? 'Saving…' : 'Saved!', s === 'offline' ? 'bad' : 'ok'); });

  let tapN = 0, tapT = 0;
  $('#mxLogo').addEventListener('click', () => {
    if (!ME || !ME.teacher || !OPTS.unlockAll) return;
    const now = Date.now(); tapN = now - tapT < 1500 ? tapN + 1 : 1; tapT = now;
    if (tapN >= SECRET_TAPS) { tapN = 0; OPTS.unlockAll(); }
  });

  /* Level pill: your level, and the islands where new stars are waiting */
  function openStars() {
    const L = seas(), LL = myLevel();
    let rows = '';
    L.forEach(x => {
      let head = false;
      x.islands.forEach((nm, i) => {
        if (!x.unlocked[i] || x.stars[i] >= 3) return;
        if (!head) { head = true; rows += '<p class="lv-ch">' + chapTag(x, 40) + '<b>' + esc(x.name) + '</b></p>'; }
        const inner = '<span class="no">' + (i + 1) + '</span><span class="nm">' + esc(nm) + '</span><span class="stz">' + [0, 1, 2].map(k => smallStar(k < x.stars[i])).join('') + '</span>';
        if (x.id === OPTS.sea) rows += '<button class="irow" data-i="' + i + '" style="width:100%;cursor:pointer;font:inherit">' + inner + '</button>';
        else { const u = seaUrl(x.id, i + 1); rows += u ? '<a class="irow" href="' + esc(u) + '" target="_top" style="text-decoration:none">' + inner + '</a>' : '<div class="irow">' + inner + '</div>'; }
      });
    });
    const body = '<div style="display:flex;align-items:center;gap:14px">' + lvRing(LL, 56) + '<div style="flex:1;min-width:0"><b style="display:block;font-size:20px">Level ' + LL.level + '</b>' +
      '<div class="xptrack" style="flex:none;margin:6px 0 4px"><div class="xpfill" style="width:' + (LL.need ? LL.into / LL.need * 100 : 0).toFixed(1) + '%"></div><em>' + LL.into + ' / ' + LL.need + ' XP</em></div>' +
      '<b style="font-size:16px">' + (LL.need - LL.into) + ' XP to Level ' + (LL.level + 1) + '</b></div></div>' +
      (rows ? '<p class="lbl">New stars give the most XP</p><div style="display:flex;flex-direction:column;gap:8px">' + rows + '</div>' : '<p>Every open island has 3 stars. Amazing!</p>');
    pop({ title: 'Level ' + LL.level, finn: 'calm', body, acts: [{ t: 'Close', cls: 'cream', id: 'close2' }] }, sh => {
      $$('button.irow', sh).forEach(b => b.addEventListener('click', () => { closeModal(); close(); if (OPTS.startIsland) OPTS.startIsland(+b.dataset.i); }));
    });
  }
  $('#mxStarBtn').addEventListener('click', openStars);
  


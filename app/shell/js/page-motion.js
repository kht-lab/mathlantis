  /* ===================== small motion on every page (Dec 2026) ===================== */
  const MO = (() => {
    /* run f when the page can really be seen (after the loading screen and the round window) */
    function seen(f, n) { const sp = document.getElementById('mxSplash'), de = document.documentElement; if ((n || 0) < 60 && ((sp && !sp.hidden) || de.classList.contains('mx-cover'))) setTimeout(() => seen(f, (n || 0) + 1), 100); else setTimeout(f, 60); }
    /* --- Home: the three cards arrive, each in its own way; once per visit --- */
    let did = {}, vis = false;
    const fresh = () => { if (vis) return false; vis = true; did = {}; return true; };       // the first drawing of Home since the student came here
    function scroll(c) {
      const p = $('.pap', c), l = $('.rod.l', c), r = $('.rod.r', c), half = c.offsetWidth / 2 - 27;
      fxA(p, [{ clipPath: 'inset(-10px 46% -10px 46%)' }, { clipPath: 'inset(-10px 0% -10px 0%)' }], { d: 720, dl: 120, e: EZ.io, f: 'backwards' });
      fxA(l, [{ transform: 'translateX(' + half + 'px)' }, { transform: 'none' }], { d: 720, dl: 120, e: EZ.io, f: 'backwards' });
      fxA(r, [{ transform: 'translateX(' + -half + 'px)' }, { transform: 'none' }], { d: 720, dl: 120, e: EZ.io, f: 'backwards' });
      fxA($('.tr i', c), [{ transform: 'scaleX(0)' }, { transform: 'none' }], { d: 700, dl: 800, f: 'backwards' });
    }
    function calendar(c) {                          // yesterday's page is torn off; a finished day gets its stamp
      const pg = document.createElement('i'); pg.className = 'pg'; { const y = new Date(Date.now() + 8 * 3600e3 - 864e5); pg.innerHTML = '<b>' + y.getUTCDate() + '</b>'; } $('.in', c).appendChild(pg);
      if (fxCalm()) { pg.remove(); return; }
      fxA(pg, [{ transform: 'none', opacity: 1 }, { transform: 'rotate(-3deg) translateY(4px)', opacity: 1, offset: .25 }, { transform: 'translate(-46px,120px) rotate(-24deg)', opacity: 1, offset: .8 }, { transform: 'translate(-60px,170px) rotate(-30deg)', opacity: 0 }], { d: 780, dl: 260, e: 'cubic-bezier(.5,0,.8,.6)', f: 'both' }).onfinish = () => pg.remove();
      fxA($('.day b', c), [{ transform: 'scale(.6)' }, { transform: 'scale(1.14)', offset: .6 }, { transform: 'none' }], { d: 420, dl: 640, f: 'backwards' });
      const st = $('.stamp', c); if (st) fxA(st, [{ transform: 'rotate(14deg) scale(2.4)', opacity: 0 }, { transform: 'rotate(-14deg) scale(.9)', opacity: 1, offset: .7 }, { transform: 'rotate(-12deg)', opacity: 1 }], { d: 360, dl: 1080, e: EZ.in, f: 'backwards' });
      const lk = $('.lockd svg', c); if (lk) fxA(lk, [{ transform: 'none' }, { transform: 'rotate(-9deg)', offset: .25 }, { transform: 'rotate(8deg)', offset: .5 }, { transform: 'rotate(-5deg)', offset: .75 }, { transform: 'none' }], { d: 480, dl: 1150 });
    }
    function podium(c) {                            // the pillars rise out of the sea: 3, 2, 1
      [3, 2, 1].forEach((k, i) => { const q = $('.c' + k, c); if (!q) return;
        fxA(q, [{ transform: 'translateY(130%)' }, { transform: 'translateY(-5%)', offset: .7 }, { transform: 'none' }], { d: 620, dl: 200 + i * 230, e: EZ.soft, f: 'backwards' });
        const w = $('.mx-av', q); if (w) fxA(w, [{ transform: 'none' }, { transform: 'translateY(-14px) scale(.96,1.05)', offset: .45 }, { transform: 'scale(1.06,.93)', offset: .8 }, { transform: 'none' }], { d: 440, dl: 700 + i * 230 }); });
      const la = $('.lau', c); if (la) fxA(la, [{ transform: 'scale(.2)', opacity: 0 }, { transform: 'scale(1.12)', opacity: 1, offset: .65 }, { transform: 'none', opacity: 1 }], { d: 420, dl: 1250, f: 'backwards' });
      const g = $('.goal2', c); if (g) fxA(g, [{ opacity: 0 }, { opacity: 1 }], { d: 260, dl: 1450, f: 'backwards' });
    }
    function cards() {
      if (screen !== 'home') return;
      const w = $('#mxHomeR .hc-w'), d = $('#mxHomeR .hc-d'), v = $('#mxHomeR .hc-v');
      if (w && !did.w) { did.w = 1; scroll(w); }
      if (d && d.dataset.key !== 'wait' && !did.d) { did.d = 1; calendar(d); }
      if (v && $('.c1', v) && !did.v) { did.v = 1; podium(v); }
      stats();
    }
    function stats() {
      if (did.s) return; did.s = 1;
      $$('#mxHomeR .stat').forEach((s, i) => { const ic = $('svg,img', s); if (ic) fxA(ic, [{ transform: 'scale(.4) rotate(-50deg)' }, { transform: 'scale(1.18) rotate(8deg)', offset: .6 }, { transform: 'none' }], { d: 520, dl: 160 + i * 120, f: 'backwards' }); });
      const b = $('#mxHomeR .stat b'), n = b && b.firstChild; if (n && n.nodeType === 3 && +n.data) { const to = +n.data; fxTween(800, k => { n.data = Math.round(to * k); }); }
    }
    /* the word on the scroll turns over every few seconds */
    let wt = 0;
    function words() {
      clearInterval(wt);
      wt = setInterval(() => {
        const f = $('#mxHomeR .hc-w .fl'); if (screen !== 'home' || document.hidden || !f || HW.set.length < 2) return;
        HW.i++; const o = HW.set[HW.i % HW.set.length];
        if (fxCalm()) { f.innerHTML = hwFace(o); return; }
        fxA(f, [{ transform: 'none', opacity: 1 }, { transform: 'rotateX(80deg)', opacity: .2 }], { d: 180, e: EZ.in, f: 'forwards' }).onfinish = () => { f.getAnimations().forEach(a => a.cancel()); f.innerHTML = hwFace(o); fxA(f, [{ transform: 'rotateX(-80deg)', opacity: .2 }, { transform: 'none', opacity: 1 }], { d: 260 }); };
      }, 3600);
    }
    /* --- Home: a chapter comes up out of the sea --- */
    function landed(card) {
      if (!card || fxCalm()) return;
      const ia = $('.ia', card); if (!ia) return;
      const wv = $('.wv', ia), rp = $('.rp', ia);                 // the painted wave itself swells up once: no extra drops
      fxA(wv, [{ transform: 'none' }, { transform: 'translateY(-9px) scale(1.07,1.45)', offset: .35 }, { transform: 'translateY(3px) scale(.98,.9)', offset: .7 }, { transform: 'none' }], { d: 620, e: EZ.soft });
      fxA(rp, [{ transform: 'none' }, { transform: 'scale(1.12)', offset: .4 }, { transform: 'none' }], { d: 620, e: EZ.soft });
      const bk = $('.bk', card); if (bk) fxA(bk, [{ transform: 'none' }, { transform: 'translateY(-9px) scale(1.05)', offset: .4 }, { transform: 'none' }], { d: 380 });
      const st = $('.st', card), m = st && st.textContent.match(/(\d+) \/ (\d+)/); if (m && +m[1]) fxTween(520, k => { st.textContent = '★ ' + Math.round(m[1] * k) + ' / ' + m[2]; });
    }
    /* the Kraken's weather: only over a chapter where the Kraken is, and only after the student has stopped there */
    let sT = 0, sOff = 0;
    const stormBox = () => { let b = document.getElementById('mxStorm'); if (!b) { b = document.createElement('div'); b.id = 'mxStorm'; b.setAttribute('aria-hidden', 'true'); document.body.prepend(b); } return b; };
    function storm(on, now) {
      const b = stormBox(), is = b.classList.contains('on'); if (on === is) return;
      clearTimeout(sOff);
      if (on && !b.firstChild) b.innerHTML = '<div class="mx-storm"><i class="fl"></i><i class="bo b1">' + BOLT + '</i><i class="bo b2">' + BOLT + '</i><i class="ra"></i></div>';
      if (on) void b.offsetWidth;
      b.classList.toggle('on', on); document.documentElement.classList.toggle('mx-krk', on);
      if (!on) sOff = setTimeout(() => { b.textContent = ''; }, 1400);
    }
    const still_ = v => { const b = document.getElementById('mxStorm'); if (b) b.classList.toggle('hold', v); };      // while the chapters move, the rain stands still: lighter for old iPads
    const stormSoon = on => { clearTimeout(sT); sT = setTimeout(() => { still_(false); if (screen === 'home') storm(on); }, 500); }, stormWait = () => { clearTimeout(sT); still_(true); };
    let bx = 0;
    const lean = v => { const b = $('.hbw'); if (!b || fxCalm()) return; bx += (Math.max(-1, Math.min(1, v)) - bx) * .25; b.style.transform = Math.abs(bx) < .01 ? '' : 'translateX(' + (-bx * 14).toFixed(1) + 'px) rotate(' + (bx * 9).toFixed(2) + 'deg)'; };
    const calmBoat = () => { const b = $('.hbw'); if (!b || !b.style.transform) return; const from = b.style.transform; b.style.transform = ''; bx = 0; fxA(b, [{ transform: from }, { transform: 'rotate(-3deg)', offset: .5 }, { transform: 'none' }], { d: 520 }); };
    /* PLAY: Finn sails off first, then the page changes */
    function sail(go) {
      const b = $('.hbw'); if (!b || fxCalm()) { go(); return; }
      fxA(b, [{ transform: 'none' }, { transform: 'translateX(-16px) rotate(-5deg)', offset: .25 }, { transform: 'translateX(130px) rotate(5deg)' }], { d: 430, e: 'cubic-bezier(.5,0,.75,.4)', f: 'forwards' }); setTimeout(go, 300);
    }
    /* --- top menu: every picture moves in its own way --- */
    const TABK = {
      home: [{ transform: 'none' }, { transform: 'rotate(-14deg) translateY(-2px)', offset: .25 }, { transform: 'rotate(11deg)', offset: .55 }, { transform: 'rotate(-5deg)', offset: .8 }, { transform: 'none' }],
      board: [{ transform: 'none' }, { transform: 'scale(1.16,.78)', offset: .2 }, { transform: 'translateY(-9px) scale(.94,1.12)', offset: .5 }, { transform: 'scale(1.1,.88)', offset: .8 }, { transform: 'none' }],
      shop: [{ transform: 'none' }, { transform: 'rotate(-8deg) scale(1.06)', offset: .15 }, { transform: 'rotate(8deg) scale(1.1)', offset: .35 }, { transform: 'rotate(-6deg) scale(1.1)', offset: .55 }, { transform: 'scale(1.14,.86)', offset: .8 }, { transform: 'none' }],
      me: [{ transform: 'scale(1,.4)' }, { transform: 'scale(.94,1.16)', offset: .55 }, { transform: 'scale(1.04,.95)', offset: .8 }, { transform: 'none' }],
    };
    function tab(t) {
      const i = $(t === 'set' ? '#mxGear img' : '#mxTabbar .mxu-tab[data-tab="' + t + '"] .ti img'); if (!i) return;
      i.style.transformOrigin = t === 'set' ? '50% 50%' : '50% 90%';
      fxA(i, t === 'set' ? [{ transform: 'none' }, { transform: 'rotate(150deg)', offset: .7 }, { transform: 'rotate(135deg)' }] : TABK[t], { d: 620, e: EZ.soft });
      if (t === 'shop' && !fxCalm()) { const p = fxAt(i); fxFly(COIN, p, { x: p.x + 26, y: p.y + 4 }, { s: 15, lift: -30, d: 560, dl: 120 }); }
    }
    /* --- tab switches: the gold plate slides from the old choice to the new one --- */
    const segWas = {};
    function segs(root) {
      $$('.seg', root).forEach((g, i) => {
        const on = $('button.on', g); if (!on || !on.offsetWidth) return;
        const key = root.id + i + ($('button', g).textContent || ''), was = segWas[key], x = on.offsetLeft, w = on.offsetWidth; segWas[key] = { x, w };
        if (!was || Math.abs(was.x - x) < 2 || fxCalm()) return;
        const p = document.createElement('i'); p.className = 'segp'; p.style.background = getComputedStyle(on).backgroundColor;
        const t = document.createElement('span'); t.className = 'segt'; while (on.firstChild) t.appendChild(on.firstChild); on.appendChild(p); on.appendChild(t); on.style.background = 'transparent';
        fxA(p, [{ transform: 'translateX(' + (was.x - x) + 'px) scaleX(' + (was.w / w).toFixed(3) + ')' }, { transform: 'none' }], { d: 330, e: 'cubic-bezier(.3,1.35,.5,1)' }).onfinish = () => { if (!on.isConnected) return; on.style.background = ''; while (t.firstChild) on.insertBefore(t.firstChild, p); p.remove(); t.remove(); };
      });
    }
    const pop1 = (els, o) => els.forEach((e, i) => fxA(e, o.kf, { d: o.d || 360, dl: (o.dl || 0) + Math.min(i, o.max || 14) * (o.st || 40), e: o.e, f: 'backwards' }));
    /* --- Ranks --- */
    function board() {
      const R = $('#mxBoard'); segs(R);
      const rows = $$('.lgrid .mx-lbrow', R); if (!rows.length) return;
      const sig = lbTab + '|' + lbScope + '|' + rows.length; if (R.__sig === sig) return; R.__sig = sig;
      pop1(rows, { kf: [{ transform: 'translateX(46px)', opacity: 0 }, { transform: 'translateX(-4px)', opacity: 1, offset: .7 }, { transform: 'none', opacity: 1 }], st: 45, d: 400 });
      pop1(rows.slice(0, 3).map(r => $('.rk img,.rk svg,.medal,img[src*="i-m"]', r)).filter(Boolean), { kf: [{ transform: 'rotate(-28deg)' }, { transform: 'rotate(20deg)', offset: .35 }, { transform: 'rotate(-10deg)', offset: .65 }, { transform: 'none' }], st: 90, d: 760, dl: 380 });
    }
    /* --- Shop: things are put on the shelves; the chosen thing drops onto the counter --- */
    let shKey = '', shSel = '';
    function shop() {
      const R = $('#mxShop'); segs(R);
      const key = shopCat + shopShow + shopPage, it = $('.kp-item .sw', R), sel = ($('.mx-item.sel', R) || {}).dataset, id = sel ? sel.id : '';
      if (key !== shKey) pop1($$('.shelf .mx-item .sw', R), { kf: [{ transform: 'translateY(-26px)', opacity: 0 }, { transform: 'translateY(3px) scale(1.05,.95)', opacity: 1, offset: .7 }, { transform: 'none', opacity: 1 }], st: 28, d: 340 });
      else if (id && id !== shSel) {
        const s = $('.mx-item.sel .sw', R); if (s) fxA(s, [{ transform: 'none' }, { transform: 'translateY(-10px)', offset: .4 }, { transform: 'none' }], { d: 340 });
        if (it) fxA(it, [{ transform: 'translateY(-46px) rotate(-8deg)', opacity: 0 }, { transform: 'translateY(4px) scale(1.07,.93)', opacity: 1, offset: .7 }, { transform: 'none', opacity: 1 }], { d: 400 });
        const f = $('.kp-finn .fc-spr,.kp-finn .gator', R); if (f && window.finnPlay && f.classList.contains('fc-spr')) finnPlay(f, 'happy');
        const pl = $('#mxMyCard', R); if (pl) fxA(pl, [{ transform: 'scale(.96)' }, { transform: 'scale(1.03)', offset: .5 }, { transform: 'none' }], { d: 320, dl: 160 });
      }
      shKey = key; shSel = id;
    }
    /* --- Progress: bars fill, islands come up, stars go in one by one --- */
    let meKey = '';
    function me() {
      const R = $('#mxMe'); segs(R); const key = meView + meIdx, first = !meKey, same = key === meKey; meKey = key; if (same) return;
      const bi = $('.bar i', R); if (bi) { bi.style.transformOrigin = '0 50%'; fxA(bi, [{ transform: 'scaleX(0)' }, { transform: 'none' }], { d: 800, dl: 120, f: 'backwards' }); }
      const xf = $('.xpfill', R); if (first && xf) { xf.style.transformOrigin = '0 50%'; fxA(xf, [{ transform: 'scaleX(0)' }, { transform: 'none' }], { d: 800, dl: 200, f: 'backwards' }); }
      if (first) pop1($$('.tiles6 .tile>svg,.tiles6 .tile>img', R), { kf: [{ transform: 'scale(.3) rotate(-30deg)' }, { transform: 'scale(1.15)', offset: .65 }, { transform: 'none' }], st: 60, dl: 180 });
      pop1($$('.irow .mi', R), { kf: [{ transform: 'translateY(22px) scale(.7)', opacity: 0 }, { transform: 'translateY(-4px) scale(1.05)', opacity: 1, offset: .65 }, { transform: 'none', opacity: 1 }], st: 45, dl: 60 });
      $$('.irow .stz', R).slice(0, 14).forEach((z, i) => pop1([...z.children], { kf: [{ transform: 'scale(0) rotate(-60deg)' }, { transform: 'scale(1.3)', offset: .6 }, { transform: 'none' }], st: 60, d: 300, dl: 220 + i * 45 }));
      pop1($$('.slot.tre .sw', R), { kf: [{ transform: 'translateY(-26px)', opacity: 0 }, { transform: 'translateY(3px) scale(1.05,.95)', opacity: 1, offset: .7 }, { transform: 'none', opacity: 1 }], st: 40 });
    }
    /* --- Word Scrolls page: the scroll swings in, the four games wave one by one --- */
    function wordsIn() {
      const R = $('#mxWords'), a = $('.sc-art', R); if (a) fxA(a, [{ transform: 'rotate(-12deg) scale(.7)', opacity: 0 }, { transform: 'rotate(6deg) scale(1.06)', opacity: 1, offset: .6 }, { transform: 'none', opacity: 1 }], { d: 560, dl: 120, f: 'backwards' });
      pop1($$('img[src*="i-match"],img[src*="i-gap"],img[src*="i-build"],img[src*="i-spell"]', R), { kf: [{ transform: 'none' }, { transform: 'translateY(-9px) rotate(-10deg)', offset: .35 }, { transform: 'rotate(8deg)', offset: .7 }, { transform: 'none' }], st: 110, d: 460, dl: 380 });
    }
    const left = () => { vis = false; meKey = ''; shKey = ''; const b = $('#mxBoard'); if (b) b.__sig = ''; };
    return { seen, fresh, cards, words, landed, lean, calmBoat, sail, tab, board, shop, me, segs, left, wordsIn, storm, stormSoon, stormWait };
  })();

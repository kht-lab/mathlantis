   
  
  function plate(p, o) {
    o = o || {};
    const f = safeId(p.f) || 'f-rope', c = safeId(p.c) || 'c-cream', t = shopItem(safeId(p.t)) || shopItem('t-beginner');
    return '<div class="mx-lbrow np ' + f + ' ' + c + (p.me ? ' me' : '') + '">' + bgSea(c) + '<span class="np-fx"></span>' + (SHOP_LOOK[f] ? '<span class="np-gem">' + SHOP_LOOK[f] + '</span>' : '') +
      (o.noRank ? '' : '<span class="mx-rk">' + (o.rank && o.rank <= 3 ? medal(o.rank) : (o.rank || MINUS)) + '</span>') + avatar(p.name, p.a) +
      '<span class="mx-who"><b><span class="nm">' + esc(p.name) + '</span>' + (p.lv ? '<span class="np-lv"><i>Lv</i>' + (+p.lv || 1) + '</span>' : '') + (p.me ? '<span class="mx-you">YOU</span>' : '') + '</b>' +
      (t ? '<span class="mx-ttl ' + safeId(t.id) + '">' + esc(t.name) + '</span>' : '') + '</span>' +
      (o.val ? '<span class="mx-val">' + o.val + '</span>' : '') + '</div>';
  }
  const miniPlate = (f, c) => '<span class="np np-mini ' + safeId(f) + ' ' + safeId(c) + '">' + bgSea(safeId(c)) + '<span class="np-fx"></span>' + (SHOP_LOOK[f] ? '<span class="np-gem">' + SHOP_LOOK[f] + '</span>' : '') + '<i class="d"></i><i class="l"></i></span>';

   
  let shopCat = 'avatar', shopSel = {}, shopPage = null, shopShow = 'all';
  const CAT_NAME = { avatar: 'Avatars', frame: 'Frames', color: 'Backgrounds', title: 'Titles' };
  const TYPE_NAME = { avatar: 'Avatar', frame: 'Frame', color: 'Background', title: 'Title' };
  /* an item with kr: beat this many different Krakens first, one in each sea (the server counts them) */
  const krWins = () => Math.max(0, Number(ME && ME.krakens) || 0);
  const krLocked = it => !!(it && it.kr && !(ME && ME.teacher && !it.soon) && krWins() < it.kr);
  const krHead = c => '<img class="' + (c || '') + '" src="' + ((window.MX_PICS || {})['boss-kraken'] || '') + '" alt="Kraken">';
  const lvLocked = it => !!(it && it.lv && !it.soon && !(ME && ME.teacher) && myLevel().level < it.lv);
  const swatch = (it, view, big) => it.type === 'avatar' ? avatar((ME.profile || {}).name, it.id) : it.type === 'frame' ? miniPlate(it.id, view.color) : it.type === 'color' ? miniPlate(view.frame, it.id) : '<span class="mx-ttl ' + safeId(it.id) + '">' + esc(it.name) + '</span>';
  function renderShop() {
    const sd = shopData(), left = coinsLeft(), pr = ME.profile || {};
    const view = {}; SHOP_TYPES.forEach(t => { view[t] = shopSel[t] || usingId(t); });
    const selId = view[shopCat], sel = shopItem(selId);
    const preview = SHOP_TYPES.some(t => view[t] !== usingId(t));
    let btn = '';
    if (sel) {
      if (usingId(sel.type) === sel.id) btn = '<button class="btn cream" id="mxBuy" data-act="none" style="width:100%">' + ICON.tick.replace('<svg ', '<svg width="28" height="28" ') + 'Using</button>';
      else if (owns(sel.id)) btn = '<button class="btn" id="mxBuy" data-act="use" style="width:100%">Use it</button>';
      else if (krLocked(sel)) btn = '<button class="btn dim" id="mxBuy" data-act="kr" style="width:100%">' + krHead('krh') + 'Beat ' + sel.kr + ' Krakens: ' + krWins() + '/' + sel.kr + '</button>';
      else if (sel.soon) btn = '<button class="btn dim" id="mxBuy" data-act="none" style="width:100%">Coming soon</button>';
      else if (lvLocked(sel)) btn = '<button class="btn dim" id="mxBuy" data-act="lv" style="width:100%">' + ICON.lock + 'Reach Lv ' + sel.lv + '</button>';
      else if (sel.price <= left) btn = '<button class="btn hold" id="mxBuy" data-act="buy" style="width:100%"><i class="fill"></i><span class="lb">Hold to buy ' + COIN + sel.price + '</span></button>';
      else btn = '<button class="btn dim" id="mxBuy" data-act="poor" style="width:100%">Need ' + COIN + (sel.price - left) + ' more</button>';
    }
    /* The harbour stall: Finn keeps the shop, the goods stand on shelves. One page of shelves at a time, so it never gets too full (100 avatars = 9 pages). */
    const ph = document.documentElement.classList.contains('mx-phone'), PER = ph ? 9 : 12, COLS = ph ? 3 : 4;
    const allIt = sd.items.filter(it => it.type === shopCat).sort((p, q) => p.price - q.price);
    const list = allIt.filter(it => shopShow === 'all' || (shopShow === 'mine' ? owns(it.id) : !owns(it.id) && !it.soon && !krLocked(it) && !lvLocked(it) && it.price <= left));
    const pages = Math.max(1, Math.ceil(list.length / PER));
    if (shopPage === null) shopPage = 0;
    shopPage = Math.min(pages - 1, Math.max(0, shopPage));
    const slot = it => {
      if (!it) return '<span class="slot none"></span>';
      const st = usingId(it.type) === it.id ? '<span class="ist use">' + ICON.tick + 'Using</span>'
        : owns(it.id) ? '<span class="ist own">Mine</span>'
        : lvLocked(it) ? '<span class="ist lvl">' + ICON.lock + 'Lv ' + it.lv + '</span>'
          : krLocked(it) ? '<span class="ist krl">' + krHead() + krWins() + '/' + it.kr + '</span>' : it.soon ? '<span class="ist">New</span>' : '<span class="ist' + (it.price > left ? ' poor' : '') + '">' + COIN + it.price + '</span>';
      return '<button class="slot mx-item' + (it.id === selId ? ' sel' : '') + (lvLocked(it) && !owns(it.id) ? ' locked' : '') + '" data-id="' + esc(it.id) + '" aria-label="' + esc(it.name) + '"><span class="sw">' + swatch(it, view) + '</span>' + st + '</button>';
    };
    let shelves = '';
    for (let q = 0; q < PER / COLS; q++) { shelves += '<div class="shelf">'; for (let c = 0; c < COLS; c++) shelves += slot(list[shopPage * PER + q * COLS + c]); shelves += '</div>'; }
    const keeper = '<section class="keeper"><div class="kp-say">' + (sel ? '<b>' + esc(sel.name) + '</b><span>' + (sel.kr ? 'Beat ' + sel.kr + ' different Krakens' : TYPE_NAME[sel.type] + (sel.lv && !sel.soon ? ', from Lv\u00a0' + sel.lv : '')) + '</span>' : '<b>Welcome!</b>') + '</div>' +
      '<div class="kp-finn">' + gator('happy') + '</div><div class="kp-item">' + (sel ? '<span class="sw">' + swatch(sel, view, true) + '</span>' : '') + '</div>' +
      '<div class="counter"><p class="kp-lb">' + (preview ? 'You will look like this' : 'Your name plate') + '</p><div class="mx-mycard" id="mxMyCard">' + plate({ name: pr.name || 'You', lv: myLevel().level, a: view.avatar, f: view.frame, c: view.color, t: view.title }, { noRank: true, val: STAR + totals().stars }) + '</div>' + btn +
      (!API ? '<span class="kp-pv">Preview: ' + PREVIEW_COINS + ' practice coins.</span>' : '') + '</div></section>';
    const foot = '<div class="cabfoot"><div class="chips" role="tablist" aria-label="Show">' + [['all', 'All'], ['mine', 'Mine'], ['can', 'Can buy']].map(([k, l]) => '<button role="tab" data-f="' + k + '"' + (shopShow === k ? ' class="on"' : '') + '>' + l + '</button>').join('') + '</div>' +
      '<div class="pager"><button class="icon" data-p="-1" aria-label="Page before"' + (shopPage ? '' : ' disabled') + '>' + ARROW('l') + '</button><b>' + (shopPage + 1) + ' / ' + pages + '</b><button class="icon" data-p="1" aria-label="Next page"' + (shopPage < pages - 1 ? '' : ' disabled') + '>' + ARROW('r') + '</button></div></div>';
    $('#mxShop').innerHTML = '<div class="awn" aria-hidden="true"></div><main class="page stall">' + keeper +
      '<section class="cab"><div class="seg signs" role="tablist" aria-label="Shop">' + SHOP_TYPES.map(t => '<button role="tab" data-c="' + t + '"' + (t === shopCat ? ' class="on"' : '') + '>' + CAT_NAME[t] + '</button>').join('') + '</div>' +
      '<div class="shelves t-' + shopCat + '">' + shelves + (list.length ? '' : '<div class="empty">' + (shopShow === 'mine' ? 'Nothing here yet.' : 'Get more coins or levels first.') + '</div>') + '</div>' + foot + '</section></main>';
    $$('#mxShop .signs button').forEach(b => b.addEventListener('click', () => { shopCat = b.dataset.c; shopPage = null; shopShow = 'all'; renderShop(); }));
    $$('#mxShop .chips button').forEach(b => b.addEventListener('click', () => { shopShow = b.dataset.f; shopPage = 0; renderShop(); }));
    const turn = d => { const to = shopPage + d; if (to < 0 || to >= pages) return; shopPage = to; renderShop(); const sh = $('#mxShop .shelves'); if (sh) fxA(sh, [{ opacity: 0, transform: 'translateX(' + d * 60 + 'px)' }, { opacity: 1, transform: 'none' }], { d: 260, e: EZ.out }); };
    $$('#mxShop .pager button').forEach(b => b.addEventListener('click', () => turn(+b.dataset.p)));
    const shv = $('#mxShop .shelves'); let sx = null;
    shv.addEventListener('pointerdown', e => { sx = [e.clientX, e.clientY]; });
    shv.addEventListener('pointerup', e => { if (!sx) return; const dx = e.clientX - sx[0], dy = e.clientY - sx[1]; sx = null; if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) turn(dx < 0 ? 1 : -1); });
    shv.addEventListener('pointercancel', () => { sx = null; });
    $$('#mxShop .mx-item').forEach(b => b.addEventListener('click', () => { shopSel[shopCat] = b.dataset.id; renderShop(); }));
    MO.shop();
    const bb = $('#mxBuy');
    if (bb && bb.dataset.act === 'buy') {        // H6: hold the button until it fills, then it is bought
      let ha = null, done = false;
      const start = e => {
        if (done) return; e.preventDefault();
        if (fxCalm()) { done = true; buyIt(sel); return; }
        ha = fxA($('.fill', bb), [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { d: 850, e: 'linear', f: 'forwards' });
        ha.onfinish = () => {
          if (done || !ha) return; done = true;
          const p = fxAt(bb); fxBurst(p.x, p.y, { n: 14, cols: ['#FFD66B', '#3FC37A', '#FFF8E7'] });
          fxA(bb, [{ transform: 'scale(1)' }, { transform: 'scale(1.05)', offset: .4 }, { transform: 'none' }], { d: 380 });
          setTimeout(() => buyIt(sel), 260);
        };
      };
      const stop = () => {
        if (done || !ha) return;
        const f = $('.fill', bb), now = getComputedStyle(f).transform; ha.cancel(); ha = null;
        fxA(f, [{ transform: now === 'none' ? 'scaleX(0)' : now }, { transform: 'scaleX(0)' }], { d: 220, f: 'forwards' });
        toast('Keep holding to buy', 'info');
      };
      bb.addEventListener('pointerdown', start);
      bb.addEventListener('pointerup', stop); bb.addEventListener('pointerleave', stop); bb.addEventListener('pointercancel', stop);
      bb.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && !done) { done = true; buyIt(sel); } });
      bb.addEventListener('contextmenu', e => e.preventDefault());
    }
    if (bb) bb.addEventListener('click', () => {
      const act = bb.dataset.act;
      if (act === 'use') useIt(sel);
      else if (act === 'buy') return;
      else if (act === 'poor') { toast('Not enough coins. Play more!', 'bad'); if (window.finnSay) finnSay('think', 'Play more to get coins!', 2400); }
      else if (act === 'kr') { const n = sel.kr - krWins(); toast(n === sel.kr ? 'Beat ' + n + ' different Krakens!' : 'Beat ' + n + ' more Kraken' + (n > 1 ? 's' : '') + ' in ' + (n > 1 ? 'other seas' : 'another sea') + '!', 'info'); }
      else if (act === 'lv') toast('Reach Lv ' + sel.lv + ' first!', 'info');
    });
  }
  function bought(it) {
    const pr = ME.profile || {}, u = {}; SHOP_TYPES.forEach(t => { u[t] = usingId(t); });
    pop({ title: 'New ' + TYPE_NAME[it.type].toLowerCase() + '!', finn: 'happy', mark: 'ok', close: false,
      body: '<div class="mx-mycard">' + plate({ name: pr.name || 'You', lv: myLevel().level, a: u.avatar, f: u.frame, c: u.color, t: u.title }, { noRank: true, val: STAR + totals().stars }) + '</div>' +
        '<p>' + esc(it.name) + ' is on your name plate now.</p>', acts: [{ t: 'OK', id: 'ok' }] });
  }

  buyIt = (orig => function (it) { const r = orig.apply(this, arguments); setTimeout(() => { if (window.finnSay && it && owns(it.id)) finnSay('cheer', 'It suits you!', 2600); }, 900); return r; })(buyIt);
  
  const shopMerge = (base, s) => Object.assign({}, base, s, { items: (s.items && s.items.length ? s.items : base.items) });
  function afterShop(msg) { shopSel = {}; paint(); if (screen === 'shop') renderShop(); if (msg) toast(msg); }
  
  
  let shopQ = Promise.resolve(), shopPend = 0, shopGood = null;
  const shopKey = s => JSON.stringify([s.spent, s.owned, s.using]);
  function shopSend(fn, id, apply, msg) {
    if (!shopPend) shopGood = JSON.parse(JSON.stringify(shopData()));     
    apply(shopData());
    afterShop(msg);
    shopPend++; status('saving');
    const done = () => {
      if (--shopPend) return;
      const before = shopKey(ME.shop);
      ME.shop = shopGood; status('saved');
      if (shopKey(ME.shop) !== before) afterShop();                
    };
    shopQ = shopQ.then(() => call(fn, id)).then(r => { if (r && r.shop) shopGood = shopMerge(shopGood, r.shop); done(); },
      err => { toast(shopErr(err)); done(); });
  }
  function buyIt(it) {
    if (krLocked(it) && !owns(it.id)) { toast('Beat ' + it.kr + ' Krakens first!'); return; }
    if (lvLocked(it) && !owns(it.id)) { toast('Reach Lv ' + it.lv + ' first!'); return; }
    if (it.price > coinsLeft() && !owns(it.id)) { toast('Not enough coins. Play more!'); return; }
    const apply = sd => { if (sd.owned.indexOf(it.id) < 0) { sd.spent = (Number(sd.spent) || 0) + it.price; sd.owned = sd.owned.concat([it.id]); } sd.using = Object.assign({}, sd.using, { [it.type]: it.id }); };
    if (!API) { apply(shopData()); afterShop(); bought(it); return; }   
    shopSend('buyItem', it.id, apply, ''); bought(it);
  }
  function useIt(it) {
    const apply = sd => { sd.using = Object.assign({}, sd.using, { [it.type]: it.id }); };
    if (!API) { apply(shopData()); afterShop('Using ' + it.name); return; }
    shopSend('useItem', it.id, apply, 'Using ' + it.name);
  }
  const shopErr = err => { const m = String((err && err.message) || ''); return /coins|Kraken|Buy it|Harbour|open Mathlantis/.test(m) ? m : 'No internet. Try again.'; };

   
  let hbLevel = '';
  function levelRow(boxSel, cur, pick) {
    const levels = [...new Set(seas().map(x => x.level))].sort();
    const box = $(boxSel);
    box.innerHTML = ME.teacher && levels.length > 1 ? levels.map(l => '<button class="mx-chip txt' + (l === cur ? ' on' : '') + '" data-l="' + esc(l) + '">' + esc(l) + '</button>').join('') : '';
    $$('.mx-chip', box).forEach(b => b.addEventListener('click', () => pick(b.dataset.l)));
    return levels;
  }

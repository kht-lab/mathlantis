  const facts = rows => '<dl class="facts">' + rows.map(r => '<dt>' + r[0] + '</dt><dd>' + r[1] + '</dd>').join('') + '</dl>';
  const levelOf = cls => { const m = String(cls || '').match(/^\s*(\d)/); return m ? 'S' + m[1] : ''; };
  const pctOf = (f, q) => (q ? Math.round(f / q * 100) + '%' : MINUS);
  function fmtTime(ms) { const s = Math.round(ms / 1000), m = Math.floor(s / 60), h = Math.floor(m / 60); return h ? h + 'h ' + (m % 60) + 'm' : m + ':' + String(s % 60).padStart(2, '0'); }
  const sum = a => (a || []).reduce((x, y) => x + (Number(y) || 0), 0);
  
  const seaUrl = (id, island) => (APP ? APP.seaUrl(id, island) : ME && ME.url ? ME.url + '?sea=' + encodeURIComponent(id) + (island ? '&island=' + island : '') : '');
  const appUrl = () => (ME && ME.url) || BOOT.url || '';
  const harbourUrl = () => (APP ? APP.harbourUrl() : appUrl() ? appUrl() + '?page=harbour' : '');

   
  function seas() {
    const list = ((ME && ME.seas) || []).map(x => Object.assign({}, x));
    if (OPTS.sea && OPTS.info && !list.some(x => x.id === OPTS.sea)) list.unshift(Object.assign({ stars: [], unlocked: [], q: [], first: [] }, OPTS.info, { id: OPTS.sea }));
    return list.map(x => {
      if (x.id === OPTS.sea && OPTS.getLocal) Object.assign(x, OPTS.getLocal());      
      const n = (x.islands || []).length, z = v => Array.from({ length: n }, (_, i) => Number((v || [])[i]) || 0);
      x.stars = z(x.stars); x.q = z(x.q); x.first = z(x.first);
      x.unlocked = Array.from({ length: n }, (_, i) => i === 0 || !!(x.unlocked || [])[i]);
      x.total = sum(x.stars); x.max = n * 3; x.cleared = x.stars.filter(v => v > 0).length;
      x.coins = Number(x.coins) || 0;
      return x;
    });
  }
  
  function totals() {
    const L = seas();
    return { stars: sum(L.map(x => x.total)), max: sum(L.map(x => x.max)), coins: sum(L.map(x => x.coins)),
      q: sum(L.map(x => sum(x.q) + (Number(x.extraQ) || 0))), first: sum(L.map(x => sum(x.first) + (Number(x.extraF) || 0))),
      acc: sum(L.map(x => x.acc)), best: Math.max(0, ...L.map(x => Number(x.best) || 0)) };
  }

   
  const SHOP_PREVIEW = [
    ['a-deckhand', 'avatar', 'Deckhand', 0], ['a-sailor', 'avatar', 'Sailor', 0], ['a-lookout', 'avatar', 'Lookout', 300], ['a-mapmaker', 'avatar', 'Map-maker', 300],
    ['a-cook', 'avatar', 'Cook', 300], ['a-helmsman', 'avatar', 'Helmsman', 700], ['a-diver', 'avatar', 'Diver', 700], ['a-shipwright', 'avatar', 'Shipwright', 300],
    ['a-navigator', 'avatar', 'Navigator', 1500], ['a-captain', 'avatar', 'Captain', 1500], ['a-scholar', 'avatar', 'Sea Scholar', 1500], ['a-storm', 'avatar', 'Storm Rider', 1500],
    ['f-rope', 'frame', 'Rope', 0], ['f-shell', 'frame', 'Shell', 300], ['f-coral', 'frame', 'Coral', 300], ['f-silver', 'frame', 'Silver', 700], ['f-gold', 'frame', 'Gold', 1000], ['f-trident', 'frame', 'Trident', 1500],
    ['c-cream', 'color', 'Cream', 0], ['c-sky', 'color', 'Sky', 100], ['c-mint', 'color', 'Mint', 100], ['c-rose', 'color', 'Rose', 150], ['c-lilac', 'color', 'Lilac', 150], ['c-sand', 'color', 'Sand', 200], ['c-sunset', 'color', 'Sunset', 200], ['c-night', 'color', 'Night Sea', 1200, 5], ['c-golden', 'color', 'Golden Sea', 1200, 5], ['c-kraken', 'color', 'Kraken Sea', 1500, 5, 3], ['c-ice', 'color', 'Ice Sea', 1200, 5], ['c-city', 'color', 'Lost City', 1200, 5],
    ['t-beginner', 'title', 'Beginner', 0], ['t-level1', 'title', 'Level 1', 200], ['t-level100', 'title', 'Level 100', 200], ['t-npc', 'title', 'NPC', 200], ['t-404', 'title', 'Error 404', 200],
    ['t-bigbrain', 'title', 'Big Brain', 600], ['t-calc', 'title', 'Human Calculator', 600], ['t-boss', 'title', 'Boss Slayer', 600], ['t-captain', 'title', 'Captain', 600],
    ['t-chill', 'title', 'Chill Guy', 1500], ['t-aura', 'title', 'Aura +9999', 1500], ['t-goat', 'title', 'G.O.A.T.', 1500], ['t-legend', 'title', 'Legend', 1500]
  ].map(a => ({ id: a[0], type: a[1], name: a[2], price: a[3], lv: a[4] || 0, kr: a[5] || 0 }));
  
  
  const SHOP_LOOK = {};
  /* name plate backgrounds with a sea: a still picture, one thing that floats and one wave (only these two move) */
  const BGSEA = { 'c-night': ['np-night', 'fi-boat', 'bt'], 'c-golden': ['np-golden', 'fi-boat', 'bt'], 'c-kraken': ['np-kraken', 'kraken-t1', 'kt'], 'c-ice': ['np-ice', 'np-tail', 'tl'], 'c-city': ['np-city', 'np-fish', 'fs'] };
  const bgSea = c => { const b = BGSEA[c], P = window.MX_PICS || {}; return b ? '<span class="np-sea" aria-hidden="true"><i class="bk" style="background-image:url(' + P[b[0]] + ')"></i><img class="' + b[2] + '" src="' + P[b[1]] + '" alt=""><i class="wv"></i></span>' : ''; };
  const SHOP_TYPES = ['avatar', 'frame', 'color', 'title'];
  const safeId = s => (/^[a-z0-9-]{1,40}$/.test(String(s || '')) ? String(s) : '');
  function shopData() {
    if (!ME) return { items: SHOP_PREVIEW, spent: 0, owned: [], using: {} };
    if (!ME.shop || !Array.isArray(ME.shop.items)) {   
      ME.shop = { items: SHOP_PREVIEW, spent: 0, owned: SHOP_PREVIEW.filter(i => !i.price).map(i => i.id), using: {} };
    }
    const sd = ME.shop;
    /* the sea backgrounds: until the server (Code.gs) knows them they are on the shelf to look at, but cannot be bought */
    if (!sd.bgOk) { sd.bgOk = 1; Object.keys(BGSEA).forEach(id => { if (!sd.items.some(i => i.id === id)) sd.items.push(Object.assign({}, SHOP_PREVIEW.find(i => i.id === id), { soon: true })); }); }
    sd.owned = sd.owned || []; sd.using = sd.using || {};
    SHOP_TYPES.forEach(t => { if (!sd.using[t] && t !== 'avatar') {   
      const f = sd.items.find(i => i.type === t && !i.price); sd.using[t] = f ? f.id : ''; } });
    return sd;
  }
  const shopItem = id => shopData().items.find(i => i.id === id) || null;
  
  const usingId = t => (t === 'avatar' ? (safeId(shopData().using.avatar) || autoAvatar(ME && ME.profile && ME.profile.name)) : shopData().using[t]);
  const owns = id => { const it = shopItem(id); return !!it && (!it.price || shopData().owned.indexOf(id) >= 0); };
  const earned = () => totals().coins + ((ME && Number(ME.wordCoins)) || 0) + (API ? 0 : PREVIEW_COINS);   // + Word Scrolls coins (their own row in Code.gs)
  const coinsLeft = () => Math.max(0, earned() - (Number(shopData().spent) || 0));

   
  $('#mxCoinIcon').innerHTML = COIN;

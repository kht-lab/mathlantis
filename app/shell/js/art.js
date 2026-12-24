
   
  function starPath(cx, cy, R, r) {
    let d = '';
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r : R;
      d += (i ? 'L' : 'M') + (cx + rr * Math.cos(a)).toFixed(1) + ',' + (cy + rr * Math.sin(a)).toFixed(1);
    }
    return d + 'Z';
  }
  /* small pictures in the painted style (art/ in the repo): one <svg> with the picture inside, so every size rule for svg still works */
  const PICI = (k, cls) => '<svg ' + (cls ? 'class="' + cls + '" ' : '') + 'viewBox="0 0 128 128" aria-hidden="true"><image href="' + ((window.MX_PICS || {})[k] || 'app/pics/' + (k[0] === 'q' ? 'question/' : 'icon/') + k + '.webp') + '" width="128" height="128"/></svg>';
  /* the dark half of each point: a star with facets, like the painted pictures */
  function starFacets(cx, cy, R, r) {
    let d = ''; const p = (a, q) => (cx + q * Math.cos(a)).toFixed(1) + ',' + (cy + q * Math.sin(a)).toFixed(1);
    for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * Math.PI * .4; d += 'M' + cx + ',' + cy + 'L' + p(a, R) + 'L' + p(a + Math.PI / 5, r) + 'Z'; }
    return '<path d="' + d + '" fill="#A8570C" opacity=".42"/><path d="M' + cx + ',' + cy + 'L' + p(-Math.PI / 2, R) + 'L' + p(-Math.PI * .7, r) + 'ZM' + cx + ',' + cy + 'L' + p(-Math.PI * .9, R) + 'L' + p(-Math.PI * .7, r) + 'Z" fill="#FFE9A8" opacity=".6"/>';
  }
  const STAR = '<svg viewBox="0 0 40 40"><path d="' + starPath(20, 21, 17, 7.5) + '" fill="#F4B63F"/>' + starFacets(20, 21, 17, 7.5) + '<path d="' + starPath(20, 21, 17, 7.5) + '" fill="none" stroke="#0A1726" stroke-width="3" stroke-linejoin="round"/></svg>';
  const smallStar = on => on ? '<svg viewBox="0 0 40 40"><path d="' + starPath(20, 21, 17, 7.5) + '" fill="#F4B63F"/>' + starFacets(20, 21, 17, 7.5) + '<path d="' + starPath(20, 21, 17, 7.5) + '" fill="none" stroke="#0A1726" stroke-width="3.5" stroke-linejoin="round"/></svg>' : '<svg viewBox="0 0 40 40"><path d="' + starPath(20, 21, 17, 7.5) + '" fill="rgba(10,23,38,.15)" stroke="#0A1726" stroke-width="3.5" stroke-linejoin="round"/></svg>';
  const COIN = PICI('i-coin');
  const LOGO = '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="#3E8EDE" stroke="#0A1726" stroke-width="3"/>' +
    '<path d="M2.45,24 q4.4,-3 8.8,0 t8.8,0 t8.8,0 t8.7,0 A18,18 0 0 1 2.45,24Z" fill="#1C4469"/>' +
    '<path d="M11,23 l9,-5 l9,5 l-9,5z" fill="#EED9A8" stroke="#0A1726" stroke-width="2" stroke-linejoin="round"/><path d="M14.5,23 l5.5,-3 l5.5,3 l-5.5,3z" fill="#5FBF86"/>' +
    '<path d="M20,20.5 V8.5" stroke="#0A1726" stroke-width="2" stroke-linecap="round"/><path d="M20.6,8.6 l7,2.8 l-7,2.8z" fill="#F4B63F" stroke="#0A1726" stroke-width="1.8" stroke-linejoin="round"/>' +
    '<circle cx="20" cy="20" r="18" fill="none" stroke="#0A1726" stroke-width="3"/></svg>';
  const ICON = {
    map: '<svg viewBox="0 0 24 24" fill="none" stroke="' + OL + '" stroke-width="2" stroke-linejoin="round"><path d="M2.5 6l6.5-2.5 6 2.5 6.5-2.5v14.5L15 20.5l-6-2.5-6.5 2.5z" fill="#8EC5FF"/><path d="M9 3.5v14.5M15 6v14.5"/><path d="M10.6 9.6l2.8 2.8m0-2.8l-2.8 2.8" stroke="#D9505A" stroke-width="2.4" stroke-linecap="round"/></svg>',
    trophy: PICI('i-cup'),
    chart: PICI('i-chart'),
    gear: '<svg viewBox="0 0 24 24" fill="none" stroke="' + OL + '" stroke-width="2" stroke-linejoin="round"><path d="M10.3 2.5h3.4l.5 2.6 1.9.8 2.2-1.5 2.4 2.4-1.5 2.2.8 1.9 2.6.5v3.4l-2.6.5-.8 1.9 1.5 2.2-2.4 2.4-2.2-1.5-1.9.8-.5 2.6h-3.4l-.5-2.6-1.9-.8-2.2 1.5-2.4-2.4 1.5-2.2-.8-1.9-2.6-.5v-3.4l2.6-.5.8-1.9-1.5-2.2 2.4-2.4 2.2 1.5 1.9-.8z" fill="#C9A7FF"/><circle cx="12" cy="12" r="3.3" fill="#F6EBD0"/></svg>',
    
    chest: '<svg viewBox="0 0 24 24" fill="none" stroke="' + OL + '" stroke-width="1.9" stroke-linejoin="round"><circle cx="8" cy="5.2" r="2.1" fill="#FFE08A"/><circle cx="12.6" cy="3.9" r="2.1" fill="#F4B63F"/><circle cx="16.4" cy="5.6" r="1.9" fill="#FFE08A"/>' +
      '<path d="M3 10.5a9 5 0 0 1 18 0z" fill="#B9824E"/><path d="M3 10.5h18v10H3z" fill="#A8743F"/><path d="M3 10.5h18M3 14h18" stroke-width="1.6"/><path d="M7 10.5v10M17 10.5v10" stroke="#F4B63F" stroke-width="2.4"/><path d="M7 10.5v10M17 10.5v10" stroke-width=".9" opacity=".6"/>' +
      '<rect x="10" y="12" width="4" height="4.6" rx="1" fill="#F4B63F"/><circle cx="12" cy="14.1" r=".8" fill="' + OL + '" stroke="none"/></svg>',
    lock: PICI('i-lock'),
    sound: PICI('i-sound'),
    motion: PICI('i-motion'),
    user: PICI('i-user'),
    board: PICI('i-board'),
    key: PICI('i-key'),
    fire: PICI('i-fire'),
    clock: PICI('i-clock'),
    tick: PICI('i-tick'),
    qs: PICI('i-qs')
  };
  const cloudSVG = k => PICI(k === 'saved' ? 'i-saved' : k === 'offline' ? 'i-offline' : 'i-saving');
  function emblem(icon, color) {
    return '<svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="36" fill="' + (color || '#3E8EDE') + '" stroke="#0A1726" stroke-width="4"/>' +
      '<path d="M4.6,49 q8.9,-6 17.8,0 t17.8,0 t17.8,0 t17.4,0 A36,36 0 0 1 4.6,49Z" fill="#1C4469"/>' +
      '<text x="40" y="45" text-anchor="middle" font-family="Cambria,Georgia,serif" font-weight="700" font-size="40" fill="#F6EBD0" stroke="#0A1726" stroke-width="2" paint-order="stroke">' + esc(icon) + '</text>' +
      '<circle cx="40" cy="40" r="36" fill="none" stroke="#0A1726" stroke-width="4"/></svg>';
  }
  const ALLEMB = '<svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="36" fill="#F4B63F" stroke="#0A1726" stroke-width="4"/><path d="' + starPath(40, 42, 24, 10) + '" fill="#F6EBD0" stroke="#0A1726" stroke-width="4" stroke-linejoin="round"/></svg>';
  const AVC = ['#FFD27A', '#8EC5FF', '#56D9A4', '#FF8C91', '#C9A7FF', '#F6B98A', '#9BE0F0'];
  const nameHash = name => { let h = 0; for (const ch of String(name || '')) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h; };
  
  const AV_BG = { 'a-deckhand': '#B5D4F4', 'a-sailor': '#F4C0D1', 'a-lookout': '#FAC775', 'a-mapmaker': '#BDEBD3', 'a-cook': '#FFE08A', 'a-helmsman': '#F0997B',
    'a-diver': '#9BE0F0', 'a-shipwright': '#E8CFA8', 'a-navigator': '#9FE1CB', 'a-captain': '#F7C1C1', 'a-scholar': '#CECBF6', 'a-storm': '#D3D1C7' };
  let AVPIC = window.MX_PICS || null;      // real files: every picture loads by itself, only when it is on the screen (so 100 avatars are fine)
  
  function autoAvatar() {
    const free = shopData().items.find(i => i.type === 'avatar' && !i.price);
    return free ? free.id : '';
  }
  function avatar(name, a) {
    const id = safeId(a) || autoAvatar(name), it = shopItem(id);
    if (AVPIC && AVPIC[id]) return '<span class="mx-av pic' + (it && it.price >= 1500 ? ' rare' : '') + '" style="background:' + (AV_BG[id] || '#F6EBD0') + '"><img src="' + AVPIC[id] + '" alt=""></span>';
    const w = String(name || '?').trim().split(/\s+/).filter(Boolean);
    const ini = ((w[0] || '?')[0] + (w[1] ? w[1][0] : '')).toUpperCase();
    return '<span class="mx-av" style="background:' + AVC[nameHash(name) % AVC.length] + '">' + esc(ini) + '</span>';
  }
  
  function medal(rk) {
    return PICI('i-m' + rk).replace('aria-hidden="true"', 'role="img" aria-label="Rank ' + rk + '"');
  }
  
  /* Picture islands (Dec 2026): 6 shapes × done (flag) / open / grey, plus the temple. [x, y, w, h] = where the picture sits in its 1000-wide drawing;
     the middle of the platform is at 500, the number stone at (500, 304). isle() draws one at any size (HTML). */
  const ISA = {d0:[251,133,541,459],n0:[251,139,481,453],d1:[264,126,477,470],n1:[264,139,477,457],d2:[256,27,523,572],n2:[256,27,494,572],d3:[262,32,517,562],n3:[262,32,479,562],d4:[255,126,524,472],n4:[255,139,493,459],d5:[256,96,523,503],n5:[256,96,486,503],t:[175,95,646,497]};
  function isle(k, no, st, w) {
    const P = window.MX_PICS || {}, t = no === 'T', v = k % 6, a = t ? ISA.t : ISA[(st === 'd' ? 'd' : 'n') + v], sc = w / (t ? 646 : 494);
    return '<img class="ip" src="' + (P['fi-' + (t ? 't' + (st === 'g' ? 'g' : 'n') : (v + 1) + st)] || '') + '" alt="" style="left:calc(50% + ' + ((a[0] - 500) * sc).toFixed(1) + 'px);width:' + (a[2] * sc).toFixed(1) + 'px">' +
      (t ? '' : '<b class="in' + (String(no).length > 2 ? ' s' : '') + '" style="left:50%;bottom:' + ((a[1] + a[3] - 304) * sc).toFixed(1) + 'px;margin-bottom:-.5em;transform:translateX(-50%)">' + no + '</b>');
  }
  /* Finn is always the moving Finn: four strips (wave · happy · cheer · oops), each looped by CSS; the classes only choose which strip shows. */
  const FSTRIP = { n: ['finn-wave', 5], o: ['finn-cheer', 6], h: ['finn-happy', 6], s: ['finn-oops', 5] };
  function gator(cls) {
    const P = window.MX_PICS || {};
    return '<svg class="gator finn ' + (cls || '') + '" viewBox="0 0 100 100" aria-hidden="true"><g class="gb"><g class="fbr"><svg x="0" y="0" width="100" height="100" viewBox="0 0 100 100" overflow="hidden">' +
      Object.keys(FSTRIP).map(k => '<image class="f-' + k + ' fst' + FSTRIP[k][1] + '" href="' + (P[FSTRIP[k][0]] || '') + '" x="0" y="0" width="' + FSTRIP[k][1] * 100 + '" height="100" preserveAspectRatio="none"/>').join('') + '</svg></g></g></svg>';
  }

  

  const B64 = (() => {
    const out = {};
    ['mxAssets', 'mxScenery', 'mxAvatars', 'mxFrames'].forEach(id => {
      const box = document.getElementById(id);
      if (!box) return;
      const parts = box.textContent.split(/\[([a-z-]+)\]/);
      for (let i = 1; i < parts.length; i += 2) out[parts[i]] = parts[i + 1].replace(/[^A-Za-z0-9+/=]/g, '');
    });
    return out;
  })();
  const mime = k => (/^\/9j\//.test(B64[k] || '') ? 'image/jpeg' : 'image/png');   
  const PICS = window.MX_PICS || null;              // new site: real picture files (no base64)
  function loadPics(keys, blobFirst, done) {
    if (PICS) {
      if (keys.some(k => !PICS[k])) return;
      const urls = {};
      let left = keys.length, bad = false;
      keys.forEach(k => { const im = new Image(); im.onload = () => { urls[k] = im.src; if (!--left && !bad) done(urls); }; im.onerror = () => { bad = true; }; im.src = PICS[k]; });
      return;
    }
    if (keys.some(k => !B64[k])) return;
    const blobUrl = (s, type) => { try { const bin = atob(s), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return URL.createObjectURL(new Blob([u], { type })); } catch (e) { return ''; } };
    const urls = {};
    let left = keys.length, bad = false;
    keys.forEach(k => {
      const t = mime(k), data = () => 'data:' + t + ';base64,' + B64[k], blob = () => blobUrl(B64[k], t);
      const tries = blobFirst ? [blob, data] : [data, blob];
      const im = new Image();
      const next = () => { while (tries.length) { const u = tries.shift()(); if (u) { im.src = u; return; } } bad = true; };
      im.onload = () => { urls[k] = im.src; if (!--left && !bad) done(urls); };
      im.onerror = next;
      next();
    });
  }
  $('#mxLogoMark').innerHTML = LOGO; $('#mxBootLogo').innerHTML = LOGO;
  loadPics(['logo', 'logo-s', 'word', 'word-bar'], false, urls => {
    const r = document.documentElement;
    Object.keys(urls).forEach(k => r.style.setProperty('--mx-' + k, 'url("' + urls[k] + '")'));
    r.classList.add('mx-img');
    $('#mxLogoMark').innerHTML = ''; $('#mxBootLogo').innerHTML = '';
  });
  FINN = { n: 'finn-wave', o: 'finn-cheer', h: 'finn-happy', s: 'finn-oops' };   // names only: gator() draws the strips
  document.documentElement.classList.add('mx-finn');
  if (!$('#mxBoot').hidden) $('#mxBootFinn').innerHTML = gator('look');
  
  function onFinn(f) { finnWaiters.push(f); if (FINN) f(FINN); }
  
  let CMB = null; const cmbWaiters = [];
  loadPics(['cmb-a', 'cmb-b', 'cmb-c', 'cmb-d', 'cmb-e', 'cmb-f', 'cmb-g', 'cmb-h'], true, urls => {
    CMB = 'abcdefgh'.split('').map(k => urls['cmb-' + k]);
    cmbWaiters.forEach(f => { try { f(CMB); } catch (e) { } });
  });
  function onCombo(f) { cmbWaiters.push(f); if (CMB) f(CMB); }
  
  loadPics(['sea'], false, urls => {
    SCENE = { sea: urls.sea };
    document.documentElement.style.setProperty('--mx-sea', 'url("' + urls.sea + '")');
    document.documentElement.classList.add('mx-scene');
    if (screen === 'home') renderHome();
    sceneWaiters.forEach(f => { try { f(SCENE); } catch (e) { } });
  });
  
  
  loadPics(['fr-rope', 'fr-shell', 'fr-coral', 'fr-silver', 'fr-gold', 'fr-trident'], false, urls => {
    const r = document.documentElement;
    Object.keys(urls).forEach(k => r.style.setProperty('--fr-f-' + k.slice(3), 'url("' + urls[k] + '")'));
    r.classList.add('mx-frames');
  });
  loadPics(Object.keys(AV_BG), false, urls => {
    AVPIC = Object.assign({}, window.MX_PICS || {}, urls);
    if (screen === 'board') renderBoard(); else if (screen === 'shop') renderShop(); else if (screen === 'me') renderMe(); else if (screen === 'home') renderHome();
  });
  
  function onScene(f) { sceneWaiters.push(f); if (SCENE) f(SCENE); }
  

   
  function call(fn) {
    const args = [].slice.call(arguments, 1);
    return new Promise((res, rej) => {
      if (!API) { rej(new Error('offline')); return; }
      const ok = r => { if (fn === 'saveProgress' || fn === 'saveDaily' || fn === 'saveStorm' || fn === 'saveWords') { try { onSaved(r); } catch (e) { } } res(r); };
      if (APP && APP.api) { APP.api(fn, args).then(ok, rej); return; }
      const run = google.script.run.withSuccessHandler(ok).withFailureHandler(rej);
      if (BOOT.pass) run.api(BOOT.pass, fn, args);          
      else run[fn].apply(null, args);
    });
  }

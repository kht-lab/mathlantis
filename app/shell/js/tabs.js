  /* ===================== tabs: Home · Map · Ranks · Shop · Progress (+ gear for Settings) ===================== */
  const TI = {
    ...Object.fromEntries([['home', 'home'], ['board', 'ranks'], ['shop', 'shop'], ['me', 'progress'], ['gear', 'wheel']].map(([k, f]) => [k, '<img src="app/pics/icon/ic-' + f + '.png" alt="">'])),
    map: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 6l6.5-2.5 6 2.5 6.5-2.5v14.5L15 20.5l-6-2.5-6.5 2.5z" fill="#8EC5FF" stroke="#0A1726" stroke-width="2" stroke-linejoin="round"/></svg>',
  };
  const SCR = { home: 'mxHome', shop: 'mxShop', board: 'mxBoard', me: 'mxMe', set: 'mxSet', teach: 'mxTeach', words: 'mxWords' };
  let tabInd = null, tabStop = null, tabX = null, tabW = null;
  function setTab(tab) {
    $$('#mxTabbar .mxu-tab').forEach(b => { b.classList.toggle('on', b.dataset.tab === tab); b.setAttribute('aria-current', b.dataset.tab === tab ? 'page' : 'false'); });
    $('#mxGear').classList.toggle('on', tab === 'set');
    moveTabInd(tab);
  }
  /* G1: the gold bar glides to the chosen tab with a spring */
  function moveTabInd(tab) {
    const bar = $('#mxTabbar'), b = tab && $('.mxu-tab[data-tab="' + tab + '"]', bar);
    if (!bar) return;
    if (!tabInd) { tabInd = document.createElement('i'); tabInd.className = 'mxu-ind'; bar.appendChild(tabInd); }
    if (!b || !b.offsetWidth) { tabInd.style.opacity = 0; return; }
    const port = document.documentElement.classList.contains('mx-port'), inset = port ? 14 : 8;
    const x1 = b.offsetLeft + inset, w1 = b.offsetWidth - inset * 2;
    const put = (x, w) => { tabX = x; tabW = w; tabInd.style.transform = 'translateX(' + x.toFixed(1) + 'px) scaleX(' + (w / 10).toFixed(3) + ')'; };
    tabInd.style.opacity = 1;
    if (tabStop) tabStop();
    if (tabX == null || tabInd.__port !== port) { tabInd.__port = port; put(x1, w1); return; }
    const x0 = tabX, w0 = tabW;
    tabStop = fxSpring({ from: 0, to: 1, k: 300, c: 26, set: t => put(x0 + (x1 - x0) * t, w0 + (w1 - w0) * t) });
  }
  window.addEventListener('resize', () => { tabX = null; const on = $('#mxTabbar .mxu-tab.on'); setTimeout(() => moveTabInd(on && on.dataset.tab), 60); });
  const TAB_ORDER = ['home', 'words', 'map', 'board', 'shop', 'me', 'set', 'teach'];
  function show(name) {
    if (!ME) return;
    if (name === 'harbour') name = 'home';
    const prev = screen || (OPTS.sea && document.getElementById('app') && !document.getElementById('app').hidden ? 'map' : '');
    const app = document.getElementById('app');
    if (app) app.hidden = true;
    $('#mxScreens').hidden = false;
    Object.keys(SCR).forEach(k => { $('#' + SCR[k]).hidden = k !== name; });
    if (name !== 'shop') shopSel = {};
    if (name !== screen) MO.left();
    if (name === 'home' && prev && prev !== 'home' && window.finnHide) finnHide();
    screen = name; document.documentElement.dataset.scr = name;
    document.documentElement.classList.toggle('mx-onhome', name === 'home');   // the Add-to-Home-Screen card only shows on Home
    document.body.className = 'tabs';
    setTab(name === 'teach' ? 'set' : name === 'words' ? (OPTS.sea ? 'map' : 'home') : name);
    if (name === 'home') renderHome(); else if (name === 'board') openBoard(); else if (name === 'me') renderMe(); else if (name === 'shop') renderShop(); else if (name === 'teach') renderTeach(); else if (name === 'words') { renderWords(); MO.wordsIn(); } else renderSet();
    window.scrollTo(0, 0);
    if (prev && prev !== name) MO.tab(name);
    if (prev && prev !== name) pageIn($('#' + SCR[name]), TAB_ORDER.indexOf(name) > TAB_ORDER.indexOf(prev) ? 1 : -1);
  }
  /* G2 + G3: the new page slides in from the side it lives on; its parts arrive one after another */
  function pageIn(el, dir) {
    if (!el) return;
    fxA(el, [{ opacity: 0, transform: 'translateX(' + (dir * 44) + 'px)' }, { opacity: 1, transform: 'none' }], { d: 340, e: EZ.out });
    $$('.card,.stat,.hello,.h-sec,.srow,.carousel,.btn.play', el).filter(c => !c.closest('.ctrack') && !c.classList.contains('hc')).slice(0, 10)
      .forEach((c, k) => fxA(c, [{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { d: 360, dl: 90 + k * 45, f: 'backwards' }));
  }
  function close() {
    screen = '';
    document.documentElement.classList.remove('mx-onhome');
    shopSel = {};
    $('#mxScreens').hidden = true;
    const app = document.getElementById('app');
    if (app) app.hidden = false;
  }
  /* Map: inside a sea, its own map; at Home, the sea played last (or the first one) */
  function goMap() {
    if (OPTS.sea) { close(); if (OPTS.openMap) OPTS.openMap(); return; }
    const L = seas(), last = APP && APP.lastSea ? APP.lastSea() : '';
    const pick = L.find(x => x.id === last) || L[homeIdx] || L[0];
    const u = pick && seaUrl(pick.id);
    if (u) goPage(u); else toast('Coming soon', 'info');
  }
  $$('#mxTabbar .mxu-tab').forEach(b => {
    $('.ti', b).innerHTML = TI[b.dataset.tab];
    b.addEventListener('click', () => {
      const t = b.dataset.tab;
      if (t === 'map') goMap();
      else if (t === 'home' && OPTS.sea) { const u = harbourUrl(); if (u) goPage(u); else show('home'); }
      else show(t);
    });
  });
  $('#mxGear').innerHTML = TI.gear;
  $('#mxGear').addEventListener('click', () => show('set'));

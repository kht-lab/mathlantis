/* Mathlantis 2.0 — page loader. It joins one sea file and the Shell into one page, in the browser:
 *   1. Sign in with Google once → the back end gives a 30-day pass (kept on this iPad).
 *   2. Pick the page: ?sea=S3-CH4 (a sea), ?page=harbour, or nothing (the sea played last, else the Harbour).
 *   3. Load the Shell and the page, put them together, run them. Pictures are files in app/pics (list: app/pics/pics.js).
 * Every call to the back end goes through api() below (fetch → /api, cloudflare/src/worker.js).
 */
(() => {
  'use strict';
  const C = window.MX_CONFIG || {};
  const PASS_KEY = 'mathlantis-pass-2',   // v2: also keeps the Google name (everyone signs in once more)
        LAST_KEY = 'mathlantis-last-sea';
  const qs = new URLSearchParams(location.search);
  const base = location.pathname.replace(/[^/]*$/, '');           // e.g. /mathlantis/
  const $ = s => document.querySelector(s);
  const standalone = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  let ready = false;                                               // true after the first getMe worked

  /* ---------- one design canvas, zoomed as one piece: 1180×820 across and 820×1180 upright on an iPad;
     on a phone held upright the canvas is 430 wide and as tall as the real screen (no empty bands). ---------- */
  function fit() {
    const W = window.innerWidth, H = window.innerHeight, land = W >= H;
    const de = document.documentElement;
    // phone (or a narrow iPad split view) held upright: the canvas takes the screen's own shape, so there is
    // no empty band above or below. 430 is the design width; the scale stays 0.85–1.15 so text never gets tiny.
    const phone = !land && W < 600;
    let rw, rh, s;
    if (phone) { s = Math.min(1.15, Math.max(0.85, W / 430)); rw = Math.floor(W / s); rh = Math.floor(H / s); }
    else { rw = land ? 1180 : 820; rh = land ? 820 : 1180; s = Math.min(W / rw, H / rh); }
    de.style.zoom = s;
    de.classList.toggle('mx-land', land); de.classList.toggle('mx-port', !land); de.classList.toggle('mx-phone', phone);
    de.style.setProperty('--z', s.toFixed(4));
    de.style.setProperty('--hk', phone ? Math.max(0, Math.min(1, (rh - 760) / 170)).toFixed(3) : '1');   // 0 short phone … 1 tall phone
    de.style.setProperty('--app-w', rw + 'px');
    de.style.setProperty('--app-h', rh + 'px');
    de.style.setProperty('--app-vw', rw + 'px');
    const ox = Math.max(0, (W / s - rw) / 2), oy = Math.max(0, (H / s - rh) / 2);
    de.style.setProperty('--app-ox', ox.toFixed(1) + 'px');
    de.style.setProperty('--app-oy', oy.toFixed(1) + 'px');
    de.style.setProperty('--vw', (W / s).toFixed(2) + 'px');
    de.style.setProperty('--vh', (H / s).toFixed(2) + 'px');
    de.classList.toggle('mx-gapx', ox >= 24);
    de.classList.toggle('mx-gapy', oy >= 24);
    window.MX_ZOOM = s;
  }
  fit();
  window.addEventListener('resize', fit);
  window.addEventListener('orientationchange', () => setTimeout(fit, 120));

  /* ---------- page change: a dark round window closes on the old page and opens on the new one ---------- */
  const IRIS = window.MX_IRIS = (() => {
    const KEY = 'mx-iris', de = document.documentElement;
    let cv = null, raf = 0;
    const still = () => { return de.classList.contains('calm') || matchMedia('(prefers-reduced-motion: reduce)').matches; };
    const clear = () => { cancelAnimationFrame(raf); de.classList.remove('mx-cover'); if (cv) { cv.remove(); cv = null; } };
    function run(open, ms) {
      return new Promise(done => {
        cancelAnimationFrame(raf);
        const W = Math.ceil(innerWidth / 2), H = Math.ceil(innerHeight / 2), big = Math.hypot(W, H) / 2 * 1.12;   // half size: light for old iPads
        if (!cv) { cv = document.createElement('canvas'); cv.setAttribute('aria-hidden', 'true'); cv.style.cssText = 'position:fixed;left:0;top:0;width:100%;height:100%;z-index:99999;pointer-events:' + (open ? 'none' : 'auto'); de.appendChild(cv); }
        cv.width = W; cv.height = H;
        const c = cv.getContext('2d'), t0 = performance.now();
        const step = t => {
          const k = Math.min(1, Math.max(0, (t - t0) / ms)), e = open ? k * k * (3 - 2 * k) * k : 1 - Math.pow(1 - k, 2.4), r = big * (open ? e : 1 - e);
          c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, W, H); c.fillStyle = '#0A1726'; c.fillRect(0, 0, W, H);
          if (r > .5) {
            const path = q => { c.beginPath(); for (let i = 0; i <= 72; i++) { const a = i / 72 * 6.28319, z = q * (1 + .045 * Math.sin(a * 8 + k * 2.4)); c[i ? 'lineTo' : 'moveTo'](W / 2 + Math.cos(a) * z, H / 2 + Math.sin(a) * z); } c.closePath(); };
            path(r + 9); c.fillStyle = '#123A5E'; c.fill(); path(r); c.globalCompositeOperation = 'destination-out'; c.fill();
          }
          if (de.classList.contains('mx-cover')) de.classList.remove('mx-cover');
          if (k < 1) { raf = requestAnimationFrame(step); return; }
          if (open) clear();
          done();
        };
        raf = requestAnimationFrame(step);
      });
    }
    let going = false;
    /* leave this page for another one of the app */
    function go(url) {
      if (going) return; going = true; setTimeout(() => { going = false; }, 4000);
      if (still()) { location.href = url; return; }
      const leave = () => { try { sessionStorage.setItem(KEY, '1'); } catch (e) { } location.href = url; };
      Promise.race([run(false, 460), new Promise(r => setTimeout(r, 900))]).then(leave);
    }
    /* the new page is ready (or not coming): open the window again */
    function reveal() {
      let on = false; try { on = !!sessionStorage.getItem(KEY); sessionStorage.removeItem(KEY); } catch (e) { }
      if (!on && !de.classList.contains('mx-cover')) return;
      if (still()) { clear(); return; }
      run(true, 620);
    }
    /* inside one page (a fight begins): close, change, open */
    function swap(change) { if (still() || cv) { change(); return; } run(false, 400).then(() => { change(); requestAnimationFrame(() => run(true, 560)); }); }
    addEventListener('pageshow', e => { if (e.persisted) { going = false; try { sessionStorage.removeItem(KEY); } catch (x) { } clear(); } });
    if (de.classList.contains('mx-cover')) setTimeout(reveal, 1500);              // slow internet: show the loading Finn instead of a dark page
    return { go, reveal, swap };
  })();

  /* ---------- the pass (30 days, from the back end) ---------- */
  function getPass() {
    try {
      const o = JSON.parse(localStorage.getItem(PASS_KEY) || 'null');
      if (o && o.pass && o.exp > Date.now() + 60000) return o;
    } catch (e) { }
    return null;
  }
  function setPass(pass, email, name) {
    const exp = Number(String(pass).split('|')[1]) || 0;
    try { localStorage.setItem(PASS_KEY, JSON.stringify({ pass, email, exp, name: String(name || '').slice(0, 60) })); } catch (e) { }
  }
  const clearPass = () => { try { localStorage.removeItem(PASS_KEY); } catch (e) { } };

  /* ---------- back end ---------- */
  const pause = t => new Promise(r => setTimeout(r, 700 * Math.pow(2, t) + Math.random() * 1500));   // many iPads at once: spread the retries
  async function post(body, tries) {
    for (let t = 0; ; t++) {
      let r;
      try {
        const ac = window.AbortController ? new AbortController() : null, tm = ac ? setTimeout(() => ac.abort(), 25000) : 0;   // a stuck call is tried again, not waited on for ever
        try {
          const res = await fetch(C.API_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body), cache: 'no-store', signal: ac ? ac.signal : undefined });
          r = await res.json();
        } finally { clearTimeout(tm); }
      } catch (e) {
        if (t < tries) { await pause(t); continue; }
        const err = new Error('Cannot connect. Check the internet.'); err.code = 'network'; throw err;
      }
      if (r && r.ok) return r.data;
      if (r && r.error === 'busy' && t < tries) { await pause(t); continue; }
      const err = new Error((r && r.message) || 'Something went wrong.'); err.code = (r && r.error) || 'error'; throw err;
    }
  }
  function api(fn, args) {
    const p = getPass();
    if (!p) { signIn(); return Promise.reject(Object.assign(new Error('Please sign in again.'), { code: 'expired' })); }
    return post({ fn, args: args || [], pass: p.pass }, /^(get|load)/i.test(fn) ? 3 : 2).then(data => {
      if (fn === 'getMe' && data && data.ok) ready = true;
      return data;
    }, err => {
      if (err.code === 'expired') { clearPass(); signIn(); }
      throw err;
    });
  }

  /* ---------- links inside the app (stay in the same full-screen app) ---------- */
  const seaUrl = (id, island) => (C.SEAS && C.SEAS[id] ? base + '?sea=' + encodeURIComponent(id) + (island ? '&island=' + island : '') : '');
  const harbourUrl = () => base;

  /* ---------- Sign in with Google ---------- */
  let gisLoading = null;
  function loadGis() {
    if (window.google && google.accounts && google.accounts.id) return Promise.resolve();
    if (!gisLoading) gisLoading = new Promise((res, rej) => {
      const s = document.createElement('script');
      s.src = 'https://accounts.google.com/gsi/client'; s.async = true;
      s.onload = res; s.onerror = () => { gisLoading = null; rej(new Error('gis')); };
      document.head.appendChild(s);
    });
    return gisLoading;
  }
  function signMsg(t, bad) { const m = $('#mxSignMsg'); m.textContent = t || ''; m.className = 'si-msg' + (bad ? ' bad' : ''); }
  function signIn() {
    const box = $('#mxSignin');
    IRIS.reveal();
    if (!box.hidden) return;
    $('#mxSplash').hidden = true;
    const P = window.MX_PICS || {};
    if (P.word) $('#mxSiWord').src = P.word;
    box.hidden = false;
    signMsg(C.API_URL ? '' : 'Mathlantis is not ready yet. Please ask your teacher.', !C.API_URL);
    if (!C.API_URL) return;
    loadGis().then(() => {
      google.accounts.id.initialize({ client_id: C.CLIENT_ID, callback: onCredential, ux_mode: 'popup', auto_select: false, hd: C.SCHOOL_DOMAIN });
      google.accounts.id.renderButton($('#mxSignBtn'), { theme: 'outline', size: 'large', shape: 'rectangular', text: 'signin_with', width: 384, locale: 'en' });
    }, () => signMsg('Cannot load Google sign-in. Check the internet, then try again.', true));
  }
  function onCredential(resp) {
    signMsg('Signing in…');
    post({ fn: 'login', token: resp && resp.credential }, 2).then(d => {
      setPass(d.pass, d.email, d.name);
      if (!ready) { location.reload(); return; }   // first sign-in (or the pass ran out while opening): start again
      $('#mxSignin').hidden = true;                 // ran out in the middle: just carry on, saving will try again
      signMsg('');
    }, err => signMsg(err.message || 'Sign-in failed. Please try again.', true));
  }
  function signOut() {
    clearPass();
    try { localStorage.removeItem(LAST_KEY); } catch (e) { }
    try { Object.keys(localStorage).filter(k => /^mx-(me|lb|tp):/.test(k)).forEach(k => localStorage.removeItem(k)); } catch (e) { }   // copies of this player's numbers
    try { if (window.google && google.accounts && google.accounts.id) google.accounts.id.disableAutoSelect(); } catch (e) { }
    location.href = base;
  }

  /* ---------- put the page together (same as page_() in Code.gs) ---------- */
  function pickSea() {                              // Home opens first, every time; a sea only with ?sea=
    const s = qs.get('sea');
    return s && C.SEAS[s] ? s : '';
  }
  const lastSea = () => { let l = ''; try { l = localStorage.getItem(LAST_KEY) || ''; } catch (e) { } return C.SEAS[l] ? l : ''; };
  /* quietly load the pages this player can open next, so tapping Map / Home opens from the browser cache */
  let prefetched = false;
  function prefetch(ids) {
    if (prefetched) return; prefetched = true;
    const files = ['seas/harbour.html', CORE].concat((ids || []).map(id => C.SEAS[id]).filter(Boolean));
    files.forEach((f, k) => setTimeout(() => { fetch(f).catch(() => { }); }, k * 300));
  }
  const getText = url => fetch(url, { cache: 'no-cache' }).then(r => { if (!r.ok) throw new Error(url + ' ' + r.status); return r.text(); });
  /* A sea file holds only its own parts (<!--@name--> … ); the engine every sea shares is seas/core.html.
     Each "@SEA:name" mark line of the core is replaced by that part. Old-style seas (a whole page) are used as they are. */
  const CORE = 'seas/core.html';
  const isParts = t => t.indexOf('<!--@config-->') >= 0;
  function seaParts(t) {
    const parts = {}; let cur = null, buf = [];
    t.split('\n').forEach(line => {
      const m = /^<!--@([a-z]+)-->\r?$/.exec(line);
      if (m) { if (cur) parts[cur] = buf.join('\n'); cur = m[1]; buf = []; }
      else if (cur) buf.push(line);
    });
    if (cur) { if (buf.length && buf[buf.length - 1] === '') buf.pop(); parts[cur] = buf.join('\n'); }
    return parts;
  }
  const joinSea = (core, t) => { const p = seaParts(t); return core.replace(/^\/\*@SEA:([a-z]+)\*\/\r?$/gm, (m, k) => p[k] || ''); };
  async function start() {
    const sea = pickSea();
    const pageFile = sea ? C.SEAS[sea] : 'seas/harbour.html';
    let shell, page;
    try {
      let core;
      [shell, page, core] = await Promise.all([getText('app/shell.html'), getText(pageFile), sea ? getText(CORE).catch(() => '') : '']);
      if (isParts(page)) { if (!core) core = await getText(CORE); page = joinSea(core, page); }
    } catch (e) {
      $('#mxSplashMsg').textContent = 'Cannot load Mathlantis. Check the internet, then try again.';
      $('#mxSplashRetry').hidden = false; IRIS.reveal();
      return;
    }
    const p = getPass(), island = sea && sea === qs.get('sea') && /^\d{1,2}$/.test(qs.get('island') || '') ? Number(qs.get('island')) : 0;
    const daily = sea && /^\d{4}-\d\d-\d\d:\d{1,2}x\d{1,2}(,\d{1,2}x\d{1,2}){0,7}$/.test(qs.get('daily') || '') ? qs.get('daily') : '';   // today's review (from Home)
    window.MX_BOOT = { url: '', email: p ? p.email : '', pass: '', sea, page: sea ? 'sea' : 'harbour', island, daily };
    window.MX_APP = { api, seaUrl, harbourUrl, signIn, signOut, lastSea, prefetch, googleName: () => (getPass() || {}).name || '', teacherUrl: C.TEACHER_URL || '' };
    if (sea) { try { localStorage.setItem(LAST_KEY, sea); } catch (e) { } }
    mount(shell, page);
    requestAnimationFrame(() => requestAnimationFrame(IRIS.reveal));
    /* the "Add to Home Screen" card moved to Settings (Dec 2026) */
  }
  function mount(shellHtml, pageHtml) {
    const parse = h => new DOMParser().parseFromString(h, 'text/html');
    const head = document.head, body = document.body, added = [];
    const pd = parse(pageHtml), sd = parse(shellHtml);
    // styles: the page's own first, then the Shell's (the same order as the old site)
    Array.from(pd.head.querySelectorAll('style,link[rel="stylesheet"]')).concat(Array.from(sd.head.querySelectorAll('style,link[rel="stylesheet"]')), Array.from(sd.body.querySelectorAll('style,link[rel="stylesheet"]')))
      .forEach(n => head.appendChild(document.importNode(n, true)));
    Array.from(sd.body.querySelectorAll('style,link[rel="stylesheet"]')).forEach(n => n.remove());
    body.className = pd.body.className || '';
    // markup: the Shell right after <body>, then the page
    const at = $('#mxLoader');
    Array.from(sd.body.childNodes).concat(Array.from(pd.body.childNodes)).forEach(n => { const c = document.importNode(n, true); body.insertBefore(c, at); added.push(c); });
    const fix = document.createElement('style'); fix.textContent = FIX_CSS; head.appendChild(fix);
    ['a', 'z'].forEach(k => { const e = document.createElement('div'); e.className = 'mx-edge ' + k; e.setAttribute('aria-hidden', 'true'); e.innerHTML = '<b></b>'; document.documentElement.appendChild(e); });
    $('#mxSplash').hidden = true;
    // scripts made by DOMParser do not run: make fresh ones, in page order (Shell first, then the page)
    added.forEach(n => {
      const list = n.nodeName === 'SCRIPT' ? [n] : n.querySelectorAll ? Array.from(n.querySelectorAll('script')) : [];
      list.forEach(old => {
        if (old.type && old.type !== 'text/javascript' && old.type !== 'module') return;   // picture data stays as data
        const s = document.createElement('script');
        s.textContent = old.textContent;
        old.replaceWith(s);
      });
    });
  }
  /* full screen on iPad: keep the top bar below the clock / battery; slightly bigger text on touch screens */
  const FIX_CSS = ':root{--safeT:env(safe-area-inset-top,0px)}' +
    '.mx-top{height:calc(var(--tbh) + var(--safeT));padding-top:var(--safeT)}' +
    'body.tabs{padding-top:calc(var(--tbh) + var(--safeT))}' +
    'body.focus{padding-top:var(--safeT)}' +
    'html,body{overscroll-behavior:none}button,a{touch-action:manipulation}' +
    /* one fixed canvas: everything (also fixed bars and pop-ups) lives inside this box, so only the size changes */
    'html{height:100%;overflow:hidden}' +
    'body{position:relative;box-sizing:border-box;width:var(--app-w);height:var(--app-h);margin:var(--app-oy,0) 0 0 var(--app-ox,0);overflow:hidden;transform:translateZ(0)}' +
    /* the page fades into the background at its two outer sides: two narrow strips of that background lie over the edges.
       (A mask on the whole page looked the same, but every 4:3 iPad then had to draw the full screen twice for each frame.) */
    '.mx-edge{display:none;position:fixed;overflow:hidden;pointer-events:none;z-index:99990}.mx-edge b{position:absolute;width:var(--vw);height:var(--vh)}' +
    '.mx-gapy .mx-edge,.mx-gapx .mx-edge{display:block}' +
    '.mx-gapy .mx-edge{left:0;width:var(--vw);height:29px}.mx-gapy .mx-edge.a{top:var(--app-oy);-webkit-mask-image:linear-gradient(180deg,#000 1px,transparent);mask-image:linear-gradient(180deg,#000 1px,transparent)}.mx-gapy .mx-edge.a b{left:0;top:calc(var(--app-oy)*-1)}' +
    '.mx-gapy .mx-edge.z{bottom:var(--app-oy);-webkit-mask-image:linear-gradient(0deg,#000 1px,transparent);mask-image:linear-gradient(0deg,#000 1px,transparent)}.mx-gapy .mx-edge.z b{left:0;bottom:calc(var(--app-oy)*-1)}' +
    '.mx-gapx .mx-edge{top:0;height:var(--vh);width:29px}.mx-gapx .mx-edge.a{left:var(--app-ox);-webkit-mask-image:linear-gradient(90deg,#000 1px,transparent);mask-image:linear-gradient(90deg,#000 1px,transparent)}.mx-gapx .mx-edge.a b{top:0;left:calc(var(--app-ox)*-1)}' +
    '.mx-gapx .mx-edge.z{right:var(--app-ox);-webkit-mask-image:linear-gradient(270deg,#000 1px,transparent);mask-image:linear-gradient(270deg,#000 1px,transparent)}.mx-gapx .mx-edge.z b{top:0;right:calc(var(--app-ox)*-1)}' +
    /* a long press must never select text (it stops scrolling on the iPad) */
    'html,body,body *{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}' +
    'input,textarea,select,[contenteditable]{-webkit-user-select:text;user-select:text}';

  /* ---------- new version: use it the next time a page opens (never in the middle of a round) ---------- */
  function swReady() {
    if (!('serviceWorker' in navigator)) return Promise.resolve();
    if (!navigator.serviceWorker.controller) {                    // first visit: show the app first, keep the app files a little later (school Wi-Fi)
      const later = () => setTimeout(() => navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(() => { }), 6000 + Math.random() * 6000);
      if (document.readyState === 'complete') later(); else addEventListener('load', later, { once: true });
      return Promise.resolve();
    }
    return navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(reg => {
      if (!navigator.serviceWorker.controller) return;            // first visit: nothing old to replace
      const swap = w => new Promise(res => {                      // switch to the new version and reload once
        navigator.serviceWorker.addEventListener('controllerchange', () => location.reload());
        w.postMessage('skip');
        setTimeout(res, 3000);                                    // if it does not switch, just go on
      });
      if (reg.waiting) return swap(reg.waiting);
      // look for a new version every time the app opens; if one is coming, wait a little for it (slow internet: next time)
      return reg.update().then(() => {
        const w = reg.installing || reg.waiting;
        if (!w) return;
        return new Promise(res => {
          const t = setTimeout(res, 8000);
          const check = () => {
            if (w.state === 'installed') { clearTimeout(t); swap(w).then(res); }
            else if (w.state === 'redundant') { clearTimeout(t); res(); }
          };
          w.addEventListener('statechange', check); check();
        });
      }).catch(() => { });
    }).catch(() => { });
  }

  /* ---------- the moving Finn on the first screens ---------- */
  { const src = (window.MX_PICS || {})['finn-wave']; if (src) ['#mxSpFinn', '#mxSiFinn'].forEach(q => { const n = $(q); if (n) n.style.backgroundImage = 'url("' + src + '")'; }); }

  /* ---------- go ---------- */
  $('#mxSplashRetry').addEventListener('click', () => location.reload());
  swReady().then(() => {
    if (!C.API_URL || !getPass()) { signIn(); return; }
    start();
  });
})();

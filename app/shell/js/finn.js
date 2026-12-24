  /* ===== Finn in the corner (Dec 2026): he pops up bottom-right, plays one reaction and says a few words, then goes down.
     finnSay(mood, text) — mood: wave · happy · combo · oops · think · cheer. Pictures: pics keys finn-<mood> (one strip of frames). ===== */
  (function () {
    if (window.finnSay) return;
    const ANIM = { wave: ['wave', 5, 150], happy: ['happy', 6, 110], combo: ['combo', 6, 120], oops: ['oops', 5, 170], think: ['think', 5, 200], cheer: ['cheer', 6, 140] };
    let el = null, tA = 0, tH = 0, tF = 0;
    const calmNow = () => document.documentElement.classList.contains('calm') || matchMedia('(prefers-reduced-motion: reduce)').matches;
    function build() {
      el = document.createElement('div'); el.className = 'finnc'; el.setAttribute('aria-live', 'polite');
      el.innerHTML = '<div class="fc-say"><span></span></div><div class="fc-spr fc-c"></div>';
      document.body.appendChild(el);
      const st = document.createElement('style');
      st.textContent = '.finnc{position:fixed;right:10px;bottom:var(--fc-b,10px);z-index:9000;display:flex;align-items:flex-end;gap:4px;pointer-events:none;visibility:hidden}' +
        '.finnc.on{visibility:visible}.finnc.on .fc-c{animation:fcIn .5s cubic-bezier(.34,1.4,.64,1) both,fcIdle 2.4s .5s ease-in-out infinite}' +
        '.finnc.out .fc-c{animation:fcOut .5s cubic-bezier(.5,0,.75,0) both}.finnc.out .fc-say{opacity:0 !important;transform:scale(.7) !important;transition-delay:0s !important}' +
        '@keyframes fcIn{0%{transform:translateY(105%) scaleY(1.1)}70%{transform:translateY(-4%) scaleY(.96)}100%{transform:none}}' +
        '@keyframes fcIdle{50%{transform:translateY(-3px) scaleY(1.02)}}' +
        '@keyframes fcOut{0%{transform:none}25%{transform:translateY(4%) scaleY(.9)}45%{transform:translateY(-6%) scaleY(1.04)}100%{transform:translateY(110%) scaleY(1)}}' +
        '.fc-spr{background-repeat:no-repeat;transform-origin:50% 100%}' +
        '.finnc .fc-spr{width:var(--fc,140px);height:var(--fc,140px);background-repeat:no-repeat;filter:drop-shadow(0 4px 0 rgba(6,17,28,.35))}' +
        '.finnc .fc-say{margin-bottom:calc(var(--fc,140px) * .55);max-width:220px;padding:8px 14px;border:3px solid #0A1726;border-radius:16px 16px 4px 16px;background:#FFF8E7;box-shadow:0 4px 0 #0A1726;font:800 18px/1.2 Nunito,Fredoka,sans-serif;color:#0A1726;transform:scale(.85);opacity:0;transform-origin:100% 100%;transition:transform .2s .12s,opacity .2s .12s}' +
        '.finnc.on .fc-say.has{transform:none;opacity:1}.finnc .fc-say:not(.has){visibility:hidden}' +
        'html.mx-phone .finnc{--fc:92px}html.mx-phone .finnc .fc-say{font-size:15px;max-width:170px;padding:6px 10px}' +
        'html.calm .finnc .fc-c{animation:none !important}html.calm .finnc .fc-say{transition:opacity .2s}';
      document.head.appendChild(st);
    }
    function place() {                                       // sit above a bottom tab bar when there is one
      const tb = document.getElementById('mxTabbar'), r = tb && tb.offsetParent ? tb.getBoundingClientRect() : null;
      el.style.setProperty('--fc-b', (r && r.top > innerHeight / 2 ? Math.round(innerHeight - r.top + 6) : 10) + 'px');
    }
    const FULL = { wave: 5, happy: 6, combo: 6, oops: 5, think: 5, cheer: 6 };
    /* play one reaction on any .fc-spr box; it stays on its last frame (hold = true: go back to the still pose after a while) */
    window.finnPlay = function (spr, mood, hold) {
      const P = window.MX_PICS || {}, a = ANIM[mood] || ANIM.happy, src = P['finn-' + a[0]];
      if (!spr || !src) return false;
      const n = a[1], full = FULL[a[0]] || 6;
      clearTimeout(spr.__t); clearTimeout(spr.__h);
      spr.style.backgroundImage = 'url(' + src + ')';
      spr.style.backgroundSize = (full * 100) + '% 100%';
      const frame = i => { spr.style.backgroundPosition = (full > 1 ? i / (full - 1) * 100 : 0) + '% 0'; };
      if (calmNow()) frame(n - 1);
      else { let i = 0; frame(0); const step = () => { i++; if (i >= n) return; frame(i); spr.__t = setTimeout(step, a[2]); }; spr.__t = setTimeout(step, a[2]); }
      if (spr.__loop && hold) { spr.__h = setTimeout(() => finnLoop(spr, spr.__loop, spr.__gap), n * a[2] + 900); return true; }
      if (hold) spr.__h = setTimeout(() => { spr.style.backgroundImage = 'url(' + P['finn-wave'] + ')'; spr.style.backgroundSize = '500% 100%'; spr.style.backgroundPosition = '0 0'; }, n * a[2] + 1400);
      return true;
    };
    /* play a reaction again and again (a short rest between) — Home and the boss band */
    window.finnLoop = function (spr, mood, gap) {
      if (!spr) return;
      spr.__loop = mood; spr.__gap = gap || 1500;
      const a = ANIM[mood] || ANIM.happy;
      if (!finnPlay(spr, mood)) return;
      if (calmNow()) return;
      clearTimeout(spr.__h); spr.__h = setTimeout(() => { if (spr.isConnected && spr.__loop === mood) finnLoop(spr, mood, gap); }, a[1] * a[2] + spr.__gap);
    };
    window.finnSay = function (mood, text, ms) {
      const bs = document.querySelector('#krkBand .fc-spr');           // in a boss fight Finn is already on screen: he reacts there
      if (bs && bs.offsetParent) { finnPlay(bs, mood, true); return; }
      const gf = document.querySelector('#gameScreen:not([hidden]) #gfSpr');   // on the question screen Finn is always there: he reacts in his place
      if (gf && gf.offsetParent) {
        const sy = document.getElementById('gfSay'); finnPlay(gf, mood, true);
        if (sy) { sy.textContent = text || ''; sy.classList.toggle('on', !!text); clearTimeout(tH); tH = setTimeout(() => sy.classList.remove('on'), ms || 2400); }
        return;
      }
      if (!(window.MX_PICS || {})['finn-wave']) return;
      if (!el) build();
      place();
      const spr = el.querySelector('.fc-spr'), say = el.querySelector('.fc-say');
      say.querySelector('span').textContent = text || ''; say.classList.toggle('has', !!text);
      clearTimeout(tH);
      finnPlay(spr, mood);
      el.classList.remove('out'); if (!el.classList.contains('on')) { void el.offsetWidth; el.classList.add('on'); }
      document.documentElement.classList.add('fc-on');
      tH = setTimeout(() => { el.classList.add('out'); tH = setTimeout(() => { el.classList.remove('on', 'out'); document.documentElement.classList.remove('fc-on'); }, 520); }, ms || 2400);
    };
    /* once per screen visit (gap ms) — Ranks, Shop, Progress, Word Scrolls */
    const seen = {};
    window.finnOnce = function (key, mood, text, gap) {
      const now = Date.now(); if (seen[key] && now - seen[key] < (gap || 120000)) return;
      seen[key] = now; setTimeout(() => window.finnSay(mood, Array.isArray(text) ? text[Math.floor(Math.random() * text.length)] : text, 2600), 500);
    };
    window.finnHide = () => { if (el) { clearTimeout(tH); el.classList.remove('on'); } };
  })();

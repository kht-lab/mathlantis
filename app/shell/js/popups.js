  /* ===================== 2.0 UI: popups, toasts ===================== */
  const XSVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="#F6EBD0" stroke-width="3.4" stroke-linecap="round"/></svg>';
  const CHEV = '<svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="#4A5563" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const ARROW = d => '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + (d === 'l' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7') + '" fill="none" stroke="#0A1726" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const TOAST_ICON = {
    ok: '<svg viewBox="0 0 24 24"><path d="M5.5 12.5l4 4L18.5 8" fill="none" stroke="#0A1726" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    bad: '<svg viewBox="0 0 24 24"><path d="M12 7v6" stroke="#0A1726" stroke-width="3" stroke-linecap="round"/><circle cx="12" cy="17" r="1.6" fill="#0A1726"/></svg>',
    gold: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="6.5" fill="none" stroke="#0A1726" stroke-width="2.4"/></svg>',
    info: '<svg viewBox="0 0 24 24"><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="#fff" stroke-width="2.6"/><rect x="5.5" y="11" width="13" height="9.5" rx="2.5" fill="#F4B63F" stroke="#0A1726" stroke-width="2"/></svg>'
  };
  let toastEl = null, toastT = 0;
  function toast(t, kind) {
    kind = kind || (/no internet|cannot|wrong|went wrong|not enough|fail|try again/i.test(t) ? 'bad' : /first!|reach lv|locked|is open/i.test(t) ? 'info' : /^new |purchased|coins/i.test(t) ? 'gold' : 'ok');
    if (toastEl) toastEl.remove();
    clearTimeout(toastT);
    const el = document.createElement('div');
    el.className = 'mxu-toast ' + kind; el.setAttribute('role', 'status');
    const dur = kind === 'bad' ? 3200 : 2200;
    el.innerHTML = '<span class="ti">' + (TOAST_ICON[kind] || TOAST_ICON.ok) + '</span><span></span><i class="tbar"></i>';
    el.children[1].textContent = t;
    document.body.appendChild(el); toastEl = el;
    fxA(el, [{ opacity: 0, transform: 'translate(-50%,-28px) scale(.9)' }, { opacity: 1, transform: 'translate(-50%,0) scale(1)' }], { d: 380, e: EZ.out });       // K4: drops in
    fxA($('.tbar', el), [{ transform: 'scaleX(1)' }, { transform: 'scaleX(0)' }], { d: dur, e: 'linear', f: 'forwards' });                                     //     with a timer line
    toastT = setTimeout(() => {
      fxA(el, [{ opacity: 1, transform: 'translate(-50%,0)' }, { opacity: 0, transform: 'translate(-50%,-14px)' }], { d: 240, e: EZ.in, f: 'forwards' }).onfinish = () => { el.remove(); if (toastEl === el) toastEl = null; };
    }, dur);
  }
  /* one popup system: navy title, Finn, cream content, cream secondary (left), gold primary (right) */
  function pop(o, onMount) {
    const root = $('#mxModal');
    const finn = '';
    const mark = o.mark ? '<span class="mk ' + o.mark + '" aria-hidden="true">' + ({ ok: '✓', bad: '!', info: 'i' }[o.mark]) + '</span>' : '';
    const acts = (o.acts || []).map(a => '<button class="btn' + (a.cls ? ' ' + a.cls : '') + '" data-a="' + a.id + '">' + a.t + '</button>').join('');
    root.innerHTML = '<div class="mxu-pop mxu" role="dialog" aria-modal="true"><div class="modal"><div class="mhead' + (finn ? '' : ' nofinn') + '">' + finn + '<h2>' + o.title + '</h2>' + mark +
      (o.close === false ? '' : '<button class="x" data-a="close" aria-label="Close">' + XSVG + '</button>') + '</div><div class="mbody">' + (o.body || '') +
      (acts ? '<div class="macts' + ((o.acts || []).length === 1 ? ' one' : '') + '">' + acts + '</div>' : '') + '</div></div></div>';
    const m = $('.mxu-pop', root), sh = $('.modal', root);
    if (!o.sticky) m.addEventListener('click', e => { if (e.target === m) closeModal(); });
    $$('[data-a]', sh).forEach(b => b.addEventListener('click', () => { const a = b.dataset.a; if (a === 'close') { closeModal(); return; } const f = o.on && o.on[a]; if (f) f(sh, b); else closeModal(); }));
    if (onMount) onMount(sh);
    popIn(sh);
    return sh;
  }
  /* K1-K3: the window grows out of the button that opened it; its parts arrive one after another */
  let lastTap = null;
  document.addEventListener('pointerdown', e => { lastTap = e.target && e.target.closest ? e.target.closest('button,a,[role=button],.mx-item,.peek') : null; }, true);
  function popIn(sh) {
    const org = lastTap && lastTap.isConnected && !sh.contains(lastTap) ? fxAt(lastTap) : null, m = fxAt(sh);
    sh.__org = org;
    if (org) sh.style.transformOrigin = (org.x - (m.x - m.w / 2)).toFixed(0) + 'px ' + (org.y - (m.y - m.h / 2)).toFixed(0) + 'px';
    fxA(sh, org ? [{ opacity: 0, transform: 'scale(.3)' }, { opacity: 1, transform: 'scale(1.03)', offset: .62 }, { opacity: 1, transform: 'scale(1)' }]
      : [{ opacity: 0, transform: 'scale(.94)' }, { opacity: 1, transform: 'scale(1)' }], { d: org ? 430 : 260, e: EZ.out });
    $$('.mbody > *', sh).slice(0, 6).forEach((c, k) => fxA(c, [{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { d: 300, dl: 130 + k * 55, f: 'backwards' }));
  }
  function modal(html, onMount, sticky) { return pop({ title: '', body: html, close: !sticky, sticky }, onMount); }
  function closeModal() {          // K5: closes back into its button
    const root = $('#mxModal'), m = $('.mxu-pop', root);
    if (!m || fxCalm()) { root.innerHTML = ''; return; }
    const sh = $('.modal', m), org = sh && sh.__org;
    document.body.appendChild(m); m.style.pointerEvents = 'none';
    root.innerHTML = '';
    if (sh) fxA(sh, org ? [{ opacity: 1, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(.3)' }] : [{ opacity: 1 }, { opacity: 0, transform: 'scale(.96)' }], { d: 240, e: EZ.in, f: 'forwards' });
    fxA(m, [{ opacity: 1 }, { opacity: 0 }], { d: 250, f: 'forwards' }).onfinish = () => m.remove();
  }
  /* H2: a springy release on buttons (the press squash is CSS :active) */
  const SPRINGY = '.btn,.tbtn,.vdot,.mxu-tab,.choice,.mx-item,.mx-clsbtn,.seg button';
  document.addEventListener('pointerup', e => {
    const b = e.target && e.target.closest ? e.target.closest(SPRINGY) : null;
    if (!b || b.disabled || b.closest('.mxu-lvup')) return;
    fxA(b, [{ transform: 'translateY(3px) scale(.97)' }, { transform: 'translateY(-2px) scale(1.03)', offset: .42 }, { transform: 'none' }], { d: 380, e: EZ.out });
  }, true);

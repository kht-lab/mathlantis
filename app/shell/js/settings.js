  /* "Add to Home Screen": a short picture guide (it used to be a card at the bottom of Home) */
  const A2HS = {
    home: PICI('i-app'),
    share: '<svg viewBox="0 0 24 24" fill="none" stroke="#2F7BE0" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M8 9H6a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V10a1 1 0 0 0-1-1h-2"/><path d="M12 15V3M8 6.5L12 2.5l4 4"/></svg>',
    add: '<svg viewBox="0 0 24 24" fill="none" stroke="#0A1726" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M12 8v8M8 12h8"/></svg>',
    tap: '<svg viewBox="0 0 24 24" fill="none" stroke="#1E9E6A" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'
  };
  function a2hsHelp() {
    const done = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
    const step = (n, ic, t) => '<li class="a2-st"><b class="a2-n">' + n + '</b><span class="a2-ic">' + ic + '</span><span class="a2-t">' + t + '</span></li>';
    pop({ title: done ? 'You have the app!' : 'Make it an app', finn: 'happy', mark: done ? 'ok' : '',
      body: done ? '<p>You opened Mathlantis from your Home Screen. Well done!</p>' :
        '<ol class="a2-steps">' + step(1, A2HS.share, 'Tap <b>Share</b> at the top of Safari.') + step(2, A2HS.add, 'Tap <b>Add to Home Screen</b>.') +
        step(3, A2HS.tap, 'Tap <b>Add</b>. Then open Mathlantis from your Home Screen.') + '</ol>',
      acts: [{ t: 'OK', id: 'ok' }] });
  }

  function renderSet() {
    const pr = ME.profile || {}, sw = on => '<span class="switch' + (on ? ' on' : '') + '" aria-hidden="true"></span>';
    const sic = ic => '<span class="sic">' + ic + '</span>';
    const row = (ic, label, right) => '<div class="srow">' + sic(ic) + '<span class="sl">' + label + '</span>' + right + '</div>';
    const left = '<section style="display:flex;flex-direction:column;gap:10px;min-width:0"><p class="label">Game</p><div class="group">' +
      '<button class="srow" id="mxSwSound" role="switch" aria-checked="' + (prefs.sound !== false) + '">' + sic(ICON.sound) + '<span class="sl">Sound effects</span>' + sw(prefs.sound !== false) + '</button>' +
      '<button class="srow" id="mxSwMotion" role="switch" aria-checked="' + !prefs.calm + '">' + sic(ICON.motion) + '<span class="sl">Animations</span>' + sw(!prefs.calm) + '</button></div>' +
      '<p class="label" style="margin-top:8px">Account</p><div class="group">' + row(ICON.user, 'Name', '<span class="sv">' + esc(pr.name || MINUS) + '</span>') +
      row(ICON.board, 'Class', '<span class="sv">' + esc(pr.cls ? pr.cls + (pr.no ? ' · No. ' + pr.no : '') : MINUS) + '</span>') +
      (API && ME.email && ME.email !== 'local' ? row(ICON.qs, 'Account', '<span class="sv">' + esc(ME.email) + '</span>') : '') + '</div></section>';
    let right = '<section style="display:flex;flex-direction:column;gap:10px;min-width:0">';
    right += '<p class="label">This iPad</p><div class="group"><button class="srow" id="mxA2hs">' + sic(A2HS.home) + '<span class="sl">Add to Home Screen<small class="ssub">Use Mathlantis like an app</small></span>' + CHEV + '</button>' +
      (APP && APP.signOut ? '<button class="srow" id="mxSignOut">' + sic(PICI('i-out')) + '<span class="sl">Sign out</span>' + CHEV + '</button>' : '') + '</div>';
    if (ME.teacher) right += '<p class="label" style="margin-top:8px;display:flex;align-items:center;gap:8px">Teacher <span class="tchip">Only teachers see this</span></p><div class="group" style="border-style:dashed;box-shadow:none">' +
      '<button class="srow" id="mxTeachBtn">' + sic(ICON.chart) + '<span class="sl">Teacher page<small class="ssub">Unlock islands · class progress</small></span>' + CHEV + '</button>' +
      (OPTS.unlockAll ? '<button class="srow" id="mxUnlockAll">' + sic(ICON.key) + '<span class="sl">Unlock all islands</span>' + CHEV + '</button>' : '') + '</div>';
    right += '</section>';
    $('#mxSet').innerHTML = '<div class="band"><h1>Settings</h1></div><main class="page" style="grid-template-columns:repeat(2,minmax(0,1fr));align-content:start;gap:22px 26px">' + left + right + '</main>';
    const flip = (b, then) => { const k = $('.switch', b); if (k) k.classList.toggle('on'); b.setAttribute('aria-checked', String(!!(k && k.classList.contains('on')))); setTimeout(then, fxCalm() ? 0 : 420); };
    $('#mxSwSound').addEventListener('click', e => { prefs.sound = prefs.sound === false; savePrefs(); flip(e.currentTarget, renderSet); });
    $('#mxSwMotion').addEventListener('click', e => { prefs.calm = !prefs.calm; savePrefs(); flip(e.currentTarget, () => { applyPrefs(); renderSet(); }); });
    const ub = $('#mxUnlockAll'); if (ub) ub.addEventListener('click', () => OPTS.unlockAll());
    const tb = $('#mxTeachBtn'); if (tb) tb.addEventListener('click', openTeacher);
    $('#mxA2hs').addEventListener('click', a2hsHelp);
    const so = $('#mxSignOut'); if (so) so.addEventListener('click', () => pop({ title: 'Sign out?', finn: 'calm', body: '<p>Only sign out if this is not your iPad.</p>',
      acts: [{ t: 'Cancel', cls: 'cream', id: 'no' }, { t: 'Sign out', id: 'yes' }], on: { yes: () => APP.signOut() } }));
  }

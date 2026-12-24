   
  const LORE = [
    'Long ago, the city of Mathlantis sank into the sea.',
    'Its wisdom still waits at the bottom of the ocean.',
    'Finn is the last guardian of Mathlantis.',
    'Finn is looking for brave Voyagers.',
    'Clear every sea to find Mathlantis.',
    'Every sea is guarded by a Sea Guardian.',
    'Sailors find their way with the stars.',
    'Old coins carry the mark of the temple.',
    'Every Sea Key is carved on an ancient stone.'
  ];
  const BT = { t0: 0, p: 0, li: 0, iv: 0, bt: 0, ft: 0 };
  const setBar = () => { $('#mxBootBar').style.width = BT.p.toFixed(1) + '%'; };
  function loreNext(first) {
    const el = $('#mxBootLore');
    if (first) { el.textContent = LORE[BT.li]; el.classList.remove('out'); return; }
    BT.li = (BT.li + 1) % LORE.length;
    clearTimeout(BT.ft);
    const put = () => { el.textContent = LORE[BT.li]; el.classList.remove('out'); };
    if (prefs.calm) { put(); return; }
    el.classList.add('out'); BT.ft = setTimeout(put, 300);
  }
  const loreTimer = () => { clearInterval(BT.iv); BT.iv = setInterval(() => loreNext(), LORE_MS); };
  function bootStop() { clearInterval(BT.iv); clearInterval(BT.bt); clearTimeout(BT.ft); }
  function bootLoading() {
    const b = $('#mxBoot');
    b.hidden = false; delete b.dataset.err;
    $('#mxBootFinn').innerHTML = gator('look');
    $('#mxBootMsg').textContent = ''; $('#mxBootExtra').innerHTML = '';
    BT.t0 = Date.now(); BT.p = 6; setBar();
    BT.li = Math.floor(Math.random() * LORE.length); loreNext(true); loreTimer();
    clearInterval(BT.bt); BT.bt = setInterval(() => { BT.p += (92 - BT.p) * 0.07; setBar(); }, 150);   
  }
  
  function bootFinish(then) {
    const b = $('#mxBoot');
    if (b.hidden || b.dataset.err) { bootStop(); then(); return; }
    setTimeout(() => {
      clearInterval(BT.bt); BT.p = 100; setBar();
      setTimeout(() => { bootStop(); b.hidden = true; then(); }, 380);
    }, Math.max(0, (bootSeen() ? 0 : BOOT_MIN) - (Date.now() - BT.t0)));
  }
  $('#mxBoot').addEventListener('click', e => {      
    if ($('#mxBoot').dataset.err || e.target.closest('button,a')) return;
    loreNext(); loreTimer();
  });
  function bootScreen(msg, extra) {                
    bootStop();
    const b = $('#mxBoot');
    b.hidden = false; b.dataset.err = '1';
    $('#mxBootMsg').textContent = msg;
    $('#mxBootExtra').innerHTML = extra || '';
  }
  
  function bootError(kind, email) {
    if (APP && (kind === 'expired' || kind === 'signin')) { APP.signIn(); return; }
    const hb = harbourUrl(), me = ME || {};
    const t = {
      level: 'This sea is not for your class.',
      register: 'Welcome! Please start at the Harbour.',
      expired: 'Please open Mathlantis again.',
      signin: 'Please sign in with your school Google account.',
      roster: 'Your account is not on the class list yet. Please ask your teacher.',
      network: 'Cannot connect to Mathlantis. Check the internet and try again.'
    }[kind] || 'Something went wrong. Please try again.';
    const acc = email || me.email || '', page = BOOT.email || '';
    let info = '<div class="mx-acc"><span>Signed in as</span><b>' + (acc ? esc(acc) : 'not signed in') + '</b>' + (me.cls ? '<span>Class ' + esc(me.cls) + '</span>' : '') + '</div>';
    if (page && acc && page !== acc) info += '<div class="mx-acc warn"><b>2 Google accounts!</b><span>' + esc(page) + '</span><span>' + esc(acc) + '</span><span>Sign out the other account, or use an Incognito window.</span></div>';
    bootScreen(t, info + '<div class="mx-row">' + (hb ? '<a class="mx-btn" href="' + esc(hb) + '" target="_top">Go to the Harbour</a>' : '') +
      (kind === 'register' ? '' : '<button class="mx-btn alt" onclick="location.reload()">Try again</button>') + '</div>');
  }


  const hasWords = id => !!WORD_SETS[id];
  /* scroll art (Dec 2026 art direction): big scroll, and three small marks — new (rolled, blue ribbon), to fix (cracked red seal), got it (gold seal + check) */
  const SC_O = '#0A1726';
  /* ChatGPT art (Dec 2026): the big Aa scroll, and one scroll per state (new / to fix / got it) */
  const WPIC = (k, cls) => { const P = window.MX_PICS || {}; return P[k] ? '<img class="' + (cls || 'wsc') + '" src="' + P[k] + '" alt="" draggable="false">' : ''; };
  const SCROLL_ART = (inner) => (!inner && WPIC('word-scroll', 'sc-art sc-img')) || SCROLL_SVG(inner);
  const SCROLL_SVG = (inner) => '<svg class="sc-art" viewBox="0 0 200 150" aria-hidden="true">' +
    '<rect x="30" y="24" width="140" height="104" fill="#06111C" transform="translate(5,5)"/>' +
    '<rect x="30" y="24" width="140" height="104" fill="#F3E2B8" stroke="' + SC_O + '" stroke-width="4"/>' +
    '<path d="M44,50 h96 M44,66 h112 M44,82 h80 M44,98 h104" stroke="#C9A96A" stroke-width="5" stroke-linecap="round"/>' +
    [24, 176].map(x => '<rect x="' + (x - 10) + '" y="14" width="20" height="124" rx="10" fill="#9A6A3A" stroke="' + SC_O + '" stroke-width="4"/><rect x="' + (x - 14) + '" y="6" width="28" height="12" rx="5" fill="#F5B82E" stroke="' + SC_O + '" stroke-width="3.5"/><rect x="' + (x - 14) + '" y="134" width="28" height="12" rx="5" fill="#F5B82E" stroke="' + SC_O + '" stroke-width="3.5"/>').join('') +
    (inner || '<circle cx="140" cy="108" r="20" fill="#B23A52" stroke="' + SC_O + '" stroke-width="4"/><text x="140" y="115" font-family="Noto Serif,serif" font-weight="700" font-size="17" fill="#FFF4DC" text-anchor="middle">Aa</text>') + '</svg>';
  const SEAL = {
    got: '<svg class="seal" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="16" fill="#2FAE7E" stroke="' + SC_O + '" stroke-width="2.6"/><path d="M12,20.5 l5.5,5.5 10.5,-11" stroke="#fff" stroke-width="4.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    fix: '<svg class="seal" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="16" fill="#E98270" stroke="' + SC_O + '" stroke-width="2.6"/><path d="M20,11 v11" stroke="#fff" stroke-width="4.4" stroke-linecap="round"/><circle cx="20" cy="28.5" r="2.6" fill="#fff"/></svg>',
    new: '<svg class="seal" viewBox="0 0 40 40" aria-hidden="true"><rect x="6" y="12" width="28" height="16" rx="8" fill="#F3E2B8" stroke="' + SC_O + '" stroke-width="2.6"/><rect x="17" y="10" width="6" height="20" fill="#2E86AB" stroke="' + SC_O + '" stroke-width="2.2"/></svg>'
  };
  const WR = { sea: '', view: 'play', filter: 'all', data: null, asked: false, g: null };
  window.__WR = WR; window.__wStartTest = () => wStart();
  const wKey = () => 'mx-words:' + String(BOOT.email || '').toLowerCase();
  const wChap = (id, title) => { const t = String(title || (WORD_CH[id] || {}).title || id); return { id, title: t, name: t.replace(/^.*·\s*/, '') }; };
  /* the chapters this player can play: from Code.gs (the teacher opens them per level); an older Code.gs: only the old chapters, with their seas */
  function wordSeas() {
    const C = WR.data && Array.isArray(WR.data.chapters) ? WR.data.chapters : null;
    if (C) return C.filter(c => hasWords(c.id)).map(c => wChap(c.id, c.title));
    return seas().filter(x => WORD_CH[x.id] && WORD_CH[x.id].old && hasWords(x.id)).map(x => wChap(x.id, x.title));
  }
  function wStat(sea, w) { const d = WR.data && WR.data.seas && WR.data.seas[sea]; return (d && d[w]) || [0, 0, 0, 0]; }   // [tries, right, last right, two last right]
  const wState = (sea, w) => { const s = wStat(sea, w); return !s[0] ? 'new' : s[2] ? 'got' : 'fix'; };   // got = the last try was right
  function wLoad(force) {
    if (!WR.data) WR.data = lsGet(wKey()) || { seas: {}, coinRoundsLeft: 3 };
    if (!API || (WR.asked && !force)) return;
    WR.asked = true;
    call('getWords').then(d => {
      const before = wordSeas().map(x => x.id).join();
      WR.data = d; lsSet(wKey(), d);
      if (screen === 'words' && !WR.g) { if (!wordSeas().length) wordsBack(); else renderWords(); }
      else if (screen === 'home' && before !== wordSeas().map(x => x.id).join()) renderHome();   // a chapter was opened / closed
    }, () => { });
  }
  function openWords(sea) {
    if (window.finnOnce) finnOnce('words', 'think', ['Let\'s learn some words!', 'Words help you read questions!']);
    const L = wordSeas();
    if (!L.length) { toast('Words coming soon', 'info'); return; }
    const cur = (seas()[homeIdx] || {}).id;
    WR.sea = L.some(x => x.id === sea) ? sea : (L.find(x => x.id === cur) || L[0]).id;
    WR.view = 'play'; WR.g = null;
    show('words');
  }
  /* Home: the Word Scrolls card sits beside Daily Review */
  const HW = { i: 0, set: [] }, hwFace = o => '<b>' + esc(o.w || '') + '</b><span>' + esc(String(o.zh || '').replace(/（.*?）/g, '')) + '</span>';
  function wordsCard() {
    wLoad();
    if (!wordSeas().length) return '';
    let n = 0; const c = { new: 0, fix: 0, got: 0 };
    wordSeas().forEach(x => (WORD_SETS[x.id] || []).forEach(o => { n++; c[wState(x.id, o.w)]++; }));
    /* one word to look at, from the chapter in the middle (or the first chapter with words); words to fix come first */
    const cur = (seas()[homeIdx] || {}).id, W0 = wordSeas().find(x => x.id === cur) || wordSeas()[0], set = (WORD_SETS[W0.id] || []).slice().sort((a, b) => (wState(W0.id, b.w) === 'fix') - (wState(W0.id, a.w) === 'fix')), o = set[HW.i % set.length] || {};
    HW.set = set;
    return '<div class="card wcard hc hc-w"><div class="pap">' + HA.paper + '<div class="in"><h2 class="cz">WORD SCROLLS</h2><div class="wm"><div class="wd"><div class="fl">' + hwFace(o) + '</div></div><button class="btn wgo" id="mxWordsBtn">Open</button></div>' +
      '<div class="wp"><span class="tr"><i style="width:' + (n ? c.got / n * 100 : 0).toFixed(1) + '%"></i></span><span>' + c.got + ' / ' + n + '</span></div></div></div><i class="rod l">' + HA.rod + '</i><i class="rod r">' + HA.rod + '</i></div>';
  }
  document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('#mxWordsBtn'); if (b) openWords(null); });
  function wordsBack() {
    WR.g = null;
    if (OPTS.sea) { close(); if (OPTS.openMap) OPTS.openMap(); } else show('home');
  }
  /* tiny sounds (the app shell has no sound of its own) */
  let wAC = null;
  function wTone(notes) {
    try { if (document.documentElement.classList.contains('mute')) return; wAC = wAC || new (window.AudioContext || window.webkitAudioContext)(); let t = wAC.currentTime;
      notes.forEach(([f, d]) => { const o = wAC.createOscillator(), g = wAC.createGain(); o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(.08, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g); g.connect(wAC.destination); o.start(t); o.stop(t + d); t += d * .8; }); } catch (e) { }
  }
  const wOk = () => wTone([[660, .09], [990, .16]]), wNo = () => wTone([[220, .14], [180, .18]]);
  function say(w) { try { const u = new SpeechSynthesisUtterance(w.replace(/-/g, ' ')); u.lang = 'en-GB'; u.rate = .85; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) { } }
  const SPK = PICI('i-sound');
  const canSay = () => 'speechSynthesis' in window;
  /* ---------- the Word Scrolls page: Play + My glossary ---------- */
  function renderWords() {
    wLoad();
    const R = $('#mxWords'); if (!R) return;
    if (WR.g && WR.g.done) return;                          // the end card stays until a button is pressed
    if (WR.g) { wRenderTask(); return; }
    const L = wordSeas(); if (L.length && !L.some(y => y.id === WR.sea)) WR.sea = L[0].id;     // that chapter was closed
    const sea = WR.sea, set = WORD_SETS[sea] || [], x = L.find(y => y.id === sea) || {};
    const cnt = { new: 0, got: 0, fix: 0 }; set.forEach(o => cnt[wState(sea, o.w)]++);
    /* the code in front of the name: 4A Ch2, JF6 */
    const code = y => { const c = String(y.title || '').split(' · '); return c.length > 1 ? c[0] : ''; };
    const book = y => { const c = code(y); return /^(\d[A-Z]|S\d)/.test(c) ? c.slice(0, 2) : /^J/.test(c) ? 'JF' : 'More'; };
    const books = L.length > 6 ? ['JF', '3A', '4A', '4B', '5A', '5B', 'S6', 'More'].concat(L.map(book)).filter((b, i, a) => a.indexOf(b) === i && L.some(y => book(y) === b)) : [], bk = book(x);
    const chip = y => { const c = code(y), mm = c.match(/^(\w+)\s+Ch\s*(.+)/i), bc = bookColor(y.title); return '<button class="wr-sea' + (y.id === sea ? ' on' : '') + '" data-sea="' + y.id + '" aria-label="' + esc(c + ' ' + y.name) + '"' + (bc ? ' style="--bc:' + bc.p + '"' : '') + '>' + (mm ? '<small>' + esc(mm[1]) + '</small>' + esc('Ch ' + mm[2]) : esc(c === 'ALL' ? y.name : c || y.name)) + '</button>'; };
    const chipsH = L.length > 1 ? (books.length > 1 ? '<div class="wr-books">' + books.map(b => '<button class="wr-f wr-b' + (b === bk ? ' on' : '') + '" data-b="' + b + '">' + b + '</button>').join('') + '</div>' : '') +
      '<div class="wr-seas">' + L.filter(y => books.length < 2 || book(y) === bk).map(chip).join('') + '</div>' : '';
    const left = WR.data ? WR.data.coinRoundsLeft : 3;
    let body;
    if (WR.view === 'play') body =
      '<div class="card wr-play"><div class="wr-ph">' + SCROLL_ART() + '<div class="wr-pt"><h2 class="wr-nm">' + esc(x.name || 'WORD SCROLLS') + '</h2><p class="wr-pn">' + (code(x) && code(x) !== 'ALL' ? '<b>' + esc(code(x)) + '</b>' : '') + set.length + ' words</p>' +
        '<div class="wr-cnt">' + wPills(cnt) + '</div></div></div>' +
        '<div class="wr-modes"><span>' + wModeIc('match') + 'Match</span><span>' + wModeIc('cloze') + 'Fill the gap</span><span>' + wModeIc('spell') + 'Build the word</span><span>' + wModeIc('pick') + 'Spelling</span></div>' +
        '<button class="btn play wr-go" id="wrGo">PLAY ›<i class="shine" aria-hidden="true"></i></button>' +
        '<p class="wr-rew">8 tasks · +XP' + (left > 0 ? ' · ' + COIN + ' coins: ' + left + ' more round' + (left > 1 ? 's' : '') + ' today' : ' · coins again tomorrow') + '</p></div>';
    else {
      const f = WR.filter, list = set.filter(o => f === 'all' || wState(sea, o.w) === f);
      body = '<div class="wr-filt">' + [['all', 'All ' + set.length], ['new', 'New ' + cnt.new], ['fix', 'To fix ' + cnt.fix], ['got', 'Got it ' + cnt.got]].map(([k, l]) => '<button class="wr-f f-' + k + (f === k ? ' on' : '') + '" data-f="' + k + '">' + (k === 'all' ? '' : WPIC('wsc-' + k)) + l + '</button>').join('') + '</div>' +
        (list.length ? '<div class="wr-gl">' + list.map(o => { const st = wState(sea, o.w);
          return '<button class="wr-tile ' + st + '" data-w="' + esc(o.w) + '"><span class="wr-tp">' + o.pic + '</span><b>' + esc(o.w) + '</b><span class="wr-ts"><span class="wr-tc">' + WPIC('wsc-' + st) + '</span><span class="wr-pill ' + st + '">' + WPL[st] + '</span></span></button>';
        }).join('') + '</div>' : '<div class="empty">' + (f === 'fix' ? 'Nothing to fix. Great!' : 'No words here yet.') + '</div>');
    }
    R.innerHTML = '<div class="band wr-band"><button class="icon tp-back" id="wrBack" aria-label="Back">' + ARROW('l') + '</button><h1 class="cz">WORD SCROLLS</h1>' +
      '<div class="seg wr-seg" role="tablist"><button role="tab" data-v="play"' + (WR.view === 'play' ? ' class="on"' : '') + '>Play</button><button role="tab" data-v="gloss"' + (WR.view === 'gloss' ? ' class="on"' : '') + '>My scrolls</button></div></div>' +
      '<main class="page wr-main">' + chipsH + body + '</main>';
    $('#wrBack', R).addEventListener('click', wordsBack);
    $$('.wr-seg button', R).forEach(b => b.addEventListener('click', () => { WR.view = b.dataset.v; renderWords(); }));
    $$('.wr-sea', R).forEach(b => b.addEventListener('click', () => { WR.sea = b.dataset.sea; renderWords(); }));
    $$('.wr-filt .wr-f', R).forEach(b => b.addEventListener('click', () => { WR.filter = b.dataset.f; renderWords(); }));
    $$('.wr-say', R).forEach(b => b.addEventListener('click', () => say(b.dataset.say)));
    $$('.wr-tile', R).forEach(b => b.addEventListener('click', () => wCardPop(sea, b.dataset.w)));
    const go = $('#wrGo', R); if (go) go.addEventListener('click', wStart);
    $$('.wr-b', R).forEach(b => b.addEventListener('click', () => { WR.sea = (L.find(y => book(y) === b.dataset.b) || {}).id; renderWords(); }));
  }
  /* New / To fix / Got it as words (no icons): c = counts, or one state */
  const WPL = { new: 'New', fix: 'To fix', got: 'Got it' };
  const wPill = (st, n) => '<span class="wr-pill ' + st + '">' + WPIC('wsc-' + st) + WPL[st] + (n == null ? '' : ' ' + n) + '</span>';
  const wPills = (c, short) => ['new', 'fix', 'got'].map(k => '<span class="' + k + '">' + WPIC('wsc-' + k) + (short && k !== 'new' ? '' : WPL[k] + ' ') + c[k] + '</span>').join('');   // short: Home card — only New has a word
  /* tap a tile: the whole card */
  function wCardPop(sea, w) {
    const o = (WORD_SETS[sea] || []).find(x => x.w === w); if (!o) return;
    const s = wStat(sea, w), st = wState(sea, w), wrong = s[0] - s[1];
    pop({ title: 'My scroll', body: '<div class="wr-pop"><div class="wr-pp">' + o.pic + '</div><div class="wr-gw"><b>' + esc(o.w) + '</b>' + (canSay() ? '<button class="wr-say" data-say="' + esc(o.w) + '" aria-label="Say it">' + SPK + '</button>' : '') + '</div>' +
      '<div class="wr-zh">' + esc(o.zh) + '</div><p class="wr-ex">' + o.ex + '</p><div class="wr-st">' + wPill(st) + (wrong > 0 ? '<span class="wr-pill wrn">Wrong ' + wrong + '×</span>' : '') + '</div></div>' },
      sh => { $$('.wr-say', sh).forEach(b => b.addEventListener('click', () => say(b.dataset.say))); });
  }
  const wModeIc = m => PICI({ match: 'i-match', cloze: 'i-gap', spell: 'i-build', pick: 'i-spell' }[m], 'wmi');
  /* ---------- a round: 8 tasks, the words to fix first ---------- */
  const wShuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const wCanSpell = w => /^[a-z]+(-[a-z]+)?$/.test(w) && w.replace('-', '').length <= 13;
  const wSpellDef = sea => (WORD_SETS[sea] || []).filter(o => o.sp).map(o => o.w);      // sp: 1 in WORD_SETS = a spelling word until the teacher changes the ticks
  const wSpellList = sea => { const m = WR.data && WR.data.spell; return m && Array.isArray(m[sea]) ? m[sea] : wSpellDef(sea); };   // teacher's ticks
  const wSpellOk = (sea, w) => wSpellList(sea).indexOf(w) >= 0;
  function wPrio(sea, set) {
    const pr = o => { const s = wStat(sea, o.w); return (s[0] - s[1]) * 3 + (!s[0] ? 2 : 0) + (s[2] ? -2 : 2) + (s[3] ? -2 : 0) + Math.random() * 2.5; };
    return set.map(o => [pr(o), o]).sort((a, b) => b[0] - a[0]).map(x => x[1]);
  }
  function wStart() {
    if (window.finnHide) finnHide();
    const sea = WR.sea, set = WORD_SETS[sea] || []; if (set.length < 4) return;
    const P = wPrio(sea, set), take = (n, ok) => { const out = []; for (const o of P) { if (out.length >= n) break; if (!ok || ok(o)) out.push(o); } return out; };
    const take4 = (L) => { const out = [], fam = {}; for (const o of (L || P)) { if (out.length >= 4) break; if (o.fam && fam[o.fam]) continue; if (o.fam) fam[o.fam] = 1; out.push(o); }
      for (const o of P) { if (out.length >= 4) break; if (out.indexOf(o) < 0) out.push(o); } return out; };   // match: no two pictures of one family (e.g. dividend + divisor)
    const top = take(6), pk = take(4, o => wSpellOk(sea, o.w)), bd = take(2, o => wSpellOk(sea, o.w) && wCanSpell(o.w)), cz = take(6, o => !!o.cl);
    const spellT = (m, o, alt) => o ? { m, o } : { m: 'cloze', o: alt };      // no spelling word left -> fill the gap instead
    const tasks = [
      { m: 'match', k: 'pic', words: wShuf(take4()) },
      { m: 'cloze', o: top[0] }, spellT('spell', bd[0], cz[3] || top[1]), spellT('pick', pk[0], cz[4] || top[1]),
      { m: 'match', k: 'zh', words: wShuf(take4(P.slice(2).concat(P.slice(0, 2)))) },
      { m: 'cloze', o: top[2] }, spellT('spell', bd[1] || bd[0], cz[5] || top[3]), spellT('pick', pk[2] || pk[1] || pk[0], cz[2] || top[3])
    ];
    WR.g = { sea, tasks, i: 0, items: [], right: 0, n: 0, t0: Date.now(), id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8) };
    wRenderTask();
  }
  function wMis(w) {                                          // three believable wrong spellings
    const out = new Set(), V = { a: 'e', e: 'a', i: 'e', o: 'u', u: 'o' }, letters = w.split('');
    const idx = () => { let i; do { i = Math.floor(Math.random() * letters.length); } while (!/[a-z]/.test(letters[i])); return i; };
    for (let tries = 0; out.size < 3 && tries < 80; tries++) {
      const a = letters.slice(), r = Math.random(), i = idx();
      if (r < .3 && i < a.length - 1 && /[a-z]/.test(a[i + 1]) && a[i] !== a[i + 1]) [a[i], a[i + 1]] = [a[i + 1], a[i]];
      else if (r < .55 && V[a[i]]) a[i] = V[a[i]];
      else if (r < .75 && i > 0 && a[i] === a[i - 1]) a.splice(i, 1);
      else if (r < .9 && !/[aeiou]/.test(a[i]) && a[i] !== a[i + 1]) a.splice(i, 0, a[i]);
      else if (a.length > 4) a.splice(i, 1);
      const s = a.join(''); if (s !== w && /[a-z]/.test(s)) out.add(s);
    }
    return [...out];
  }
  function wLog(o, mode, ok, picked) { const G = WR.g; G.items.push([o.w, mode, ok ? 1 : 0, picked || '']); G.n++; if (ok) G.right++; }
  function wRenderTask() {
    const G = WR.g, R = $('#mxWords'); if (!G || !G.tasks || !R) return;
    if (G.i >= G.tasks.length) { wFinish(); return; }
    const T = G.tasks[G.i], set = WORD_SETS[G.sea];
    const pips = '<div class="wr-pips">' + G.tasks.map((_, k) => '<i class="' + (k < G.i ? ((G.res || [])[k] ? 'got' : 'fix') : k === G.i ? 'c' : '') + '"></i>').join('') + '</div>';
    let head = '', inner = '';
    T.tries = 0; T.done = false;
    if (T.m === 'match') {
      head = T.k === 'pic' ? 'Match the word and the picture' : 'Match the word and the Chinese';
      const right = wShuf(T.words);
      inner = '<div class="wr-match"><div class="wr-col">' + T.words.map(o => '<button class="wr-mb w" data-w="' + esc(o.w) + '">' + esc(o.w) + '</button>').join('') + '</div>' +
        '<div class="wr-col">' + right.map(o => '<button class="wr-mb ' + (T.k === 'pic' ? 'p' : 'z') + '" data-w="' + esc(o.w) + '">' + (T.k === 'pic' ? o.pic : '<span class="wr-zh">' + esc(o.zh) + '</span>') + '</button>').join('') + '</div></div>';
      T.bad = {};
    } else if (T.m === 'cloze') {
      head = 'Fill the gap';
      const opts = wShuf([T.o].concat(wShuf(set.filter(o => o !== T.o && !(T.o.no || []).includes(o.w))).slice(0, 3)));
      inner = '<div class="card wr-q scr"><p class="wr-sent">' + esc(T.o.cl).replace('___', '<span class="wr-gap" id="wrGap">?</span>') + '</p></div>' +
        '<div class="wr-opts">' + opts.map(o => '<button class="wr-ob" data-w="' + esc(o.w) + '">' + esc(o.w) + '</button>').join('') + '</div>';
    } else if (T.m === 'pick') {
      head = 'Which spelling is right?';
      const opts = wShuf([T.o.w].concat(wMis(T.o.w)));
      inner = '<div class="card wr-q wr-qp scr"><div class="wr-qpic">' + T.o.pic + '</div><div class="wr-zh big">' + esc(T.o.zh) + '</div></div>' +
        '<div class="wr-opts">' + opts.map(s => '<button class="wr-ob sp" data-w="' + esc(s) + '">' + esc(s) + '</button>').join('') + '</div>';
    } else {
      head = 'Build the word';
      const w = T.o.w, letters = w.replace('-', '').split(''), ab = 'abcdefghijklmnoprstuvy';
      const decoy = []; while (decoy.length < 3) { const c = ab[Math.floor(Math.random() * ab.length)]; if (letters.indexOf(c) < 0 && decoy.indexOf(c) < 0) decoy.push(c); }
      T.tiles = wShuf(letters.concat(decoy)).map((c, k) => ({ c, k, used: false })); T.slots = w.split('').map(c => (c === '-' ? { fixed: '-' } : { t: null }));
      inner = '<div class="card wr-q wr-qp scr"><div class="wr-qpic">' + T.o.pic + '</div><div class="wr-zh big">' + esc(T.o.zh) + '</div></div>' +
        '<div class="wr-slots" id="wrSlots"></div><div class="wr-tiles" id="wrTiles"></div>';
    }
    R.innerHTML = '<div class="wr-game"><div class="wr-gtop"><button class="icon tp-back" id="wrQuit" aria-label="Stop"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="#0A1726" stroke-width="3.2" stroke-linecap="round"/></svg></button>' + pips + '</div>' +
      '<h2 class="wr-head">' + head + '</h2><div class="wr-area">' + inner + '</div><div class="wr-fb" id="wrFb"></div></div>';
    $('#wrQuit', R).addEventListener('click', () => { WR.g = null; renderWords(); });
    if (T.m === 'match') wWireMatch(T);
    else if (T.m === 'spell') { wPaintSpell(T); }
    else $$('.wr-ob', R).forEach(b => b.addEventListener('click', () => wChoose(T, b)));
  }
  function wFeedback(T, ok, extra) {
    const fb = $('#wrFb'); if (!fb) return;
    T.done = true; const G = WR.g; (G.res = G.res || [])[G.i] = ok;
    const pp = $$('.wr-pips i')[G.i]; if (pp) { pp.className = (ok ? 'got' : 'fix') + ' pop'; }
    const o = T.o || {};
    fb.innerHTML = '<div class="wr-fbin open ' + (ok ? 'ok' : 'no') + '"><i class="rod l"></i><i class="rod r"></i><span class="wr-fbic">' + SEAL[ok ? 'got' : 'fix'] + '</span><div class="wr-fbt"><b>' + (ok ? pickOne(['Great!', 'Nice!', 'Yes!', 'Super!']) : 'Remember:') + '</b>' +
      (o.w ? '<span class="wr-fbw">' + esc(o.w) + ' · ' + esc(o.zh) + (canSay() ? ' <button class="wr-say" data-say="' + esc(o.w) + '" aria-label="Say it">' + SPK + '</button>' : '') + '</span>' : '') + (extra || '') + '</div>' +
      '<button class="btn wr-next" id="wrNext">NEXT ›</button></div>';
    const n = $('#wrNext', fb); n.addEventListener('click', () => { WR.g.i++; wRenderTask(); }); n.focus({ preventScroll: true });
    const s = $('.wr-say', fb); if (s) s.addEventListener('click', () => say(s.dataset.say));
    if (o.w && ok) say(o.w);
  }
  const pickOne = a => a[Math.floor(Math.random() * a.length)];
  function wChoose(T, b) {
    if (T.done || b.disabled) return;
    const right = T.m === 'pick' ? T.o.w : T.o.w, ok = b.dataset.w === right;
    if (ok) {
      b.classList.add('ok'); wOk();
      if (!T.tries) wLog(T.o, T.m, true);
      if (T.m === 'cloze') { const g = $('#wrGap'); if (g) { g.textContent = T.o.w; g.classList.add('ok'); } }
      $$('.wr-ob').forEach(x => { if (x !== b) x.disabled = true; });
      wFeedback(T, !T.tries);
      return;
    }
    wNo(); b.classList.add('no'); b.disabled = true; fxShake(b);
    if (!T.tries) wLog(T.o, T.m, false, b.dataset.w);
    T.tries++;
    if (T.tries >= 2) {                                       // show it: tap the green one
      $$('.wr-ob').forEach(x => { if (x.dataset.w === right) x.classList.add('show'); else x.classList.add('off'); });
    }
  }
  function fxShake(el) { if (el && el.animate && !document.documentElement.classList.contains('calm')) el.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-7px)' }, { transform: 'translateX(7px)' }, { transform: 'translateX(0)' }], { duration: 260 }); }
  function wWireMatch(T) {
    let selL = null, selR = null, left = T.words.length;
    const tryPair = () => {
      if (!selL || !selR) return;
      const a = selL, b = selR; selL = selR = null;
      $$('.wr-mb.sel').forEach(x => x.classList.remove('sel'));
      const w = a.dataset.w, o = T.words.find(x => x.w === w);
      if (b.dataset.w === w) {
        a.classList.add('ok'); b.classList.add('ok'); a.disabled = b.disabled = true; wOk();
        if (!T.bad[w]) wLog(o, 'match', true);
        if (T.k === 'pic' && canSay()) say(w);
        if (--left === 0) wFeedback(T, !Object.keys(T.bad).length, '<span class="wr-fbw">' + T.words.length + ' words matched</span>');
      } else {
        wNo(); fxShake(a); fxShake(b);
        if (!T.bad[w]) { T.bad[w] = 1; const p = T.words.find(x => x.w === b.dataset.w); wLog(o, 'match', false, T.k === 'pic' ? b.dataset.w : (p ? p.zh : '')); }
      }
    };
    $$('.wr-mb').forEach(b => b.addEventListener('click', () => {
      if (b.disabled || T.done) return;
      const isL = b.classList.contains('w');
      $$('.wr-mb.' + (isL ? 'w' : 'p,.wr-mb.z')).forEach(x => x.classList.remove('sel'));
      b.classList.add('sel');
      if (isL) selL = b; else selR = b;
      tryPair();
    }));
  }
  function wPaintSpell(T) {
    const S = $('#wrSlots'), Tl = $('#wrTiles'); if (!S || !Tl) return;
    S.innerHTML = T.slots.map((s, k) => s.fixed ? '<span class="wr-sl fx">' + s.fixed + '</span>' : '<button class="wr-sl' + (s.t ? ' f' : '') + (s.bad ? ' bad' : '') + (s.good ? ' good' : '') + '" data-k="' + k + '">' + (s.t ? s.t.c : '') + '</button>').join('');
    Tl.innerHTML = T.tiles.map(t => '<button class="wr-tile' + (t.used ? ' used' : '') + '" data-k="' + t.k + '"' + (t.used ? ' disabled' : '') + '>' + t.c + '</button>').join('') +
      (T.tries >= 2 && !T.done ? '<button class="btn cream wr-show" id="wrShow">Show me</button>' : '');
    $$('.wr-tile', Tl).forEach(b => b.addEventListener('click', () => {
      if (T.done) return;
      const t = T.tiles.find(x => x.k === +b.dataset.k), s = T.slots.find(x => !x.fixed && !x.t); if (!t || !s || t.used) return;
      s.t = t; t.used = true; T.slots.forEach(x => { delete x.bad; delete x.good; });
      wPaintSpell(T);
      if (!T.slots.some(x => !x.fixed && !x.t)) wCheckSpell(T);
    }));
    $$('.wr-sl[data-k]', S).forEach(b => b.addEventListener('click', () => {
      if (T.done) return;
      const s = T.slots[+b.dataset.k]; if (!s || !s.t) return;
      s.t.used = false; s.t = null; T.slots.forEach(x => { delete x.bad; delete x.good; }); wPaintSpell(T);
    }));
    const sh = $('#wrShow'); if (sh) sh.addEventListener('click', () => {
      T.slots.forEach(s => { if (s.t) s.t.used = false; s.t = null; });
      T.o.w.split('').forEach((c, k) => { const s = T.slots[k]; if (s.fixed) return; const t = T.tiles.find(x => x.c === c && !x.used); if (t) { t.used = true; s.t = t; } });
      T.done = true; wPaintSpell(T); $$('#wrSlots .wr-sl').forEach(x => x.classList.add('ok'));
      wFeedback(T, false);
    });
  }
  function wCheckSpell(T) {
    const got = T.slots.map(s => s.fixed || s.t.c).join('');
    if (got === T.o.w) {
      wOk(); if (!T.tries) wLog(T.o, 'spell', true);
      T.done = true; $$('#wrSlots .wr-sl').forEach(x => x.classList.add('ok')); $$('#wrTiles .wr-tile').forEach(x => { x.disabled = true; });
      wFeedback(T, !T.tries);
      return;
    }
    wNo(); if (!T.tries) wLog(T.o, 'spell', false, got);
    T.tries++;
    T.slots.forEach((s, k) => { if (!s.fixed) { if (s.t.c !== T.o.w[k]) s.bad = true; else s.good = true; } });
    wPaintSpell(T); fxShake($('#wrSlots'));
  }
  function wFinish() {
    if (window.finnSay) setTimeout(() => finnSay('cheer', 'Word master!', 2600), 700);
    const G = WR.g, R = $('#mxWords'), sec = Math.round((Date.now() - G.t0) / 1000);
    const left = WR.data ? WR.data.coinRoundsLeft : 3, predXp = 10 + 2 * G.right, predCoins = left > 0 ? 2 * G.right : 0;
    const bad = G.items.filter(x => !x[2]).map(x => x[0]).filter((w, k, a) => a.indexOf(w) === k);
    const seen = G.items.map(x => x[0]).filter((w, k, a) => a.indexOf(w) === k);
    R.innerHTML = '<div class="wr-game wr-end"><div class="card wr-endc scr"><div class="wr-endf">' + SCROLL_ART('<circle cx="140" cy="108" r="20" fill="#F5B82E" stroke="' + SC_O + '" stroke-width="4"/><path d="M131,108 l6,6 11,-12" stroke="#1E7A5A" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>') + '</div><h2>' + (G.right === G.n ? 'Perfect!' : G.right >= G.n * .7 ? 'Well done!' : 'Good try!') + '</h2>' +
      '<div class="dscore"><b>' + G.right + '</b><span>/ ' + G.n + '</span></div><p class="rc-sub">words right the first time</p>' +
      '<div class="wr-seals">' + seen.map(w => '<span class="' + (bad.indexOf(w) < 0 ? 'got' : 'fix') + '">' + SEAL[bad.indexOf(w) < 0 ? 'got' : 'fix'] + esc(w) + '</span>').join('') + '</div>' +
      '<div class="wr-endr"><span class="drw">' + COIN + ' <b id="wrCoins">+' + predCoins + '</b></span>' +
      '<div class="rc-xp" id="rXp"><div class="r"><b class="lv">Level</b><span class="gain">+' + predXp + ' XP</span></div><div class="rc-bar"><i></i><b class="shn"></b></div></div></div>' +
      '<div class="wr-endb"><button class="btn cream" id="wrGl">My scrolls</button><button class="btn" id="wrAgain">Play again</button></div></div></div>';
    if (G.right === G.n) wTone([[523, .1], [659, .1], [784, .1], [1047, .25]]);
    $('#wrGl', R).addEventListener('click', () => { WR.g = null; WR.view = 'gloss'; WR.filter = bad.length ? 'fix' : 'all'; renderWords(); });
    $('#wrAgain', R).addEventListener('click', () => { WR.g = null; wStart(); });
    if (previewXp) { try { previewXp(predXp); } catch (e) { } }
    // my glossary changes at once, before the server answers
    const d = WR.data || (WR.data = { seas: {}, coinRoundsLeft: 3 }), m = d.seas[G.sea] || (d.seas[G.sea] = {});
    G.items.forEach(x => { const s = m[x[0]] || (m[x[0]] = [0, 0, 0, 0]); s[0]++; s[1] += x[2]; s[3] = s[2] && x[2] ? 1 : 0; s[2] = x[2]; });
    d.coinRoundsLeft = Math.max(0, left - 1); lsSet(wKey(), d);
    const body = { sea: G.sea, id: G.id, sec, items: G.items };
    WR.g = { done: true, sea: G.sea };
    if (!API) return;
    call('saveWords', body).then(r => {
      const a = r && r.award, c = $('#wrCoins');
      if (a && c) c.textContent = '+' + ((a.coins || 0) + (a.levelCoins || 0));
      if (r && typeof r.wordCoins === 'number') { ME.wordCoins = r.wordCoins; paint(); }
      else if (r && r.state) {                              // older Code.gs: the coins went into the sea's own row
        const x = (ME.seas || []).find(y => y.id === G.sea); if (x) x.coins = r.state.coins;
        if (OPTS.sea === G.sea && OPTS.onFresh) OPTS.onFresh({ state: r.state });
        paint();
      }
      if (a && typeof a.coinRoundsLeft === 'number') { d.coinRoundsLeft = a.coinRoundsLeft; lsSet(wKey(), d); }
      WR.asked = false; wLoad(true);
    }, () => { const c = $('#wrCoins'); if (c) c.textContent = 'not saved'; });
  }

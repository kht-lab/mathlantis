  /* ---------- Common mistakes: the wrong answers most students picked first, per island ---------- */
  function tpMist(D, k) {
    const sea = D.seas[k], all = (D.mist || []).filter(m => m[0] === k);
    const head = '<section class="tp-card tp-mist"><h2>Common mistakes<span class="tp-sub2">first wrong answers · most students first</span></h2>';
    if (!all.length) return head + '<p class="tp-foot">No wrong answers kept yet. They are kept from rounds played on the new version.</p></section>';
    const isl = [...new Set(all.map(m => m[1]))].sort((a, b) => a - b);
    return head + isl.map(j => '<div class="tp-mi"><h3><span class="tp-in">' + (j + 1) + '</span>' + esc(sea.islands[j] || '') + '</h3>' +
      all.filter(m => m[1] === j).map(m => '<div class="tp-mr"><div class="tp-mh"><b class="tp-mq">' + esc(m[2] || 'Question') + '</b>' +
        '<b class="tp-mn" data-tip="' + esc(tpN(m[6], 'student') + ', ' + tpN(m[5], 'time')) + '">' + tpN(m[6], 'student') + '</b></div><div class="tp-mp">' +
        '<span class="tp-pill bad">' + TP_ICON.bad + 'Picked ' + esc(m[3]) + '</span>' + (m[4] ? '<span class="tp-pill good">Right ' + esc(m[4]) + '</span>' : '') + '</div></div>').join('') + '</div>').join('') + '</section>';
  }

  /* ---------- Class Storm of one sea for this level (Dec 2026) ---------- */
  function tpStorm(D, k) {
    const x = (D.storm || []).find(s => s.k === k), sea = D.seas[k];
    const head = '<section class="tp-card tp-storm"><h2>The Kraken<span class="tp-sub2">the whole-level Boss · wakes when the class has sailed far</span></h2>';
    if (!x) return head + '<p class="tp-foot">Needs the new Code.gs.</p></section>';
    const bar = (a, b) => '<span class="tp-sbar"><i style="width:' + Math.min(100, Math.round(a / Math.max(1, b) * 100)) + '%"></i></span>';
    const status = x.open ? '<span class="tp-pill good">Open</span>' : '<span class="tp-pill">' + x.pct + '%</span>';
    const modes = [['auto', 'Auto'], ['on', 'Open now'], ['off', 'Closed']].map(([m, l]) => '<button class="tp-sm' + (x.mode === m ? ' on' : '') + '" data-mode="' + m + '" data-k="' + k + '">' + l + '</button>').join('');
    const rows = x.concepts.map(j => { const i = x.islands[j] || {}, sa = i.stormQ ? Math.round(i.stormF / i.stormQ * 100) : null;
      return '<tr><td><span class="tp-in">' + (j + 1) + '</span>' + esc(sea.islands[j] || '') + '</td><td>' + (i.acc == null ? '–' : i.acc + '%') + '</td><td>' + (sa == null ? '–' : '<b class="' + (i.acc != null && sa > i.acc ? 'up' : 'dn') + '">' + sa + '%</b>') + '</td><td>' + (i.uncleared || 0) + ' / ' + (i.players || 0) + '</td></tr>'; }).join('');
    if (x.halfDone === undefined) return head + '<p class="tp-foot">Needs the new Code.gs (Kraken: effort rule).</p></section>';
    return head + '<div class="tp-srow">' + status + '<div class="tp-sline" data-tip="60% of the students with good data have cleared half of the islands"><span>Cleared half the islands</span>' + bar(x.halfDone, x.goal) + '<b>' + Math.min(x.halfDone, x.goal) + ' / ' + x.goal + '</b></div>' +
      '<div class="tp-sline" data-tip="students who played without rushing or random tapping; at least ' + x.minActive + ' needed"><span>Good data</span>' + bar(x.active, x.minActive) + '<b>' + x.active + ' of ' + x.students + '</b></div></div>' +
      '<div class="tp-sctl"><span>Open:</span>' + modes + '</div>' +
      (x.junk ? '<p class="tp-foot">' + tpN(x.junk, 'rushed round') + ' not counted (too fast or random taps).</p>' : '') +
      '<table class="tp-stab"><thead><tr><th>Kraken asks (not fixed yet)</th><th data-tip="1st-try accuracy in the islands">Before</th><th data-tip="1st-try accuracy when fighting the Kraken">In Kraken</th><th data-tip="students whose last good try was under 80% / students who tried">Not fixed</th></tr></thead><tbody>' + rows + '</tbody></table>' +
      '<p class="tp-foot">' + tpN(x.tries, 'Kraken fight') + ' · ' + tpN(x.done, 'student') + ' fought it. Students need half of the islands cleared to fight.</p></section>';
  }
  function tpStormSet(k, o) {
    const D = TP.data[TP.lv], x = D && (D.storm || []).find(s => s.k === k); if (!x) return;
    Object.assign(x, o.mode ? { mode: o.mode } : {}, o.need ? { need: o.need } : {}); renderTeach();
    call('setStorm', x.sea, TP.lv, o).then(r => { Object.assign(x, r, { k }); renderTeach(); toast('Saved'); }, () => toast('Not saved. Check the internet.'));
  }
  /* ---------- Word Reef: the words this level gets wrong ---------- */
  function tpWords(D, k) {
    const all = (D.words || []).filter(w => w[0] === k);
    if (!all.length) return '';
    const MN = { match: 'Match', cloze: 'Fill gap', spell: 'Build', pick: 'Spelling' };
    return '<section class="tp-card tp-words"><h2>Word Scrolls<span class="tp-sub2">words most often wrong</span></h2><table class="tp-stab"><thead><tr><th>Word</th><th>Wrong</th><th>Where</th><th>Picked instead</th></tr></thead><tbody>' +
      all.slice(0, 12).map(w => '<tr><td><b>' + esc(w[1]) + '</b></td><td data-tip="' + esc(tpN(w[2], 'try') + ' · ' + tpN(w[4], 'student')) + '"><span class="tp-wb"><i style="width:' + Math.round(w[3] / w[2] * 100) + '%"></i></span>' + Math.round(w[3] / w[2] * 100) + '%</td><td>' +
        Object.keys(w[5]).map(m => esc(MN[m] || m) + ' ' + w[5][m]).join(' · ') + '</td><td>' + (w[6] || []).map(p => '<span class="tp-pill wbad">' + esc(p[0]) + ' ×' + p[1] + '</span>').join(' ') + '</td></tr>').join('') +
      '</tbody></table></section>';
  }

  /* ---------- Seas: which seas each level can play (always open to its own level, except new seas: x.fixed === false) ---------- */
  function tpSeasPage() {
    if (!TP.open) { if (!TP.openBusy) tpOpenLoad(); return '<div class="empty tp-empty">' + esc(TP.openErr || 'Loading…') + '</div>'; }
    const O = TP.open;
    return '<p class="tp-foot tp-seas-intro">Tap to open or close a sea for a level. New seas start closed. Students see it on Home and the map; Ranks stay inside each level.</p>' +
      O.levels.map(lv => '<section class="tp-card"><h2>' + esc(lv) + ' can play</h2><div class="tp-ops">' +
        O.seas.map(x => { const own = x.level === lv && x.fixed !== false, on = own || x.open.indexOf(lv) >= 0, bc = bookColor(x.title);
          return '<button class="tp-op' + (on ? ' on' : '') + (own ? ' own' : '') + '" data-sea="' + esc(x.id) + '" data-lv="' + esc(lv) + '"' + (own ? ' disabled' : '') + ' style="--bc:' + (bc ? bc.p : '#3E8EDE') + '">' +
            '<b>' + esc(tpChap(x.title)) + '</b><span>' + esc(x.name) + '</span><i>' + (own ? 'Own level' : on ? 'Open' : 'Closed') + '</i></button>'; }).join('') +
        '</div></section>').join('');
  }
  /* ---------- Glossary (Dec 2026): for each chapter, which levels play its words in Word Scrolls, and which words students must spell ---------- */
  function tpGlossPage() {
    if (!TP.open) { if (!TP.openBusy) tpOpenLoad(); return '<div class="empty tp-empty">' + esc(TP.openErr || 'Loading…') + '</div>'; }
    const O = TP.open, W = Array.isArray(O.words) ? O.words : null, lvs = O.levels || [];
    return '<p class="tp-foot tp-seas-intro">Open each chapter\'s words to the levels that should play them in Word Scrolls. Ticked words come in <b>Build the word</b> and <b>Spelling</b>; the others are only matched and filled in.</p>' +
      (W ? '' : '<div class="empty tp-empty">Opening chapters needs the new Code.gs.</div>') +
      Object.keys(WORD_SETS).map(id => {
        const set = WORD_SETS[id] || [], c = (W && W.find(x => x.id === id)) || null, title = (c && c.title) || (WORD_CH[id] || {}).title || id, bc = bookColor(title);
        if (!set.length) return '';
        const open = c ? c.open || [] : [];
        const lvH = W ? '<div class="tp-glo"><span class="tp-lab2">Open to</span>' + lvs.map(lv => { const on = open.indexOf(lv) >= 0;
          return '<button class="tp-wo' + (on ? ' on' : '') + '" data-ch="' + esc(id) + '" data-lv="' + esc(lv) + '" aria-pressed="' + on + '"><i>' + (on ? '✓' : '') + '</i>' + esc(lv) + '<small>' + (on ? 'Open' : 'Closed') + '</small></button>'; }).join('') + '</div>' : '';
        return '<section class="tp-card tp-gl tp-spell" style="--bc:' + (bc ? bc.p : '#3E8EDE') + '"><h2><b>' + esc(tpChap(title)) + '</b>' + esc(title.replace(/^.*·\s*/, '')) + '<span class="tp-sub2">' + set.length + ' words</span></h2>' + lvH + tpSpellInner(id, O) + '</section>';
      }).join('');
  }
  /* the spelling ticks of one chapter (Unticked words are only matched and filled in.) */
  function tpSpellInner(id, O) {
    const M = O.spell || {}, set = WORD_SETS[id] || [], L = Array.isArray(M[id]) ? M[id] : wSpellDef(id);
    const n = set.filter(o => L.indexOf(o.w) >= 0).length;
    return '<h3>Spelling words · ' + n + ' / ' + set.length + ' ticked</h3>' +
      '<div class="tp-spbtns"><button class="tp-spall" data-sea="' + esc(id) + '" data-all="1">Tick all</button><button class="tp-spall" data-sea="' + esc(id) + '" data-all="0">Untick all</button></div>' +
      '<div class="tp-spl">' + set.map(o => { const on = L.indexOf(o.w) >= 0;
        return '<button class="tp-spw' + (on ? ' on' : '') + '" data-sea="' + esc(id) + '" data-w="' + esc(o.w) + '"><i>' + (on ? '✓' : '') + '</i><b' + (o.w.length > 12 ? ' class="long"' : '') + '>' + esc(o.w) + '</b><span>' + esc(o.zh || '') + '</span></button>'; }).join('') + '</div>';
  }
  function tpWordOpenSet(id, lv, on) {
    const c = TP.open && Array.isArray(TP.open.words) && TP.open.words.find(x => x.id === id); if (!c) return;
    c.open = on ? (c.open || []).concat(lv) : (c.open || []).filter(l => l !== lv); renderTeach();        // show it at once
    call('setWordOpen', id, lv, on).then(r => { TP.open = r; WR.asked = false; toast((on ? 'Opened ' : 'Closed ') + tpChap(c.title) + ' words for ' + lv); if (screen === 'teach') renderTeach(); },
      () => { TP.open = null; toast('Not saved. Check the internet (and the new Code.gs).'); if (screen === 'teach') renderTeach(); });
  }
  function tpSpellSet(sea, list) {
    if (!TP.open) return;
    const m = TP.open.spell || (TP.open.spell = {}); m[sea] = list; renderTeach();        // show it at once
    call('setWordSpell', sea, list).then(r => { if (TP.open) TP.open.spell = r; toast('Spelling words saved'); if (screen === 'teach') renderTeach(); },
      () => toast('Not saved — needs the internet (and the new Code.gs).'));
  }
  function tpOpenLoad() {
    TP.openBusy = true; TP.openErr = '';
    call('getOpenSeas').then(r => { TP.open = r; TP.openBusy = false; if (screen === 'teach') renderTeach(); },
      () => { TP.openBusy = false; TP.openErr = 'Needs the internet (and the new Code.gs).'; if (screen === 'teach') renderTeach(); });
  }
  function tpOpenSet(sea, lv, on) {
    const x = TP.open && TP.open.seas.find(s => s.id === sea); if (!x) return;
    x.open = on ? x.open.concat(lv) : x.open.filter(l => l !== lv); renderTeach();        // show it at once
    call('setOpenSea', sea, lv, on).then(r => { TP.open = r; TP.data = {}; TP.levels = []; try { localStorage.removeItem(tpKey()); } catch (e) { }
      toast((on ? 'Opened ' : 'Closed ') + tpChap(x.title) + ' for ' + lv); if (screen === 'teach') renderTeach(); },
      () => { TP.open = null; toast('Not saved. Check the internet.'); if (screen === 'teach') renderTeach(); });
  }


   
  let meIdx = -1;
  let meView = 'isl';
  function renderMe() {
    if (window.finnOnce) finnOnce('me', 'happy', ['Look how far you sailed!', 'Great work so far!']);
    const pr = ME.profile || {}, t = totals(), L = seas(), LL = myLevel();
    if (meIdx < 0 || meIdx >= L.length) meIdx = Math.max(0, L.findIndex(x => x.id === OPTS.sea));
    const tile = (ic, v, label) => '<div class="tile">' + ic + '<div><b>' + v + '</b><span>' + label + '</span></div></div>';
    const aside = '<aside class="measide" style="display:flex;flex-direction:column;gap:14px;min-width:0">' +
      '<div class="card meplate"><div class="mx-mycard">' + plate({ name: pr.name || (API ? 'You' : 'Preview'), lv: LL.level, a: usingId('avatar'), f: usingId('frame'), c: usingId('color'), t: usingId('title') }, { noRank: true, val: STAR + t.stars }) + '</div>' +
        (pr.cls ? '<span class="mp-cls">' + esc(pr.cls) + (pr.no ? ' · ' + esc(String(pr.no)) : '') + '</span>' : '') + '</div>' +
      '<div class="card" style="display:flex;align-items:center;gap:12px;padding:12px 14px">' + lvRing(LL, 54) +
        '<div style="flex:1;min-width:0"><b style="display:block;font-size:19px">Level ' + LL.level + '</b>' +
        '<div class="xptrack" style="flex:none;margin:6px 0 4px"><div class="xpfill" style="width:' + (LL.need ? LL.into / LL.need * 100 : 0).toFixed(1) + '%"></div><em>' + LL.into + ' / ' + LL.need + ' XP</em></div>' +
        '<span style="font-weight:900;font-size:16px">' + (LL.need - LL.into) + ' XP to Level ' + (LL.level + 1) + '</span></div></div>' +
      '<p class="label">All seas</p><div class="tiles6">' + tile(STAR, t.stars + '<small>/' + t.max + '</small>', 'Stars') + tile(COIN, coinsLeft().toLocaleString('en'), 'Coins') +
        tile(ICON.tick, pctOf(t.first, t.q), '1st try') + tile(ICON.qs, t.q, 'Questions') + tile(ICON.fire, t.best, 'Best combo') + tile(ICON.clock, fmtTime(t.acc), 'Active time') + '</div></aside>';
    let sec = '<div class="empty">No seas yet.</div>';
    const TR = RELIC.all(), trN = TR.filter(q => q.got).length;
    const x = L[meIdx];
    if (x) {
      const pct = x.max ? Math.round(x.total / x.max * 100) : 0, ni = x.islands.findIndex((_, k) => x.unlocked[k] && !x.stars[k]);
      const rows = Math.ceil(x.islands.length / 2);
      sec = '<div class="card" style="display:flex;align-items:center;gap:12px;padding:10px 12px">' +
        '<button class="icon" data-d="-1" aria-label="Previous sea"' + (L.length < 2 ? ' style="display:none"' : meIdx > 0 ? '' : ' style="visibility:hidden"') + '>' + ARROW('l') + '</button>' +
        chapTag(x, 50) +
        '<div style="flex:1;min-width:0"><b class="cz" style="display:block;font-size:22px;line-height:1.1">' + esc(x.name) + '</b>' +
        '<div style="display:flex;align-items:center;gap:10px;margin-top:6px"><div class="bar" style="flex:1"><i style="width:' + pct + '%"></i></div><b style="font-size:16px;white-space:nowrap">★ ' + x.total + ' / ' + x.max + '</b></div></div>' +
        '<button class="icon" data-d="1" aria-label="Next sea"' + (L.length < 2 ? ' style="display:none"' : meIdx < L.length - 1 ? '' : ' style="visibility:hidden"') + '>' + ARROW('r') + '</button></div>' +
        '<div class="igrid" style="grid-template-rows:repeat(' + rows + ',auto)">' + x.islands.map((nm, i) => {
          if (!x.unlocked[i]) return '<div class="irow lock"><span class="mi">' + isle(i, nm === 'Boss' ? 'T' : i + 1, 'g', nm === 'Boss' ? 60 : 48) + '</span><span class="nm">' + esc(nm) + '</span><span class="lk">' + ICON.lock + '</span></div>';
          const right = i === ni ? '<span class="chip" style="background:#F4B63F;min-height:30px;font-size:14px">Next</span>' : '<span class="stz">' + [0, 1, 2].map(k => smallStar(k < x.stars[i])).join('') + '</span>';
          return '<div class="irow' + (i === ni ? ' next' : '') + '"><span class="mi">' + isle(i, nm === 'Boss' ? 'T' : i + 1, x.stars[i] ? 'd' : 'n', nm === 'Boss' ? 60 : 48) + '</span><span class="nm">' + esc(nm) + '</span>' + right + '</div>';
        }).join('') + '</div>';
    }
    if (meView === 'tre') {
      const cols = document.documentElement.classList.contains('mx-phone') ? 3 : 4, rowsN = Math.max(cols === 3 ? 3 : 2, Math.ceil(TR.length / cols)); let sh = '';
      for (let q = 0; q < rowsN; q++) { sh += '<div class="shelf">'; for (let c = 0; c < cols; c++) { const k = q * cols + c, o = TR[k];
        sh += o ? '<button class="slot tre' + (o.got ? '' : ' no') + '" data-k="' + k + '" aria-label="' + (o.got ? esc(o.name) : 'Not yet') + '"><span class="sw">' + o.pic + (o.got ? '' : '<em>?</em>') + '</span><span class="ist" style="--bc:' + ((bookColor(o.sea.title) || {}).p || '#3E8EDE') + '">' + esc(o.name) + '</span></button>' : '<span class="slot none"></span>'; } sh += '</div>'; }
      sec = '<section class="cab trecab"><div class="tre-h"><b>' + trN + ' / ' + TR.length + '</b><span>' + (trN === TR.length && trN ? 'You have them all!' : 'Beat a Temple Guardian to get one.') + '</span></div><div class="shelves">' + sh + '</div></section>';
    }
    const meSeg = '<div class="seg me-seg" role="tablist"><button role="tab" data-v="isl"' + (meView === 'isl' ? ' class="on"' : '') + '>Islands</button><button role="tab" data-v="tre"' + (meView === 'tre' ? ' class="on"' : '') + '>Trophies</button></div>', pg0 = $('#mxMe .page'), top0 = pg0 ? pg0.scrollTop : 0;      // the switch sits right above what it changes; the page stays where it is
    $('#mxMe').innerHTML = '<main class="page mev-' + meView + '" style="grid-template-columns:340px minmax(0,1fr);align-content:center">' + aside +
      '<section style="display:flex;flex-direction:column;gap:14px;min-width:0;min-height:0;overflow-y:auto">' + meSeg + sec + '</section></main>';
    if (top0) $('#mxMe .page').scrollTop = top0;
    $$('#mxMe .me-seg button').forEach(b => b.addEventListener('click', () => { meView = b.dataset.v; renderMe(); }));
    $$('#mxMe .slot.tre').forEach(b => b.addEventListener('click', () => { const o = TR[+b.dataset.k]; pop({ title: o.name, body: '<div class="tre-pop' + (o.got ? '' : ' no') + '">' + o.pic + '</div><p>' + (o.got ? 'You beat this Temple Guardian!' : 'Beat this Temple Guardian to get it.') + '</p>', acts: [{ t: 'OK', id: 'ok' }] }); }));
    $$('#mxMe [data-d]').forEach(b => b.addEventListener('click', () => { meIdx += +b.dataset.d; renderMe(); }));
    MO.me();
  }


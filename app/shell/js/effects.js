  /* ===================== 2.0 motion kit: Web Animations + springs, no library =====================
     Transform and opacity only, so the iPad runs it on the graphics chip. Settings → Animations off
     (html.calm) or "reduce motion" on the iPad: only fades are kept. */
  const EZ = { out: 'cubic-bezier(.23,1,.32,1)', io: 'cubic-bezier(.77,0,.175,1)', back: 'cubic-bezier(.34,1.56,.64,1)', in: 'cubic-bezier(.55,0,1,.45)', soft: 'cubic-bezier(.4,0,.2,1)' };
  const fxCalm = () => document.documentElement.classList.contains('calm') || !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  function fxNoop() { const o = { finished: Promise.resolve(), cancel() { }, play() { }, pause() { }, id: '', playState: 'finished' }; Object.defineProperty(o, 'onfinish', { set(f) { if (f) setTimeout(f, 0); } }); return o; }
  function fxA(el, kf, o) {
    o = o || {};
    if (!el || !el.animate) return fxNoop();
    if (fxCalm()) {
      kf = kf.map(k => { const c = {}; if ('opacity' in k) c.opacity = k.opacity; if ('offset' in k) c.offset = k.offset; return c; });
      if (!kf.some(k => 'opacity' in k)) return fxNoop();
    }
    try { return el.animate(kf, { duration: o.d == null ? 320 : o.d, delay: o.dl || 0, easing: o.e || EZ.out, fill: o.f || 'none', iterations: o.it || 1, direction: o.dir || 'normal' }); } catch (e) { return fxNoop(); }
  }
  function fxSpring(o) {           // a real spring, for things that follow a finger
    let x = o.from, v = o.v || 0, last = performance.now(), id = 0;
    const k = o.k || 260, c = o.c || 26;
    if (fxCalm()) { o.set(o.to); if (o.done) o.done(); return () => 0; }
    const step = t => {
      const dt = Math.min(0.032, (t - last) / 1000); last = t;
      v += (-k * (x - o.to) - c * v) * dt; x += v * dt; o.set(x);
      if (Math.abs(v) < 0.002 && Math.abs(x - o.to) < 0.0015) { o.set(o.to); if (o.done) o.done(); return; }
      id = requestAnimationFrame(step);
    };
    id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
  }
  function fxTween(d, f, e) {
    e = e || (t => 1 - Math.pow(1 - t, 4));
    return new Promise(res => { if (fxCalm()) { f(1); res(); return; } const t0 = performance.now(); const s = t => { const k = Math.min(1, (t - t0) / d); f(e(k)); if (k < 1) requestAnimationFrame(s); else res(); }; requestAnimationFrame(s); });
  }
  function fxLayer() {
    let l = document.getElementById('mxFx');
    if (!l) { l = document.createElement('div'); l.id = 'mxFx'; l.setAttribute('aria-hidden', 'true'); l.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:90;overflow:hidden'; document.body.appendChild(l); }
    return l;
  }
  function fxAt(el) {             // centre of an element, in page px (the page is zoomed, so divide by the zoom)
    const b = document.body.getBoundingClientRect(), z = (b.width / document.body.offsetWidth) || 1, r = el.getBoundingClientRect();
    return { x: (r.left - b.left + r.width / 2) / z, y: (r.top - b.top + r.height / 2) / z, w: r.width / z, h: r.height / z };
  }
  function fxPart(html, x, y) { const p = document.createElement('span'); p.style.cssText = 'position:absolute;left:0;top:0;will-change:transform,opacity;transform:translate(' + x + 'px,' + y + 'px)'; p.innerHTML = html; fxLayer().appendChild(p); return p; }
  const rnd = (a, b) => a + Math.random() * (b - a);
  function fxBurst(x, y, o) {     // little sparks, at most ~16
    o = o || {};
    if (fxCalm()) return;
    const n = Math.min(16, o.n || 12), cols = o.cols || ['#FFD66B', '#F4B63F', '#FFF8E7'], kind = o.kind || 'star';
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + rnd(-.3, .3), dist = rnd(o.r1 || 36, o.r2 || 84), s = rnd(o.s1 || 8, o.s2 || 16), col = cols[i % cols.length];
      const html = kind === 'star' ? '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" style="display:block"><path d="M12 0l3 9 9 3-9 3-3 9-3-9-9-3 9-3z" fill="' + col + '"/></svg>'
        : '<i style="display:block;width:' + s + 'px;height:' + (kind === 'conf' ? s * .45 : s) + 'px;border-radius:' + (kind === 'dot' ? '50%' : '2px') + ';background:' + col + '"></i>';
      const x0 = x - s / 2, y0 = y - s / 2, p = fxPart(html, x0, y0);
      const tx = x0 + Math.cos(a) * dist, ty = y0 + Math.sin(a) * dist + (o.g || 0);
      fxA(p, [{ transform: 'translate(' + x0 + 'px,' + y0 + 'px) scale(.3)', opacity: 1 },
        { transform: 'translate(' + tx + 'px,' + ty + 'px) scale(1) rotate(' + rnd(-120, 120) + 'deg)', opacity: 1, offset: .6 },
        { transform: 'translate(' + tx + 'px,' + (ty + (o.fall || 10)) + 'px) scale(.6) rotate(' + rnd(-200, 200) + 'deg)', opacity: 0 }], { d: o.d || 720, f: 'forwards' }).onfinish = () => p.remove();
    }
  }
  function fxRing(x, y, o) {
    o = o || {};
    if (fxCalm()) return;
    const s = o.size || 80, p = fxPart('<i style="display:block;width:' + s + 'px;height:' + s + 'px;border-radius:50%;border:' + (o.w || 4) + 'px solid ' + (o.col || '#FFF8E7') + '"></i>', x - s / 2, y - s / 2);
    fxA(p, [{ transform: 'translate(' + (x - s / 2) + 'px,' + (y - s / 2) + 'px) scale(.3)', opacity: .9 }, { transform: 'translate(' + (x - s / 2) + 'px,' + (y - s / 2) + 'px) scale(' + (o.to || 2.2) + ')', opacity: 0 }], { d: o.d || 650, dl: o.dl || 0, f: 'forwards' }).onfinish = () => p.remove();
  }
  function fxFly(html, a, b, o) {  // a curved flight, e.g. a coin to the coin counter
    o = o || {};
    return new Promise(res => {
      if (fxCalm()) { res(); return; }
      const s = o.s || 30, p = fxPart('<span style="display:block;width:' + s + 'px;height:' + s + 'px">' + html + '</span>', a.x - s / 2, a.y - s / 2);
      const cx = (a.x + b.x) / 2 + (o.bend || 0), cy = Math.min(a.y, b.y) + (o.lift == null ? -90 : o.lift), kf = [];
      for (let i = 0; i <= 16; i++) {
        const t = i / 16, x = (1 - t) * (1 - t) * a.x + 2 * (1 - t) * t * cx + t * t * b.x, y = (1 - t) * (1 - t) * a.y + 2 * (1 - t) * t * cy + t * t * b.y;
        kf.push({ transform: 'translate(' + (x - s / 2) + 'px,' + (y - s / 2) + 'px) scale(' + (1 + Math.sin(t * Math.PI) * .25 - t * .35) + ') rotate(' + t * 200 + 'deg)', opacity: t > .95 ? 0 : 1 });
      }
      const an = fxA(p, kf, { d: o.d || 620, dl: o.dl || 0, e: EZ.io, f: 'forwards' });
      an.onfinish = () => { p.remove(); res(); };
    });
  }
  function fxCount(el, a, b, d, fmt) { fmt = fmt || (n => n.toLocaleString('en')); return fxTween(d || 700, k => { el.textContent = fmt(Math.round(a + (b - a) * k)); }); }
  /* coins roll like a meter: each digit is a strip that slides */
  function fxRoll(el, a, b) {
    const sa = a.toLocaleString('en'), sb = b.toLocaleString('en');
    if (fxCalm() || sa.length !== sb.length || a === b) { el.textContent = sb; return; }
    const H = el.getBoundingClientRect().height / ((document.body.getBoundingClientRect().width / document.body.offsetWidth) || 1) || 24;
    el.innerHTML = sa.split('').map((ch, i) => /\d/.test(ch) ? '<span style="display:inline-block;height:' + H + 'px;overflow:hidden;vertical-align:top"><span class="rs" data-i="' + i + '" style="display:block">' +
      Array.from({ length: 10 }, (_, k) => '<span style="display:block;height:' + H + 'px;line-height:' + H + 'px">' + k + '</span>').join('') + '</span></span>' : ch).join('');
    let last = null;
    $$('.rs', el).forEach(s => {
      const i = +s.dataset.i, f = +sa[i], t = +sb[i];
      s.style.transform = 'translateY(' + (-f * H) + 'px)';
      if (f !== t) last = fxA(s, [{ transform: 'translateY(' + (-f * H) + 'px)' }, { transform: 'translateY(' + (-t * H) + 'px)' }], { d: 600 + (sa.length - i) * 90, f: 'forwards' });
    });
    (last || fxNoop()).onfinish = () => { el.textContent = sb; };
  }
  /* drawn effects: a strip of frames (pics fx-*, open-source art in our flat style, see app/fx/LICENSES.txt).
     x, y = the middle, h = height; into = the box it is drawn in (default: the layer above the page). */
  const FXS = { jet: [6, 3], splash: [7, 1], swirl: [7, 1], gold: [7, 1], bolt: [8, .55], spark: [6, 1] };
  function fxSprite(name, x, y, o) {
    o = o || {};
    const src = (window.MX_PICS || {})['fx-' + name], q = FXS[name];
    if (!src || !q || fxCalm()) return null;
    const n = q[0], h = o.h || 200, w = h * q[1], d = document.createElement('i'); let i = 0;
    d.setAttribute('aria-hidden', 'true');
    d.style.cssText = 'position:absolute;pointer-events:none;background:url(' + src + ') 0 0/' + n * 100 + '% 100% no-repeat;width:' + w + 'px;height:' + h + 'px;left:' + (x - w / 2) + 'px;top:' + (y - h / 2) + 'px;z-index:' + (o.z == null ? 1 : o.z);
    const box = o.into || fxLayer(); if (o.first) box.prepend(d); else box.appendChild(d);
    const t = setInterval(() => { if (!d.isConnected) { clearInterval(t); return; } if (++i >= n) { if (!o.loop) { clearInterval(t); d.remove(); return; } i = 0; } d.style.backgroundPosition = i / (n - 1) * 100 + '% 0'; }, 1000 / (o.fps || 16));
    d.end = () => { clearInterval(t); d.remove(); };
    return d;
  }
  const fxLoad = {};
  function fxPreload(names) { names.forEach(n => { const src = (window.MX_PICS || {})[n]; if (src && !fxLoad[n]) { fxLoad[n] = new Image(); fxLoad[n].src = src; } }); }
  /* bubbles rise (we are under the sea: no paper confetti) */
  function fxBubbles(n) {
    if (fxCalm()) return;
    const L = fxLayer(), W = L.offsetWidth, H = L.offsetHeight;
    for (let i = 0; i < (n || 22); i++) {
      const s = rnd(12, 40), x = rnd(.03, .97) * W, b = document.createElement('i');
      b.style.cssText = 'position:absolute;left:' + x + 'px;top:0;width:' + s + 'px;height:' + s + 'px;border-radius:50%;box-sizing:border-box;border:' + (s > 26 ? 3 : 2.5) + 'px solid #0A1726;background:radial-gradient(circle at 34% 30%,#fff 0 17%,transparent 18%),#8FD6EC;opacity:0;will-change:transform';
      L.appendChild(b);
      const y0 = H + 40, y1 = H * rnd(.05, .5), dx = rnd(-40, 40);
      fxA(b, [{ transform: 'translate(0,' + y0 + 'px) scale(.6)', opacity: 1 }, { transform: 'translate(' + dx + 'px,' + (y0 + y1) / 2 + 'px) scale(1)', opacity: 1, offset: .5 }, { transform: 'translate(' + -dx * .5 + 'px,' + y1 + 'px) scale(1.05)', opacity: 1, offset: .95 }, { transform: 'translate(' + -dx * .5 + 'px,' + y1 + 'px) scale(1.5)', opacity: 0 }], { d: rnd(1500, 2700), dl: rnd(0, 700), e: 'cubic-bezier(.3,.2,.5,1)', f: 'both' }).onfinish = () => b.remove();
    }
  }
  /* another page of the app: the round window closes, the new page opens it again (app.js) */
  const goPage = u => { if (window.MX_IRIS) MX_IRIS.go(u); else location.href = u; };
  const fx = { sprite: fxSprite, preload: fxPreload, bubbles: fxBubbles, go: goPage, A: fxA, EZ, calm: fxCalm, spring: fxSpring, tween: fxTween, at: fxAt, burst: fxBurst, ring: fxRing, fly: fxFly, count: fxCount, roll: fxRoll };

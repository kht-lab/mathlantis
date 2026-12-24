
/* zoom the Home Word Scrolls + Daily Review block to the space it has (same look on every iPad / phone) */
(function () {
  const fit = () => document.querySelectorAll('.mxu .dw').forEach(d => {
    const base = document.documentElement.classList.contains('mx-phone') ? 340 : 612, sib = d.nextElementSibling, hm = d.closest('.home'), w = hm && document.documentElement.classList.contains('mx-land') ? (hm.clientWidth - 48 - 362) / 2 + 346 : sib && sib.clientWidth ? sib.clientWidth : (d.parentElement ? d.parentElement.clientWidth : base);
    if (!w) return;
    const z = Math.max(.5, Math.min(1.35, w / base));
    if (Math.abs((parseFloat(d.style.zoom) || 1) - z) > .005) d.style.zoom = z;
  });
  try { new ResizeObserver(fit).observe(document.documentElement); } catch (e) { addEventListener('resize', fit); }
  try { new MutationObserver(() => { if (document.querySelector('.mxu .dw')) requestAnimationFrame(fit); }).observe(document.body, { childList: true, subtree: true }); } catch (e) { setInterval(fit, 1000); }
  addEventListener('orientationchange', () => setTimeout(fit, 300));
})();

/* fitText: buttons, pills and titles stay on ONE line; if the words do not fit, the font gets smaller (down to 55%) */
(function () {
  const SEL = '.mxu .btn:not(.play),.mxu .ist,.mxu .mx-ttl:not(.t-legend),.mxu .drw,.mxu .wc-f > span,.mxu .lb,.mxu .inm,.mxu h2.cz,.mxu .hi-tag,.mxu .wr-pill,.mxu .tp-sn,.mxu .np-lv,.mxu .mx-tab,.mxu .seg button,.mxu .wr-gseal,.mxu .dq';
  let busy = 0;
  const run = () => {
    busy = 0;
    document.querySelectorAll(SEL).forEach(el => {
      if (!el.offsetParent || !el.clientWidth) return;
      if (el.dataset.fz) { el.style.fontSize = ''; delete el.dataset.fz; }
      const over = el.scrollWidth - el.clientWidth;
      if (over <= 1) return;
      const fs = parseFloat(getComputedStyle(el).fontSize) || 16;
      let k = Math.max(.55, (el.clientWidth - 2) / el.scrollWidth);
      el.style.fontSize = (fs * k).toFixed(1) + 'px'; el.dataset.fz = 1;
      if (el.scrollWidth - el.clientWidth > 1 && k > .55) el.style.fontSize = (fs * Math.max(.55, k * .9)).toFixed(1) + 'px';
    });
  };
  const soon = () => { if (!busy) { busy = 1; requestAnimationFrame(() => requestAnimationFrame(run)); } };
  try { new MutationObserver(soon).observe(document.body, { childList: true, subtree: true }); } catch (e) { setInterval(run, 1200); }
  addEventListener('resize', soon); addEventListener('orientationchange', () => setTimeout(run, 300));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(soon);
  window.fitText = run;
})();

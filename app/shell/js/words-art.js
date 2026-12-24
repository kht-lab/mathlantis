  /* ===================== WORD SCROLLS (Dec 2026): maths words — match, fill the gap, build the word, pick the spelling; my glossary ===================== */
  const WI = (inner, vb) => '<svg class="wpic" viewBox="' + (vb || '0 0 120 90') + '" aria-hidden="true">' + inner + '</svg>';
  const W_AX = '<path d="M8 74H114M28 86V6" stroke="#0A1726" stroke-width="2.5" fill="none"/><path d="M114 74l-6-3.5v7zM28 6l-3.5 6h7z" fill="#0A1726"/>';
  const W_L = (x1, y1, x2, y2, c, w) => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" stroke="' + (c || '#2C6FB7') + '" stroke-width="' + (w || 4) + '" stroke-linecap="round" fill="none"/>';
  const W_D = (x, y, c) => '<circle cx="' + x + '" cy="' + y + '" r="5.5" fill="' + (c || '#F4B63F') + '" stroke="#0A1726" stroke-width="2.2"/>';
  const W_T = (x, y, t, s, c) => '<text x="' + x + '" y="' + y + '" font-family="Noto Serif,serif" font-style="italic" font-weight="700" font-size="' + (s || 14) + '" fill="' + (c || '#0A1726') + '" text-anchor="middle">' + t + '</text>';
  const W_F = (t, s) => WI('<rect x="4" y="18" width="112" height="54" rx="10" fill="#fff" stroke="#0A1726" stroke-width="2.5"/>' + W_T(60, 52, t, s || 17));
  const W_PK = t => '<tspan fill="#D2456A">' + t + '</tspan>';      // pink part inside a W_T / W_F text
  /* four bars with numbers under them (ascending / descending order) */
  const W_BARS = (h, n) => WI('<path d="M8 74H112" stroke="#0A1726" stroke-width="2.5"/>' + h.map((v, i) => '<rect x="' + (16 + i * 24) + '" y="' + (74 - v) + '" width="18" height="' + v + '" rx="2" fill="#7FB6E8" stroke="#0A1726" stroke-width="2"/>' + W_T(25 + i * 24, 88, n[i], 12)).join('') +
    '<path d="M20 12L96 12" stroke="#E0567A" stroke-width="3"/><path d="M104 12l-9-5v10z" fill="#E0567A"/>');
  /* number line 10.5 … 20.5 with 15.5 in the middle: e = colour of the ends, m = colour of the middle */
  const W_NL = (e, m) => WI(W_L(14, 50, 106, 50, '#0A1726', 3) + '<path d="M14 40V60M106 40V60" stroke="' + e + '" stroke-width="4"/>' + W_D(60, 50, m === '#0A1726' ? '#fff' : m) +
    W_T(14, 76, '10.5', 13, e === '#0A1726' ? '#0A1726' : '#B23A52') + W_T(106, 76, '20.5', 13, e === '#0A1726' ? '#0A1726' : '#B23A52') + (m === '#0A1726' ? '' : W_T(60, 32, '15.5', 13, '#B23A52')));
  /* two lines in a white box */
  const W_BOX2 = (a, b, sa, sb) => WI('<rect x="4" y="12" width="112" height="66" rx="10" fill="#fff" stroke="#0A1726" stroke-width="2.5"/>' + W_T(60, 40, a, sa || 14) + W_T(60, 64, b, sb || 14, '#B23A52'));
  /* a row of numbers; the ones in pk are pink (and boxed); arrow = a pink arrow under the first pink one */
  const W_ROW = (a, pk, arrow) => { const x = i => 14 + i * (92 / (a.length - 1));
    return WI('<rect x="4" y="18" width="112" height="54" rx="10" fill="#fff" stroke="#0A1726" stroke-width="2.5"/>' + pk.map(i => '<rect x="' + (x(i) - 10) + '" y="30" width="20" height="28" rx="5" fill="#FBD9E2" stroke="#D2456A" stroke-width="2"/>').join('') +
      a.map((t, i) => W_T(x(i), 51, t, 16, pk.indexOf(i) >= 0 ? '#B23A52' : '#0A1726')).join('') + (arrow ? '<path d="M' + x(pk[0]) + ' 86V76" stroke="#E0567A" stroke-width="3"/><path d="M' + x(pk[0]) + ' 70l-5 8h10z" fill="#E0567A"/>' : '')); };
  /* a bar cut into 4 equal parts; k = which Q is pink (-1 = all) */
  const W_QB = k => WI('<rect x="10" y="36" width="100" height="20" rx="4" fill="#fff" stroke="#0A1726" stroke-width="2.5"/>' +
    [0, 1, 2].map(i => { const x = 35 + i * 25, on = k < 0 || k === i, c = on ? '#E0567A' : '#0A1726';
      return '<path d="M' + x + ' 30V62" stroke="' + c + '" stroke-width="' + (on ? 3.5 : 2) + '"/>' + W_T(x, 24, 'Q' + '₁₂₃'[i], 13, on ? '#B23A52' : '#0A1726'); }).join('') +
    [0, 1, 2, 3].map(i => W_T(22.5 + i * 25, 76, '25%', 10, '#4A5A70')).join(''));
  /* a fraction: top / bottom (= answer): mean, weighted mean */
  const W_FRAC = (top, bot, ans, ts) => WI('<rect x="4" y="10" width="112" height="72" rx="10" fill="#fff" stroke="#0A1726" stroke-width="2.5"/>' +
    W_T(60, 30, top, ts || 12) + '<path d="M14 36H106" stroke="#0A1726" stroke-width="2"/>' + W_T(60, 52, bot, ts || 12) + W_T(60, 73, ans, 13, '#B23A52'));
  /* real ⊃ rational ⊃ integer as boxes inside boxes; k = the box meant (0 real, 1 rational, 2 integer): shaded, thick border */
  const W_ROOTS = k => { const B = [[4, 8, 112, 76], [30, 20, 82, 58], [58, 32, 50, 36]];
    return WI(B.map((b, i) => '<rect x="' + b[0] + '" y="' + b[1] + '" width="' + b[2] + '" height="' + b[3] + '" rx="8" fill="' + (i === k ? '#FBD9E2' : '#fff') + '" stroke="' + (i === k ? '#D2456A' : '#0A1726') + '" stroke-width="' + (i === k ? 4 : 2) + '"' + (i === k ? '' : ' stroke-dasharray="' + (i > k ? '0' : '0') + '"') + '/>').join('') +
      W_T(17, 50, '√2', 13) + W_T(43, 54, '2', 11) + '<path d="M38 57H48" stroke="#0A1726" stroke-width="1.6"/>' + W_T(43, 68, '3', 11) + W_T(83, 55, '−5', 15)); };
  /* a bar in 4 equal parts; k: -1 = all three cuts (quartile), 0 = lowest quarter (lower quartile), 2 = highest quarter (upper quartile) */
  const W_QB2 = k => { const sh = k === 0 ? 10 : k === 2 ? 85 : -1;
    return WI('<rect x="10" y="30" width="100" height="22" rx="4" fill="#fff" stroke="#0A1726" stroke-width="2.5"/>' +
      (sh >= 0 ? '<rect x="' + sh + '" y="30" width="25" height="22" fill="#FBD9E2" stroke="#0A1726" stroke-width="2.5"/>' : '') +
      [0, 1, 2].map(i => { const x = 35 + i * 25, on = k < 0 || k === i; return '<path d="M' + x + ' 24V58" stroke="' + (on ? '#D2456A' : '#0A1726') + '" stroke-width="' + (on ? 4 : 2) + '"/>'; }).join('') +
      (k < 0 ? [0, 1, 2].map(i => W_T(35 + i * 25, 18, 'Q' + '₁₂₃'[i], 12, '#B23A52')).join('') : W_T(k === 0 ? 22.5 : 97.5, 20, '25%', 11, '#B23A52')) +
      '<path d="M16 72H100" stroke="#4A5A70" stroke-width="2"/><path d="M106 72l-8-4.5v9z" fill="#4A5A70"/>' + W_T(22, 86, 'small', 10, '#4A5A70') + W_T(96, 86, 'big', 10, '#4A5A70')); };
  /* f(x) = g(x) × Q(x) + R(x): the part meant is pink AND boxed (not colour alone) */
  const W_DIV2 = k => { const T = [['f(x)', 25, 40], ['g(x)', 60, 40], ['Q(x)', 95, 40], ['R(x)', 70, 66]];
    return WI('<rect x="4" y="12" width="112" height="66" rx="10" fill="#fff" stroke="#0A1726" stroke-width="2.5"/>' +
      '<rect x="' + (T[k][1] - 15) + '" y="' + (T[k][2] - 16) + '" width="30" height="22" rx="5" fill="#FBD9E2" stroke="#D2456A" stroke-width="2.5"/>' +
      T.map((t, i) => W_T(t[1], t[2], t[0], 12, i === k ? '#B23A52' : '#0A1726')).join('') + W_T(42.5, 40, '=', 12) + W_T(77.5, 40, '×', 12) + W_T(50, 66, '+', 12)); };
  /* A, B → 2, 5 in the same order */
  const W_RESP = WI(W_T(34, 30, 'A', 18) + W_T(86, 30, 'B', 18) + W_T(34, 80, '2', 18) + W_T(86, 80, '5', 18) +
    '<path d="M34 38V58M86 38V58" stroke="#E0567A" stroke-width="3"/><path d="M34 64l-5-8h10zM86 64l-5-8h10z" fill="#E0567A"/>');
  /* f(x) = g(x) × Q(x) + R(x) with one part in pink */
  const W_DIV = k => { const p = ['f(x)', 'g(x)', 'Q(x)', 'R(x)'].map((t, i) => i === k ? W_PK(t) : t);
    return WI('<rect x="4" y="12" width="112" height="66" rx="10" fill="#fff" stroke="#0A1726" stroke-width="2.5"/>' + W_T(60, 40, p[0] + ' = ' + p[1] + ' × ' + p[2], 13) + W_T(60, 64, '+ ' + p[3], 15)); };

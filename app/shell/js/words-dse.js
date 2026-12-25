  /* The key words of the DSE past papers (the 英文關鍵字 list of Paper 3), in 12 lists by topic. Same rules as words-list.js: never rename a word.
     One line = [word, 1 if it is a spelling word, Chinese, picture, exam sentence with ___ for the word, (family: words with nearly the same picture)] */
  {
    const O = '#0A1726', PK = '#E0567A', BL = '#7FB6E8', fit = t => Math.max(9, Math.min(17, Math.floor(196 / String(t).replace(/<[^>]+>/g, '').length)));
    const F1 = t => W_F(t, fit(t)), F2 = (a, b) => W_BOX2(a, b, Math.min(15, fit(a)), Math.min(15, fit(b)));
    const T = (x, y, t, s, c) => W_T(x, y, t, s || 13, c), L = (a, b, c, d, k, w) => W_L(a, b, c, d, k || O, w || 3), D = (x, y, c) => W_D(x, y, c || PK);
    const PY = (p, f, s, w) => '<path d="M' + p.replace(/ /g, 'L') + 'Z" fill="' + (f || 'none') + '" stroke="' + (s || O) + '" stroke-width="' + (w || 3) + '" stroke-linejoin="round"/>';
    const PA = (d, s, w, f, x) => '<path d="' + d + '" fill="' + (f || 'none') + '" stroke="' + (s || O) + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"' + (x || '') + '/>';
    const C = (x, y, r, f, s, w) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (f || 'none') + '" stroke="' + (s || O) + '" stroke-width="' + (w || 3) + '"/>';
    const E = (x, y, rx, ry, f, s) => '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + (f || 'none') + '" stroke="' + (s || O) + '" stroke-width="3"/>';
    const DA = ' stroke-dasharray="5 5"', AR = (d, c) => PA(d, c || PK, 3.5);
    const SQ = (x, y, s) => PA('M' + x + ' ' + (y - s) + 'h' + s + 'v' + s, PK, 2.4);
    const NG = (n, r, f) => PY(Array.from({ length: n }, (_, i) => { const a = -Math.PI / 2 + (i + (n % 2 ? 0 : .5)) * 2 * Math.PI / n; return (60 + r * Math.cos(a)).toFixed(1) + ',' + (46 + r * Math.sin(a)).toFixed(1); }).join(' '), f);
    const CONE = 'M60 10L28 72A32 9 0 0 0 92 72Z', CYL = 'M32 20V70A28 9 0 0 0 88 70V20';
    const cone = (f, x) => WI(PA(CONE, O, 3, f || '#fff') + PA('M28 72A32 9 0 0 1 92 72', O, 2, '', DA) + (x || ''));
    const cyl = (f, x) => WI(PA(CYL, O, 3, f || '#fff') + E(60, 20, 28, 9, '#fff') + (x || ''));
    const TRI = '60,12 18,76 102,76', par = (c, x) => WI(PA('M24 ' + (c > 0 ? 14 : 76) + 'Q60 ' + (c > 0 ? 138 : -48) + ' 96 ' + (c > 0 ? 14 : 76), '#2C6FB7', 4) + (x || ''));
    const NLN = (o, dir, t) => WI(L(8, 56, 112, 56) + PA(dir > 0 ? 'M60 56V34H104m-8 -6l8 6l-8 6' : 'M60 56V34H16m8 -6l-8 6l8 6', PK, 4) + W_D(60, 56, o ? '#fff' : PK) + T(60, 80, t, 15));
    const BOX = k => WI(L(10, 46, 34, 46) + L(84, 46, 110, 46) + PA('M34 30H84V62H34Z', O, 3, k === 'iqr' ? '#FBD9E2' : '#fff') + L(56, 30, 56, 62) + L(10, 36, 10, 56) + L(110, 36, 110, 56) +
      (k === 'iqr' ? PA('M34 72H84M34 68v8M84 68v8', PK) : k === 'range' ? PA('M10 72H110M10 68v8M110 68v8', PK) : k === 'lq' ? L(34, 26, 34, 66, PK, 5) : k === 'uq' ? L(84, 26, 84, 66, PK, 5) : k === 'med' ? L(56, 26, 56, 66, PK, 5) : ''));
    const DOTS = (a, c) => a.map(([x, y]) => W_D(x, y, c || '#F4B63F')).join('');
    const PPL = (n, hot) => Array.from({ length: n }, (_, i) => { const x = 60 + (i - (n - 1) / 2) * 22, c = hot && hot.includes(i) ? '#F4A3B8' : '#fff'; return PA('M' + (x - 8) + ' 72V56a8 8 0 0 1 16 0V72Z', O, 2.6, c) + C(x, 38, 7, c, O, 2.6); }).join('');
    const BAG = '<path d="M38 26H82L94 78H26Z" fill="#fff" stroke="#0A1726" stroke-width="3" stroke-linejoin="round"/>';

    const SETS = {
      'DSE-MONEY': ['Money and Percentages', [
        ['per annum', 0, '每年（p.a.）', F2('8% p.a.', '8% every year'), 'The interest rate is 8% ___, so it is 8% for one year.'],
        ['amount', 1, '本利和（本金 + 利息）', F2('$1000 + $80', '= $1080'), 'Principal + interest = ___.'],
        ['compounded yearly', 0, '每年計算複利一次', F2('1 time a year', '% ÷ 1'), 'The interest is ___: 1 time every year.', 'cp'],
        ['compounded half-yearly', 0, '每半年計算複利一次', F2('2 times a year', '% ÷ 2'), 'The interest is ___: 2 times every year.', 'cp'],
        ['compounded quarterly', 0, '每季計算複利一次', F2('4 times a year', '% ÷ 4'), 'The interest is ___: 4 times every year.', 'cp'],
        ['compounded monthly', 0, '每月計算複利一次', F2('12 times a year', '% ÷ 12'), 'The interest is ___: 12 times every year.', 'cp'],
        ['compound interest', 0, '複利息', F2('1000 × 1.08²', '− 1000'), 'The old interest also earns interest. This is ___.'],
        ['simple interest', 0, '單利息', F2('1000 × 8% × 2', '= 160'), 'Only the principal earns interest. This is ___.'],
        ['deposited', 0, '存入（銀行）', WI(PA('M18 40L60 14L102 40Z', O, 3, '#F3E2B8') + PA('M28 40V70M48 40V70M72 40V70M92 40V70M16 74H104', O, 4) + T(60, 35, '$', 16, '#B23A52')), 'Peter ___ $5000 in a bank.'],
        ['marked price', 0, '標價（標籤上的價錢）', WI(PA('M16 46L40 22H104V70H40Z', O, 3, '#fff') + C(38, 46, 5, '#0A1726') + T(74, 53, '$200', 18, '#B23A52')), 'The ___ is the price on the label, before the discount.', 'pr'],
        ['selling price', 0, '售價（賣出的價錢）', F2('Label: $200', 'You pay $160'), 'The shop sells the bag for $160. The ___ is $160.', 'pr'],
        ['cost price', 0, '成本價', F2('Shop pays $100', 'cost = $100'), 'The shop buys the bag for $100. The ___ is $100.', 'pr'],
        ['discount', 1, '折扣', WI(C(60, 46, 34, '#FBD9E2') + T(60, 42, '20%', 17, '#B23A52') + T(60, 60, 'OFF', 14)), 'The watch is sold at a ___ of 20% on its marked price.'],
        ['percentage profit', 0, '盈利百分率', W_FRAC('profit', 'cost', '× 100%', 14), 'Profit ÷ cost × 100% gives the ___.'],
        ['profit', 1, '盈利（賺）', F2('$100 → $130', '+$30'), 'The cost is $100. It is sold for $130, so the ___ is $30.'],
        ['loss', 1, '虧蝕（蝕）', F2('$100 → $80', '−$20'), 'The cost is $100. It is sold for $80, so the ___ is $20.'],
        ['percentage change', 0, '百分變化', W_FRAC('new − old', 'old', '× 100%', 13), 'Find the ___ in the price from $50 to $60.'],
        ['wage', 1, '工資（按時或按日計）', F2('$60 × 8 hours', '= $480'), 'Mary works for 8 hours. Her hourly ___ is $60.'],
        ['salary', 1, '薪金（每月）', F2('Every month', '$20 000'), 'His monthly ___ is $20 000.']
      ]],
      'DSE-ASK': ['Question Words', [
        ['exceed', 0, '超過（大於）', F2('exceed 5', 'x > 5'), 'The weight must not ___ 5 kg, so it cannot be 6 kg.', 'gt'],
        ['respectively', 0, '分別（依次序）', W_RESP, 'The ages of Amy and Ben are 12 and 15 ___.'],
        ['such that', 0, '使得', F2('x is a number', 'so that 2x = 6'), 'Let x be a number ___ 2x = 6.'],
        ['denote', 0, '表示', F2('A = area', 'A means area'), 'Let A cm² ___ the area of the circle.'],
        ['in terms of', 0, '以……表示', F2('y in terms of x', 'y = 2x + 1'), 'Express y ___ x.'],
        ['satisfy', 0, '滿足（代入後成立）', F2('x + 1 = 3', 'x = 2 ✓'), 'Find all the values of x which ___ x + 1 > 3.'],
        ['claim', 1, '宣稱（說法）', WI(PA('M14 14H106V60H56L40 78V60H14Z', O, 3, '#fff') + T(60, 43, '"x is 5!"', 17)), 'Tom says that x is 5. Is his ___ correct? Explain your answer.'],
        ['consist of', 0, '由……組成', F2('Team = 3 boys', '+ 2 girls'), 'The team will ___ 3 boys and 2 girls.'],
        ['distinct', 0, '相異（不相同）', F2('2, 5, 9 ✓', '2, 2, 9 ✗'), 'The equation has 2 ___ real roots: x = 1 and x = 4.'],
        ['non-zero', 0, '非零（不是 0）', F1('k ≠ 0'), 'Let k be a ___ constant, so k ≠ 0.'],
        ['identical', 0, '完全相同', WI(PY('14,26 50,26 50,70 14,70', BL) + PY('70,26 106,26 106,70 70,70', BL) + T(60, 54, '=', 18)), 'The 8 balls are ___. They are all the same.'],
        ['at least', 0, '至少（≥）', NLN(0, 1, '≥ 3'), 'He needs 3 or more books. He needs ___ 3 books.', 'cmp'],
        ['at most', 0, '至多（≤）', NLN(0, -1, '≤ 3'), 'You can take 3 books or fewer. You can take ___ 3 books.', 'cmp'],
        ['greater than', 0, '大於（>）', NLN(1, 1, '> 3'), 'x > 3 means x is ___ 3.', 'cmp'],
        ['less than', 0, '小於（<）', NLN(1, -1, '< 3'), 'x < 3 means x is ___ 3.', 'cmp'],
        ['not less than', 0, '不小於（≥）', F2('not < 3', 'x ≥ 3'), 'x ≥ 3 means x is ___ 3.', 'cmp'],
        ['least possible', 0, '最小可取', F2('x ≥ 4', 'smallest: 4'), 'x ≥ 4, so 4 is the ___ value of x.', 'ext'],
        ['greatest possible', 0, '最大可取', F2('x ≤ 9', 'biggest: 9'), 'x ≤ 9, so 9 is the ___ value of x.', 'ext']
      ]],
      'DSE-APPROX': ['Rounding and Rates', [
        ['correct to', 0, '準確至', F2('3.14159', '→ 3.14'), 'Give your answer ___ 2 decimal places.'],
        ['nearest', 1, '最接近的', F2('4.8 cm', '→ 5 cm'), '4.8 cm is 5 cm, correct to the ___ cm.'],
        ['significant figure', 0, '有效數字（由第一個非零數字起計）', F2('0.0357', '3, 5, 7'), 'In 0.0357, the first ___ is 3.'],
        ['decimal place', 0, '小數位', F2('2.6', '1 digit after .'), '2.6 is correct to 1 ___.'],
        ['range of values', 0, '值的範圍', F1('2 ≤ x < 5'), 'Find the ___ of x. The answer can be x > 3.'],
        ['scale', 1, '比例尺', WI(PY('10,14 74,14 74,62 10,62', '#DFF0D8') + PA('M18 50L34 30L48 44L66 24', O, 2.5) + T(60, 82, '1 : 20 000', 15, '#B23A52')), 'The ___ of the map is 1 : 20 000.'],
        ['actual', 1, '實際（真實的）', F2('Map: 3 cm', 'Real: 600 m'), 'It is 3 cm on the map. The ___ distance is 600 m.'],
        ['speed', 1, '速率', W_FRAC('distance', 'time', '', 15), 'The car travels 60 km in one hour. Its ___ is 60 km/h.', 'sp'],
        ['average speed', 0, '平均速率', W_FRAC('total distance', 'total time', '', 13), 'Total distance ÷ total time = ___.', 'sp']
      ]],
      'DSE-ALG': ['Algebra', [
        ['simplify', 1, '化簡', F2('2x + 3x', '= 5x'), '___ 2x + 3x. The answer is 5x.'],
        ['factorize', 1, '因式分解', F2('x² − 9', '= (x + 3)(x − 3)'), '___ x² − 9 to get (x + 3)(x − 3).'],
        ['factor', 1, '因式', F2('(x − 2)(x + 5)', 'x − 2 ✓'), 'f(2) = 0, so x − 2 is a ___ of f(x).'],
        ['positive indices', 0, '正指數', F2('x<tspan dy="-5" font-size="11">−3</tspan>', '→ 1/x³'), 'Write 1/x³, not x⁻³: use ___.'],
        ['subject of the formula', 0, '公式的主項', F2(W_PK('x') + ' = 2y + 1', 'x is alone'), 'Make x the ___, so x is alone on one side.'],
        ['quotient', 0, '商（式）', F2('17 ÷ 5 = ' + W_PK('3') + ' … 2', '3'), 'When 17 is divided by 5, the ___ is 3 and there are 2 left.', 'dv'],
        ['remainder', 0, '餘數或餘式', F2('17 ÷ 5 = 3 … ' + W_PK('2'), '2'), 'When 17 is divided by 5, 2 is left. The ___ is 2.', 'dv'],
        ['divisible by', 0, '可被……整除（餘數 = 0）', F2('12 ÷ 4 = 3', 'nothing left'), '12 ÷ 4 = 3 and nothing is left, so 12 is ___ 4.', 'dv'],
        ['constant', 1, '常數（固定的數）', F2('y = ' + W_PK('5') + 'x', '5 never changes'), 'k is a ___. It never changes.'],
        ['completing the square', 0, '配方法', F2('x² + 6x + 9', '= (x + 3)²'), 'Use the method of ___ to change x² + 6x into (x + 3)² − 9.'],
        ['equal roots', 0, '等根（Δ = 0）', par(1, L(10, 76, 110, 76) + D(60, 76)), 'Δ = 0, so the quadratic equation has ___.'],
        ['integer', 1, '整數', F1('… −1, 0, 1, 2 …'), '−2, 0 and 7 have no decimals. Each one is an ___.', 'nb'],
        ['positive integer', 0, '正整數', F1('1, 2, 3, 4 …'), 'The smallest ___ is 1.', 'nb'],
        ['real number', 0, '實數', WI(L(8, 46, 112, 46) + PA('M20 40v12M60 40v12M100 40v12', O, 2.4) + T(20, 70, '−1') + T(60, 70, '0') + T(100, 70, '1') + D(76, 46)), 'A number on the number line, like √2 or −3, is a ___.', 'nb'],
        ['rational number', 0, '有理數（可寫成分數）', F2('0.5 = 1/2', '3 = 3/1'), 'A number that can be written as a fraction of two integers is a ___.', 'nb'],
        ['irrational number', 0, '無理數（不可寫成分數）', F1('√2, π'), '√2 cannot be written as a fraction, so it is an ___.', 'nb'],
        ['real part', 0, '實部', F1(W_PK('3') + ' + 4i'), 'The ___ of 3 + 4i is 3.', 'cx'],
        ['imaginary part', 0, '虛部', F1('3 + ' + W_PK('4') + 'i'), 'The ___ of 3 + 4i is 4.', 'cx'],
        ['inequality', 1, '不等式', F1('2x + 1 ' + W_PK('>') + ' 7'), '2x + 1 > 7 has the sign ">", so it is an ___.', 'iq'],
        ['compound inequality', 0, '複合不等式', F2('x > 1 and x < 5', '"and" / "or"'), '"x > 1 and x < 5" is a ___.', 'iq'],
        ['system of inequalities', 0, '不等式組', WI(PA('M20 16q-8 0-8 10v12q0 6-6 6q6 0 6 6v12q0 10 8 10', O, 3) + T(66, 26, 'x ≥ 0', 14) + T(66, 50, 'y ≥ 0', 14) + T(66, 74, 'x + y ≤ 6', 14)), 'The three inequalities x ≥ 0, y ≥ 0 and x + y ≤ 6 form a ___.', 'iq']
      ]],
      'DSE-VAR': ['Variation and Sequences', [
        ['varies directly', 0, '正變', F1('y = kx'), 'y = kx, so y ___ as x.', 'va'],
        ['varies inversely', 0, '反變', F1('y = k/x'), 'y = k/x, so y ___ as x.', 'va'],
        ['varies as', 0, '隨……正變', F2('A ∝ r²', 'A = kr²'), 'A = kr², so A ___ the square of r.', 'va'],
        ['partly varies as', 0, '一部分隨……正變', F1('y = ' + W_PK('k₁x') + ' + k₂x²'), 'y = k₁x + k₂x². y ___ x and partly as x².', 'va'],
        ['partly constant', 0, '一部分為常數', F1('y = ' + W_PK('k₁') + ' + k₂x'), 'C = k₁ + k₂n. The cost C is ___ and partly varies as n.', 'va'],
        ['arithmetic sequence', 0, '等差數列（每次加同一個數）', F2('2, 5, 8, 11', '+3 every time'), '2, 5, 8, 11, … is an ___.', 'sq'],
        ['geometric sequence', 0, '等比數列（每次乘同一個數）', F2('2, 6, 18, 54', '×3 every time'), '2, 6, 18, 54, … is a ___.', 'sq'],
        ['common difference', 0, '公差', F2('2, 5, 8, 11', 'd = 3'), 'In 2, 5, 8, 11, …, the ___ is 3 (add 3 every time).', 'sq'],
        ['common ratio', 0, '公比', F2('2, 6, 18, 54', 'r = 3'), 'In 2, 6, 18, 54, …, the ___ is 3 (times 3 every time).', 'sq'],
        ['general term', 0, '通項（第 n 項）', F2('2, 5, 8, 11', 'T(n) = 3n − 1'), 'T(n) = 3n − 1 is the ___ of the sequence 2, 5, 8, 11, ….', 'sq']
      ]],
      'DSE-GRAPH': ['Lines and Graphs', [
        ['straight line', 0, '直線', WI(L(12, 74, 108, 16, '#2C6FB7', 4)), 'The graph of y = 2x + 1 is a ___.'],
        ['slope', 1, '斜率', WI(W_AX + W_L(36, 66, 104, 16) + PA('M50 56H86V30', PK, 2.5, '', DA)), 'The ___ of the straight line y = 2x + 1 is 2.'],
        ['intercept', 0, '截距', WI(W_AX + W_L(16, 24, 100, 84) + D(28, 33)), 'The line cuts the y-axis at (0, 5). Its y-___ is 5.'],
        ['origin', 1, '原點 (0, 0)', WI(W_AX + D(28, 74) + T(48, 66, '(0, 0)', 13)), 'The point (0, 0) is the ___.'],
        ['mid-point', 0, '中點', WI(L(16, 72, 104, 18) + PA('M35 55l6 9M79 27l6 9', O, 2.5) + W_D(16, 72) + W_D(104, 18) + D(60, 45)), 'AM = MB, so M is the ___ of AB.'],
        ['parallel', 1, '平行', WI(L(14, 60, 88, 14) + L(32, 78, 106, 32) + PA('M46 34l8 1l-3 7M64 52l8 1l-3 7', PK, 3)), 'Two ___ lines never meet. Their slopes are equal.'],
        ['perpendicular', 0, '垂直（成 90°）', WI(L(14, 70, 106, 70) + L(60, 12, 60, 70) + SQ(60, 70, 13)), 'AB and CD meet at 90°, so AB is ___ to CD.', 'pp'],
        ['perpendicular bisector', 0, '垂直平分線', WI(L(14, 60, 106, 60) + L(60, 8, 60, 84, PK, 4) + SQ(60, 60, 12) + PA('M36 54v12M84 54v12', O, 2.6)), 'The ___ of AB cuts AB into 2 equal parts at 90°.', 'pp'],
        ['perpendicular distance', 0, '垂直距離', WI(L(10, 72, 110, 72) + D(60, 16) + PA('M60 22V72', PK, 3, '', DA) + SQ(60, 72, 11)), 'The shortest distance from P to the line is the ___.', 'pp'],
        ['point of intersection', 0, '交點', WI(L(14, 74, 106, 18, '#2C6FB7', 4) + L(14, 18, 106, 74, '#2C6FB7', 4) + D(60, 46)), 'The ___ of the two lines is (2, 3).', 'ix'],
        ['intersect', 0, '相交', WI(L(14, 74, 106, 18, '#2C6FB7', 4) + L(14, 18, 106, 74, PK, 4)), 'The two lines ___ at the point (2, 3).', 'ix'],
        ['vertex', 1, '頂點', par(1, D(60, 76)), 'The ___ of the graph of y = (x − 1)² + 4 is (1, 4).'],
        ['axis of symmetry', 0, '對稱軸', par(1, PA('M60 6V86', PK, 3, '', DA)), 'The ___ of the graph of y = (x − 1)² + 4 is x = 1.'],
        ['opens upwards', 0, '開口向上', par(1), 'a > 0, so the graph of y = ax² + bx + c ___.', 'op'],
        ['opens downwards', 0, '開口向下', par(-1), 'a < 0, so the graph of y = ax² + bx + c ___.', 'op'],
        ['horizontal axis', 0, '橫軸', WI(W_AX + W_L(8, 74, 108, 74, PK, 5)), 'The ___ of the graph goes from left to right.', 'ax'],
        ['vertical axis', 0, '縱軸', WI(W_AX + W_L(28, 86, 28, 12, PK, 5)), 'The ___ of the graph goes up and down.', 'ax'],
        ['locus', 1, '軌跡', WI(C(60, 46, 32, '', PK, 4) + W_D(60, 46) + D(92, 46) + PA('M60 46H86', O, 2, '', DA)), 'The path of a moving point P is the ___ of P.', 'lo'],
        ['moving point', 0, '動點', WI(PA('M14 66Q40 10 66 46T104 24', O, 2.6, '', DA) + D(66, 46) + T(66, 34, 'P', 14)), 'P is a ___. It can go to different places.', 'lo'],
        ['equidistant', 0, '等距（距離相等）', WI(L(18, 70, 60, 20) + L(102, 70, 60, 20) + PA('M34 41l9 8M86 41l-9 8', PK, 3) + W_D(18, 70) + W_D(102, 70) + D(60, 20)), 'PA = PB, so P is ___ from A and B.', 'lo'],
        ['geometric relationship', 0, '幾何關係', F2('Γ and AB?', '⊥ or //'), 'Describe the ___ between the locus of P and AB. They are parallel.'],
        ['rectangular coordinates', 0, '直角坐標 (x, y)', WI(W_AX + PA('M28 34H80V74', PK, 2.5, '', DA) + D(80, 34) + T(90, 24, '(3, 2)', 13)), 'P is 3 units right and 2 units up. The ___ of P are (3, 2).', 'co'],
        ['polar coordinates', 0, '極坐標 (r, θ)', WI(L(20, 72, 110, 72) + L(20, 72, 88, 26, PK, 3.5) + PA('M44 72A24 24 0 0 0 40 58', O, 2.5) + D(88, 26) + T(76, 16, '(5, 40°)', 13)), 'OP = 5 and the angle is 40°. The ___ of P are (5, 40°).', 'co']
      ]],
      'DSE-MOVE': ['Moves and Directions', [
        ['translated', 0, '平移', WI(PY('14,72 14,40 40,72', '#fff') + PY('74,44 74,12 100,44', '#FBD9E2') + AR('M44 52L66 38m-9 -1l9 1l-3 8')), 'P is ___ 3 units to the right.'],
        ['reflected', 0, '反射', WI(PA('M60 8V84', PK, 3, '', DA) + PY('14,72 48,72 48,30', '#fff') + PY('106,72 72,72 72,30', '#FBD9E2')), 'P is ___ with respect to the y-axis, like in a mirror.'],
        ['rotated', 0, '旋轉', WI(PY('60,74 100,74 100,56', '#fff') + PY('60,74 60,34 78,34', '#FBD9E2') + AR('M100 46A46 46 0 0 0 84 28m0 10v-10h10')), 'P is ___ anticlockwise about O through 90°.'],
        ['image', 1, '影像（變換後的點或圖形）', WI(D(28, 66, '#F4B63F') + D(92, 26) + T(28, 54, 'P', 15) + T(94, 14, 'P′', 15) + PA('M36 61L82 32', O, 2.4, '', DA)), "P is moved to P′. P′ is the ___ of P."],
        ['clockwise', 0, '順時針方向 ↻', WI(C(60, 46, 34, '#fff') + PA('M60 46V24M60 46L74 54', O, 3) + AR('M42 28A25 25 0 0 1 82 34m-1 -11l1 11l-10 1')), 'The hands of a clock turn ___.', 'cl'],
        ['anticlockwise', 0, '逆時針方向 ↺', WI(C(60, 46, 34, '#fff') + PA('M60 46V24M60 46L46 54', O, 3) + AR('M78 28A25 25 0 0 0 38 34m1 -11l-1 11l10 1')), 'A turn that is opposite to a clock is ___.', 'cl'],
        ['reflectional symmetry', 0, '反射對稱', WI(PY('60,12 20,76 100,76', '#fff') + PA('M60 4V86', PK, 3, '', DA)), 'You can fold the figure into 2 same halves. It has ___.', 'sy'],
        ['rotational symmetry', 0, '旋轉對稱', WI(PY('34,20 86,20 86,72 34,72', '#fff') + D(60, 46) + AR('M100 60A44 44 0 0 0 98 26m-6 8l6 -8l8 6')), 'You turn the square by 90° and it looks the same. It has ___.', 'sy'],
        ['horizontal', 0, '水平', WI(PA('M12 46H108', PK, 5) + PA('M24 36l-12 10l12 10M96 36l12 10l-12 10', PK, 4)), 'A, B and C are on the same ___ ground.', 'hv'],
        ['vertical', 1, '鉛垂（上下方向）', WI(PA('M60 8V80', PK, 5) + PA('M50 20l10 -12l10 12M50 68l10 12l10 -12', PK, 4)), 'The ___ pole stands straight up from the ground.', 'hv'],
        ['angle of elevation', 0, '仰角（向上望）', WI(L(14, 74, 106, 74) + L(14, 74, 96, 18, '#2C6FB7') + PA('M50 74A36 36 0 0 0 44 54', PK, 4) + D(96, 18)), 'You look UP at the top of a building. The angle with the horizontal is the ___.', 'el'],
        ['angle of depression', 0, '俯角（向下望）', WI(PA('M14 18H106', O, 3, '', DA) + L(14, 18, 96, 74, '#2C6FB7') + PA('M50 18A36 36 0 0 1 44 38', PK, 4) + D(96, 74)), 'You look DOWN at a boat. The angle with the horizontal is the ___.', 'el'],
        ['bearing', 1, '方位角', WI(L(60, 80, 60, 14) + PA('M54 22l6 -10l6 10', O, 3) + T(74, 20, 'N', 14) + L(60, 80, 100, 38, '#2C6FB7') + PA('M60 52A28 28 0 0 1 79 60', PK, 4)), 'The ___ of B from A is N40°E.'],
        ['inclination', 0, '傾角（與水平線的角）', WI(W_AX + W_L(40, 74, 100, 18) + PA('M62 74A22 22 0 0 0 55 60', PK, 4)), 'The angle between a line and the positive x-axis is the ___ of the line.']
      ]],
      'DSE-SHAPE': ['Triangles and Polygons', [
        ['isosceles triangle', 0, '等腰三角形', WI(PY('60,10 28,78 92,78', '#fff') + PA('M39 42l10 5M81 42l-10 5', PK, 3)), 'AB = AC, so ABC is an ___.', 'tr'],
        ['equilateral triangle', 0, '等邊三角形', WI(PY('60,12 20,80 100,80', '#fff') + PA('M35 44l10 5M85 44l-10 5M60 75v10', PK, 3)), 'AB = BC = CA, so ABC is an ___.', 'tr'],
        ['right-angled triangle', 0, '直角三角形', WI(PY('24,14 24,76 104,76', '#fff') + SQ(24, 76, 13)), '∠B = 90°, so ABC is a ___.', 'tr'],
        ['obtuse-angled triangle', 0, '鈍角三角形（有一角大於 90°）', WI(PY('10,20 44,74 108,74', '#fff') + PA('M58 74A14 14 0 0 0 37 62', PK, 3.5)), 'One angle is 120°, so ABC is an ___.', 'tr'],
        ['congruent', 0, '全等（形狀和大小都相同）', WI(PY('12,70 30,26 54,70', BL) + PY('66,70 84,26 108,70', BL)), 'The 2 triangles have the same shape and the same size. They are ___.', 'cs'],
        ['similar', 1, '相似（形狀相同，大小可不同）', WI(PY('10,70 22,42 38,70', BL) + PY('50,74 76,12 110,74', BL)), 'The 2 triangles have the same shape but different sizes. They are ___.', 'cs'],
        ['interior angle', 0, '內角', WI(NG(5, 36, '#fff') + PA('M50 72A14 14 0 0 0 35 62', PK, 4)), 'An angle INSIDE a polygon is an ___.', 'ie'],
        ['exterior angle', 0, '外角', WI(PY('40,14 14,70 72,70', '#fff') + L(72, 70, 110, 70) + PA('M90 70A18 18 0 0 0 62 54', PK, 4)), 'In a triangle, the ___ = the sum of the 2 far angles inside.', 'ie'],
        ['diagonal', 1, '對角線', WI(PY('18,18 102,18 102,74 18,74', '#fff') + L(18, 74, 102, 18, PK, 4)), 'ABCD is a square. AC is a ___.'],
        ['quadrilateral', 0, '四邊形', WI(PY('26,18 98,26 108,72 14,76', '#fff')), 'A polygon with 4 sides is a ___.', 'qd'],
        ['parallelogram', 0, '平行四邊形', WI(PY('36,20 108,20 84,72 12,72', '#fff') + PA('M68 14l8 6l-8 6M46 66l8 6l-8 6', PK, 3)), 'AB // DC and AD // BC, so ABCD is a ___.', 'qd'],
        ['trapezium', 0, '梯形', WI(PY('38,20 82,20 108,74 12,74', '#fff') + PA('M56 14l8 6l-8 6M56 68l8 6l-8 6', PK, 3)), 'ABCD is a ___ with only one pair of parallel sides.', 'qd'],
        ['rhombus', 0, '菱形（四邊相等）', WI(PY('60,8 104,45 60,82 16,45', '#fff') + PA('M34 22l8 8M86 22l-8 8M34 68l8 -8M86 68l-8 -8', PK, 3)), 'The 4 sides are equal but the angles are not 90°. It is a ___.', 'qd'],
        ['regular polygon', 0, '正多邊形（邊和角都相等）', WI(NG(8, 36, '#fff')), 'All sides are equal and all angles are equal in a ___.', 'ng'],
        ['pentagon', 1, '五邊形', WI(NG(5, 36, '#fff') + T(60, 53, '5', 18)), 'A ___ has 5 sides.', 'ng'],
        ['hexagon', 1, '六邊形', WI(NG(6, 36, '#fff') + T(60, 53, '6', 18)), 'A ___ has 6 sides.', 'ng'],
        ['octagon', 1, '八邊形', WI(NG(8, 36, '#fff') + T(60, 53, '8', 18)), 'An ___ has 8 sides.', 'ng'],
        ['collinear', 0, '共線（在同一直線上）', WI(L(10, 74, 110, 16) + D(28, 64) + D(60, 45) + D(92, 26)), 'A, B and C lie on the same straight line. They are ___.'],
        ['produced', 0, '延長', WI(L(14, 60, 60, 60, O, 4) + PA('M60 60H108', PK, 3.5, '', DA) + W_D(14, 60) + W_D(60, 60) + T(14, 46, 'A', 14) + T(60, 46, 'B', 14)), 'AB is ___ to C. The line AB is made longer.'],
        ['cuts', 0, '與……相交', WI(C(52, 46, 30, '#fff') + L(8, 66, 112, 26) + D(24, 60) + D(80, 38)), 'The line ___ the circle at A and B.']
      ]],
      'DSE-CIRCLE': ['Circles and Areas', [
        ['radius', 1, '半徑', WI(C(60, 46, 36, '#fff') + L(60, 46, 96, 46, PK, 4) + D(60, 46, O)), 'The distance from the centre to the circle is the ___.', 'rd'],
        ['diameter', 1, '直徑', WI(C(60, 46, 36, '#fff') + L(24, 46, 96, 46, PK, 4) + D(60, 46, O)), 'A ___ passes through the centre. It is 2 times the radius.', 'rd'],
        ['circumference', 0, '圓周', WI(C(60, 46, 34, '#fff', PK, 5) + D(60, 46, O)), 'The length around a circle is its ___.', 'rd'],
        ['semicircle', 0, '半圓', WI(PA('M18 66A42 42 0 0 1 102 66Z', O, 3, BL)), 'Half of a circle is a ___.', 'pt'],
        ['sector', 1, '扇形', WI(C(60, 46, 36, '#fff') + PA('M60 46L96 46A36 36 0 0 0 78 15Z', O, 3, '#F4A3B8')), 'OAB is a ___ with radius 6 cm and angle 60°.', 'pt'],
        ['perimeter', 1, '周界（一周的長度）', WI(PY('20,20 100,20 100,72 20,72', '#fff', PK, 5)), 'Add all the sides of the rectangle to find its ___.'],
        ['tangent', 1, '切線', WI(C(60, 40, 30, '#fff') + L(8, 70, 112, 70, PK, 4) + D(60, 70, O)), 'The line touches the circle at only one point. It is a ___ to the circle.'],
        ['cyclic quadrilateral', 0, '圓內接四邊形', WI(C(60, 46, 38, '#fff') + PY('40,14 92,26 84,75 26,63', '#FBD9E2')), 'A, B, C and D are on the same circle, so ABCD is a ___.', 'cy'],
        ['concyclic', 0, '共圓（在同一圓上）', WI(PA('M98 46A38 38 0 1 1 22 46A38 38 0 1 1 98 46', O, 2.4, '', DA) + D(40, 14) + D(92, 26) + D(84, 75) + D(26, 63)), 'A, B, C and D are points on the same circle. The 4 points are ___.', 'cy'],
        ['inscribed circle', 0, '內切圓', WI(PY('60,6 12,82 108,82', '#fff') + C(60, 56, 25, '#FBD9E2', PK)), 'The circle INSIDE a triangle that touches all 3 sides is the ___.', 'ic'],
        ['circumcircle', 0, '外接圓', WI(C(60, 46, 38, '#FBD9E2', PK) + PY('60,8 27,65 93,65', '#fff')), 'The circle OUTSIDE a triangle that passes through its 3 corners is the ___.', 'ic'],
        ['in-centre', 0, '內心（角平分線的交點）', WI(PY('60,6 12,82 108,82', '#fff') + C(60, 56, 25) + D(60, 56)), 'The centre of the inscribed circle is the ___.', 'ce'],
        ['circumcentre', 0, '外心（垂直平分線的交點）', WI(C(60, 46, 38) + PY('60,8 27,65 93,65', '#fff') + D(60, 46)), 'The centre of the circumcircle is the ___.', 'ce'],
        ['orthocentre', 0, '垂心（高的交點）', WI(PY('44,8 14,80 106,80', '#fff') + PA('M44 8V80M14 80L73 42M106 80L25 54', PK, 2.4) + D(44, 61, O)), 'The 3 heights of a triangle meet at the ___.', 'ce'],
        ['centroid', 0, '形心（中線的交點）', WI(PY('60,8 14,80 106,80', '#fff') + PA('M60 8V80M14 80L83 44M106 80L37 44', PK, 2.4) + D(60, 56, O)), 'The 3 medians of a triangle meet at the ___.', 'ce'],
        ['shaded', 0, '陰影部分', WI(PY('20,14 100,14 100,78 20,78', '#fff') + C(60, 46, 24, '#8FA3B8')), 'The grey part is the ___ region.'],
        ['bounded', 0, '圍成', WI(W_AX + PY('28,74 96,74 28,24', '#FBD9E2', PK)), 'The region is ___ by the x-axis, the y-axis and the line L.']
      ]],
      'DSE-SOLID': ['Solids', [
        ['solid', 1, '實心（立體）', WI(PY('20,32 46,18 72,32 72,62 46,76 20,62', BL) + PA('M20 32L46 46L72 32M46 46V76', O, 2.6) + T(94, 52, 'full', 14)), 'The metal ball is ___. It is not empty inside.'],
        ['sphere', 1, '球體', WI(C(60, 46, 34, BL) + E(60, 46, 34, 9)), 'A ball is a ___. Its volume is 4πr³ ÷ 3.', 'sph'],
        ['hemisphere', 0, '半球體', WI(PA('M24 34A36 40 0 0 0 96 34', O, 3, BL) + E(60, 34, 36, 9, '#fff')), 'Half of a sphere is a ___.', 'sph'],
        ['right circular cone', 0, '直立圓錐', cone(BL), 'A ___ has a circle at the bottom and one sharp top.', 'cn'],
        ['right circular cylinder', 0, '直立圓柱', cyl(BL), 'A can of cola is a ___.', 'cn'],
        ['base radius', 0, '底半徑', cone('#fff', PA('M60 72H92', PK, 4) + D(60, 72, O)), 'The radius of the bottom of the cone is the ___.', 'cn'],
        ['curved surface area', 0, '曲面面積', cone('#F4A3B8'), 'πrl is the ___ of a cone. The base is not included.', 'ar'],
        ['total surface area', 0, '總表面面積', cyl('#F4A3B8', E(60, 20, 28, 9, '#F4A3B8')), 'Add the areas of ALL the faces to find the ___.', 'ar'],
        ['frustum', 0, '平截頭體', WI(PA('M42 26L24 70A36 10 0 0 0 96 70L78 26', O, 3, BL) + E(60, 26, 18, 6, '#fff')), 'Cut off the top of a cone. The part left is a ___.', 'cn'],
        ['pyramid', 1, '角錐', WI(PY('60,8 14,66 50,82 106,62', BL) + L(60, 8, 50, 82)), 'A ___ has a polygon at the bottom and triangles that meet at one top point.', 'py'],
        ['right pyramid', 0, '直立角錐', WI(PY('60,8 14,66 50,82 106,62', '#fff') + L(60, 8, 50, 82) + PA('M60 10V68', PK, 3, '', DA)), 'The top of a ___ is right above the centre of its base.', 'py'],
        ['tetrahedron', 0, '四面體', WI(PY('60,8 14,70 100,76', BL) + L(60, 8, 100, 76) + L(60, 8, 62, 58, O, 2) + PA('M14 70L62 58L100 76', O, 2, '', DA)), 'A solid with 4 triangles as its faces is a ___.', 'py'],
        ['prism', 1, '角柱', WI(PY('14,70 32,30 50,70', BL) + PA('M32 30L92 16L110 56L50 70', O, 3)), 'Every cross-section of a ___ is the same. Volume = base area × height.', 'ps'],
        ['right prism', 0, '直立角柱', WI(PY('26,30 62,38 94,24 60,16', BL) + PA('M26 30V70L62 80V38M62 80L94 64V24', O, 3) + SQ(62, 80, 10)), 'In a ___, the side faces are at 90° to the base.', 'ps'],
        ['vessel', 1, '容器', WI(PA('M28 40H92V74H28Z', BL, 0, BL) + PA('M28 14V76H92V14', O, 4)), 'Water is poured into an empty ___.', 'vs'],
        ['depth', 1, '深度', WI(PA('M28 34H92V74H28Z', BL, 0, BL) + PA('M28 14V76H92V14', O, 4) + PA('M60 38V72M54 44l6 -7l6 7M54 66l6 7l6 -7', PK, 3)), 'The ___ of the water in the vessel is 10 cm.', 'vs'],
        ['melted', 0, '熔化', WI(PY('40,12 80,12 80,44 40,44', BL) + PA('M22 74Q34 56 50 62T76 60T100 74Z', O, 3, BL) + AR('M60 46V56')), 'The metal ball is ___. It becomes liquid.', 'ml'],
        ['recast', 0, '重鑄（體積不變）', WI(C(26, 46, 18, BL) + AR('M50 46H68m-8 -7l8 7l-8 7') + PY('80,28 110,28 110,64 80,64', BL)), 'The melted ball is ___ into a cube. The volume is the same.', 'ml']
      ]],
      'DSE-STAT': ['Statistics', [
        ['mean', 1, '平均數', W_FRAC('2 + 4 + 6', '3', '= 4', 13), 'Total ÷ number of data = ___.'],
        ['median', 1, '中位數', W_ROW(['2', '4', '6', '9', '10'], [2], true), 'Put the data in order. The middle one is the ___.', 'bx'],
        ['mode', 1, '眾數', W_ROW(['4', '7', '2', '7', '9'], [1, 3]), 'The datum that appears the most times is the ___.'],
        ['range', 1, '分佈域（最大 − 最小）', BOX('range'), 'Largest datum − smallest datum = ___.', 'bx'],
        ['lower quartile', 0, '下四分位數 (Q₁)', BOX('lq'), 'Q₁ is the ___.', 'bx'],
        ['upper quartile', 0, '上四分位數 (Q₃)', BOX('uq'), 'Q₃ is the ___.', 'bx'],
        ['inter-quartile range', 0, '四分位數間距（Q₃ − Q₁）', BOX('iqr'), 'Q₃ − Q₁ is the ___.', 'bx'],
        ['standard deviation', 0, '標準差（σ，數據有多分散）', F2('σ', 'how far apart'), 'σ is the ___. It shows how far the data are from the mean.', 'sd'],
        ['variance', 0, '方差（標準差的平方）', F1('σ²'), 'The standard deviation is 3, so the ___ is 9.', 'sd'],
        ['standard score', 0, '標準分', W_FRAC('mark − mean', 'σ', '= z', 13), 'The mean is 50 and σ is 10. A mark of 70 has a ___ of 2.', 'sd'],
        ['cumulative frequency', 0, '累積頻數（逐個加上）', WI(W_AX + PA('M32 72C62 70 58 26 104 20', PK, 4)), 'Add the frequencies one by one to get the ___.'],
        ['box-and-whisker diagram', 0, '框線圖', BOX(''), 'The ___ shows the smallest datum, Q₁, the median, Q₃ and the largest datum.', 'bx'],
        ['stem-and-leaf diagram', 0, '幹葉圖', WI(PA('M14 30H106M46 12V82', O, 2.5) + T(30, 25, 'Stem', 11) + T(76, 25, 'Leaf', 11) + T(30, 52, '1', 14) + T(76, 52, '6  8  9', 14) + T(30, 74, '2', 14) + T(76, 74, '0  2  5', 14)), 'In a ___, 2 | 5 means 25.'],
        ['distribution', 0, '分佈', W_BARS([20, 44, 58, 26], ['1', '2', '3', '4']), 'The table shows the ___ of the number of books read by the students.']
      ]],
      'DSE-PROB': ['Probability', [
        ['probability', 0, '概率（0 至 1）', F2('P(head)', '= 1/2'), 'The ___ of getting a head is 1/2.'],
        ['randomly', 0, '隨機（每個機會相同）', WI(BAG + DOTS([[46, 62], [60, 50], [74, 62]]) + T(60, 20, '?', 18, '#B23A52')), 'A ball is ___ drawn from the bag. Every ball has the same chance.'],
        ['with replacement', 0, '抽出後放回', WI(BAG + DOTS([[46, 66], [74, 66]]) + D(60, 10) + AR('M74 12A16 16 0 0 1 72 40m-6 -8l6 8l9 -5')), 'He draws a ball and puts it BACK. He draws ___.', 'rp'],
        ['without replacement', 0, '抽出後不放回', WI(BAG + DOTS([[46, 66], [74, 66]]) + D(104, 12) + AR('M62 34L92 16m-11 0h11l-4 9')), 'He draws a ball and does NOT put it back. He draws ___.', 'rp'],
        ['committee', 0, '委員會（只揀人，不分次序）', WI(PPL(5, [0, 2, 3])), 'Choose 3 students from 5 to form a ___.', 'pe'],
        ['queue', 1, '隊伍（有次序）', WI(PPL(5) + AR('M20 82H100m-8 -5l8 5l-8 5')), 'The 5 students stand one behind another in a ___.', 'pe'],
        ['next to each other', 0, '相鄰', WI(PPL(5, [2, 3])), 'A and B must stand ___. There is nobody between them.', 'pe'],
        ['numbered', 0, '編號為', WI([1, 2, 3].map((n, i) => PA('M' + (12 + i * 34) + ' 24h28v44h-28Z', O, 3, '#fff') + T(26 + i * 34, 53, n, 20)).join('')), 'There are 3 cards ___ 1, 2 and 3.'],
        ['expected', 0, '期望（值）', F2('10 × ½ + 4 × ½', '= 7'), 'Multiply each value by its probability, then add. This is the ___ value.'],
        ['token', 1, '代幣', WI(C(60, 46, 32, '#F4B63F') + C(60, 46, 24, '#F9D88A') + T(60, 53, 'T', 20)), 'You get one ___ in the game. It is like a coin.']
      ]]
    };
    /* words that would ALSO fit the gap of a sentence: never shown as its wrong answers */
    const ALSO = { 'at least': ['not less than'], 'not less than': ['at least'], 'equilateral triangle': ['isosceles triangle'], congruent: ['similar'], parallelogram: ['quadrilateral'], trapezium: ['quadrilateral'], rhombus: ['quadrilateral', 'parallelogram'],
      tetrahedron: ['pyramid', 'right pyramid'], pyramid: ['right pyramid', 'tetrahedron'], 'right pyramid': ['pyramid'], prism: ['right prism'], 'right prism': ['prism'], 'rational number': ['real number'], speed: ['average speed'] };
    for (const id in SETS) {
      WORD_CH[id] = { level: 'S5', title: 'DSE · ' + SETS[id][0] };
      WORD_SETS[id] = SETS[id][1].map(([w, sp, zh, pic, s, fam]) => { const cl = s, up = /^___/.test(s) ? w[0].toUpperCase() + w.slice(1) : w;
        return Object.assign({ w, zh, pic, cl, ex: s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace('___', '<b>' + up + '</b>') }, sp ? { sp: 1 } : {}, fam ? { fam } : {}, ALSO[w] ? { no: ALSO[w] } : {}); });
    }
  }

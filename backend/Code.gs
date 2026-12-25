/**
 * Mathlantis：遊戲規則（XP、金幣、星星、Kraken、商店、老師頁）
 *
 * 呢個檔唔使再貼去 Apps Script。cloudflare/build.mjs 會自動將佢放入 Cloudflare 伺服器；
 * 讀寫資料庫由 cloudflare/src/ 負責（gas.js 扮 Google Sheet，所以下面仲見到「Sheet」「table_」呢類字）。
 *
 * 資料表：
 *   Students  學生名單（email、班別、學號、姓名）同商店（用咗幾多金幣、買咗咩、用緊咩）
 *   Progress  每個學生每片海嘅進度
 *   Log       每完成一個回合嘅紀錄；另外有 Daily（每日溫習）、Storm（Kraken）、Words（生字）、Grants（老師開島）
 *
 * 金幣：
 *   Progress 嘅 Coins = 每片海「賺到」嘅金幣（永遠唔會扣）。
 *   Students 嘅 Coins spent = 喺商店「用咗」幾多。頂欄顯示嘅金幣 = 賺到 − 用咗（餘額）。
 */

// ================== 設定：改呢度就得 ==================
const APP_NAME = 'Mathlantis';
const CLASSES = ['3C', '3D', '3E', '4E', '5D'];  // 學生登記時可以揀嘅班別
const TEACHER_EMAILS = [];                  // 其他可以睇老師版面嘅老師 email（你自己一定得），例如 ['abc@school.edu.hk']
const ONLY_ROSTER = false;                  // true = 只有 Students 表已經有 email 嘅學生先入到
const COINS = { newStar: 50, practice: 10, perfect: 5, answer: 2 };   // 金幣（所有海、所有島一樣）：每粒新星 +50；冇新星嘅回合 +10，全對再 +5；
                                                                    // 另外每題第一次就答啱 +2（滿星都有）；全部喺完成回合時先發，中途離開 = 0
const SEAS = {                              // 每片海（課題）；以後加課題就喺度加一段，海嘅網頁放喺 GitHub 嘅 seas/
  'S3-CH4': {
    file: 's3ch4',                          // 舊網址用嘅檔名（而家唔再用，留低做記錄）
    level: 'S3',                            // 邊級學生會見到（由學生班別第一個數字決定，例如 3C → S3）
    icon: '≤', color: '#3E8EDE',            // 海港頁面個徽章
    name: 'Inequality Sea',
    title: '3A Ch4 · Linear Inequalities',
    islands: ['Compare', 'Words → Sign', 'Number Line', 'Flip Sign', 'True or False',   // 島名要同 s3ch4.html 入面 LEVELS 一樣
      'Solve', 'Fractions', 'Integers', 'Boss']
  },
  'S3-CH6': {
    file: 's3ch6',
    level: 'S3',
    icon: 'Σ', color: '#8E82B8',
    name: 'Sea of Averages',
    title: '3A Ch6 · Measures of Central Tendency',
    islands: ['Mean', 'Median', 'Mode & Stem', 'Best Measure', 'Freq. Table',   // 島名要同 s3ch6.html 入面 LEVELS 一樣
      'Grouped', 'Quartiles', 'Data Shift', 'Weighted', 'Boss']
  },
  'S4-CH2': {
    file: 's4ch2',
    level: 'S4',
    icon: '/', color: '#7A5FD0',
    name: 'Sea of Straight Line',
    title: '4A Ch2 · Equations of Straight Lines',
    islands: ['Slope', 'Mid-point', '// and ⊥', 'y = mx + c', 'Point + Slope',   // 島名要同 s4ch2.html 入面 LEVELS 一樣
      'Two Points', 'General Form', 'Meet Point', 'Boss']
  },
  'S4-CH3': {
    file: 's4ch3',
    level: 'S4',
    icon: 'x²', color: '#E07B39',
    name: 'Sea of Roots',
    title: '4A Ch3 · Quadratic Equations',
    islands: ['a, b, c', 'Roots', 'Graph', 'Formula', 'Find Δ',   // 島名要同 s4ch3.html 入面 LEVELS 一樣
      'Δ in Words', 'Boss', 'Brackets', 'Sum & Product', 'Make Equation', 'Boss II']   // 新島接喺尾：舊進度唔使搬
  },
  'S4-CH4': {
    file: 's4ch4',
    level: 'S4',
    icon: 'f', color: '#3A9FB0',
    name: 'Sea of Functions',
    title: '4A Ch4 · Basic Knowledge of Functions',
    islands: ['Find f(a)', 'Letter In', 'Find k', 'Boss']   // 島名要同 s4ch4.html 入面 LEVELS 一樣
  },
  'S4-CH5': {
    file: 's4ch5',
    level: 'S4',
    icon: '∪', color: '#D96B43',
    name: 'Sea of Peaks',
    title: '4A Ch5 · Quadratic Functions',
    islands: ['Read Graph', 'a, c & Graph', 'Symmetry', 'Vertex Form', 'Find h', 'Find k', 'Boss']    // 島名要同 s4ch5.html 入面 LEVELS 一樣
  },
  'S4-CH6': {
    file: 's4ch6',
    level: 'S4',
    icon: '÷', color: '#29A329',
    name: 'Sea of Factors',
    title: '4A Ch6 · More about Polynomials',
    islands: ['Divide', 'Shape', 'Remainder', 'Find k', 'Factor?', 'Boss']    // 島名要同 s4ch6.html 入面 LEVELS 一樣
  },
  'S5-CH2': {
    file: 's5ch2',
    level: 'S5',
    icon: '∩', color: '#2FA38A',
    name: 'Inequality Sea II',
    title: '5A Ch2 · Inequalities in One Unknown',
    islands: ['AND / OR', 'Solve Both', 'Integers', 'Word Problems', 'Triangle',   // 島名要同 s5ch2.html 入面 LEVELS 一樣
      'Graphs', 'Touch / Miss', 'Boss']
  },
  'S5-CH4': {                                 // 變分
    file: 's5ch4',
    level: 'S5',
    closed: true,                             // 未開：老師喺 Teacher → Seas 開咗先有學生見到
    icon: '∝', color: '#D9531E',
    name: 'Sea of Change',
    title: '5A Ch4 · Variations',
    islands: ['Write Equation', 'Find k', 'Partly', 'Two Equations', '% Change', 'Boss']   // 島名要同 s5ch4.html 入面 LEVELS 一樣
  },
  'S5-CH6': {
    file: 's5ch6',
    level: 'S5',
    icon: 'P', color: '#C0557A',
    name: 'Sea of Chance',
    title: '5A Ch6 · More about Probability',
    islands: ['Chance', 'Symbols', 'Exclusive', 'Add', 'Not', 'Times', 'Boss']   // 島名要同 s5ch6.html 入面 LEVELS 一樣
  },
  'JF-1': {                                   // 初中溫習（JF 補底）：指數定律
    file: 'jf1',
    level: 'S5',
    closed: true,                             // 未開：老師喺 Teacher → Seas 開咗先有學生見到
    noDaily: true,                            // 唔入 Daily Review（學生自己揀嚟溫）
    icon: 'xⁿ', color: '#C8912A',
    name: 'Sea of Powers',
    title: 'JF1 · Laws of Indices',
    islands: ['Multiply, Divide', 'Power', 'Negative Index', 'Same Base', 'Boss']   // 島名要同 jf1.html 入面 LEVELS 一樣
  },
  'JF-2': {                                   // 初中溫習（JF 補底）：公式主項變換
    file: 'jf2',
    level: 'S5',
    closed: true,                             // 未開：老師喺 Teacher → Seas 開咗先有學生見到
    noDaily: true,                            // 唔入 Daily Review（學生自己揀嚟溫）
    icon: 'x=', color: '#C8912A',
    name: 'Sea of Letters',
    title: 'JF2 · Change of Subject',
    islands: ['Move Terms', 'Fractions', 'Brackets', 'Appears Twice', 'Boss']   // 島名要同 jf2.html 入面 LEVELS 一樣
  },
  'JF-4': {                                   // 初中溫習（JF 補底）：展開同因式分解
    file: 'jf4',
    level: 'S5',
    closed: true,                             // 未開：老師喺 Teacher → Seas 開咗先有學生見到
    noDaily: true,                            // 唔入 Daily Review（學生自己揀嚟溫）
    icon: '( )', color: '#C8912A',
    name: 'Sea of Brackets',
    title: 'JF4 · Expand and Factorize',
    islands: ['Expand', 'Common Factor', 'Two Squares', 'Cross-method', 'Use Part (a)', 'Boss']   // 島名要同 jf4.html 入面 LEVELS 一樣
  },
  'JF-6': {                                   // 初中溫習（JF 補底）：百分法
    file: 'jf6',
    level: 'S5',
    closed: true,                             // 未開：老師喺 Teacher → Seas 開咗先有學生見到
    noDaily: true,                            // 唔入 Daily Review（學生自己揀嚟溫）
    icon: '%', color: '#C8912A',
    name: 'Sea of Percent',
    title: 'JF6 · Percentages',
    islands: ['Up and Down', '% Change', 'Old Value', 'Profit, Discount', 'Interest', 'Boss']   // 島名要同 jf6.html 入面 LEVELS 一樣
  },
  'JF-11': {                                   // 初中溫習（JF 補底）：角同三角形（未包證明題）
    file: 'jf11',
    level: 'S5',
    closed: true,                             // 未開：老師喺 Teacher → Seas 開咗先有學生見到
    noDaily: true,                            // 唔入 Daily Review（學生自己揀嚟溫）
    icon: '∠', color: '#C8912A',
    name: 'Sea of Angles',
    title: 'JF11 · Angles and Triangles',
    islands: ['Lines', 'Parallel', 'Triangles', 'Polygons', 'Pythagoras', 'sin cos tan', 'Boss']   // 島名要同 jf11.html 入面 LEVELS 一樣
  },
  'JF-14': {                                  // 初中溫習（JF 補底）：俾 S5 溫 S1 嘅 transformation
    file: 'jf14',
    level: 'S5',
    noDaily: true,                            // 唔入 Daily Review（學生自己揀嚟溫）
    icon: '↻', color: '#C8912A',
    name: 'Sea of Moves',
    title: 'JF14 · Transformations of Points',
    islands: ['Translate', 'Reflect', 'Rotate', 'Boss']   // 島名要同 jf14.html 入面 LEVELS 一樣
  }
};
/* 商店：學生用金幣買頭像（avatar）、名牌嘅框（frame）、名牌顏色（color）同稱號（title）。
 *   id    — 唔好改（Students 表記住嘅係 id；Shell.html 用 id 決定個樣）
 *   name  — 學生見到嘅名（可以改）
 *   price — 價錢（可以改；0 = 免費、人人一開始已經有）
 *   lv    — （可以冇）要去到幾多級先買得，例如 lv: 10
 *   krakens — （可以冇）要打贏幾多隻唔同嘅 The Kraken 先買得（每片海一隻，同一隻重複打贏只計一次），例如 krakens: 3
 * 每一類第一件（價錢 0）係預設：頭像 Deckhand、框 Rope、顏色 Cream、稱號 Beginner。
 * 加新貨：先喺 Shell.html 加埋個樣（頭像就加圖入 Avatars.html），先好喺度加。 */
const SHOP = [
  // 頭像（圖喺 Avatars.html，id 要同圖片名一樣）
  { id: 'a-deckhand', type: 'avatar', name: 'Deckhand', price: 0 },
  { id: 'a-sailor', type: 'avatar', name: 'Sailor', price: 0 },
  { id: 'a-lookout', type: 'avatar', name: 'Lookout', price: 300 },
  { id: 'a-mapmaker', type: 'avatar', name: 'Map-maker', price: 300 },
  { id: 'a-cook', type: 'avatar', name: 'Cook', price: 300 },
  { id: 'a-helmsman', type: 'avatar', name: 'Helmsman', price: 700, lv: 5 },
  { id: 'a-diver', type: 'avatar', name: 'Diver', price: 700, lv: 5 },
  { id: 'a-shipwright', type: 'avatar', name: 'Shipwright', price: 300 },
  { id: 'a-navigator', type: 'avatar', name: 'Navigator', price: 1500, lv: 10 },
  { id: 'a-captain', type: 'avatar', name: 'Captain', price: 1500, lv: 10 },
  { id: 'a-scholar', type: 'avatar', name: 'Sea Scholar', price: 1500, lv: 10 },
  { id: 'a-storm', type: 'avatar', name: 'Storm Rider', price: 1500, lv: 10 },
  // 框（圖喺 Frames.html，名叫 fr-rope … ）
  { id: 'f-rope', type: 'frame', name: 'Rope', price: 0 },
  { id: 'f-shell', type: 'frame', name: 'Shell', price: 300 },
  { id: 'f-coral', type: 'frame', name: 'Coral', price: 300 },
  { id: 'f-silver', type: 'frame', name: 'Silver', price: 700, lv: 5 },
  { id: 'f-gold', type: 'frame', name: 'Gold', price: 1000, lv: 5 },
  { id: 'f-trident', type: 'frame', name: 'Trident', price: 1500, lv: 10 },
  // 名牌顏色
  { id: 'c-cream', type: 'color', name: 'Cream', price: 0 },
  { id: 'c-sky', type: 'color', name: 'Sky', price: 100 },
  { id: 'c-mint', type: 'color', name: 'Mint', price: 100 },
  { id: 'c-rose', type: 'color', name: 'Rose', price: 150 },
  { id: 'c-lilac', type: 'color', name: 'Lilac', price: 150 },
  { id: 'c-sand', type: 'color', name: 'Sand', price: 200 },
  { id: 'c-sunset', type: 'color', name: 'Sunset', price: 200 },
  // 名牌海景背景（圖喺 app/pics/np-*.jpg，樣喺 shell.html 嘅 BGSEA）
  { id: 'c-night', type: 'color', name: 'Night Sea', price: 1200, lv: 5 },
  { id: 'c-golden', type: 'color', name: 'Golden Sea', price: 1200, lv: 5 },
  { id: 'c-ice', type: 'color', name: 'Ice Sea', price: 1200, lv: 5 },
  { id: 'c-city', type: 'color', name: 'Lost City', price: 1200, lv: 5 },
  { id: 'c-kraken', type: 'color', name: 'Kraken Sea', price: 1500, lv: 5, krakens: 3 },
  // 稱號
  { id: 't-beginner', type: 'title', name: 'Beginner', price: 0 },
  { id: 't-level1', type: 'title', name: 'Level 1', price: 200 },
  { id: 't-level100', type: 'title', name: 'Level 100', price: 200 },
  { id: 't-npc', type: 'title', name: 'NPC', price: 200 },
  { id: 't-404', type: 'title', name: 'Error 404', price: 200 },
  { id: 't-bigbrain', type: 'title', name: 'Big Brain', price: 600 },
  { id: 't-calc', type: 'title', name: 'Human Calculator', price: 600 },
  { id: 't-boss', type: 'title', name: 'Boss Slayer', price: 600 },
  { id: 't-captain', type: 'title', name: 'Captain', price: 600 },
  { id: 't-chill', type: 'title', name: 'Chill Guy', price: 1500, lv: 10 },
  { id: 't-aura', type: 'title', name: 'Aura +9999', price: 1500, lv: 10 },
  { id: 't-goat', type: 'title', name: 'G.O.A.T.', price: 1500, lv: 10 },
  { id: 't-legend', type: 'title', name: 'Legend', price: 1500, lv: 10 }
];
/* 等級（Level）：一個學生一個總等級，XP 永遠唔會扣。
 *   每完成一個回合 +XP.round；每題第一次答啱 +XP.answer；每粒新星 +XP.newStar；
 *   嗰個島已經 3 粒星（溫習）→ 嗰回合 XP 乘 XP.mastered。答錯 0，唔扣。
 *   Lv n → n+1 要 LEVEL.base + LEVEL.step × (n − 1) XP；每升一級送 LEVEL.coins 金幣。 */
const XP = { round: 10, answer: 2, newStar: 20, mastered: 0.5 };
const LEVEL = { base: 100, step: 50, coins: 50 };
const DAILY = { n: 8, xp: 50, coins: 30 };   // 每日溫習：題數、獎勵（每日一次）；香港時間 00:00 換日
const LEVEL_TITLES = ['Deckhand', 'Sailor', 'Navigator', 'Captain', 'Sea Legend'];   // 每 5 級一個稱號
// =====================================================

const HEAD = {
  Students: ['Email', 'Class', 'Class No', 'Name', 'Joined', 'Last seen', 'Coins spent', 'Owned (do not edit)', 'Using (do not edit)', 'XP'],
  Progress: ['Email', 'Sea', 'Total stars', 'Coins', 'Questions', '1st try', '1st try %', 'Rounds', 'Best combo',
    'Islands unlocked', 'Active minutes', 'Updated', 'State (do not edit)', 'Stars at', 'Coins at'],
  Log: ['Time', 'Email', 'Class', 'Class No', 'Name', 'Sea', 'Island', 'Island name', 'Stars', '1st try', 'Questions',
    '1st try %', 'Coins earned', 'Best combo', 'Seconds', 'Round ID', 'Skills', 'XP earned', 'Wrong answers'],
  Grants: ['Time', 'Teacher', 'Email', 'Class', 'Class No', 'Name', 'Sea', 'Opened up to island', 'Islands newly opened'],
  Daily: ['Time', 'Day', 'Email', 'Class', 'Class No', 'Name', 'Sea', 'Islands', '1st try', 'Questions', '1st try %', 'Seconds', 'XP given', 'Coins given', 'Round ID', 'Wrong answers'],
  Storm: ['Time', 'Email', 'Class', 'Class No', 'Name', 'Sea', 'Level', 'Concepts (islands)', '1st try', 'Questions', '1st try %', 'Seconds', 'XP given', 'Coins given', 'Round ID', 'Wrong answers', 'By concept (island:right/questions)', 'Kraken stars (hearts left)'],
  Words: ['Time', 'Email', 'Class', 'Class No', 'Name', 'Sea', 'Word', 'Mode', 'Right', 'Picked', 'Round ID']
};
const COL_UPDATED = 11; // 0-based column of "Updated" in Progress
const COL_STATE = 12;   // 0-based column of "State" in Progress
const COL_SA = 13;      // 0-based: when the stars of this row last went up (for the leaderboard: same stars → who got them first)
const COL_CA = 14;      // 0-based: when the coins of this row last went up
const COL_ROUNDID = 16; // 1-based column of "Round ID" in Log
const COL_SPENT = 6;    // 0-based columns of the shop in Students: coins spent, items owned, items in use
const COL_OWNED = 7;
const COL_USING = 8;
const COL_XP = 9;       // 0-based column of "XP" in Students
const PASS_HOURS = 12;  // 通行證有效幾多個鐘（過咗要重新開網頁）

/* ---------- 登入 ----------
 * 學生喺網站撳「Sign in with Google」，Google 俾一張登入證明（ID token），
 * 網站送去下面 doPost 嘅 login，呢度檢查完就發一張 30 日嘅通行證；之後所有請求都用通行證。 */
const CLIENT_ID = '189239047693-k270len9a03k410aqseao19g48k5j0md.apps.googleusercontent.com';   // Google Cloud「Mathlantis」project 嘅 Client ID（公開，唔係密碼）
const SCHOOL_DOMAIN = 'frcss.edu.hk';      // 只有呢個域名嘅帳戶（同老師）入到
const APP_PASS_DAYS = 30;                  // 網站通行證有效幾多日（學生一人一部 iPad）

/* ---------- 通行證（pass）----------
 * 學生喺網站用 Google 登入，login 檢查完就發一張通行證：「email|到期時間|簽名」。
 * 之後頁面所有請求都經 api() 送返嚟，伺服器用通行證上面嘅 email 認人，唔再靠 Chrome 嘅預設帳戶
 * （同時登入幾個 Google 帳戶時，預設帳戶可能係私人 Gmail 或者另一個同學）。
 * 簽名用一條只有伺服器知嘅密碼計（第一次自動整，放喺 Script Properties），改咗 email 簽名就唔啱。 */
let PASS_EMAIL_ = '';   // this request's email from a valid pass (set by api)
function secret_() {
  const p = PropertiesService.getScriptProperties();
  let s = p.getProperty('MX_SECRET');
  if (!s) { s = Utilities.getUuid() + Utilities.getUuid(); p.setProperty('MX_SECRET', s); }
  return s;
}
function sign_(text) { return Utilities.base64EncodeWebSafe(Utilities.computeHmacSha256Signature(text, secret_())).replace(/=+$/, ''); }
function makePass_(email, hours) {
  if (!email) return '';
  const body = email + '|' + (Date.now() + (hours || PASS_HOURS) * 3600000);
  return body + '|' + sign_(body);
}
/** The email in a pass, or '' if the pass is missing, changed or out of date. */
function passEmail_(pass) {
  const m = String(pass || '').match(/^([^|]+)\|(\d+)\|([A-Za-z0-9_-]+)$/);
  if (!m || Number(m[2]) < Date.now() || sign_(m[1] + '|' + m[2]) !== m[3]) return '';
  return m[1];
}
/** Every call from the pages comes through here with the pass. */
function api(pass, fn, args) {
  const fns = { getMe: getMe, register: register, saveProgress: saveProgress, getLeaderboard: getLeaderboard, getTeacherData: getTeacherData,
    buyItem: buyItem, useItem: useItem, grantIslands: grantIslands, getAnalytics: getAnalytics,
    getDaily: getDaily, saveDaily: saveDaily, getOpenSeas: getOpenSeas, setOpenSea: setOpenSea,
    getStorm: getStorm, saveStorm: saveStorm, setStorm: setStorm, getWords: getWords, saveWords: saveWords, setWordSpell: setWordSpell, setWordOpen: setWordOpen };
  if (!fns[fn]) throw new Error('Unknown call: ' + fn);
  PASS_EMAIL_ = ''; STORM_SRC_ = null; STORM_SET_ = null;
  if (pass) {
    const e = passEmail_(pass);
    if (!e) {                    // out of date or changed: never fall back to another Google account
      if (fn === 'getMe') return { ok: false, error: 'expired', url: ScriptApp.getService().getUrl() };
      throw new Error('Please open Mathlantis again.');
    }
    PASS_EMAIL_ = e;
  }
  try { return fns[fn].apply(null, args || []); }
  finally { PASS_EMAIL_ = ''; }  // only for this one call
}

/* ---------- 入口（網頁用 fetch 送 JSON 嚟）----------
 * 請求：{ fn, args, pass }；login 就係 { fn: 'login', token }。
 * 回覆：{ ok: true, data } 或者 { ok: false, error: 'expired' | 'busy' | 'error', message }。
 * 部署：「新增部署」→ 網頁應用程式 → 執行身分：我 → 誰可以存取：任何人。
 * 安全全部靠通行證：冇有效通行證，除咗 login 乜都做唔到。 */
function doPost(e) {
  let out;
  try {
    const req = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    const fn = String(req.fn || '');
    if (fn === 'login') out = { ok: true, data: login_(req.token) };
    else if (!passEmail_(req.pass)) out = { ok: false, error: 'expired', message: 'Please sign in again.' };
    else out = { ok: true, data: api(String(req.pass), fn, Array.isArray(req.args) ? req.args : []) };
  } catch (err) {
    const msg = String((err && err.message) || err);
    out = { ok: false, error: /lock|too many|simultaneous|service invoked too many/i.test(msg) ? 'busy' : 'error', message: msg.slice(0, 200) };
  }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}
/** Check the Google sign-in (ID token) and give a long pass. */
function login_(token) {
  token = String(token || '');
  if (!token || token.length > 5000) throw new Error('Sign-in failed. Please try again.');
  const r = UrlFetchApp.fetch('https://oauth2.googleapis.com/tokeninfo?id_token=' + encodeURIComponent(token), { muteHttpExceptions: true });
  if (r.getResponseCode() !== 200) throw new Error('Sign-in failed. Please try again.');
  const t = JSON.parse(r.getContentText());
  const email = String(t.email || '').trim().toLowerCase();
  const issOk = t.iss === 'accounts.google.com' || t.iss === 'https://accounts.google.com';
  const verified = t.email_verified === true || t.email_verified === 'true';
  if (t.aud !== CLIENT_ID || !issOk || !verified || !(Number(t.exp) * 1000 > Date.now()) || !email) throw new Error('Sign-in failed. Please try again.');
  const school = t.hd === SCHOOL_DOMAIN && email.slice(-(SCHOOL_DOMAIN.length + 1)) === '@' + SCHOOL_DOMAIN;
  if (!school && !isTeacherEmail_(email)) throw new Error('Please use your school Google account.');
  const gname = cleanName_(t.name);
  if (gname) { try { useGoogleName_(email, gname); } catch (e) { } }   // never stop a sign-in because of this
  return { pass: makePass_(email, APP_PASS_DAYS * 24), email: email, days: APP_PASS_DAYS, name: schoolName_(gname) };
}
/** A name with no extra spaces, at most 40 letters. */
function cleanName_(n) {
  return String(n || '').replace(/\s+/g, ' ').trim().slice(0, 40);
}
/**
 * 學生見到嘅名：只用中文名（2026年12月）。
 * 學校嘅 Google 名係「班 學號 英文名 中文名 年份」，例如 3A 01 CHAN TAI MING 陳大明 26-27 → 陳大明。
 * 冇中文名：拎走前面嘅班同學號、後面嘅年份，用英文名。Students 表 D 欄照舊儲全名。
 */
function schoolName_(n) {
  n = cleanName_(n);
  if (!n) return '';
  const han = n.match(/[\u3400-\u9FFF\uF900-\uFAFF\u{20000}-\u{2FA1F}]+(?:[·・][\u3400-\u9FFF]+)*/gu);
  if (han) return han.join('');
  const en = n.replace(/^\d[A-Za-z]\s*\d{0,2}\s+/, '').replace(/\s+\d{2}\s*[-–]\s*\d{2}$/, '').trim();
  return en || n;
}
/**
 * 學生個名用 Google 帳戶嘅名（學校已經改好）：每次登入都寫返落 Students 表 D 欄。
 * 未登記嘅學生，個名會留喺 cache，登記嗰陣用。
 */
function useGoogleName_(email, name) {
  try { CacheService.getScriptCache().put('gn_' + email, name, 21600); } catch (e) { }
  const st = table_('Students'), i = findRow_(st.v, email);
  if (i > 0 && String(st.v[i][3]) !== name) {
    withLock_(function () {
      const again = table_('Students'), j = findRow_(again.v, email);
      if (j > 0) again.sh.getRange(j + 1, 4).setValue(safeCell_(name));
    });
  }
}
/** Text a student typed must never start a formula in the sheet. */
function safeCell_(s) {
  s = String(s == null ? '' : s);
  return /^[=+\-@\t\r]/.test(s) ? "'" + s : s;
}
/** The skill tags of one round, e.g. {"S3-CH4.solve.linear":[3,2]} = 3 questions, 2 right first time. */
function skillsCell_(sk) {
  if (!sk || typeof sk !== 'object') return '';
  const o = {};
  let n = 0;
  Object.keys(sk).forEach(function (k) {
    if (n >= 30 || !/^[A-Za-z0-9.\-]{1,60}$/.test(k) || !Array.isArray(sk[k])) return;
    const q = Math.max(0, Math.min(99, Math.round(Number(sk[k][0]) || 0))), f = Math.max(0, Math.min(q, Math.round(Number(sk[k][1]) || 0)));
    if (q) { o[k] = [q, f]; n++; }
  });
  return n ? JSON.stringify(o) : '';
}
/* ---------- levels ---------- */
function levelOf_(cls) { const m = String(cls || '').match(/^\s*(\d)/); return m ? 'S' + m[1] : ''; }
/** May this account open / save this sea? Teachers: every sea. Students: only the seas of their own level (3C → S3). */
function levelOk_(sea, email) {
  if (!SEAS[sea] || isTeacherEmail_(email)) return true;
  const st = table_('Students'), i = email ? findRow_(st.v, email) : -1;
  const lv = i > 0 ? levelOf_(st.v[i][1]) : '';
  return !lv || seaOpen_(sea, lv);             // not registered yet: allowed (they choose a class first)
}
function levels_() { const o = []; Object.keys(SEAS).forEach(function (id) { if (o.indexOf(SEAS[id].level) < 0) o.push(SEAS[id].level); }); return o.sort(); }

/* ---------- which levels may play each sea ----------
   Every sea is always open to its own level (SEAS[…].level), except the seas marked closed: true (new seas): nobody sees them until
   the teacher opens them, also for their own level. On the Teacher page (Seas) the teacher can also open it to other
   levels, e.g. S4-CH2 for S5 revision. Kept in Script Properties as { seaId: ['S5', …] }. */
let OPEN_MAP_ = null;
function openMap_() {
  if (OPEN_MAP_) return OPEN_MAP_;
  try { OPEN_MAP_ = JSON.parse(PropertiesService.getScriptProperties().getProperty('OPEN_SEAS') || '{}') || {}; } catch (e) { OPEN_MAP_ = {}; }
  return OPEN_MAP_;
}
function seaLevels_(id) {
  if (!SEAS[id]) return [];
  const own = SEAS[id].level, shut = !!SEAS[id].closed, set = openMap_()[id] || [];
  const extra = set.filter(function (l) { return l !== own && levels_().indexOf(l) >= 0; });
  return (!shut || set.indexOf(own) >= 0 ? [own] : []).concat(extra);
}
function seaOpen_(id, lv) { return !!lv && !(SEAS[id] && SEAS[id].test) && seaLevels_(id).indexOf(lv) >= 0; }   // test seas: teachers only
function seasFor_(lv) { return Object.keys(SEAS).filter(function (id) { return seaOpen_(id, lv); }); }
/** Teacher page → Seas: every sea with the levels it is open to. */
function getOpenSeas() {
  if (!isTeacher_()) throw new Error('Teachers only.');
  return { levels: levels_(), seas: Object.keys(SEAS).map(function (id) { return { id: id, name: SEAS[id].name, title: SEAS[id].title, level: SEAS[id].level, fixed: !SEAS[id].closed, open: seaLevels_(id) }; }), spell: wordSpell_(), words: wordChapters_(true, '') };
}
/** Teacher: open (on = true) or close one sea for one more level. The own level can only be closed for a sea marked closed: true. */
function setOpenSea(sea, level, on) {
  if (!isTeacher_()) throw new Error('Teachers only.');
  if (!SEAS[sea]) throw new Error('Unknown sea: ' + sea);
  level = String(level || '');
  if (levels_().indexOf(level) < 0) throw new Error('Unknown level: ' + level);
  if (level === SEAS[sea].level && !SEAS[sea].closed) return getOpenSeas();
  return withLock_(function () {
    const props = PropertiesService.getScriptProperties();
    let m = {}; try { m = JSON.parse(props.getProperty('OPEN_SEAS') || '{}') || {}; } catch (e) { }
    const list = (m[sea] || []).filter(function (l) { return l !== level; });
    if (on) list.push(level);
    if (list.length) m[sea] = list.sort(); else delete m[sea];
    props.setProperty('OPEN_SEAS', JSON.stringify(m));
    OPEN_MAP_ = m;
    clearBoards_(level);
    return getOpenSeas();
  });
}

/** This player's saved progress in every sea: { seaId: state }. */
/** Coins this player earned in Word Scrolls (the WORDS row of Progress). */
function wordCoins_(email, pr) {
  pr = pr || table_('Progress').v;
  const j = findRow_(pr, email, WORD_COIN_ROW);
  return j > 0 ? Number(pr[j][3]) || 0 : 0;
}
function progressOf_(pr, email) {
  const out = {};
  for (let i = 1; i < pr.length; i++) {
    const sea = String(pr[i][1]);
    if (String(pr[i][0]).trim().toLowerCase() !== email || !SEAS[sea]) continue;
    try { out[sea] = cleanState_(JSON.parse(pr[i][COL_STATE]), SEAS[sea].islands.length); } catch (err) { }
  }
  return out;
}
/** The seas this player can see, each with the player's stars, islands and coins (for the Harbour, top bar, Progress). */
function seaList_(teacher, profile, mine) {
  const lv = levelOf_(profile && profile.cls);
  if (!teacher && !lv) return [];
  return Object.keys(SEAS).filter(function (id) { return teacher || seaOpen_(id, lv); }).map(function (id) {
    const c = SEAS[id], s = mine[id] || cleanState_({}, c.islands.length);
    return { id: id, name: c.name, title: c.title, level: c.level || '', levels: seaLevels_(id), icon: c.icon || '?', color: c.color || '#3E8EDE', islands: c.islands,
      stars: s.stars, unlocked: s.unlocked, q: s.q, first: s.first, coins: s.coins, acc: s.acc, best: s.bestCombo, extraQ: s.extraQ, extraF: s.extraF,
      seen: s.seen, rounds: s.rounds };   // seen + rounds: the page can open any sea at once from this copy
  });
}

/* ---------- helpers ---------- */
function email_() {
  if (PASS_EMAIL_) return PASS_EMAIL_;
  try { return String(Session.getActiveUser().getEmail() || '').trim().toLowerCase(); } catch (e) { return ''; }
}
function owner_() {
  try { return String(Session.getEffectiveUser().getEmail() || '').trim().toLowerCase(); } catch (e) { return ''; }
}
function isTeacherEmail_(email) {
  return !!email && (email === owner_() || TEACHER_EMAILS.map(function (x) { return String(x).trim().toLowerCase(); }).indexOf(email) >= 0);
}
function isTeacher_() { return isTeacherEmail_(email_()); }
function ss_() { return SpreadsheetApp.getActive(); }
function sh_(name) { return ss_().getSheetByName(name); }
function ensureSheets_() {
  // checking every table on every call is slow: once it has passed, skip it for 6 hours (a new column in HEAD checks again at once)
  const cache = CacheService.getScriptCache(), key = 'sheets_ok_' + Object.keys(HEAD).map(function (k) { return k + HEAD[k].length; }).join('_');
  try { if (cache.get(key)) return; } catch (e) { }
  const ss = ss_();
  Object.keys(HEAD).forEach(function (name) {
    let sh = ss.getSheetByName(name);
    const head = HEAD[name];
    if (!sh) {
      sh = ss.insertSheet(name);
      sh.getRange(1, 1, 1, head.length).setValues([head]).setFontWeight('bold').setBackground('#0F2438').setFontColor('#F6EBD0');
      sh.setFrozenRows(1);
    } else if (sh.getLastColumn() < head.length) {          // an older sheet: add the new columns at the end
      const from = Math.max(1, sh.getLastColumn() + 1);
      sh.getRange(1, from, 1, head.length - from + 1).setValues([head.slice(from - 1)]).setFontWeight('bold').setBackground('#0F2438').setFontColor('#F6EBD0');
    }
  });
  try { cache.put(key, '1', 21600); } catch (e) { }
}
function table_(name) { const sh = sh_(name); return { sh: sh, v: sh.getDataRange().getValues() }; }
function findRow_(v, email, sea) {
  for (let i = 1; i < v.length; i++) {
    if (String(v[i][0]).trim().toLowerCase() === email && (sea === undefined || String(v[i][1]) === sea)) return i;
  }
  return -1;
}
function profileFrom_(row) {
  const cls = String(row[1] || '').trim(), name = schoolName_(row[3]);
  if (!cls || !name) return null;
  return { cls: cls, no: row[2] === '' ? '' : Number(row[2]) || String(row[2]), name: name };
}
function ms_(d) { return d instanceof Date ? d.getTime() : (d ? new Date(d).getTime() || 0 : 0); }
function withLock_(fn) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try { return fn(); } finally { lock.releaseLock(); }
}

/* ---------- progress state: clean and merge ---------- */
function cleanState_(st, n) {
  st = st || {};
  const arr = function (a, f) { const out = []; for (let i = 0; i < n; i++) out.push(f(Array.isArray(a) ? a[i] : undefined)); return out; };
  const num = function (x, max) { x = Number(x); return isFinite(x) && x > 0 ? Math.min(Math.round(x), max) : 0; };
  const o = {
    v: 1,
    unlocked: arr(st.unlocked, function (x) { return !!x; }),
    seen: arr(st.seen, function (x) { return !!x; }),
    stars: arr(st.stars, function (x) { return num(x, 3); }),
    q: arr(st.q, function (x) { return num(x, 1e6); }),
    first: arr(st.first, function (x) { return num(x, 1e6); }),
    rounds: arr(st.rounds, function (x) { return num(x, 1e6); }),
    coins: num(st.coins, 1e8), bestCombo: num(st.bestCombo, 1e4), acc: num(st.acc, 1e10),
    extraQ: num(st.extraQ, 1e6), extraF: num(st.extraF, 1e6),
    since: num(st.since, 1e14) || Date.now(), sound: st.sound !== false
  };
  o.unlocked[0] = true;
  o.first = o.first.map(function (f, i) { return Math.min(f, o.q[i]); });
  return o;
}
function merge_(a, b, n) {
  if (!a) return b;
  const o = {};
  ['unlocked', 'seen'].forEach(function (k) { o[k] = []; for (let i = 0; i < n; i++) o[k].push(!!(a[k][i] || b[k][i])); });
  ['stars', 'q', 'first', 'rounds'].forEach(function (k) { o[k] = []; for (let i = 0; i < n; i++) o[k].push(Math.max(a[k][i], b[k][i])); });
  ['coins', 'bestCombo', 'acc', 'extraQ', 'extraF'].forEach(function (k) { o[k] = Math.max(a[k], b[k]); });
  o.v = 1; o.since = Math.min(a.since || b.since, b.since || a.since); o.sound = b.sound;
  return o;
}
function sum_(a) { return a.reduce(function (x, y) { return x + y; }, 0); }
function progressRow_(email, sea, s, starsAt, coinsAt) {
  const q = sum_(s.q) + s.extraQ, f = sum_(s.first) + s.extraF;
  return [email, sea, sum_(s.stars), s.coins, q, f, q ? Math.round(f / q * 100) : '', sum_(s.rounds), s.bestCombo,
    s.unlocked.filter(function (x) { return x; }).length, Math.round(s.acc / 60000), new Date(), JSON.stringify(s), starsAt || '', coinsAt || ''];
}
/** Coins for one finished round — the same rule for every sea and every island. */
function roundCoins_(starsBefore, starsNow, first, n) {
  const fresh = Math.max(0, starsNow - starsBefore), perfect = n > 0 && first >= n, answers = first * COINS.answer;
  const a = fresh ? { newStars: fresh, stars: fresh * COINS.newStar, practice: 0, perfect: 0 }
    : { newStars: 0, stars: 0, practice: COINS.practice, perfect: perfect ? COINS.perfect : 0 };
  a.right = first; a.answers = answers;
  a.coins = a.stars + a.practice + a.perfect + answers;
  return a;
}

/* ---------- level ---------- */
/** XP for one finished round. starsBefore = best stars of this island before the round. */
function roundXp_(starsBefore, starsNow, first) {
  const fresh = Math.max(0, starsNow - starsBefore);
  const x = XP.round + XP.answer * Math.max(0, first) + XP.newStar * fresh;
  return starsBefore >= 3 ? Math.floor(x * XP.mastered) : x;
}
/** Total XP → { xp, level, into (XP inside this level), need (XP for the next level), title } */
function levelInfo_(xp) {
  xp = Math.max(0, Math.floor(Number(xp) || 0));
  let lv = 1, into = xp, need = LEVEL.base;
  while (into >= need && lv < 999) { into -= need; lv++; need = LEVEL.base + LEVEL.step * (lv - 1); }
  return { xp: xp, level: lv, into: into, need: need, title: LEVEL_TITLES[Math.min(LEVEL_TITLES.length - 1, Math.floor((lv - 1) / 5))] };
}

/* ---------- shop: what a player owns and uses ---------- */
const SHOP_TYPES_ = ['avatar', 'frame', 'color', 'title'];
function shopItem_(id) { for (let i = 0; i < SHOP.length; i++) if (SHOP[i].id === id) return SHOP[i]; return null; }
function shopFree_(type) { for (let i = 0; i < SHOP.length; i++) if (SHOP[i].type === type && !(Number(SHOP[i].price) > 0)) return SHOP[i].id; return ''; }
/** A Students row → { spent, owned: [ids], using: {frame, color, title} } (free items are always owned). */
function shopOf_(row) {
  row = row || [];
  const spent = Math.max(0, Math.round(Number(row[COL_SPENT]) || 0));
  const owned = [];
  SHOP.forEach(function (it) { if (!(Number(it.price) > 0)) owned.push(it.id); });
  String(row[COL_OWNED] || '').split(/[\s,]+/).forEach(function (id) { if (shopItem_(id) && owned.indexOf(id) < 0) owned.push(id); });
  let u = {};
  try { u = JSON.parse(row[COL_USING] || '{}') || {}; } catch (e) { u = {}; }
  const using = {};
  SHOP_TYPES_.forEach(function (t) {
    const it = shopItem_(u[t]);
    using[t] = it && it.type === t && owned.indexOf(it.id) >= 0 ? it.id : t === 'avatar' ? '' : shopFree_(t);   // avatar '' = picked by the page from the name
  });
  return { spent: spent, owned: owned, using: using };
}
/** Coins this player has earned (all their seas added up, the same seas the top bar adds up).
 *  Only columns A–D of Progress are read (not the big State column), so buying stays quick. */
function earnedOf_(email, teacher, lv) {
  const sh = sh_('Progress'), last = sh.getLastRow();
  if (last < 2) return 0;
  const pr = sh.getRange(2, 1, last - 1, 4).getValues();
  let c = 0;
  for (let i = 0; i < pr.length; i++) {
    const sea = String(pr[i][1]);
    if (String(pr[i][0]).trim().toLowerCase() !== email) continue;
    if (sea === WORD_COIN_ROW) { c += Number(pr[i][3]) || 0; continue; }   // Word Scrolls coins always count
    if (!SEAS[sea]) continue;
    if (!teacher && !seaOpen_(sea, lv)) continue;
    c += Number(pr[i][3]) || 0;
  }
  return c;
}
/** How many different Krakens this player has beaten: one for each sea, beating the same one again does not count. Beaten = the game's own rule ("KRAKEN DEFEATED!"): 60% right the first time.
 *  Kept in the cache for 6 hours; a new fight clears it (saveStorm). */
function krakenWins_(email) {
  if (!email) return 0;
  const cache = CacheService.getScriptCache(), key = 'kw_' + email, hit = cache.get(key);
  if (hit !== null) return Number(hit) || 0;
  const seas = {};
  stormRows_().forEach(function (d) { if (d[1] === email && SEAS[d[2]] && d[6] > 0 && d[5] >= Math.ceil(d[6] * 0.6)) seas[d[2]] = 1; });
  const n = Object.keys(seas).length;
  cache.put(key, String(n), 21600);
  return n;
}
/** What the page needs: the price list and this player's shop. */
function shopOut_(s) {
  return { items: SHOP.map(function (it) { return { id: it.id, type: it.type, name: it.name, price: Math.max(0, Math.round(Number(it.price) || 0)), lv: Math.max(0, Math.round(Number(it.lv) || 0)), kr: Math.max(0, Math.round(Number(it.krakens) || 0)) }; }),
    spent: s.spent, owned: s.owned, using: s.using };
}
function shopFor_(row) { return shopOut_(shopOf_(row)); }
/** The leaderboard of this player's level must be worked out again (a new frame / colour / title). */
function clearBoards_(lv) {
  if (!lv) return;
  const keys = ['lb_ALL_' + lv];
  seasFor_(lv).forEach(function (id) { keys.push('lb_' + id + '_' + lv); });
  CacheService.getScriptCache().removeAll(keys);
}
/** This player's row in Students for the shop (a teacher without a row gets one, so teachers can try the shop). */
function shopRow_(st, email) {
  let i = findRow_(st.v, email);
  if (i > 0) return i;
  if (!isTeacherEmail_(email)) throw new Error('Please start at the Harbour first.');
  st.sh.appendRow([email, '', '', '', new Date(), new Date(), 0, '', '']);
  st.v = st.sh.getDataRange().getValues();
  return findRow_(st.v, email);
}
function saveShop_(st, i, s) {
  st.sh.getRange(i + 1, COL_SPENT + 1, 1, 3).setValues([[s.spent, s.owned.filter(function (id) { return Number((shopItem_(id) || {}).price) > 0; }).join(', '), JSON.stringify(s.using)]]);
}

/* ================= called from the game ================= */

/** Who is this, and what have they done so far? */
function getMe(sea) {
  ensureSheets_();
  const email = email_();
  const url = ScriptApp.getService().getUrl();
  if (!email) return { ok: false, error: 'signin', url: url };
  const teacher = isTeacher_();
  const st = table_('Students'), i = findRow_(st.v, email);
  const profile = i > 0 ? profileFrom_(st.v[i]) : null;
  if (!profile && ONLY_ROSTER && !teacher) return { ok: false, error: 'roster', email: email, url: url };
  if (SEAS[sea] && profile && !teacher && !seaOpen_(sea, levelOf_(profile.cls))) return { ok: false, error: 'level', email: email, cls: profile.cls, url: url };
  if (i > 0 && Date.now() - ms_(st.v[i][5]) > 10 * 60000) st.sh.getRange(i + 1, 6).setValue(new Date());   // Last seen: at most every 10 minutes (a write is slow)
  const prv = table_('Progress').v, mine = progressOf_(prv, email);
  return {
    ok: true, email: email, teacher: teacher, profile: profile, classes: CLASSES,
    state: SEAS[sea] && mine[sea] ? mine[sea] : null,
    seas: seaList_(teacher, profile, mine), url: url,
    teacherUrl: teacher ? url + '?page=teacher' : '',
    shop: shopFor_(i > 0 ? st.v[i] : null),
    level: levelInfo_(i > 0 ? st.v[i][COL_XP] : 0),
    wordCoins: wordCoins_(email, prv),
    krakens: krakenWins_(email)
  };
}

/** First visit: the student tells us class, class number and name. */
function register(p) {
  const email = email_();
  if (!email) throw new Error('Please sign in with your school Google account.');
  const cls = String(p && p.cls || '').trim().toUpperCase();
  const no = Math.round(Number(p && p.no));
  let name = '';
  try { name = cleanName_(CacheService.getScriptCache().get('gn_' + email)); } catch (e) { }
  if (!name) name = cleanName_(p && p.name);                 // old page: the student typed it
  if (CLASSES.indexOf(cls) < 0) throw new Error('Choose your class.');
  if (!(no >= 1 && no <= 45)) throw new Error('Choose your class number.');
  if (name.length < 2) throw new Error('Please sign in again.');
  return withLock_(function () {
    const st = table_('Students'), i = findRow_(st.v, email);
    if (i > 0) {
      const cur = profileFrom_(st.v[i]);
      if (cur) return cur;                                  // keep what the teacher typed
      st.sh.getRange(i + 1, 2, 1, 3).setValues([[cls, no, safeCell_(name)]]);
    } else {
      st.sh.appendRow([email, cls, no, safeCell_(name), new Date(), new Date()]);
    }
    return { cls: cls, no: no, name: schoolName_(name) };
  });
}

/**
 * Save progress. When a round has just finished, also add one Log row and give the coins for it.
 * Coins are worked out HERE only (the game never adds coins itself), so leaving a round early gives nothing.
 */
function saveProgress(sea, state, round) {
  const email = email_();
  if (!email) throw new Error('Please sign in with your school Google account.');
  const conf = SEAS[sea];
  if (!conf) throw new Error('Unknown sea: ' + sea);
  if (!levelOk_(sea, email)) throw new Error('This sea is not for your class.');
  const n = conf.islands.length;
  return withLock_(function () {
    const pr = table_('Progress'), j = findRow_(pr.v, email, sea), prev = j > 0 ? pr.v[j] : null;
    let old = null;
    if (prev) { try { old = cleanState_(JSON.parse(prev[COL_STATE]), n); } catch (e) { old = null; } }
    const merged = merge_(old, cleanState_(state, n), n);
    merged.coins = old ? old.coins : 0;                     // the game's own coin number is never trusted
    let logged = false, award = null, level = null;
    if (round && round.id) {
      const id = String(round.id).slice(0, 40), cache = CacheService.getScriptCache();
      if (!cache.get('r_' + id) && !roundLogged_(id)) {
        const isl = Math.max(0, Math.min(n - 1, Math.round(Number(round.island) || 0)));
        const rn = Math.max(0, Math.round(Number(round.n) || 0)), rf = Math.max(0, Math.min(rn, Math.round(Number(round.first) || 0)));
        const rs = Math.max(0, Math.min(3, Math.round(Number(round.stars) || 0)));
        const before = old ? old.stars[isl] : 0;
        award = roundCoins_(before, rs, rf, rn);
        award.xp = roundXp_(before, rs, rf);
        award.levelCoins = 0;
        const st = table_('Students'), si = findRow_(st.v, email);
        if (si > 0) {                                        // XP lives in Students (one total per student)
          const xp0 = Math.max(0, Number(st.v[si][COL_XP]) || 0), a = levelInfo_(xp0), b = levelInfo_(xp0 + award.xp);
          st.sh.getRange(si + 1, COL_XP + 1).setValue(xp0 + award.xp);
          if (b.level > a.level) { award.levelUp = b.level; award.levelCoins = (b.level - a.level) * LEVEL.coins; }
          level = b;
        }
        merged.coins += award.coins + award.levelCoins;
        appendLog_(email, sea, conf, round, id, award.coins + award.levelCoins, award.xp);
        cache.put('r_' + id, '1', 21600);
        logged = true;
      }
    }
    // when did the stars / coins of this sea last go up? (same score on the leaderboard → who got it first)
    const now = Date.now();
    const starsAt = sum_(merged.stars) > (old ? sum_(old.stars) : 0) ? now : (prev ? prev[COL_SA] : '');
    const coinsAt = merged.coins > (old ? old.coins : 0) ? now : (prev ? prev[COL_CA] : '');
    const row = progressRow_(email, sea, merged, starsAt, coinsAt);
    if (j > 0) pr.sh.getRange(j + 1, 1, 1, row.length).setValues([row]); else pr.sh.appendRow(row);
    seaLevels_(sea).forEach(function (l) { CacheService.getScriptCache().removeAll(['lb_' + sea + '_' + l, 'lb_ALL_' + l]); });
    return { ok: true, state: merged, logged: logged, award: award, level: level };
  });
}
function roundLogged_(id) {
  const sh = sh_('Log'), last = sh.getLastRow();
  if (last < 2) return false;
  const from = Math.max(2, last - 299), ids = sh.getRange(from, COL_ROUNDID, last - from + 1, 1).getValues();
  return ids.some(function (r) { return String(r[0]) === id; });
}
/** The first wrong answers of one round, for the teacher: [[question prompt, answer picked, right answer], …] as short text. */
function wrongsCell_(w) {
  if (!Array.isArray(w)) return '';
  const out = w.slice(0, 40).map(function (x) {
    return Array.isArray(x) ? x.slice(0, 3).map(function (t) { return String(t == null ? '' : t).replace(/\s+/g, ' ').trim().slice(0, 80); }) : null;
  }).filter(function (x) { return x && x[1]; });
  return out.length ? JSON.stringify(out) : '';
}
function appendLog_(email, sea, conf, r, id, coins, xp) {
  const st = table_('Students'), i = findRow_(st.v, email), p = i > 0 ? profileFrom_(st.v[i]) || {} : {};
  const isl = Math.max(0, Math.min(conf.islands.length - 1, Math.round(Number(r.island) || 0)));
  const n = Math.max(0, Math.round(Number(r.n) || 0)), f = Math.max(0, Math.min(n, Math.round(Number(r.first) || 0)));
  sh_('Log').appendRow([new Date(), email, p.cls || '', p.no || '', p.name || '', sea, isl + 1, conf.islands[isl],
    Math.max(0, Math.min(3, Math.round(Number(r.stars) || 0))), f, n, n ? Math.round(f / n * 100) : '',
    Math.max(0, Math.round(Number(coins) || 0)), Math.max(0, Math.round(Number(r.best) || 0)), Math.max(0, Math.round(Number(r.sec) || 0)), id, skillsCell_(r.skills), Math.max(0, Math.round(Number(xp) || 0)), wrongsCell_(r.wrongs)]);
}

/**
 * Shop: buy one item with coins. The price and the coins left are checked HERE, never by the page.
 * A bought item is put on straight away. Returns { ok, shop } (the same shop as getMe gives).
 */
function buyItem(id) {
  const email = email_();
  if (!email) throw new Error('Please sign in with your school Google account.');
  const it = shopItem_(String(id || ''));
  if (!it) throw new Error('This item is not in the shop.');
  return withLock_(function () {
    const st = table_('Students'), i = shopRow_(st, email), teacher = isTeacherEmail_(email);
    const lv = levelOf_(st.v[i][1]), s = shopOf_(st.v[i]), price = Math.max(0, Math.round(Number(it.price) || 0));
    if (s.owned.indexOf(it.id) < 0) {
      const need = Math.max(0, Math.round(Number(it.lv) || 0));
      if (need && !teacher && levelInfo_(st.v[i][COL_XP]).level < need) throw new Error('Reach Lv ' + need + ' first.');
      const kr = Math.max(0, Math.round(Number(it.krakens) || 0));
      if (kr && !teacher && krakenWins_(email) < kr) throw new Error('Beat ' + kr + ' Krakens first.');
      const left = earnedOf_(email, teacher, lv) - s.spent;
      if (price > left) throw new Error('Not enough coins.');
      s.spent += price;
      s.owned.push(it.id);
    }
    s.using[it.type] = it.id;
    saveShop_(st, i, s);
    clearBoards_(lv);
    return { ok: true, shop: shopOut_(s) };
  });
}
/** Shop: put on an item this player already owns. */
function useItem(id) {
  const email = email_();
  if (!email) throw new Error('Please sign in with your school Google account.');
  const it = shopItem_(String(id || ''));
  if (!it) throw new Error('This item is not in the shop.');
  return withLock_(function () {
    const st = table_('Students'), i = shopRow_(st, email), s = shopOf_(st.v[i]);
    if (s.owned.indexOf(it.id) < 0) throw new Error('Buy it first.');
    s.using[it.type] = it.id;
    saveShop_(st, i, s);
    clearBoards_(levelOf_(st.v[i][1]));
    return { ok: true, shop: shopOut_(s) };
  });
}

/**
 * Leaderboard. scope = 'ALL' (every sea of one level added up) or a sea id.
 * Only students of one level are on it: a student's own level; a teacher picks the level.
 * Each row: class, number, name, stars, coins (earned, never lowered by the shop), when the stars / coins last went up (sa / ca),
 * and the name plate from the shop: avatar (a, '' = picked from the name), frame (f), colour (c), title (t).
 */
function getLeaderboard(scope, level) {
  const me = email_();
  if (!me) throw new Error('Please sign in with your school Google account.');
  let lv;
  if (isTeacherEmail_(me)) { lv = String(level || ''); if (levels_().indexOf(lv) < 0) lv = levels_()[0]; }
  else { const st = table_('Students'), i = findRow_(st.v, me); lv = i > 0 ? levelOf_(st.v[i][1]) : ''; }
  if (scope !== 'ALL' && !seaOpen_(scope, lv)) scope = 'ALL';
  const cache = CacheService.getScriptCache(), key = 'lb_' + scope + '_' + lv;
  let rows, hit = cache.get(key);
  if (hit) rows = JSON.parse(hit);
  else { rows = buildBoard_(scope, lv); cache.put(key, JSON.stringify(rows), 60); }
  return {
    scope: scope, level: lv,
    rows: rows.map(function (r) { return { cls: r.cls, no: r.no, name: r.name, stars: r.stars, coins: r.coins, sa: r.sa, ca: r.ca, a: r.a || '', f: r.f, c: r.c, t: r.t, xp: r.xp || 0, lv: levelInfo_(r.xp).level, me: r.e === me }; }),
    at: Date.now()
  };
}
function buildBoard_(scope, lv) {
  const people = {}, st = table_('Students').v;
  for (let i = 1; i < st.length; i++) {
    const e = String(st[i][0]).trim().toLowerCase(), p = profileFrom_(st[i]);
    if (e && p && !isTeacherEmail_(e) && levelOf_(p.cls) === lv) {
      const u = shopOf_(st[i]).using;
      people[e] = { e: e, cls: p.cls, no: p.no, name: p.name, stars: 0, coins: 0, sa: 0, ca: 0, a: u.avatar, f: u.frame, c: u.color, t: u.title, xp: Math.max(0, Number(st[i][COL_XP]) || 0) };
    }
  }
  const seas = scope === 'ALL' ? seasFor_(lv) : [scope];
  const pr = table_('Progress').v;
  for (let i = 1; i < pr.length; i++) {
    const e = String(pr[i][0]).trim().toLowerCase(), p = people[e];
    if (!p || seas.indexOf(String(pr[i][1])) < 0) continue;
    const s = Number(pr[i][2]) || 0, c = Number(pr[i][3]) || 0;
    p.stars += s; p.coins += c;
    if (s) p.sa = Math.max(p.sa, ms_(pr[i][COL_SA]));        // no time yet (older rows): counts as early
    if (c) p.ca = Math.max(p.ca, ms_(pr[i][COL_CA]));
  }
  return Object.keys(people).map(function (k) { return people[k]; });
}

/* ================= called from the teacher page ================= */
function getTeacherData(sea) {
  if (!isTeacher_()) throw new Error('Teachers only.');
  ensureSheets_();
  sea = SEAS[sea] ? sea : Object.keys(SEAS)[0];
  const conf = SEAS[sea], n = conf.islands.length;
  const students = [], idx = {};
  const st = table_('Students').v;
  for (let i = 1; i < st.length; i++) {
    const e = String(st[i][0]).trim().toLowerCase();
    if (!e || idx[e] !== undefined || isTeacherEmail_(e)) continue;
    const p = profileFrom_(st[i]) || { cls: '', no: '', name: '' };
    if (p.cls && !seaOpen_(sea, levelOf_(p.cls))) continue;      // only students of the levels this sea is open to
    idx[e] = students.length;
    const lvi = levelInfo_(st[i][COL_XP]);
    students.push({ email: e, cls: p.cls, no: p.no, name: p.name, joined: ms_(st[i][4]), lastSeen: ms_(st[i][5]), state: null, updated: 0, xp: lvi.xp, level: lvi.level });
  }
  const pr = table_('Progress').v;
  for (let i = 1; i < pr.length; i++) {
    const e = String(pr[i][0]).trim().toLowerCase();
    if (String(pr[i][1]) !== sea || idx[e] === undefined) continue;
    try { students[idx[e]].state = cleanState_(JSON.parse(pr[i][COL_STATE]), n); } catch (err) { }
    students[idx[e]].updated = ms_(pr[i][COL_UPDATED]);
  }
  const log = [], lg = table_('Log').v;
  for (let i = 1; i < lg.length; i++) {
    const e = String(lg[i][1]).trim().toLowerCase();
    if (String(lg[i][5]) !== sea || idx[e] === undefined) continue;
    // [time, student index, island (0-based), stars, 1st try, questions, coins, seconds]
    log.push([ms_(lg[i][0]), idx[e], (Number(lg[i][6]) || 1) - 1, Number(lg[i][8]) || 0, Number(lg[i][9]) || 0, Number(lg[i][10]) || 0, Number(lg[i][12]) || 0, Number(lg[i][14]) || 0]);
  }
  const classes = CLASSES.filter(function (c) { return seaOpen_(sea, levelOf_(c)); });
  return {
    sea: sea, seaName: conf.name, title: conf.title, islands: conf.islands, classes: classes,
    seas: Object.keys(SEAS).map(function (id) { return { id: id, name: SEAS[id].name, title: SEAS[id].title, level: SEAS[id].level }; }),
    students: students, log: log, sheetUrl: ss_().getUrl(), gameUrl: ScriptApp.getService().getUrl() + '?sea=' + encodeURIComponent(sea), now: Date.now()
  };
}

/* ================= 每日溫習 (Daily review) =================
 * Every day (Hong Kong time) each student gets one chapter and 8 questions from islands they have already cleared:
 * about half from their weakest islands (lowest first-try %), half from the islands they have not practised for longest.
 * The plan only uses rounds from BEFORE today, so it stays the same all day on every iPad.
 * The first finished review of the day gives DAILY.xp XP and DAILY.coins coins (coins go to that chapter, like a round).
 * Each finished review is one row in the Daily sheet. No streak counter. */
function hkDay_(t) { const ms = t instanceof Date ? t.getTime() : Number(t) || Date.now(); return new Date(ms + 8 * 3600000).toISOString().slice(0, 10); }   // Hong Kong = UTC+8, no summer time
function hash_(str) { let h = 2166136261; str = String(str); for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
const isBossName_ = nm => /boss/i.test(String(nm || ''));
/** The last Daily rows (newest at the end): [time ms, day, email, sea, islands "1,3", 1st try, questions, xp, coins, id]. */
function dailyRows_(max) {
  const sh = sh_('Daily'), last = sh ? sh.getLastRow() : 0;
  if (last < 2) return [];
  const from = Math.max(2, last - (max || 3000) + 1);
  return sh.getRange(from, 1, last - from + 1, 15).getValues().map(function (r) {
    return [ms_(r[0]), hkDay_(r[0]), String(r[2]).trim().toLowerCase(), String(r[6]), String(r[7]), Number(r[8]) || 0, Number(r[9]) || 0, Number(r[12]) || 0, Number(r[13]) || 0, String(r[14])];
  });
}
/** Today's plan for one student: { day, sea, items: [[island (0-based), questions], …], n } or { day, none: true }. */
function dailyPlan_(email, lv, teacher, day) {
  const cache = CacheService.getScriptCache(), ck = 'dp_' + email + '_' + day;
  try { const hit = cache.get(ck); if (hit) return JSON.parse(hit); } catch (e) { }
  const ids = Object.keys(SEAS).filter(function (id) { return !SEAS[id].noDaily && (teacher || seaOpen_(id, lv)); });   // noDaily: never in the daily review (JF review seas)
  const t0 = Date.parse(day + 'T00:00:00+08:00');
  const info = {};                                            // sea → island → { r: rounds, f, q, last, clear }
  const lgSh = sh_('Log'), lgLast = lgSh.getLastRow();
  const lg = lgLast >= 2 ? lgSh.getRange(2, 1, lgLast - 1, 11).getValues() : [];
  lg.forEach(function (r) {
    if (String(r[1]).trim().toLowerCase() !== email) return;
    const sea = String(r[5]);
    if (ids.indexOf(sea) < 0 || ms_(r[0]) >= t0) return;          // only rounds from before today
    const isl = (Number(r[6]) || 1) - 1, o = (info[sea] = info[sea] || {}), x = (o[isl] = o[isl] || { r: 0, f: 0, q: 0, last: 0, clear: false });
    x.r++; x.f += Number(r[9]) || 0; x.q += Number(r[10]) || 0; x.last = Math.max(x.last, ms_(r[0]));
    if ((Number(r[8]) || 0) >= 1) x.clear = true;
  });
  dailyRows_().forEach(function (d) {                         // an earlier daily review also counts as practice
    if (d[2] !== email || d[0] >= t0 || !info[d[3]]) return;
    d[4].split(',').forEach(function (k) { const x = info[d[3]][(Number(k) || 1) - 1]; if (x) x.last = Math.max(x.last, d[0]); });
  });
  const seed = hash_(email + day);
  const cands = ids.map(function (id) {
    const o = info[id] || {}, isl = Object.keys(o).map(Number).filter(function (i) { return o[i].clear && i < SEAS[id].islands.length && !isBossName_(SEAS[id].islands[i]); });
    return { id: id, isl: isl, last: isl.reduce(function (a, i) { return Math.max(a, o[i].last); }, 0) };
  }).filter(function (c) { return c.isl.length; });
  let plan;
  if (!cands.length) plan = { day: day, none: true };
  else {
    cands.sort(function (a, b) { return a.last - b.last || (hash_(seed + a.id) - hash_(seed + b.id)); });   // the chapter not practised for longest
    const c = cands[0], o = info[c.id], tie = i => hash_(seed + ':' + i);
    const acc = i => o[i].q ? o[i].f / o[i].q : 1;
    const weak = c.isl.slice().sort(function (a, b) { return acc(a) - acc(b) || tie(a) - tie(b); }).slice(0, 2);
    const old = c.isl.filter(function (i) { return weak.indexOf(i) < 0; }).sort(function (a, b) { return o[a].last - o[b].last || tie(a) - tie(b); }).slice(0, 2);
    const pick = weak.concat(old), k = pick.length, per = Math.floor(DAILY.n / k), extra = DAILY.n % k;
    const n = {}; pick.forEach(function (i, j) { n[i] = per + (j < extra ? 1 : 0); });      // the weakest islands get the extra questions
    plan = { day: day, sea: c.id, items: pick.slice().sort(function (a, b) { return a - b; }).map(function (i) { return [i, n[i]]; }), n: DAILY.n };
  }
  try { cache.put(ck, JSON.stringify(plan), 21600); } catch (e) { }
  return plan;
}
/** Home page: today's plan, and whether today's review is already done. */
function getDaily() {
  const email = email_();
  if (!email) throw new Error('Please sign in with your school Google account.');
  ensureSheets_();
  const teacher = isTeacher_(), st = table_('Students'), i = findRow_(st.v, email), profile = i > 0 ? profileFrom_(st.v[i]) : null;
  const lv = levelOf_(profile && profile.cls), day = hkDay_(new Date());
  if (!teacher && !lv) return { day: day, none: true, reward: { xp: DAILY.xp, coins: DAILY.coins } };
  const plan = dailyPlan_(email, lv, teacher, day);
  let done = null;
  dailyRows_(800).forEach(function (d) { if (d[2] === email && d[1] === day && (!done || d[7] > 0)) done = { f: d[5], q: d[6], rewarded: d[7] > 0 }; });
  return { day: day, none: !!plan.none, sea: plan.sea || '', items: plan.items || [], n: plan.n || DAILY.n, done: done, reward: { xp: DAILY.xp, coins: DAILY.coins } };
}
/**
 * A finished daily review: r = { day, sea, items: [[island, n], …], first, n, sec, id }.
 * The reward is given once a day, only for today's plan. Returns { ok, rewarded, award, level, state } (like saveProgress).
 */
function saveDaily(r) {
  const email = email_();
  if (!email) throw new Error('Please sign in with your school Google account.');
  r = r || {};
  const sea = String(r.sea || ''), conf = SEAS[sea];
  if (!conf) throw new Error('Unknown sea: ' + sea);
  if (!levelOk_(sea, email)) throw new Error('This sea is not for your class.');
  ensureSheets_();
  const id = String(r.id || '').slice(0, 40), cache = CacheService.getScriptCache();
  return withLock_(function () {
    const st = table_('Students'), si = findRow_(st.v, email), profile = si > 0 ? profileFrom_(st.v[si]) || {} : {};
    const teacher = isTeacher_(), lv = levelOf_(profile.cls), day = hkDay_(new Date());
    const rows = dailyRows_(800);
    if (id && (cache.get('d_' + id) || rows.some(function (d) { return d[9] === id; }))) return { ok: true, rewarded: false, repeat: true };   // sent twice
    const plan = dailyPlan_(email, lv, teacher, day);
    const q = Math.max(0, Math.min(40, Math.round(Number(r.n) || 0))), f = Math.max(0, Math.min(q, Math.round(Number(r.first) || 0)));
    const isl = (Array.isArray(r.items) ? r.items : []).map(function (x) { return Math.round(Number(x && x[0])) + 1; }).filter(function (k) { return k >= 1 && k <= conf.islands.length; });
    const already = rows.some(function (d) { return d[2] === email && d[1] === day && d[7] > 0; });
    const rewarded = !already && String(r.day) === day && !plan.none && plan.sea === sea && q >= plan.n;
    let award = { xp: 0, coins: 0, levelCoins: 0, daily: true, rewarded: rewarded }, level = levelInfo_(si > 0 ? st.v[si][COL_XP] : 0), state = null;
    if (rewarded) {
      award.xp = DAILY.xp; award.coins = DAILY.coins;
      if (si > 0) {
        const xp0 = Math.max(0, Number(st.v[si][COL_XP]) || 0), a = levelInfo_(xp0), b = levelInfo_(xp0 + award.xp);
        st.sh.getRange(si + 1, COL_XP + 1).setValue(xp0 + award.xp);
        if (b.level > a.level) { award.levelUp = b.level; award.levelCoins = (b.level - a.level) * LEVEL.coins; }
        level = b;
      }
      const pr = table_('Progress'), j = findRow_(pr.v, email, sea), prev = j > 0 ? pr.v[j] : null, n = conf.islands.length;
      let s = null;
      if (prev) { try { s = cleanState_(JSON.parse(prev[COL_STATE]), n); } catch (e) { s = null; } }
      if (!s) s = cleanState_({}, n);
      s.coins += award.coins + award.levelCoins;
      const row = progressRow_(email, sea, s, prev ? prev[COL_SA] : '', Date.now());
      if (j > 0) pr.sh.getRange(j + 1, 1, 1, row.length).setValues([row]); else pr.sh.appendRow(row);
      state = s;
      clearBoards_(lv);
    }
    sh_('Daily').appendRow([new Date(), "'" + day, email, profile.cls || '', profile.no || '', profile.name || '', sea, isl.join(','), f, q, q ? Math.round(f / q * 100) : '',
      Math.max(0, Math.round(Number(r.sec) || 0)), award.xp, award.coins + award.levelCoins, id, wrongsCell_(r.wrongs)]);
    if (id) cache.put('d_' + id, '1', 21600);
    return { ok: true, rewarded: rewarded, award: award, level: level, state: state };
  });
}

/* =====================================================================
 * Class Storm（全級自適應 Boss，2026年12月）
 * 每片海、每一級（例如 S4-CH2 嘅 S4 同 S5）各自計一條「Storm 能量」：
 *   （2026-12 改）錯題唔再決定幾時出現，只決定問咩：
 *   開啟 = 認真玩過（stormHonest_）嘅學生之中，STORM.effort（60%）已經過咗一半島，而且至少 STORM.minActive（8）人有效數據。
 *   概念 = 每個學生每個島只算一票（最近一次認真作答 < 80% = 未清），至少 STORM.minVotes 人做過、未清比例 ≥ weakShare，揀最高 4 個。
 * 解鎖之後，學生要過咗一半島（有星）先可以打。老師頁可以強制開 / 關（Script Properties: STORM_SET）。
 * ===================================================================== */
const STORM = { concepts: 4, clearPct: 0.8, effort: 0.6, minActive: 8, minVotes: 5, weakShare: 0.25, minSec: 4, xp: 60, coins: 40, xpAgain: 10 };
let STORM_SET_ = null;
function stormSet_() {
  if (STORM_SET_) return STORM_SET_;
  try { STORM_SET_ = JSON.parse(PropertiesService.getScriptProperties().getProperty('STORM_SET') || '{}') || {}; } catch (e) { STORM_SET_ = {}; }
  return STORM_SET_;
}
function stormConf_(sea, lv) {
  const o = stormSet_()[sea + '|' + lv] || {};
  return { mode: o.mode === 'on' || o.mode === 'off' ? o.mode : 'auto' };
}
/** The last Storm rows: [time ms, email, sea, level, concepts [0-based], 1st try, questions, xp, coins, id, by [[isl, f, q]]] */
function stormRows_(max) {
  const sh = sh_('Storm'), last = sh ? sh.getLastRow() : 0;
  if (last < 2) return [];
  const from = Math.max(2, last - (max || 5000) + 1);
  const cols = Math.min(18, Math.max(17, sh.getLastColumn()));
  return sh.getRange(from, 1, last - from + 1, cols).getValues().map(function (r) {
    const by = String(r[16] || '').split(',').map(function (x) { const m = x.match(/^(\d+):(\d+)\/(\d+)$/); return m ? [Number(m[1]) - 1, Number(m[2]), Number(m[3])] : null; }).filter(function (x) { return x; });
    return [ms_(r[0]), String(r[1]).trim().toLowerCase(), String(r[5]), String(r[6]), String(r[7]).split(',').map(function (k) { return (Number(k) || 1) - 1; }), Number(r[8]) || 0, Number(r[9]) || 0, Number(r[12]) || 0, Number(r[13]) || 0, String(r[14]), by, r[17] === '' || r[17] === undefined ? -1 : Math.max(0, Math.min(5, Number(r[17]) || 0))];
  });
}
/**
 * Everything about one Class Storm (one sea × one level), for students and the teacher. Cached 5 minutes.
 * { sea, level, need, mode, wrongs, players, students, half, pct (0–100), open, concepts: [isl], islands: [{ isl, name, tries, acc, uncleared, players, stormQ, stormF }], tries, done }
 */
function stormStats_(sea, lv, fresh) {
  const cache = CacheService.getScriptCache(), ck = 'storm2_' + sea + '_' + lv;
  if (!fresh) { try { const hit = cache.get(ck); if (hit) return JSON.parse(hit); } catch (e) { } }
  const conf = SEAS[sea], n = conf.islands.length, cf = stormConf_(sea, lv), src = stormSrc_(), st = src.st, lg = src.lg;
  let students = 0;
  for (let i = 1; i < st.length; i++) { const e = String(st[i][0]).trim().toLowerCase(); if (e && !isTeacherEmail_(e) && levelOf_(st[i][1]) === lv) students++; }
  const active = {}, last = {}, isl = [];                      // last[email|island] = [time, f, q] — latest HONEST round only
  for (let k = 0; k < n; k++) isl.push({ isl: k, name: conf.islands[k], tries: 0, f: 0, q: 0, uncleared: 0, players: 0, stormQ: 0, stormF: 0 });
  let junk = 0;
  lg.forEach(function (r) {
    if (String(r[5]) !== sea || levelOf_(r[2]) !== lv) return;
    const e = String(r[1]).trim().toLowerCase(); if (!e || isTeacherEmail_(e)) return;
    const k = (Number(r[6]) || 1) - 1; if (k < 0 || k >= n) return;
    const f = Number(r[9]) || 0, q = Number(r[10]) || 0, t = ms_(r[0]);
    if (!stormHonest_(f, q, Number(r[14]) || 0)) { junk++; return; }      // too fast / random tapping: not evidence
    active[e] = 1;
    const x = isl[k]; x.tries++; x.f += f; x.q += q;
    const key = e + '|' + k; if (!last[key] || last[key][0] <= t) last[key] = [t, f, q];
  });
  let tries = 0; const doneBy = {};
  src.storm.forEach(function (s) {
    if (s[2] !== sea || s[3] !== lv || isTeacherEmail_(s[1])) return;
    tries++; doneBy[s[1]] = 1;
    s[10].forEach(function (b) {
      if (b[0] < 0 || b[0] >= n) return;
      isl[b[0]].stormQ += b[2]; isl[b[0]].stormF += b[1];
      const key = s[1] + '|' + b[0]; if (!last[key] || last[key][0] <= s[0]) last[key] = [s[0], b[1], b[2]];   // a Kraken answer also counts as the latest try
    });
  });
  // one vote per student per island: "uncleared" = that student's latest honest try is under clearPct
  Object.keys(last).forEach(function (key) { const v = last[key], k = Number(key.split('|').pop()); isl[k].players++; if (v[2] && v[1] / v[2] < STORM.clearPct) isl[k].uncleared++; });
  // effort gate: active students who have cleared half the islands (stars), not wrong answers
  const needIsl = stormNeedIslands_(sea), act = Object.keys(active);
  const halfDone = act.filter(function (e) { const pg = src.prog[e + '|' + sea]; return pg && pg.stars.filter(function (x, k) { return x >= 1 && !isBossName_(conf.islands[k]); }).length >= needIsl; }).length;
  const goal = Math.max(1, Math.ceil(act.length * STORM.effort));
  const pct = Math.floor(100 * Math.min(1, halfDone / goal, act.length / STORM.minActive));
  const open = cf.mode === 'on' ? true : cf.mode === 'off' ? false : pct >= 100;
  // concepts: share of students (≥ minVotes of them) whose latest try is uncleared; top STORM.concepts
  const share = x => x.players ? x.uncleared / x.players : 0;
  let cand = isl.filter(function (x) { return !isBossName_(x.name) && x.players >= STORM.minVotes && share(x) >= STORM.weakShare; });
  if (cand.length < 2) cand = isl.filter(function (x) { return !isBossName_(x.name) && x.players > 0; });
  cand.sort(function (a, b) { return share(b) - share(a) || b.uncleared - a.uncleared || a.isl - b.isl; });
  let concepts = cand.slice(0, STORM.concepts).map(function (x) { return x.isl; });
  if (concepts.length < 2) concepts = isl.filter(function (x) { return !isBossName_(x.name); }).slice(0, STORM.concepts).map(function (x) { return x.isl; });   // hardly any data yet (teacher opened it early)
  const out = { sea: sea, level: lv, mode: cf.mode, active: act.length, students: students, halfDone: halfDone, goal: goal, minActive: STORM.minActive, junk: junk, pct: pct, open: open,
    concepts: concepts.sort(function (a, b) { return a - b; }), tries: tries, done: Object.keys(doneBy).length,
    islands: isl.map(function (x) { return { isl: x.isl, name: x.name, tries: x.tries, acc: x.q ? Math.round(x.f / x.q * 100) : null, uncleared: x.uncleared, players: x.players, stormQ: x.stormQ, stormF: x.stormF }; }) };
  try { cache.put(ck, JSON.stringify(out), 300); } catch (e) { }
  return out;
}
/** A round counts as evidence only if it was not rushed: ≥ STORM.minSec seconds a question, and not "fast and mostly wrong" (random tapping). Old rows without seconds count. */
function stormHonest_(f, q, sec) {
  if (!q) return false;
  if (!sec) return true;
  if (sec < STORM.minSec * q) return false;
  if (f / q < 0.35 && sec < 2 * STORM.minSec * q) return false;
  return true;
}
/** The tables a Class Storm needs, read once per call (the Teacher page asks for every sea at once). */
let STORM_SRC_ = null;
function stormSrc_() {
  if (STORM_SRC_) return STORM_SRC_;
  const lgSh = sh_('Log'), lgLast = lgSh.getLastRow(), lgCols = Math.min(Math.max(15, lgSh.getLastColumn()), 19);
  const dsh = sh_('Daily'), dl = dsh ? dsh.getLastRow() : 0;
  STORM_SRC_ = { st: table_('Students').v, lg: lgLast >= 2 ? lgSh.getRange(2, 1, lgLast - 1, lgCols).getValues() : [],
    daily: dl >= 2 && dsh.getLastColumn() >= 16 ? dsh.getRange(2, 1, dl - 1, 16).getValues() : [], storm: stormRows_(), prog: {} };
  const pr = table_('Progress').v;
  for (let i = 1; i < pr.length; i++) {
    const e = String(pr[i][0]).trim().toLowerCase(), sea = String(pr[i][1]);
    if (!SEAS[sea]) continue;
    try { STORM_SRC_.prog[e + '|' + sea] = cleanState_(JSON.parse(pr[i][COL_STATE]), SEAS[sea].islands.length); } catch (err) { }
  }
  return STORM_SRC_;
}
/** Islands with at least one star (Boss island not counted) and how many are needed to fight the Storm. */
function stormNeedIslands_(sea) { const c = SEAS[sea].islands.filter(function (nm) { return !isBossName_(nm); }).length; return Math.ceil(c / 2); }
/** Sea map: this student's Class Storm. */
function getStorm(sea) {
  const email = email_();
  if (!email) throw new Error('Please sign in with your school Google account.');
  if (!SEAS[sea]) throw new Error('Unknown sea: ' + sea);
  ensureSheets_();
  const teacher = isTeacher_(), st = table_('Students'), i = findRow_(st.v, email), profile = i > 0 ? profileFrom_(st.v[i]) : null;
  let lv = levelOf_(profile && profile.cls);
  if (teacher && !seaOpen_(sea, lv)) lv = SEAS[sea].level;
  if (!teacher && !seaOpen_(sea, lv)) throw new Error('This sea is not for your class.');
  const s = stormStats_(sea, lv), mine = progressOf_(table_('Progress').v, email)[sea], conf = SEAS[sea];
  const cleared = mine ? mine.stars.filter(function (x, k) { return x >= 1 && !isBossName_(conf.islands[k]); }).length : 0;
  let best = null, tries = 0, rewarded = false, bestStars = -1;
  stormRows_().forEach(function (r) { if (r[1] === email && r[2] === sea) { tries++; if (r[8] > 0) rewarded = true; if (!best || r[5] / (r[6] || 1) > best.f / (best.q || 1)) best = { f: r[5], q: r[6] }; if (r[11] > bestStars) bestStars = r[11]; } });
  return { sea: sea, level: lv, pct: s.pct, open: !!s.open, teacher: teacher, active: s.active, halfDone: s.halfDone, goal: s.goal, minActive: s.minActive, students: s.students,
    concepts: s.concepts, names: s.concepts.map(function (k) { return conf.islands[k]; }),
    cleared: cleared, needIslands: stormNeedIslands_(sea), canFight: teacher || (s.open && cleared >= stormNeedIslands_(sea)),
    tries: tries, best: best, bestStars: bestStars, firstReward: !rewarded, reward: { xp: STORM.xp, coins: STORM.coins, xpAgain: STORM.xpAgain } };
}
/** A finished Class Storm: r = { sea, concepts, first, n, sec, id, wrongs, by: [[island, f, q], …] }. First finish: STORM.xp + coins; later: STORM.xpAgain XP. */
function saveStorm(r) {
  const email = email_();
  if (!email) throw new Error('Please sign in with your school Google account.');
  r = r || {};
  const sea = String(r.sea || ''), conf = SEAS[sea];
  if (!conf) throw new Error('Unknown sea: ' + sea);
  if (!levelOk_(sea, email)) throw new Error('This sea is not for your class.');
  ensureSheets_();
  const id = String(r.id || '').slice(0, 40), cache = CacheService.getScriptCache();
  return withLock_(function () {
    const st = table_('Students'), si = findRow_(st.v, email), profile = si > 0 ? profileFrom_(st.v[si]) || {} : {};
    const teacher = isTeacher_();
    let lv = levelOf_(profile.cls); if (teacher && !seaOpen_(sea, lv)) lv = conf.level;
    const rows = stormRows_();
    if (id && (cache.get('s_' + id) || rows.some(function (d) { return d[9] === id; }))) return { ok: true, rewarded: false, repeat: true };
    const info = getStorm(sea);
    if (!info.canFight) throw new Error('The Class Storm is not open for you yet.');
    const n = conf.islands.length, q = Math.max(0, Math.min(40, Math.round(Number(r.n) || 0))), f = Math.max(0, Math.min(q, Math.round(Number(r.first) || 0)));
    const by = (Array.isArray(r.by) ? r.by : []).map(function (b) { return [Math.round(Number(b && b[0])), Math.max(0, Math.round(Number(b && b[1]) || 0)), Math.max(0, Math.round(Number(b && b[2]) || 0))]; })
      .filter(function (b) { return b[0] >= 0 && b[0] < n && b[2] > 0 && b[1] <= b[2]; }).slice(0, 12);
    const concepts = (Array.isArray(r.concepts) ? r.concepts : []).map(function (k) { return Math.round(Number(k)); }).filter(function (k) { return k >= 0 && k < n; }).slice(0, 8);
    const first = !rows.some(function (d) { return d[1] === email && d[2] === sea && d[8] > 0; });
    const award = { xp: q ? (first ? STORM.xp : STORM.xpAgain) : 0, coins: q && first ? STORM.coins : 0, levelCoins: 0, storm: true, rewarded: !!q && first };
    let level = levelInfo_(si > 0 ? st.v[si][COL_XP] : 0), state = null;
    if (si > 0 && award.xp) {
      const xp0 = Math.max(0, Number(st.v[si][COL_XP]) || 0), a = levelInfo_(xp0), b = levelInfo_(xp0 + award.xp);
      st.sh.getRange(si + 1, COL_XP + 1).setValue(xp0 + award.xp);
      if (b.level > a.level) { award.levelUp = b.level; award.levelCoins = (b.level - a.level) * LEVEL.coins; }
      level = b;
    }
    if (award.coins + award.levelCoins) {
      const pr = table_('Progress'), j = findRow_(pr.v, email, sea), prev = j > 0 ? pr.v[j] : null;
      let s = null;
      if (prev) { try { s = cleanState_(JSON.parse(prev[COL_STATE]), n); } catch (e) { s = null; } }
      if (!s) s = cleanState_({}, n);
      s.coins += award.coins + award.levelCoins;
      const row = progressRow_(email, sea, s, prev ? prev[COL_SA] : '', Date.now());
      if (j > 0) pr.sh.getRange(j + 1, 1, 1, row.length).setValues([row]); else pr.sh.appendRow(row);
      state = s;
    }
    sh_('Storm').appendRow([new Date(), email, profile.cls || '', profile.no || '', profile.name || '', sea, lv, concepts.map(function (k) { return k + 1; }).join(','), f, q, q ? Math.round(f / q * 100) : '',
      Math.max(0, Math.round(Number(r.sec) || 0)), award.xp, award.coins + award.levelCoins, id, wrongsCell_(r.wrongs), by.map(function (b) { return (b[0] + 1) + ':' + b[1] + '/' + b[2]; }).join(','),
      Number(r.hearts) >= 0 ? Math.max(0, Math.min(5, Math.round(Number(r.hearts)))) : '']);
    if (id) cache.put('s_' + id, '1', 21600);
    cache.remove('kw_' + email);
    cache.remove('storm_' + sea + '_' + lv); STORM_SRC_ = null;
    clearBoards_(lv);
    return { ok: true, rewarded: award.rewarded, award: award, level: level, state: state };
  });
}
/** Teacher page: change one Class Storm. o = { need, mode: 'auto' | 'on' | 'off' }. Returns the new stats. */
function setStorm(sea, level, o) {
  if (!isTeacher_()) throw new Error('Teachers only.');
  if (!SEAS[sea]) throw new Error('Unknown sea: ' + sea);
  level = String(level || ''); if (seaLevels_(sea).indexOf(level) < 0) throw new Error('This sea is not open to ' + level + '.');
  o = o || {};
  return withLock_(function () {
    const props = PropertiesService.getScriptProperties();
    let m = {}; try { m = JSON.parse(props.getProperty('STORM_SET') || '{}') || {}; } catch (e) { }
    const k = sea + '|' + level, cur = m[k] || {};
    if (o.mode !== undefined) cur.mode = o.mode === 'on' || o.mode === 'off' ? o.mode : 'auto';
    m[k] = cur; props.setProperty('STORM_SET', JSON.stringify(m)); STORM_SET_ = m;
    return stormStats_(sea, level, true);
  });
}

/* =====================================================================
 * Word Reef（數學英文字，2026年12月）：配對、填句、砌字、揀串法。每個字每次答嘅結果寫入 Words 表（一行一個字）。
 * 獎勵：每輪 XP = WORDS.xp + 每個答啱 WORDS.xpRight；金幣每個答啱 WORDS.coin，每日頭 WORDS.coinRounds 輪先有。
 * ===================================================================== */
const WORDS = { xp: 10, xpRight: 2, coin: 2, coinRounds: 3, modes: ['match', 'cloze', 'spell', 'pick'] };
/** Word Scrolls chapters（字表本身喺 app/shell.html 嘅 WORD_SETS）。同海分開：冇海嘅 chapter 都可以有字。
 *  open = 老師未改之前邊啲級見到：[] = 關住；'sea' = 跟返同名嗰片海開俾邊啲級。老師喺 Teacher → Glossary 改。 */
const WORD_CH = {                        // DSE 關鍵字（Paper 3 嘅「英文關鍵字」）喺 app/shell/js/words-dse.js；chapter 號碼跟 Oxford 課本，JF = 初中溫習
  'S3-CH6': { level: 'S3', title: '3A Ch6 · Measures of Central Tendency', open: [] },
  'S4-CH1': { level: 'S5', title: '4A Ch1 · Number Systems', open: [] },
  'S4-CH2': { level: 'S4', title: '4A Ch2 · Equations of Straight Lines', open: ['S4', 'S5'] },
  'S4-CH2B': { level: 'S5', title: '4A Ch2 II · Graphs and Axes', open: [] },
  'S4-CH5': { level: 'S5', title: '4A Ch3, 5 · Quadratic Equations and Functions', open: [] },
  'S4-CH6': { level: 'S4', title: '4A Ch6 · More about Polynomials', open: [] },
  'S4-CH11': { level: 'S5', title: '4B Ch11, 12 · Basic Properties of Circles', open: [] },
  'S5-CH2': { level: 'S5', title: '5A Ch2 · Inequalities in One Unknown', open: [] },
  'S5-CH4': { level: 'S5', title: '5A Ch4 · Variations', open: [] },
  'S5-CH6': { level: 'S5', title: '5A Ch5, 6 · Permutations and Probability', open: [] },
  'S5-CH7': { level: 'S5', title: '5B Ch7 · Locus', open: [] },
  'S5-CH9': { level: 'S5', title: '5B Ch9, 10 · Applications of Trigonometry', open: [] },
  'S5-CH11': { level: 'S5', title: '5B Ch11 · Measures of Dispersion', open: [] },
  'S6-CH1': { level: 'S5', title: 'S6 Ch1, 2 · Arithmetic and Geometric Sequences', open: [] },
  'JF-1': { level: 'S5', title: 'JF1-5 · Algebra', open: [] },
  'JF-6': { level: 'S5', title: 'JF6 · Percentages', open: [] },
  'JF-8': { level: 'S5', title: 'JF7, 8 · Rates and Approximation', open: [] },
  'JF-11': { level: 'S5', title: 'JF11 · Plane Geometry', open: [] },
  'JF-12': { level: 'S5', title: 'JF12 · Areas and Volumes', open: [] },
  'JF-13': { level: 'S5', title: 'JF13 · Similar Figures', open: [] },
  'JF-14': { level: 'S5', title: 'JF14 · Coordinates and Transformations', open: [] },
  'JN-1': { level: 'S5', title: '3A Ch7 · Centres of Triangles', open: [] },
  'DSE-ASK': { level: 'S5', title: 'ALL · Question Words', open: [] }
};
const WORD_COIN_ROW = 'WORDS';   // Word Scrolls 賺嘅金幣入 Progress 表呢一行（Sea 欄 = WORDS），總金幣照計埋
function wordOpenMap_() {
  try { return JSON.parse(PropertiesService.getScriptProperties().getProperty('WORD_OPEN') || '{}') || {}; } catch (e) { return {}; }
}
/** Which levels can play this word chapter. */
function wordLevels_(id, m) {
  const c = WORD_CH[id]; if (!c) return [];
  const L = levels_(), set = (m || wordOpenMap_())[id];
  const list = Array.isArray(set) ? set : c.open === 'sea' ? (SEAS[id] ? seaLevels_(id) : [c.level]) : (c.open || []);
  return L.filter(function (l) { return list.indexOf(l) >= 0; });
}
function wordChapters_(teacher, lv) {
  const m = wordOpenMap_();
  return Object.keys(WORD_CH).filter(function (id) { return teacher || (!!lv && wordLevels_(id, m).indexOf(lv) >= 0); })
    .map(function (id) { return { id: id, title: WORD_CH[id].title, level: WORD_CH[id].level, open: wordLevels_(id, m) }; });
}
/** Teacher: open / close one word chapter for one level. Returns the same as getOpenSeas. */
function setWordOpen(id, level, on) {
  if (!isTeacher_()) throw new Error('Teachers only.');
  id = String(id || ''); level = String(level || '');
  if (!WORD_CH[id]) throw new Error('Unknown chapter: ' + id);
  if (levels_().indexOf(level) < 0) throw new Error('Unknown level: ' + level);
  return withLock_(function () {
    const props = PropertiesService.getScriptProperties(), m = wordOpenMap_();
    const list = wordLevels_(id, m).filter(function (l) { return l !== level; });
    if (on) list.push(level);
    m[id] = list.sort(); props.setProperty('WORD_OPEN', JSON.stringify(m));
    return getOpenSeas();
  });
}
/** Words rows: [time ms, day, email, sea, word, mode, right 1/0, picked, id] */
function wordRows_(max) {
  const sh = sh_('Words'), last = sh ? sh.getLastRow() : 0;
  if (last < 2) return [];
  const from = Math.max(2, last - (max || 20000) + 1);
  return sh.getRange(from, 1, last - from + 1, 11).getValues().map(function (r) {
    return [ms_(r[0]), hkDay_(r[0]), String(r[1]).trim().toLowerCase(), String(r[5]), String(r[6]), String(r[7]), Number(r[8]) ? 1 : 0, String(r[9] || ''), String(r[10])];
  });
}
/** Word Reef: this student's record of every word: { seas: { seaId: { word: [tries, right, last right 1/0, the two last right 1/0] } }, coinRoundsLeft, reward } */
function getWords() {
  const email = email_();
  if (!email) throw new Error('Please sign in with your school Google account.');
  ensureSheets_();
  const out = {}, day = hkDay_(new Date()), ids = {}, teacher = isTeacher_();
  const st = table_('Students'), si = findRow_(st.v, email), lv = si > 0 ? levelOf_(st.v[si][1]) : '';
  let roundsToday = 0;
  wordRows_().forEach(function (w) {
    if (w[2] !== email) return;
    const o = out[w[3]] || (out[w[3]] = {}), x = o[w[4]] || (o[w[4]] = [0, 0, 0, 0]);
    x[0]++; x[1] += w[6]; x[3] = x[2] && w[6] ? 1 : 0; x[2] = w[6];
    if (w[1] === day && !ids[w[8]]) { ids[w[8]] = 1; roundsToday++; }
  });
  return { seas: out, chapters: wordChapters_(teacher, lv), spell: wordSpell_(), coinRoundsLeft: Math.max(0, WORDS.coinRounds - roundsToday), reward: { xp: WORDS.xp, xpRight: WORDS.xpRight, coin: WORDS.coin, coinRounds: WORDS.coinRounds } };
}
/** Which words students must spell (Build the word / Spelling), per sea: { seaId: [word, …] }. A sea not listed = every word. */
function wordSpell_() {
  try { return JSON.parse(PropertiesService.getScriptProperties().getProperty('WORD_SPELL') || '{}') || {}; } catch (e) { return {}; }
}
/** Teacher: set the spelling words of one sea. words = [word, …] (may be empty = no spelling). Returns the whole map. */
function setWordSpell(sea, words) {
  if (!isTeacher_()) throw new Error('Teachers only.');
  sea = String(sea || ''); if (!WORD_CH[sea]) throw new Error('Unknown chapter: ' + sea);
  const list = (Array.isArray(words) ? words : []).map(function (w) { return String(w || '').trim().toLowerCase().slice(0, 40); }).filter(function (w, i, a) { return w && a.indexOf(w) === i; }).slice(0, 200);
  return withLock_(function () {
    const props = PropertiesService.getScriptProperties(), m = wordSpell_();
    m[sea] = list; props.setProperty('WORD_SPELL', JSON.stringify(m));
    return m;
  });
}
/** A finished word round: r = { sea, id, sec, items: [[word, mode, right 1/0, picked], …] }. Returns { ok, award, level, state }. */
function saveWords(r) {
  const email = email_();
  if (!email) throw new Error('Please sign in with your school Google account.');
  r = r || {};
  const sea = String(r.sea || '');
  if (!WORD_CH[sea]) throw new Error('Unknown chapter: ' + sea);
  ensureSheets_();
  const id = String(r.id || '').slice(0, 40), cache = CacheService.getScriptCache();
  return withLock_(function () {
    const st = table_('Students'), si = findRow_(st.v, email), profile = si > 0 ? profileFrom_(st.v[si]) || {} : {};
    const lv = levelOf_(profile.cls);
    if (!isTeacherEmail_(email) && lv && wordLevels_(sea).indexOf(lv) < 0) throw new Error('These words are not open to your class.');
    const day = hkDay_(new Date()), rows = wordRows_(8000);
    if (id && (cache.get('w_' + id) || rows.some(function (w) { return w[8] === id; }))) return { ok: true, repeat: true };
    const items = (Array.isArray(r.items) ? r.items : []).slice(0, 40).map(function (x) {
      return [String(x && x[0] || '').slice(0, 40), WORDS.modes.indexOf(String(x && x[1])) >= 0 ? String(x[1]) : 'pick', x && x[2] ? 1 : 0, String(x && x[3] || '').slice(0, 40)];
    }).filter(function (x) { return x[0]; });
    if (!items.length) return { ok: true, award: { xp: 0, coins: 0, levelCoins: 0 } };
    const ids = {}; rows.forEach(function (w) { if (w[2] === email && w[1] === day) ids[w[8]] = 1; });
    const right = items.filter(function (x) { return x[2]; }).length, coinOk = Object.keys(ids).length < WORDS.coinRounds;
    const award = { xp: WORDS.xp + WORDS.xpRight * right, coins: coinOk ? WORDS.coin * right : 0, levelCoins: 0, words: true, coinRoundsLeft: Math.max(0, WORDS.coinRounds - Object.keys(ids).length - 1) };
    let level = levelInfo_(si > 0 ? st.v[si][COL_XP] : 0), wordCoins = null;
    if (si > 0) {
      const xp0 = Math.max(0, Number(st.v[si][COL_XP]) || 0), a = levelInfo_(xp0), b = levelInfo_(xp0 + award.xp);
      st.sh.getRange(si + 1, COL_XP + 1).setValue(xp0 + award.xp);
      if (b.level > a.level) { award.levelUp = b.level; award.levelCoins = (b.level - a.level) * LEVEL.coins; }
      level = b;
    }
    if (award.coins + award.levelCoins) {
      const pr = table_('Progress'), j = findRow_(pr.v, email, WORD_COIN_ROW), prev = j > 0 ? pr.v[j] : null;
      let s = null;
      if (prev) { try { s = cleanState_(JSON.parse(prev[COL_STATE]), 1); } catch (e) { s = null; } }
      if (!s) s = cleanState_({}, 1);
      s.coins += award.coins + award.levelCoins;
      const row = progressRow_(email, WORD_COIN_ROW, s, prev ? prev[COL_SA] : '', Date.now());
      if (j > 0) pr.sh.getRange(j + 1, 1, 1, row.length).setValues([row]); else pr.sh.appendRow(row);
      wordCoins = s.coins;
    }
    const now = new Date(), out = items.map(function (x) { return [now, email, profile.cls || '', profile.no || '', profile.name || '', sea, safeCell_(x[0]), x[1], x[2], safeCell_(x[3]), id]; });
    const sh = sh_('Words'); sh.getRange(sh.getLastRow() + 1, 1, out.length, out[0].length).setValues(out);
    if (id) cache.put('w_' + id, '1', 21600);
    clearBoards_(levelOf_(profile.cls));
    return { ok: true, award: award, level: level, wordCoins: wordCoins };
  });
}

/**
 * Teacher page (Unlock + Progress): everything about one level (S3 / S4 / S5) in one call.
 * students: [{ email, cls, no, name, joined, lastSeen, xp, level }]
 * prog:     [[student, sea, unlocked "1100…", stars "3200…", updated ms]]
 * log:      [[time ms, student, sea, island (0-based), stars, 1st try, questions, seconds]]   (one row per finished round)
 * getAnalytics("*") gives every level at once ({ levels, now, parts: [...] }). Read only; the page asks again every 30 s while it is open.
 */
function getAnalytics(level) {
  if (!isTeacher_()) throw new Error('Teachers only.');
  ensureSheets_();
  const levels = [];
  Object.keys(SEAS).forEach(function (id) { if (levels.indexOf(SEAS[id].level) < 0) levels.push(SEAS[id].level); });
  levels.sort();
  const st = table_('Students').v, pr = table_('Progress').v, lgSh = sh_('Log'), lgLast = lgSh.getLastRow();
  const lgCols = Math.min(Math.max(15, lgSh.getLastColumn()), 19);
  const lg = lgLast >= 2 ? lgSh.getRange(2, 1, lgLast - 1, lgCols).getValues() : [];   // Time … Seconds, + Wrong answers (column S) when it is there
  const dr = dailyRows_(20000), wr = wordRows_(30000), sr = stormRows_();
  const part = function (lv) {
    const ids = seasFor_(lv), seaK = {};
    ids.forEach(function (id, k) { seaK[id] = k; });
    const students = [], idx = {};
    for (let i = 1; i < st.length; i++) {
      const e = String(st[i][0]).trim().toLowerCase();
      if (!e || idx[e] !== undefined || isTeacherEmail_(e)) continue;
      const p = profileFrom_(st[i]);
      if (!p || levelOf_(p.cls) !== lv) continue;
      const lvi = levelInfo_(st[i][COL_XP]);
      idx[e] = students.length;
      students.push({ email: e, cls: p.cls, no: p.no, name: p.name, joined: ms_(st[i][4]), lastSeen: ms_(st[i][5]), xp: lvi.xp, level: lvi.level });
    }
    const prog = [];
    for (let i = 1; i < pr.length; i++) {
      const e = String(pr[i][0]).trim().toLowerCase(), k = seaK[String(pr[i][1])];
      if (k === undefined || idx[e] === undefined) continue;
      let s = null;
      try { s = cleanState_(JSON.parse(pr[i][COL_STATE]), SEAS[ids[k]].islands.length); } catch (err) { continue; }
      prog.push([idx[e], k, s.unlocked.map(function (u) { return u ? 1 : 0; }).join(''), s.stars.map(function (x) { return Math.max(0, Math.min(3, Number(x) || 0)); }).join(''), ms_(pr[i][COL_UPDATED])]);
    }
    const log = [], mc = {}, wmap = {};                                  // mc: common wrong answers, sea|island|prompt|picked|right → { times, students }
    for (let i = 0; i < lg.length; i++) {
      const e = String(lg[i][1]).trim().toLowerCase(), k = seaK[String(lg[i][5])];
      if (k === undefined || idx[e] === undefined) continue;
      const isl = (Number(lg[i][6]) || 1) - 1;
      log.push([ms_(lg[i][0]), idx[e], k, isl, Number(lg[i][8]) || 0, Number(lg[i][9]) || 0, Number(lg[i][10]) || 0, Number(lg[i][14]) || 0]);
      const wc = lg[i][18];
      if (wc) { let w = []; try { w = JSON.parse(wc); } catch (err) { } (Array.isArray(w) ? w : []).forEach(function (x) {
        if (!Array.isArray(x) || !x[1]) return;
        const key = k + '\u0001' + isl + '\u0001' + x[0] + '\u0001' + x[1] + '\u0001' + (x[2] || ''), m = mc[key] || (mc[key] = { k: k, j: isl, p: String(x[0] || ''), w: String(x[1]), r: String(x[2] || ''), t: 0, s: {} });
        m.t++; m.s[idx[e]] = 1;
        const wk = idx[e] + '\u0001' + key, u = wmap[wk] || (wmap[wk] = [idx[e], k, isl, m.p, m.w, m.r, 0, 0]);
        u[6]++; u[7] = Math.max(u[7], ms_(lg[i][0]));
      }); }
    }
    // the 3 wrong answers most students picked, for every island: [sea, island, prompt, picked, right, times, students]
    const byIsl = {};
    Object.keys(mc).forEach(function (key) { const m = mc[key], n = Object.keys(m.s).length, g = m.k + '_' + m.j; (byIsl[g] || (byIsl[g] = [])).push([m.k, m.j, m.p, m.w, m.r, m.t, n]); });
    const mist = [];
    Object.keys(byIsl).forEach(function (g) { byIsl[g].sort(function (a, b) { return b[6] - a[6] || b[5] - a[5]; }).slice(0, 3).forEach(function (r) { mist.push(r); }); });
    const daily = [];                                         // [time ms, student, sea, 1st try, questions, rewarded 1/0]
    dr.forEach(function (d) { const k = seaK[d[3]]; if (k !== undefined && idx[d[2]] !== undefined) daily.push([d[0], idx[d[2]], k, d[5], d[6], d[7] > 0 ? 1 : 0]); });
    // Class Storm of every sea for this level; Word Reef: [sea, word, tries, wrong, students, { mode: wrong }, [[picked, times] …]]
    const storm = ids.map(function (id) { const x = stormStats_(id, lv); x.k = seaK[id]; return x; });
    const kstars = {};                                       // Kraken: best stars (hearts left, 0–5) of each student in each sea: { 'student_sea': stars }
    sr.forEach(function (r) { const k = seaK[r[2]], si = idx[r[1]]; if (k === undefined || si === undefined || r[11] < 0) return; const key = si + '_' + k; if (!(key in kstars) || r[11] > kstars[key]) kstars[key] = r[11]; });
    const wm = {};
    wr.forEach(function (w) {
      const k = seaK[w[3]]; if (k === undefined || idx[w[2]] === undefined) return;
      const key = k + '\u0001' + w[4], o = wm[key] || (wm[key] = { k: k, w: w[4], t: 0, x: 0, s: {}, m: {}, p: {} });
      o.t++; o.s[idx[w[2]]] = 1;
      if (!w[6]) { o.x++; o.m[w[5]] = (o.m[w[5]] || 0) + 1; if (w[7]) o.p[w[7]] = (o.p[w[7]] || 0) + 1; }
    });
    const words = Object.keys(wm).map(function (key) { const o = wm[key]; return [o.k, o.w, o.t, o.x, Object.keys(o.s).length, o.m, Object.keys(o.p).map(function (p) { return [p, o.p[p]]; }).sort(function (a, b) { return b[1] - a[1]; }).slice(0, 3)]; })
      .sort(function (a, b) { return b[3] / b[2] - a[3] / a[2] || b[3] - a[3]; });
    // every word list (also the ones without a sea): [chapter id, word, tries, wrong, students, { mode: wrong }, [[picked, times] …]]; and each student: [student, words tried, words right the last time, tries, wrong, last time]
    const wa = {}, ws = {};
    wr.forEach(function (w) {
      const si = idx[w[2]]; if (si === undefined || !WORD_CH[w[3]]) return;
      const key = w[3] + '\u0001' + w[4], o = wa[key] || (wa[key] = { c: w[3], w: w[4], t: 0, x: 0, s: {}, m: {}, p: {} }), u = ws[si] || (ws[si] = { l: {}, t: 0, x: 0, at: 0 });
      o.t++; o.s[si] = 1; u.t++; u.l[key] = w[6]; u.at = Math.max(u.at, w[0]);
      if (!w[6]) { o.x++; u.x++; o.m[w[5]] = (o.m[w[5]] || 0) + 1; if (w[7]) o.p[w[7]] = (o.p[w[7]] || 0) + 1; }
    });
    const wordsAll = Object.keys(wa).map(function (key) { const o = wa[key]; return [o.c, o.w, o.t, o.x, Object.keys(o.s).length, o.m, Object.keys(o.p).map(function (p) { return [p, o.p[p]]; }).sort(function (a, b) { return b[1] - a[1]; }).slice(0, 3)]; });
    const wordStu = Object.keys(ws).map(function (si) { const u = ws[si], ks = Object.keys(u.l); return [Number(si), ks.length, ks.filter(function (q) { return u.l[q]; }).length, u.t, u.x, u.at]; });
    return { level: lv, seas: ids.map(function (id) { return { id: id, name: SEAS[id].name, title: SEAS[id].title, islands: SEAS[id].islands }; }), students: students, prog: prog, log: log, daily: daily, mist: mist, storm: storm, words: words, kstars: kstars, wrong: Object.keys(wmap).map(function (q) { return wmap[q]; }), wordsAll: wordsAll, wordStu: wordStu };
  };
  if (level === '*') return { levels: levels, now: Date.now(), parts: levels.map(part) };       // the Teacher page asks for every level at once
  if (levels.indexOf(level) < 0) level = levels[0];
  const one = part(level);
  one.levels = levels; one.now = Date.now();
  return one;
}

/**
 * Teacher: open islands 1 … upTo of one sea for some students (one student or a whole class).
 * Only opens (never locks); stars, coins and XP are not touched. Every change is written to the Grants sheet.
 * Returns { ok, sea, upTo, changed: [{ email, opened }] }.
 */
function grantIslands(sea, emails, upTo) {
  if (!isTeacher_()) throw new Error('Teachers only.');
  ensureSheets_();
  const conf = SEAS[sea];
  if (!conf) throw new Error('Unknown sea: ' + sea);
  const n = conf.islands.length;
  upTo = Math.round(Number(upTo));
  if (!(upTo >= 1 && upTo <= n)) throw new Error('Pick an island from 1 to ' + n + '.');
  const list = (Array.isArray(emails) ? emails : [emails]).map(function (e) { return String(e || '').trim().toLowerCase(); })
    .filter(function (e, k, a) { return e && a.indexOf(e) === k; });
  if (!list.length) throw new Error('Pick at least one student.');
  if (list.length > 200) throw new Error('Too many students at once.');
  const teacher = email_();
  return withLock_(function () {
    const st = table_('Students').v, who = {};
    for (let i = 1; i < st.length; i++) {
      const e = String(st[i][0]).trim().toLowerCase();
      if (list.indexOf(e) < 0 || who[e]) continue;
      const p = profileFrom_(st[i]) || { cls: '', no: '', name: '' };
      if (p.cls && !seaOpen_(sea, levelOf_(p.cls))) continue;  // only students of the levels this sea is open to
      who[e] = p;
    }
    const pr = table_('Progress'), changed = [], log = [], now = new Date();
    list.forEach(function (e) {
      if (!who[e]) return;
      const j = findRow_(pr.v, e, sea), prev = j > 0 ? pr.v[j] : null;
      let s = null;
      if (prev) { try { s = cleanState_(JSON.parse(prev[COL_STATE]), n); } catch (err) { s = null; } }
      if (!s) s = cleanState_({}, n);
      let opened = 0;
      for (let k = 0; k < upTo; k++) if (!s.unlocked[k]) { s.unlocked[k] = true; opened++; }
      if (!opened) { changed.push({ email: e, opened: 0 }); return; }
      const row = progressRow_(e, sea, s, prev ? prev[COL_SA] : '', prev ? prev[COL_CA] : '');
      if (j > 0) { pr.sh.getRange(j + 1, 1, 1, row.length).setValues([row]); pr.v[j] = row; }
      else { pr.sh.appendRow(row); pr.v.push(row); }
      const p = who[e];
      log.push([now, teacher, e, p.cls || '', p.no === undefined ? '' : p.no, p.name || '', sea, upTo, opened]);
      changed.push({ email: e, opened: opened });
    });
    if (log.length) { const g = sh_('Grants'); g.getRange(g.getLastRow() + 1, 1, log.length, log[0].length).setValues(log); }
    return { ok: true, sea: sea, upTo: upTo, changed: changed };
  });
}

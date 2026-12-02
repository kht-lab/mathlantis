/**
 * Mathlantis — back end (Google Apps Script, bound to a Google Sheet)
 *
 * 學生用學校 Google 帳戶登入；成績寫入呢個 Sheet 嘅三張表：
 *   Students  — 學生名單（email、班別、學號、姓名）＋ 商店（用咗幾多金幣、買咗咩、而家用緊咩）
 *   Progress  — 每個學生每片海嘅進度（星數、金幣、題數、正確率…）
 *   Log       — 每完成一個回合嘅紀錄
 * 三張表第一次開網頁時會自動建立；舊表缺少嘅新欄位亦會自動補上。
 *
 * 網頁檔案：
 *   index     — 港口（Harbour）：第一次嚟、登記、揀海
 *   s3ch4 …   — 每片海一個檔（SEAS 入面 file 寫嘅名）
 *   teacher   — 老師版面
 *   Shell     — 頂欄、底欄、商店、港口、排行榜、進度、設定、載入畫面；會自動放入每片海同港口（所有頁面一模一樣）
 *   Assets    — 品牌圖片（logo、Finn）；會自動放入每一頁
 *   Scenery   — 地圖圖片（海水、石島）；會自動放入每片海同港口
 *   Avatars   — 學生頭像圖片（12 個航海士）；會自動放入每片海同港口
 *   Frames    — 名牌框圖片（6 個框）；會自動放入每片海同港口
 *
 * 開網址時去邊度：
 *   第一次嚟（未登記）→ 港口（喺度登記）
 *   玩過 → 直接入上次玩嗰片海；未玩過任何海 → 港口
 *   ?sea=S4-CH2 → 嗰片海（唔係自己級別就去返自己嘅海）；?page=harbour → 港口
 *
 * 金幣：
 *   Progress 表嘅 Coins = 每片海「賺到」嘅金幣（永遠唔會扣），排行榜 Coins 用呢個數。
 *   Students 表嘅 Coins spent = 喺商店「用咗」幾多。頂欄顯示嘅金幣 = 賺到 − 用咗（餘額）。
 */

// ================== 設定：改呢度就得 ==================
const APP_NAME = 'Mathlantis';
const CLASSES = ['3C', '3D', '3E', '4E', '5D'];  // 學生登記時可以揀嘅班別
const TEACHER_EMAILS = [];                  // 其他可以睇老師版面嘅老師 email（你自己一定得），例如 ['abc@school.edu.hk']
const ONLY_ROSTER = false;                  // true = 只有 Students 表已經有 email 嘅學生先入到
const COINS = { newStar: 50, practice: 10, perfect: 5, answer: 2 };   // 金幣（所有海、所有島一樣）：每粒新星 +50；冇新星嘅回合 +10，全對再 +5；
                                                                    // 另外每題第一次就答啱 +2（滿星都有）；全部喺完成回合時先發，中途離開 = 0
const SEAS = {                              // 每片海（課題）；以後加課題就喺度加一段，再加一個 HTML 檔
  'S3-CH4': {
    file: 's3ch4',                          // 呢片海嘅 HTML 檔名（Apps Script 入面嘅名，唔使 .html）
    level: 'S3',                            // 邊級學生會見到（由學生班別第一個數字決定，例如 3C → S3）
    icon: '≤', color: '#3E8EDE',            // 海港頁面個徽章
    name: 'Inequality Sea',
    title: '3A Ch4 · Linear Inequalities',
    islands: ['Compare', 'Words → Sign', 'Number Line', 'Flip Sign', 'True or False',   // 島名要同 s3ch4.html 入面 LEVELS 一樣
      'Solve', 'Fractions', 'Integers', 'Boss']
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
  'S5-CH2': {
    file: 's5ch2',
    level: 'S5',
    icon: '∩', color: '#2FA38A',
    name: 'Inequality Sea II',
    title: '5A Ch2 · Inequalities in One Unknown',
    islands: ['AND / OR', 'Solve Both', 'Integers', 'Word Problems', 'Triangle',   // 島名要同 s5ch2.html 入面 LEVELS 一樣
      'Graphs', 'Touch / Miss', 'Boss']
  },
  'S5-CH6': {
    file: 's5ch6',
    level: 'S5',
    icon: 'P', color: '#C0557A',
    name: 'Sea of Chance',
    title: '5A Ch6 · More about Probability',
    islands: ['Chance', 'Symbols', 'Exclusive', 'Add', 'Not', 'Times', 'Boss']   // 島名要同 s5ch6.html 入面 LEVELS 一樣
  }
};
/* 商店：學生用金幣買頭像（avatar）、名牌嘅框（frame）、名牌顏色（color）同稱號（title）。
 *   id    — 唔好改（Students 表記住嘅係 id；Shell.html 用 id 決定個樣）
 *   name  — 學生見到嘅名（可以改）
 *   price — 價錢（可以改；0 = 免費、人人一開始已經有）
 *   lv    — （可以冇）要去到幾多級先買得，例如 lv: 10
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
const LEVEL_TITLES = ['Deckhand', 'Sailor', 'Navigator', 'Captain', 'Sea Legend'];   // 每 5 級一個稱號
// =====================================================

const HEAD = {
  Students: ['Email', 'Class', 'Class No', 'Name', 'Joined', 'Last seen', 'Coins spent', 'Owned (do not edit)', 'Using (do not edit)', 'XP'],
  Progress: ['Email', 'Sea', 'Total stars', 'Coins', 'Questions', '1st try', '1st try %', 'Rounds', 'Best combo',
    'Islands unlocked', 'Active minutes', 'Updated', 'State (do not edit)', 'Stars at', 'Coins at'],
  Log: ['Time', 'Email', 'Class', 'Class No', 'Name', 'Sea', 'Island', 'Island name', 'Stars', '1st try', 'Questions',
    '1st try %', 'Coins earned', 'Best combo', 'Seconds', 'Round ID', 'Skills', 'XP earned'],
  Grants: ['Time', 'Teacher', 'Email', 'Class', 'Class No', 'Name', 'Sea', 'Opened up to island', 'Islands newly opened']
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
const PASS_HOURS = 12;  // 通行證有效幾多個鐘（過咗要重新開網頁）— 舊網址（Apps Script 網頁）用

/* ---------- 新網址（GitHub：kht-lab.github.io/mathlantis）用 ----------
 * 學生喺新網址撳「Sign in with Google」，Google 俾一張登入證明（ID token），
 * 新網址送去下面 doPost 嘅 login，呢度檢查完就發一張 30 日嘅通行證；之後所有請求都用通行證。 */
const CLIENT_ID = '189239047693-k270len9a03k410aqseao19g48k5j0md.apps.googleusercontent.com';   // Google Cloud「Mathlantis」project 嘅 Client ID（公開，唔係密碼）
const SCHOOL_DOMAIN = 'frcss.edu.hk';      // 只有呢個域名嘅帳戶（同老師）入到
const APP_PASS_DAYS = 30;                  // 新網址通行證有效幾多日（學生一人一部 iPad）

/* ---------- 通行證（pass）----------
 * 開網頁嗰下 Google 一定認得啱帳戶，所以 doGet 發一張通行證放入頁面：「email|到期時間|簽名」。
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
    buyItem: buyItem, useItem: useItem, grantIslands: grantIslands, getAnalytics: getAnalytics };
  if (!fns[fn]) throw new Error('Unknown call: ' + fn);
  PASS_EMAIL_ = '';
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

/* ---------- 新網址嘅入口（GitHub 網頁用 fetch 送 JSON 嚟）----------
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
  return { pass: makePass_(email, APP_PASS_DAYS * 24), email: email, days: APP_PASS_DAYS, name: gname };
}
/** A name with no extra spaces, at most 40 letters. */
function cleanName_(n) {
  return String(n || '').replace(/\s+/g, ' ').trim().slice(0, 40);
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
/**
 * 第一次用新網址前：喺 Apps Script 編輯器揀「setupNewSite」→ 執行，按「允許」（因為 login 要連去 Google 檢查登入）。
 * 佢會檢查三張表、試一次 getMe，再喺「執行記錄」話你知結果。
 */
function setupNewSite() {
  ensureSheets_();
  try { UrlFetchApp.fetch('https://oauth2.googleapis.com/tokeninfo?id_token=test', { muteHttpExceptions: true }); Logger.log('✅ 可以連去 Google 檢查登入'); }
  catch (err) { Logger.log('❌ 連唔到 Google：' + err.message); }
  const me = owner_();
  const res = JSON.parse(doPost({ postData: { contents: JSON.stringify({ fn: 'getMe', args: [''], pass: makePass_(me, 1) }) } }).getContent());
  Logger.log(res.ok ? '✅ getMe 正常：' + res.data.email + '，見到 ' + (res.data.seas || []).length + ' 片海' : '❌ getMe 出錯：' + res.message);
  const bad = JSON.parse(doPost({ postData: { contents: JSON.stringify({ fn: 'getMe', args: [''], pass: 'fake' }) } }).getContent());
  Logger.log(bad.error === 'expired' ? '✅ 假通行證會被拒絕' : '❌ 假通行證竟然入到！');
  Logger.log('下一步：部署 → 新增部署 → 網頁應用程式（執行身分：我；誰可以存取：任何人）→ 複製網址俾 Claude。');
}

/* ---------- web app entry ---------- */
function doGet(e) {
  PASS_EMAIL_ = '';                                   // opening a page: always the real Google account
  ensureSheets_();
  const prm = (e && e.parameter) || {};
  const email = email_(), teacher = isTeacherEmail_(email);
  if (prm.page === 'teacher' && teacher) return output_(page_('teacher', { url: ScriptApp.getService().getUrl(), email: email, pass: makePass_(email) }, false), APP_NAME + ' · Teacher');
  const sea = pageSea_(prm, email, teacher);
  // ?island=3 opens island 3 straight away (only on the sea that was asked for)
  // url + email: the error screen can always show a Harbour button and the account that opened the page
  const boot = { url: ScriptApp.getService().getUrl(), email: email, pass: makePass_(email), sea: sea, page: sea ? 'sea' : 'harbour', island: sea && sea === prm.sea && /^\d{1,2}$/.test(String(prm.island || '')) ? Number(prm.island) : 0 };
  return output_(page_(sea ? SEAS[sea].file : 'index', boot, true), APP_NAME);
}
function output_(html, title) {
  return HtmlService.createHtmlOutput(html).setTitle(title)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

/** Which page to open: a sea id, or '' for the Harbour. */
function pageSea_(prm, email, teacher) {
  const st = table_('Students'), i = email ? findRow_(st.v, email) : -1;
  const profile = i > 0 ? profileFrom_(st.v[i]) : null;
  if (!profile && !teacher) return '';                         // first visit: register at the Harbour
  const lv = teacher ? '' : levelOf_(profile.cls);
  const ok = function (id) { return !!SEAS[id] && (teacher || SEAS[id].level === lv); };
  if (prm.page === 'harbour') return '';
  if (ok(prm.sea)) return prm.sea;
  return lastSea_(email, ok);                                  // no ?sea= (or not your level): the sea played last
}
/** The sea this player saved most recently ('' if none). */
function lastSea_(email, ok) {
  const pr = table_('Progress').v;
  let best = '', t = -1;
  for (let i = 1; i < pr.length; i++) {
    if (String(pr[i][0]).trim().toLowerCase() !== email || !ok(String(pr[i][1]))) continue;
    const u = ms_(pr[i][COL_UPDATED]);
    if (u > t) { t = u; best = String(pr[i][1]); }
  }
  return best;
}

/* ---------- page HTML: brand pictures (Assets) and map pictures (Scenery) in <head>, the shared Shell right after <body> ---------- */
function page_(file, boot, withShell) {
  let html = HtmlService.createHtmlOutputFromFile(file).getContent();
  let head = '';
  const a = assetsHtml_();                            // 未有 Assets 檔都照開到，只係用返舊標誌
  if (a) head += a.html;
  if (withShell) {                                    // 地圖圖片（海水、石島）：只有海同港口要用；未有 Scenery 檔都照開到，只係用返畫出嚟嘅石島
    const sc = sceneryHtml_();
    if (sc) head += sc.html;
    const av = avatarsHtml_();                        // 頭像圖片；未有 Avatars 檔都照開到，頭像會用返名嘅英文字母
    if (av) head += av.html;
    const fr = framesHtml_();                         // 名牌框圖片；未有 Frames 檔都照開到，框會用返簡單嘅線
    if (fr) head += fr.html;
  }
  if (boot) head += '<script>window.MX_BOOT=' + JSON.stringify(boot).replace(/</g, '\\u003c') + ';</script>';
  const i = html.search(/<\/head>/i);                 // Google 讀檔時會刪走註解，所以直接放喺 </head> 前面
  html = i < 0 ? head + html : html.slice(0, i) + head + html.slice(i);
  if (withShell) {
    const shell = fileHtml_(['Shell', 'Shell.html', 'shell']);
    if (!shell) return '<!DOCTYPE html><html><body style="font-family:sans-serif;padding:24px;background:#0F2438;color:#F6EBD0">' +
      '<h2>Mathlantis</h2><p>The Shell file is missing. Teacher: in Apps Script, add an HTML file named <b>Shell</b> and paste Shell.html into it, then deploy a new version.</p></body></html>';
    const h = html.search(/<\/head>/i), rest = html.slice(Math.max(0, h)), m = rest.match(/<body[^>]*>/i);   // the real <body> tag (after </head>)
    const at = m ? Math.max(0, h) + m.index + m[0].length : -1;
    html = at < 0 ? shell.html + html : html.slice(0, at) + shell.html + html.slice(at);
  }
  return html;
}
function fileHtml_(names) {                           // 改錯名都搵到
  for (let i = 0; i < names.length; i++) {
    try { return { name: names[i], html: HtmlService.createHtmlOutputFromFile(names[i]).getContent() }; } catch (err) { }
  }
  return null;
}
function assetsHtml_() { return fileHtml_(['Assets', 'Assets.html', 'assets']); }
function sceneryHtml_() { return fileHtml_(['Scenery', 'Scenery.html', 'scenery']); }
function avatarsHtml_() { return fileHtml_(['Avatars', 'Avatars.html', 'avatars']); }
function framesHtml_() { return fileHtml_(['Frames', 'Frames.html', 'frames']); }

/**
 * 檢查檔案：喺 Apps Script 編輯器上面揀「checkAssets」→ 執行，再睇「執行記錄」。
 * 佢會話你知搵唔搵到 Shell、Assets 同 Scenery 檔、每張圖係咪完整，同每個網頁檔開唔開到。
 */
function checkAssets() {
  const sh = fileHtml_(['Shell', 'Shell.html', 'shell']);
  if (!sh) Logger.log('❌ 搵唔到 Shell 檔。請撳「＋」→ HTML，檔名只打 Shell（唔好打 .html），再貼入 Shell.html 嘅內容。');
  else {
    Logger.log((sh.html.indexOf('window.MXS') >= 0 ? '✅ 搵到 Shell 檔：' : '❌ Shell 檔內容唔完整，請重新貼上：') + sh.name);
    if (sh.html.indexOf('SHOP_LOOK') < 0) Logger.log('❌ Shell 檔係舊版（冇商店）。請用新嘅 Shell.html 全部貼過。');
  }
  const a = assetsHtml_();
  if (!a) { Logger.log('❌ 搵唔到 Assets 檔。請撳「＋」→ HTML，檔名只打 Assets（唔好打 .html），再貼入 Assets.html 嘅內容。'); }
  else {
    Logger.log('✅ 搵到檔案：' + a.name + '（' + a.html.length + ' 個字元）');
    if (a.html.indexOf('id="mxAssets"') < 0) Logger.log('❌ 檔案入面冇圖片資料。請刪晒舊內容，再由 Assets.html 全部複製貼上。');
    else {
      const need = { 'logo': 'logo.png', 'logo-s': 'logo-small.png', 'word': 'wordmark.png', 'word-bar': 'wordmark-bar.png',
        'finn': 'Finn（平常）', 'finn-o': 'Finn（開口）', 'finn-h': 'Finn（開心）', 'finn-s': 'Finn（答錯）',
        'cmb-a': 'Combo 動畫 1', 'cmb-b': 'Combo 動畫 2', 'cmb-c': 'Combo 動畫 3', 'cmb-d': 'Combo 動畫 4',
        'cmb-e': 'Combo 動畫 5', 'cmb-f': 'Combo 動畫 6', 'cmb-g': 'Combo 動畫 7', 'cmb-h': 'Combo 動畫 8' };
      const parts = a.html.split(/\[([a-z-]+)\]/);
      const got = {};
      for (let i = 1; i < parts.length; i += 2) got[parts[i]] = parts[i + 1].replace(/<\/script>[\s\S]*$/, '').replace(/[^A-Za-z0-9+/=]/g, '');
      Object.keys(need).forEach(function (k) {
        if (!got[k]) { Logger.log('❌ 唔見咗 ' + need[k] + '（[' + k + ']）'); return; }
        try {
          const b = Utilities.base64Decode(got[k]);
          const n = b.length, png = n > 20 && b[1] === 80 && b[2] === 78 && b[3] === 71 && b[n - 8] === 73 && b[n - 7] === 69 && b[n - 6] === 78 && b[n - 5] === 68;   // 頭 PNG、尾 IEND
          Logger.log((png ? '✅ ' : '❌ ') + need[k] + '：' + Math.round(b.length / 1024) + ' KB' + (png ? '' : '（唔係完整 PNG，可能複製唔齊）'));
        } catch (err) { Logger.log('❌ ' + need[k] + '：資料損壞（' + err.message + '）'); }
      });
    }
  }
  const sc = sceneryHtml_();
  if (!sc) Logger.log('❌ 搵唔到 Scenery 檔（地圖會用返畫出嚟嘅石島）。請撳「＋」→ HTML，檔名只打 Scenery（唔好打 .html），再貼入 Scenery.html 嘅內容。');
  else if (sc.html.indexOf('id="mxScenery"') < 0) Logger.log('❌ Scenery 檔入面冇圖片資料。請刪晒舊內容，再由 Scenery.html 全部複製貼上。');
  else {
    Logger.log('✅ 搵到檔案：' + sc.name + '（' + sc.html.length + ' 個字元）');
    const needS = { 'sea': '海水', 'isl-wide': '石島（闊）', 'isl-round': '石島（圓）', 'isl-long': '石島（長）' };
    const partsS = sc.html.split(/\[([a-z-]+)\]/), gotS = {};
    for (let i = 1; i < partsS.length; i += 2) gotS[partsS[i]] = partsS[i + 1].replace(/<\/script>[\s\S]*$/, '').replace(/[^A-Za-z0-9+/=]/g, '');
    Object.keys(needS).forEach(function (k) {
      if (!gotS[k]) { Logger.log('❌ 唔見咗 ' + needS[k] + '（[' + k + ']）'); return; }
      try {
        const b = Utilities.base64Decode(gotS[k]), n = b.length;
        const png = n > 20 && b[1] === 80 && b[2] === 78 && b[3] === 71 && b[n - 8] === 73 && b[n - 7] === 69 && b[n - 6] === 78 && b[n - 5] === 68;   // PNG：頭 PNG、尾 IEND
        const jpg = n > 20 && (b[0] & 255) === 255 && (b[1] & 255) === 216 && (b[n - 2] & 255) === 255 && (b[n - 1] & 255) === 217;                // JPEG：頭 FFD8、尾 FFD9
        Logger.log((png || jpg ? '✅ ' : '❌ ') + needS[k] + '：' + Math.round(n / 1024) + ' KB' + (png || jpg ? '' : '（圖片唔完整，可能複製唔齊）'));
      } catch (err) { Logger.log('❌ ' + needS[k] + '：資料損壞（' + err.message + '）'); }
    });
  }
  const av = avatarsHtml_();
  if (!av) Logger.log('❌ 搵唔到 Avatars 檔（頭像會用返名嘅英文字母）。請撳「＋」→ HTML，檔名只打 Avatars（唔好打 .html），再貼入 Avatars.html 嘅內容。');
  else {
    const ids = SHOP.filter(function (it) { return it.type === 'avatar'; }).map(function (it) { return it.id; });
    const miss = ids.filter(function (id) { return av.html.indexOf('[' + id + ']') < 0; });
    Logger.log(miss.length ? '❌ Avatars 檔唔見咗呢啲頭像：' + miss.join(', ') + '（請全部重新貼上）' : '✅ 搵到 Avatars 檔：' + ids.length + ' 個頭像');
  }
  const fr = framesHtml_();
  if (!fr) Logger.log('❌ 搵唔到 Frames 檔（名牌框會用返簡單嘅線）。請撳「＋」→ HTML，檔名只打 Frames（唔好打 .html），再貼入 Frames.html 嘅內容。');
  else {
    const fids = SHOP.filter(function (it) { return it.type === 'frame'; }).map(function (it) { return 'fr-' + it.id.replace(/^f-/, ''); });
    const fmiss = fids.filter(function (id) { return fr.html.indexOf('[' + id + ']') < 0; });
    Logger.log(fmiss.length ? '❌ Frames 檔唔見咗呢啲框：' + fmiss.join(', ') + '（請全部重新貼上）' : '✅ 搵到 Frames 檔：' + fids.length + ' 個框');
  }
  const files = ['index'].concat(Object.keys(SEAS).map(function (id) { return SEAS[id].file; }), ['teacher']);
  files.forEach(function (f) {
    try { HtmlService.createHtmlOutputFromFile(f); Logger.log('✅ 開到網頁檔 ' + f); }
    catch (err) { Logger.log('❌ 開唔到網頁檔 ' + f + '：' + err.message + '（檔名要同 SEAS 入面嘅 file 一樣）'); }
  });
  Logger.log('✅ 檢查完成。改完檔案記得：部署 → 管理部署 → 編輯 → 版本揀「新版本」→ 部署。');
}

/* ---------- levels ---------- */
function levelOf_(cls) { const m = String(cls || '').match(/^\s*(\d)/); return m ? 'S' + m[1] : ''; }
/** May this account open / save this sea? Teachers: every sea. Students: only the seas of their own level (3C → S3). */
function levelOk_(sea, email) {
  if (!SEAS[sea] || isTeacherEmail_(email)) return true;
  const st = table_('Students'), i = email ? findRow_(st.v, email) : -1;
  const lv = i > 0 ? levelOf_(st.v[i][1]) : '';
  return !lv || SEAS[sea].level === lv;        // not registered yet: allowed (they choose a class first)
}
function levels_() { const o = []; Object.keys(SEAS).forEach(function (id) { if (o.indexOf(SEAS[id].level) < 0) o.push(SEAS[id].level); }); return o.sort(); }

/** This player's saved progress in every sea: { seaId: state }. */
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
  return Object.keys(SEAS).filter(function (id) { return teacher || SEAS[id].level === lv; }).map(function (id) {
    const c = SEAS[id], s = mine[id] || cleanState_({}, c.islands.length);
    return { id: id, name: c.name, title: c.title, level: c.level || '', icon: c.icon || '?', color: c.color || '#3E8EDE', islands: c.islands,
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
  const cls = String(row[1] || '').trim(), name = String(row[3] || '').trim();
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
    if (String(pr[i][0]).trim().toLowerCase() !== email || !SEAS[sea]) continue;
    if (!teacher && SEAS[sea].level !== lv) continue;
    c += Number(pr[i][3]) || 0;
  }
  return c;
}
/** What the page needs: the price list and this player's shop. */
function shopOut_(s) {
  return { items: SHOP.map(function (it) { return { id: it.id, type: it.type, name: it.name, price: Math.max(0, Math.round(Number(it.price) || 0)), lv: Math.max(0, Math.round(Number(it.lv) || 0)) }; }),
    spent: s.spent, owned: s.owned, using: s.using };
}
function shopFor_(row) { return shopOut_(shopOf_(row)); }
/** The leaderboard of this player's level must be worked out again (a new frame / colour / title). */
function clearBoards_(lv) {
  if (!lv) return;
  const keys = ['lb_ALL_' + lv];
  Object.keys(SEAS).forEach(function (id) { if (SEAS[id].level === lv) keys.push('lb_' + id + '_' + lv); });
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
  if (SEAS[sea] && profile && !teacher && levelOf_(profile.cls) !== SEAS[sea].level) return { ok: false, error: 'level', email: email, cls: profile.cls, url: url };
  if (i > 0 && Date.now() - ms_(st.v[i][5]) > 10 * 60000) st.sh.getRange(i + 1, 6).setValue(new Date());   // Last seen: at most every 10 minutes (a write is slow)
  const mine = progressOf_(table_('Progress').v, email);
  return {
    ok: true, email: email, teacher: teacher, profile: profile, classes: CLASSES,
    state: SEAS[sea] && mine[sea] ? mine[sea] : null,
    seas: seaList_(teacher, profile, mine), url: url,
    teacherUrl: teacher ? url + '?page=teacher' : '',
    shop: shopFor_(i > 0 ? st.v[i] : null),
    level: levelInfo_(i > 0 ? st.v[i][COL_XP] : 0)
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
    return { cls: cls, no: no, name: name };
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
    CacheService.getScriptCache().removeAll(['lb_' + sea + '_' + conf.level, 'lb_ALL_' + conf.level]);
    return { ok: true, state: merged, logged: logged, award: award, level: level };
  });
}
function roundLogged_(id) {
  const sh = sh_('Log'), last = sh.getLastRow();
  if (last < 2) return false;
  const from = Math.max(2, last - 299), ids = sh.getRange(from, COL_ROUNDID, last - from + 1, 1).getValues();
  return ids.some(function (r) { return String(r[0]) === id; });
}
function appendLog_(email, sea, conf, r, id, coins, xp) {
  const st = table_('Students'), i = findRow_(st.v, email), p = i > 0 ? profileFrom_(st.v[i]) || {} : {};
  const isl = Math.max(0, Math.min(conf.islands.length - 1, Math.round(Number(r.island) || 0)));
  const n = Math.max(0, Math.round(Number(r.n) || 0)), f = Math.max(0, Math.min(n, Math.round(Number(r.first) || 0)));
  sh_('Log').appendRow([new Date(), email, p.cls || '', p.no || '', p.name || '', sea, isl + 1, conf.islands[isl],
    Math.max(0, Math.min(3, Math.round(Number(r.stars) || 0))), f, n, n ? Math.round(f / n * 100) : '',
    Math.max(0, Math.round(Number(coins) || 0)), Math.max(0, Math.round(Number(r.best) || 0)), Math.max(0, Math.round(Number(r.sec) || 0)), id, skillsCell_(r.skills), Math.max(0, Math.round(Number(xp) || 0))]);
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
  if (scope !== 'ALL' && (!SEAS[scope] || SEAS[scope].level !== lv)) scope = 'ALL';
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
  const seas = scope === 'ALL' ? Object.keys(SEAS).filter(function (id) { return SEAS[id].level === lv; }) : [scope];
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
    if (p.cls && levelOf_(p.cls) !== conf.level) continue;      // only students of this sea's level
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
  const classes = CLASSES.filter(function (c) { return levelOf_(c) === conf.level; });
  return {
    sea: sea, seaName: conf.name, title: conf.title, islands: conf.islands, classes: classes,
    seas: Object.keys(SEAS).map(function (id) { return { id: id, name: SEAS[id].name, title: SEAS[id].title, level: SEAS[id].level }; }),
    students: students, log: log, sheetUrl: ss_().getUrl(), gameUrl: ScriptApp.getService().getUrl() + '?sea=' + encodeURIComponent(sea), now: Date.now()
  };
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
  const lg = lgLast >= 2 ? lgSh.getRange(2, 1, lgLast - 1, 15).getValues() : [];      // Time … Seconds (not the Skills / XP columns)
  const part = function (lv) {
    const ids = Object.keys(SEAS).filter(function (id) { return SEAS[id].level === lv; }), seaK = {};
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
    const log = [];
    for (let i = 0; i < lg.length; i++) {
      const e = String(lg[i][1]).trim().toLowerCase(), k = seaK[String(lg[i][5])];
      if (k === undefined || idx[e] === undefined) continue;
      log.push([ms_(lg[i][0]), idx[e], k, (Number(lg[i][6]) || 1) - 1, Number(lg[i][8]) || 0, Number(lg[i][9]) || 0, Number(lg[i][10]) || 0, Number(lg[i][14]) || 0]);
    }
    return { level: lv, seas: ids.map(function (id) { return { id: id, name: SEAS[id].name, title: SEAS[id].title, islands: SEAS[id].islands }; }), students: students, prog: prog, log: log };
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
      if (p.cls && levelOf_(p.cls) !== conf.level) continue;  // only students of this sea's level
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

/* ================= 老師工具：由 Log 重新計返每個學生應得嘅金幣 =================
 * 用法（喺 Apps Script 編輯器，上面揀 function → 執行）：
 *   1. previewCoinFix  — 唔會改任何金幣。佢會整（或者清空再整）一張「Coin Fix」表，
 *                        列出每個學生每片海「而家有幾多」同「應該有幾多」。你睇清楚先。
 *   2. 喺「Coin Fix」表，唔想改嘅行，將「Apply?」個剔剔走。
 *   3. applyCoinFix    — 只改有剔嘅行：同時改 Progress 嘅 Coins 欄同 State 入面嘅 coins（兩個一齊改先唔會打回原形）。
 * 點計「應該有幾多」：
 *   按時間順序逐行睇 Log，每個回合用返而家嘅金幣規則（roundCoins_，即係 COINS 嗰行）重新計一次。
 *   同一個 Round ID 只計一次；同一個學生、同一個島、同一個成績喺 DUP_SECONDS 秒內再出現，當重複提交，唔計。
 *   Log 冇紀錄嘅金幣（例如中途退出、舊 bug 直接加上去嘅）全部唔計。
 * 改完之後就算學生同時喺度玩都唔怕：applyCoinFix 同存檔用同一把鎖。 */
const DUP_SECONDS = 5;
const FIX_SHEET = 'Coin Fix';
const FIX_HEAD = ['Email', 'Class', 'Class No', 'Name', 'Sea', 'Coins now', 'Coins should be', 'Difference', 'Rounds counted', 'Repeats skipped', 'Coins spent (shop)', 'Apply?', 'Applied at'];

/** Coins each student should have in each sea, worked out again from the Log: { 'email|sea': {coins, rounds, skipped} }. */
function coinsFromLog_() {
  const lg = table_('Log').v.slice(1).map(function (r, k) { return { r: r, k: k, t: ms_(r[0]) }; });
  lg.sort(function (a, b) { return (a.t - b.t) || (a.k - b.k); });          // oldest first (same time: sheet order)
  const out = {}, seenId = {}, last = {};
  lg.forEach(function (x) {
    const r = x.r, email = String(r[1]).trim().toLowerCase(), sea = String(r[5]);
    if (!email || !SEAS[sea]) return;
    const key = email + '|' + sea, n = SEAS[sea].islands.length;
    const o = out[key] || (out[key] = { coins: 0, rounds: 0, skipped: 0, stars: [] });
    const isl = Math.max(0, Math.min(n - 1, (Number(r[6]) || 1) - 1));
    const stars = Math.max(0, Math.min(3, Number(r[8]) || 0)), first = Math.max(0, Number(r[9]) || 0), qn = Math.max(0, Number(r[10]) || 0);
    const id = String(r[15] || '');
    if (id && seenId[id]) { o.skipped++; return; }                          // the same round sent again
    const sig = key + '|' + isl + '|' + stars + '|' + first + '|' + qn;
    if (last[sig] !== undefined && x.t - last[sig] <= DUP_SECONDS * 1000) { o.skipped++; return; }   // the same result again within a few seconds
    if (id) seenId[id] = true;
    last[sig] = x.t;
    const before = o.stars[isl] || 0;
    o.coins += roundCoins_(before, stars, Math.min(first, qn), qn).coins;
    o.stars[isl] = Math.max(before, stars);
    o.rounds++;
  });
  return out;
}

function previewCoinFix() {
  ensureSheets_();
  const should = coinsFromLog_(), st = table_('Students').v, people = {};
  for (let i = 1; i < st.length; i++) {
    const e = String(st[i][0]).trim().toLowerCase();
    if (e) people[e] = { p: profileFrom_(st[i]) || { cls: '', no: '', name: '' }, spent: shopOf_(st[i]).spent };
  }
  const rows = [], pr = table_('Progress').v, done = {};
  for (let i = 1; i < pr.length; i++) {
    const e = String(pr[i][0]).trim().toLowerCase(), sea = String(pr[i][1]);
    if (!e || !SEAS[sea] || isTeacherEmail_(e)) continue;
    let now = Number(pr[i][3]) || 0;
    try { now = cleanState_(JSON.parse(pr[i][COL_STATE]), SEAS[sea].islands.length).coins; } catch (err) { }   // the real number lives in State
    const s = should[e + '|' + sea] || { coins: 0, rounds: 0, skipped: 0 }, who = people[e] || { p: { cls: '', no: '', name: '' }, spent: 0 };
    done[e + '|' + sea] = true;
    rows.push([e, who.p.cls, who.p.no, who.p.name, sea, now, s.coins, s.coins - now, s.rounds, s.skipped, who.spent, s.coins !== now, '']);
  }
  rows.sort(function (a, b) { return a[7] - b[7] || String(a[1]).localeCompare(String(b[1])) || (Number(a[2]) || 0) - (Number(b[2]) || 0); });   // biggest cut first
  let sh = sh_(FIX_SHEET);
  if (!sh) sh = ss_().insertSheet(FIX_SHEET); else sh.clear();
  sh.getRange(1, 1, 1, FIX_HEAD.length).setValues([FIX_HEAD]).setFontWeight('bold').setBackground('#0F2438').setFontColor('#F6EBD0');
  sh.setFrozenRows(1);
  if (rows.length) {
    sh.getRange(2, 1, rows.length, FIX_HEAD.length).setValues(rows);
    try { sh.getRange(2, 12, rows.length, 1).insertCheckboxes(); } catch (err) { }
  }
  const change = rows.filter(function (r) { return r[11]; });
  Logger.log('✅ 已經整好「' + FIX_SHEET + '」表：' + rows.length + ' 行，其中 ' + change.length + ' 行金幣唔啱（未改任何金幣）。');
  Logger.log('   總共會改：' + change.reduce(function (a, r) { return a + r[7]; }, 0) + ' 金幣。睇清楚，唔想改嘅行剔走「Apply?」，再執行 applyCoinFix。');
  const neg = rows.filter(function (r) { return r[11] && r[10] > 0; });
  if (neg.length) Logger.log('⚠️ 有 ' + neg.length + ' 行嘅學生已經喺商店用過錢（K 欄），改完之後佢哋嘅餘額可能變負數，請留意。');
}

function applyCoinFix() {
  const fx = sh_(FIX_SHEET);
  if (!fx || fx.getLastRow() < 2) { Logger.log('❌ 未有「' + FIX_SHEET + '」表。請先執行 previewCoinFix。'); return; }
  const fixes = fx.getRange(2, 1, fx.getLastRow() - 1, FIX_HEAD.length).getValues();
  let changed = 0, missing = 0;
  const levels = {};
  withLock_(function () {
    const pr = table_('Progress');
    fixes.forEach(function (f, k) {
      if (f[11] !== true || f[12]) return;                                // not ticked, or done already
      const e = String(f[0]).trim().toLowerCase(), sea = String(f[4]), coins = Math.max(0, Math.round(Number(f[6]) || 0));
      const j = findRow_(pr.v, e, sea);
      if (j < 0 || !SEAS[sea]) { missing++; return; }
      let s;
      try { s = cleanState_(JSON.parse(pr.v[j][COL_STATE]), SEAS[sea].islands.length); } catch (err) { missing++; return; }
      s.coins = coins;
      pr.sh.getRange(j + 1, 4).setValue(coins);                           // Coins
      pr.sh.getRange(j + 1, COL_STATE + 1).setValue(JSON.stringify(s));   // State
      pr.v[j][3] = coins; pr.v[j][COL_STATE] = JSON.stringify(s);
      fx.getRange(k + 2, 13).setValue(new Date());
      levels[SEAS[sea].level] = true;
      changed++;
    });
  });
  Object.keys(levels).forEach(clearBoards_);
  Logger.log('✅ 改好 ' + changed + ' 行。' + (missing ? '⚠️ 有 ' + missing + ' 行搵唔到 Progress（可能已經刪咗），冇改。' : ''));
  Logger.log('   學生下次開網頁就會見到新金幣；排行榜即刻更新。');
}

/* ================= 第二期：由 Log 補回舊 XP ================= *
 * 1. 執行 previewXpFix：由 Log 表重新計每個學生應有嘅 XP，寫入「XP Fix」表（未改任何嘢）。
 * 2. 睇清楚，唔想改嘅行剔走「Apply?」，再執行 applyXpFix。
 * 只會加，唔會減（New XP = 兩者較大）。補回嘅等級唔送金幣。 */
const XPFIX_SHEET = 'XP Fix';
const XPFIX_HEAD = ['Email', 'Class', 'Class No', 'Name', 'Rounds', 'XP now', 'XP from Log', 'New XP', 'New level', 'Apply?', 'Done at'];
function xpFromLog_() {
  const sh = sh_('Log'), last = sh.getLastRow(), out = {};
  if (last < 2) return out;
  const v = sh.getRange(2, 1, last - 1, 10).getValues();
  v.sort(function (a, b) { return ms_(a[0]) - ms_(b[0]); });
  const best = {};
  v.forEach(function (r) {
    const e = String(r[1]).trim().toLowerCase(), sea = String(r[5]), isl = Number(r[6]) || 0;
    if (!e || !SEAS[sea] || !isl) return;
    const k = e + '|' + sea + '|' + isl, b = best[k] || 0, stars = Math.max(0, Math.min(3, Number(r[8]) || 0)), first = Math.max(0, Number(r[9]) || 0);
    const o = out[e] || (out[e] = { xp: 0, rounds: 0 });
    o.xp += roundXp_(b, stars, first); o.rounds++;
    best[k] = Math.max(b, stars);
  });
  return out;
}
function previewXpFix() {
  ensureSheets_();
  const should = xpFromLog_(), st = table_('Students').v, rows = [];
  for (let i = 1; i < st.length; i++) {
    const e = String(st[i][0]).trim().toLowerCase(), p = profileFrom_(st[i]);
    if (!e || !p || isTeacherEmail_(e)) continue;
    const now = Math.max(0, Number(st[i][COL_XP]) || 0), s = should[e] || { xp: 0, rounds: 0 }, nw = Math.max(now, s.xp);
    rows.push([e, p.cls, p.no, p.name, s.rounds, now, s.xp, nw, levelInfo_(nw).level, nw > now, '']);
  }
  rows.sort(function (a, b) { return String(a[1]).localeCompare(String(b[1])) || (Number(a[2]) || 0) - (Number(b[2]) || 0); });
  let sh = sh_(XPFIX_SHEET);
  if (!sh) sh = ss_().insertSheet(XPFIX_SHEET); else sh.clear();
  sh.getRange(1, 1, 1, XPFIX_HEAD.length).setValues([XPFIX_HEAD]).setFontWeight('bold').setBackground('#0F2438').setFontColor('#F6EBD0');
  sh.setFrozenRows(1);
  if (rows.length) {
    sh.getRange(2, 1, rows.length, XPFIX_HEAD.length).setValues(rows);
    try { sh.getRange(2, 10, rows.length, 1).insertCheckboxes(); } catch (err) { }
  }
  Logger.log('✅ 已經整好「' + XPFIX_SHEET + '」表：' + rows.length + ' 個學生，其中 ' + rows.filter(function (r) { return r[9]; }).length + ' 個會加 XP（未改任何嘢）。');
  Logger.log('   睇清楚，唔想改嘅行剔走「Apply?」，再執行 applyXpFix。');
}
function applyXpFix() {
  const fx = sh_(XPFIX_SHEET);
  if (!fx || fx.getLastRow() < 2) { Logger.log('❌ 未有「' + XPFIX_SHEET + '」表。請先執行 previewXpFix。'); return; }
  const fixes = fx.getRange(2, 1, fx.getLastRow() - 1, XPFIX_HEAD.length).getValues();
  let changed = 0;
  withLock_(function () {
    const st = table_('Students');
    fixes.forEach(function (f, k) {
      if (f[9] !== true || f[10]) return;
      const i = findRow_(st.v, String(f[0]).trim().toLowerCase());
      if (i < 0) return;
      const now = Math.max(0, Number(st.v[i][COL_XP]) || 0), nw = Math.max(now, Math.round(Number(f[7]) || 0));   // never lower
      st.sh.getRange(i + 1, COL_XP + 1).setValue(nw);
      fx.getRange(k + 2, 11).setValue(new Date());
      changed++;
    });
  });
  levels_().forEach(clearBoards_);
  Logger.log('✅ 加好 ' + changed + ' 個學生嘅 XP。學生下次開網頁就見到新等級。');
}

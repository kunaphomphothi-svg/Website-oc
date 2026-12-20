// JAKDF lobby + account gate (v2): Discord username + password accounts.
// Membership of the JAKDF Discord server is checked server-side at registration.
import { supabase, DISCORD_INVITE } from './lib/supabase.js';
import LOGO from './assets/jakdf-logo.png';

const T = {
  th: { tag: 'JAPAN ANTI-KAIJU DEFENSE FORCE',
    desc: 'ฐานข้อมูลบุคลากรของคอมมูนิตี้แฟน Kaiju No. 8 สร้างโปรไฟล์ OC ยื่นใบสมัครเข้ากองกำลัง และเชื่อมความสัมพันธ์กับ OC ของเพื่อน',
    login: 'เข้าสู่ระบบ', reg: 'สมัครสมาชิกใหม่', join: 'เข้าร่วมเซิร์ฟเวอร์ Discord', back: 'กลับ',
    user: 'DISCORD USERNAME', pass: 'รหัสผ่าน (8 ตัวอักษรขึ้นไป)', pass2: 'ยืนยันรหัสผ่าน',
    regT: 'สร้างบัญชี', regL: 'สำหรับผู้ใช้ใหม่ ต้องสร้างบัญชีบนเว็บแยกต่างหาก แม้เป็นสมาชิก Discord อยู่แล้ว',
    loginT: 'ยินดีต้อนรับกลับ', loginL: 'กรอก Discord Username และรหัสผ่านที่ตั้งไว้',
    submitReg: 'สร้างบัญชี', submitLogin: 'เข้าสู่ระบบ',
    errShort: 'รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร', errMatch: 'รหัสผ่านไม่ตรงกัน',
    errUser: 'กรุณากรอก Discord Username', errTaken: 'ชื่อนี้มีบัญชีแล้ว กรุณาเข้าสู่ระบบ',
    errNotMember: 'ไม่พบชื่อนี้ในเซิร์ฟเวอร์ JAKDF กรุณาเข้าร่วมเซิร์ฟเวอร์ก่อนสมัคร',
    errCred: 'Discord Username หรือรหัสผ่านไม่ถูกต้อง', errNet: 'เกิดข้อผิดพลาด กรุณาลองใหม่',
    ok: 'ยืนยันแล้ว ยินดีต้อนรับสู่ JAKDF', demo: 'DEMO PREVIEW: ยังไม่มี backend จริง ใช้ชื่อ "member" เพื่อจำลองสมาชิก',
    aboutT: 'เว็บนี้สร้างไว้เพื่ออะไร', aboutL: 'พื้นที่กลางของคอมมูนิตี้ในการเก็บตัวละครไว้เป็นระเบียบ เหมือนทะเบียนบุคลากรของกองกำลังจริง',
    feats: [['แฟ้มประวัติ OC', 'สร้างได้หลายตัวละคร พร้อมประวัติ การศึกษา และบัตรประจำตัวเจ้าหน้าที่'],
      ['ประเมินพลังรบ', 'ค่า Unleashed Combat Power 0–100% พร้อมเกจและกราฟ'],
      ['ความสัมพันธ์และแผนผังครอบครัว', 'ครอบครัว เพื่อน คู่หู คู่แข่ง แสดงเป็นรายการ แผนที่ และแผนผัง'],
      ['เชื่อมต่อกับเพื่อน', 'ขอเชื่อม OC กับของเพื่อน ต้องได้รับการอนุมัติก่อน'],
      ['สามภาษา', 'ไทย อังกฤษ ญี่ปุ่น พร้อมแปลเนื้อหา OC อัตโนมัติ'],
      ['โปรไฟล์สาธารณะ', 'แชร์ลิงก์ได้ ผู้เยี่ยมชมดูอย่างเดียว เจ้าของกำหนดความเป็นส่วนตัวได้']],
    stepsT: 'ขั้นตอนเข้าใช้งาน',
    steps: [['เข้าร่วมเซิร์ฟเวอร์ Discord', 'การเป็นสมาชิก Discord ไม่ได้สร้างบัญชีเว็บให้อัตโนมัติ'],
      ['สร้างบัญชีเว็บไซต์', 'กรอก Discord Username และตั้งรหัสผ่าน 8 ตัวอักษร'],
      ['ปฐมนิเทศและยื่นใบสมัคร', 'พบโฮชินะ เลือกตัวละคร แล้วยื่นใบสมัครเป็นเจ้าหน้าที่']],
    foot: 'โปรเจกต์แฟนเมดแบบไม่แสวงหากำไร ไม่เกี่ยวข้องกับผู้สร้างหรือสำนักพิมพ์ · Kaiju No. 8 © Naoya Matsumoto / Shueisha' },
  en: { tag: 'JAPAN ANTI-KAIJU DEFENSE FORCE',
    desc: 'A personnel database for the Kaiju No. 8 fan community. Create OCs, file your application to the Defense Force, and link with friends’ characters.',
    login: 'Log in', reg: 'Create new account', join: 'Join the Discord server', back: 'Back',
    user: 'DISCORD USERNAME', pass: 'PASSWORD (8+ CHARACTERS)', pass2: 'CONFIRM PASSWORD',
    regT: 'Create your account', regL: 'New users must create a website account, even if already in the Discord server.',
    loginT: 'Welcome back', loginL: 'Enter your Discord username and password.',
    submitReg: 'Create account', submitLogin: 'Log in',
    errShort: 'Password must be at least 8 characters', errMatch: 'Passwords do not match',
    errUser: 'Please enter your Discord username', errTaken: 'This name already has an account. Please log in.',
    errNotMember: 'This name was not found in the JAKDF server. Join the server first.',
    errCred: 'Incorrect Discord username or password', errNet: 'Something went wrong. Please try again.',
    ok: 'Verified. Welcome to JAKDF', demo: 'DEMO PREVIEW: no real backend. Use the name "member" to simulate a server member.',
    aboutT: 'What is this site for?', aboutL: 'A shared home for the community’s characters, organized like a real defense-force personnel registry.',
    feats: [['OC Personnel Files', 'Multiple characters with biography, education and an officer ID card.'],
      ['Combat Assessment', 'Unleashed Combat Power from 0 to 100% with gauges and charts.'],
      ['Relationships & Family Tree', 'Family, friends, partners and rivals as a list, a map and a tree.'],
      ['Friend Link', 'Request to link your OC with a friend’s. The owner approves first.'],
      ['Three Languages', 'Thai, English and Japanese, with automatic translation of OC content.'],
      ['Public Profiles', 'Share a link. Visitors can only view; owners control privacy.']],
    stepsT: 'How to join',
    steps: [['Join the Discord server', 'Being a Discord member does not create a website account automatically.'],
      ['Create your website account', 'Enter your Discord username and set an 8+ character password.'],
      ['Orientation and application', 'Meet Hoshina, choose a character, then apply as an officer.']],
    foot: 'Non-commercial fan project, not affiliated with the creator or publisher · Kaiju No. 8 © Naoya Matsumoto / Shueisha' },
  ja: { tag: 'JAPAN ANTI-KAIJU DEFENSE FORCE',
    desc: '怪獣8号ファンコミュニティの隊員データベース。OCを作成し、入隊申請を行い、仲間のOCと関係を結べます。',
    login: 'ログイン', reg: '新規アカウント作成', join: 'Discordサーバーに参加', back: '戻る',
    user: 'DISCORD USERNAME', pass: 'パスワード（8文字以上）', pass2: 'パスワード確認',
    regT: 'アカウント作成', regL: '新規の方は、Discordサーバーに参加済みでも、サイトのアカウントを別途作成してください。',
    loginT: 'おかえりなさい', loginL: 'Discordユーザー名とパスワードを入力してください。',
    submitReg: 'アカウントを作成', submitLogin: 'ログイン',
    errShort: 'パスワードは8文字以上にしてください', errMatch: 'パスワードが一致しません',
    errUser: 'Discordユーザー名を入力してください', errTaken: 'この名前のアカウントは既にあります。ログインしてください。',
    errNotMember: 'この名前はJAKDFサーバーに見つかりません。先に参加してください。',
    errCred: 'Discordユーザー名またはパスワードが正しくありません', errNet: 'エラーが発生しました。もう一度お試しください。',
    ok: '確認できました。JAKDFへようこそ', demo: 'DEMO PREVIEW: バックエンドは未接続です。メンバーの確認は「member」で再現します。',
    aboutT: 'このサイトの目的', aboutL: 'コミュニティのキャラクターを、実際の防衛隊の人事名簿のように整理して保管する共有スペースです。',
    feats: [['OC隊員ファイル', '複数のキャラクター。経歴、学歴、隊員証つき。'],
      ['戦力評価', '怪獣解放戦力を0〜100%で表示。ゲージとグラフ。'],
      ['関係図と家系図', '家族・友人・相棒・ライバルをリスト、相関図、家系図で表示。'],
      ['フレンドリンク', '友人のOCとの接続を申請。相手の承認が必要。'],
      ['3言語対応', '日本語・英語・タイ語。OCの内容も自動翻訳。'],
      ['公開プロフィール', 'リンクで共有可能。訪問者は閲覧のみ。']],
    stepsT: '参加手順',
    steps: [['Discordサーバーに参加', 'Discordの参加だけではサイトのアカウントは作成されません。'],
      ['サイトのアカウントを作成', 'Discordユーザー名と8文字以上のパスワードを設定します。'],
      ['オリエンテーションと申請', '保科と面会し、キャラクターを選び、隊員として申請します。']],
    foot: '非営利のファンプロジェクトです。原作者・出版社とは無関係です · 怪獣8号 © 松本直也 / 集英社' },
};

let lang = localStorage.getItem('jakdf-gate-lang') || 'th';
let view = 'home';          // home | login | register
let busy = false, msg = null; // msg: {type:'err'|'ok'|'demo', text}
let root;

const CSS = `
#jg{--acc:#00DDBC;--bd:rgba(255,255,255,.12);--mut:#9aa1ad;position:fixed;inset:0;z-index:9999;overflow-y:auto;color:#f3f3f3;
 font-family:'Rajdhani','Noto Sans Thai','Noto Sans JP',sans-serif;font-size:18px;
 background:radial-gradient(ellipse at 80% 0,#0a3b36 0,transparent 40%),radial-gradient(ellipse at 0 40%,#0e2a3a 0,transparent 40%),#08090c}
#jg *{box-sizing:border-box}
#jg .o{font-family:'Orbitron','Noto Sans Thai','Noto Sans JP',sans-serif}
#jg header{position:sticky;top:0;z-index:5;display:flex;align-items:center;justify-content:space-between;gap:12px;height:68px;padding:0 5%;background:#08090cf0;border-bottom:1px solid var(--bd);backdrop-filter:blur(14px)}
#jg .brand{font-weight:900;letter-spacing:3px;font-size:15px}
#jg .brand b{color:var(--acc)}
#jg nav{display:flex;gap:18px;align-items:center}
#jg nav a{color:#aeb3bd;text-decoration:none;font-size:11px;letter-spacing:1px}
#jg nav a:hover{color:var(--acc)}
#jg select{background:#111319;color:#f3f3f3;border:1px solid var(--bd);padding:5px 8px;font:inherit;font-size:14px}
#jg .hero{position:relative;min-height:calc(100vh - 68px);display:grid;place-items:center;text-align:center;padding:48px 6% 64px;overflow:hidden}
#jg .hero::before{content:'';position:absolute;inset:0;opacity:.07;pointer-events:none;background:linear-gradient(#9fd8ee 1px,transparent 1px) 0 0/100% 44px,linear-gradient(90deg,#9fd8ee 1px,transparent 1px) 0 0/44px 100%}
#jg .hc{position:relative;width:min(560px,100%);animation:jgin .8s ease}
@keyframes jgin{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}
#jg .plate{display:inline-block;background:#fff;padding:14px 22px;border-radius:10px;border-bottom:4px solid var(--acc);box-shadow:0 0 50px #00DDBC33}
#jg .plate img{display:block;width:min(380px,72vw);height:auto}
#jg .tag{margin-top:26px;color:var(--acc);letter-spacing:5px;font-size:12px;font-weight:700}
#jg h1{font-size:clamp(30px,6vw,58px);font-weight:900;line-height:1.1;margin:12px 0 16px}
#jg h1 span{color:var(--acc)}
#jg .desc{color:#a5aab4;font-size:18px;line-height:1.7;margin:0 auto;max-width:560px}
#jg .panel{margin:26px auto 0;padding:26px;text-align:left;background:#0b0f15ee;border:1px solid #00DDBC44;border-top:3px solid var(--acc);box-shadow:0 0 40px #00DDBC1a}
#jg .panel h2{margin:0 0 6px;font-size:20px;color:var(--acc)}
#jg .panel .sub{margin:0 0 18px;color:var(--mut);font-size:15px}
#jg label{display:block;font:700 12px 'Orbitron','Noto Sans Thai',sans-serif;letter-spacing:1px;color:#cfd6df;margin:14px 0 6px}
#jg input{width:100%;padding:13px 14px;background:#131a22;border:1px solid #2a3440;border-radius:8px;color:#f3f3f3;font:inherit;font-size:17px}
#jg input:focus{outline:none;border-color:var(--acc);box-shadow:0 0 0 3px #00DDBC22}
#jg .msg{margin-top:14px;padding:10px 14px;border-left:3px solid #ff9a3c;background:#ff9a3c14;color:#ffc58e;font-size:15px}
#jg .msg.ok{border-color:var(--acc);background:#00DDBC14;color:var(--acc)}
#jg .msg.demo{border-color:#ffffff44;background:#ffffff0d;color:#cfd6df}
#jg .btn{display:block;width:100%;margin-top:20px;font:700 13px 'Orbitron','Noto Sans Thai','Noto Sans JP',sans-serif;letter-spacing:2px;color:#06241f;background:var(--acc);border:0;padding:15px;cursor:pointer;transition:.25s}
#jg .btn:hover{box-shadow:0 0 25px #00DDBC66;transform:translateY(-2px)}
#jg .btn:disabled{opacity:.5;cursor:wait}
#jg .btn.g{background:transparent;color:var(--acc);border:1px solid var(--acc)}
#jg .row{display:flex;gap:14px;justify-content:center;flex-wrap:wrap;margin-top:28px}
#jg .row .btn{width:auto;margin:0;padding:15px 28px}
#jg .link{margin-top:14px;background:none;border:0;color:var(--mut);font:inherit;font-size:15px;text-decoration:underline;cursor:pointer}
#jg section{padding:72px 8%;border-top:1px solid var(--bd)}
#jg h3.s{font-size:22px;border-left:4px solid var(--acc);padding-left:16px;margin:0 0 28px}
#jg .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:20px}
#jg .card{padding:22px;background:linear-gradient(145deg,#191d25,#0e1015);border:1px solid var(--bd);transition:.3s}
#jg .card:hover{transform:translateY(-6px);border-color:var(--acc);box-shadow:0 12px 35px #00DDBC22}
#jg .card h4{margin:0 0 8px;font-size:13px;letter-spacing:1px;color:var(--acc)}
#jg .card p{margin:0;color:#a5aab4;font-size:17px;line-height:1.55}
#jg .n{font-size:30px;font-weight:900;color:var(--acc);margin-bottom:6px}
#jg footer{padding:30px 6%;text-align:center;border-top:1px solid var(--bd);color:var(--mut);font-size:14px;line-height:1.6}
@media(max-width:700px){#jg nav a{display:none}#jg section{padding:52px 6%}}`;

const el = (tag, attrs = {}, ...kids) => {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k.startsWith('on')) n.addEventListener(k.slice(2), v); else n.setAttribute(k, v);
  }
  kids.forEach(c => n.append(c)); return n;
};

// ---- backend hooks (demo: replaced by Supabase calls in the real build) ----
const api = {
  async register(username, password) {
    await new Promise(r => setTimeout(r, 900));
    // Real build: Edge Function checks the username against the JAKDF guild
    // (bot member search), then creates the auth user with this password.
    if (username.toLowerCase() === 'taken') return { error: 'errTaken' };
    if (username.toLowerCase() !== 'member') return { error: 'errNotMember' };
    return { ok: true };
  },
  async login(username, password) {
    await new Promise(r => setTimeout(r, 700));
    return username.toLowerCase() === 'member' && password.length >= 8 ? { ok: true } : { error: 'errCred' };
  },
};

function form(t, mode) {
  const u = el('input', { id: 'f-user', autocomplete: 'username', placeholder: 'e.g. yourname' });
  const p = el('input', { id: 'f-pass', type: 'password', autocomplete: mode === 'login' ? 'current-password' : 'new-password', placeholder: '••••••••' });
  const p2 = el('input', { id: 'f-pass2', type: 'password', autocomplete: 'new-password', placeholder: '••••••••' });
  const fields = [el('label', { for: 'f-user' }, t.user), u, el('label', { for: 'f-pass' }, t.pass), p];
  if (mode === 'register') fields.push(el('label', { for: 'f-pass2' }, t.pass2), p2);

  const submit = async () => {
    const user = u.value.trim(), pass = p.value;
    if (!user) return setMsg('err', t.errUser);
    if (pass.length < 8) return setMsg('err', t.errShort);
    if (mode === 'register' && pass !== p2.value) return setMsg('err', t.errMatch);
    busy = true; setMsg(null); render();
    const r = mode === 'register' ? await api.register(user, pass) : await api.login(user, pass);
    busy = false;
    if (r.error) { setMsg('err', t[r.error]); render(); return; }
    setMsg('ok', t.ok); render();
    window.dispatchEvent(new CustomEvent('jakdf:verified'));
  };
  p.addEventListener('keydown', e => e.key === 'Enter' && submit());
  p2.addEventListener('keydown', e => e.key === 'Enter' && submit());

  return el('div', {}, ...fields,
    el('button', { class: 'btn', onclick: submit, disabled: busy ? '' : null },
      busy ? '…' : mode === 'register' ? t.submitReg : t.submitLogin));
}

function setMsg(type, text) { msg = text ? { type, text } : null; }

function render() {
  const t = T[lang];
  if (!root) { root = el('div', { id: 'jg', role: 'dialog', 'aria-modal': 'true' }); document.body.append(root); }
  const keep = root.scrollTop;

  const sel = el('select', { 'aria-label': 'Language', onchange: e => { lang = e.target.value; localStorage.setItem('jakdf-gate-lang', lang); setMsg(null); render(); } },
    ...[['th', 'ไทย'], ['en', 'EN'], ['ja', '日本語']].map(([v, l]) => { const o = el('option', { value: v }, l); if (v === lang) o.selected = true; return o; }));
  const go = id => e => { e.preventDefault(); root.querySelector('#' + id)?.scrollIntoView({ behavior: 'smooth' }); };
  const header = el('header', {}, el('div', { class: 'brand o' }, 'JAK', el('b', {}, 'DF')),
    el('nav', {}, el('a', { class: 'o', href: '#jg-about', onclick: go('jg-about') }, lang === 'ja' ? 'サイト概要' : lang === 'en' ? 'About' : 'เกี่ยวกับเว็บ'),
      el('a', { class: 'o', href: '#jg-steps', onclick: go('jg-steps') }, lang === 'ja' ? '参加手順' : lang === 'en' ? 'How to join' : 'ขั้นตอนเข้าใช้งาน'), sel));

  let body;
  if (view === 'home') {
    body = el('div', { class: 'row' },
      el('button', { class: 'btn', style: 'margin:0', onclick: () => { view = 'login'; setMsg(null); render(); } }, t.login),
      el('button', { class: 'btn g', style: 'margin:0', onclick: () => { view = 'register'; setMsg(null); render(); } }, t.reg),
      el('a', { class: 'btn g o', style: 'margin:0;text-decoration:none;display:inline-block;width:auto;padding:15px 28px', href: DISCORD_INVITE, target: '_blank', rel: 'noopener noreferrer' }, t.join));
  } else {
    const isReg = view === 'register';
    body = el('div', { class: 'panel' },
      el('h2', { class: 'o' }, isReg ? t.regT : t.loginT),
      el('p', { class: 'sub' }, isReg ? t.regL : t.loginL),
      form(t, view),
      msg ? el('div', { class: 'msg ' + (msg.type === 'ok' ? 'ok' : msg.type === 'demo' ? 'demo' : '') }, msg.text) : el('div', {}),
      el('button', { class: 'link', onclick: () => { view = 'home'; setMsg(null); render(); } }, '← ' + t.back),
      el('button', { class: 'link', onclick: () => { view = isReg ? 'login' : 'register'; setMsg(null); render(); } }, isReg ? t.login : t.reg));
    if (!msg) setMsg('demo', t.demo), body.querySelector('.msg')?.replaceWith(el('div', { class: 'msg demo' }, t.demo));
  }

  const hero = el('div', { class: 'hero' }, el('div', { class: 'hc' },
    el('div', { class: 'plate' }, el('img', { src: LOGO, alt: 'JAKDF emblem' })),
    el('div', { class: 'tag o' }, t.tag),
    el('h1', { class: 'o' }, 'PERSONNEL ', el('span', {}, 'NETWORK')),
    el('p', { class: 'desc' }, t.desc), body));

  const about = el('section', { id: 'jg-about' }, el('h3', { class: 's o' }, t.aboutT),
    el('p', { style: 'color:var(--mut);margin:-16px 0 28px 20px' }, t.aboutL),
    el('div', { class: 'grid' }, ...t.feats.map(([h, d]) => el('div', { class: 'card' }, el('h4', { class: 'o' }, h), el('p', {}, d)))));
  const steps = el('section', { id: 'jg-steps' }, el('h3', { class: 's o' }, t.stepsT),
    el('div', { class: 'grid' }, ...t.steps.map(([h, d], i) => el('div', { class: 'card' }, el('div', { class: 'n o' }, '0' + (i + 1)), el('h4', { class: 'o' }, h), el('p', {}, d)))));

  root.replaceChildren(header, hero, about, steps, el('footer', {}, t.foot));
  root.scrollTop = keep;
}

(() => {
  document.head.append(el('link', { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Orbitron:wght@500;700;900&family=Rajdhani:wght@400;500;600;700&family=Noto+Sans+JP:wght@400;700&family=Noto+Sans+Thai:wght@400;700&display=swap' }), el('style', {}, CSS));
  render();
  supabase.auth.getSession().then(({ data: { session } }) => { if (!session) render(); });
})();

// ============================================================
// core.js —— 網站的「主機」
// 工作只有三件：
//   1. 看網址的 ?theme= 決定要插哪一片「卡帶」（主題包）
//   2. 讀取該主題包的 content.json 和 theme.css
//   3. 依照 content.json 的段落順序，一個一個找對應的「積木」來畫
// 主機本身「完全不知道」主題內容是什麼 —— 這就是模組化。
// ============================================================

import { escapeHTML } from './utils.js';

const DEFAULT_THEME = 'test';   // 太陽主題做好後改成 'sun'

const params = new URLSearchParams(location.search);
const themeName = params.get('theme') || DEFAULT_THEME;
const themePath = `themes/${themeName}/`;

// ---------- 給積木用的工具箱（ctx） ----------
// 積木不應該自己猜檔案在哪，一律透過 ctx 取得。
const loadedStyles = new Set();
const ctx = {
  theme: themeName,
  // 把主題包裡的相對路徑（例如 "images/sun.jpg"）轉成完整路徑
  asset(path) {
    if (!path) return '';
    if (/^(https?:)?\/\//.test(path)) return path; // 已經是網址就不動
    return themePath + path;
  },
  // 讓積木載入自己的 CSS（同一個檔案只會載一次）
  loadStyle(url) {
    const href = String(url);
    if (loadedStyles.has(href)) return;
    loadedStyles.add(href);
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = href;
    document.head.appendChild(link);
  },
};

// ---------- 主流程 ----------
async function start() {
  const app = document.getElementById('app');

  // 1. 套上主題樣式
  document.getElementById('theme-style').href = themePath + 'theme.css';

  // 2. 讀主題內容
  let content;
  try {
    const res = await fetch(themePath + 'content.json');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    content = await res.json();
  } catch (err) {
    app.innerHTML = `<div class="engine-error">
      <h2>找不到主題「${escapeHTML(themeName)}」</h2>
      <p>請確認 <code>${escapeHTML(themePath)}content.json</code> 存在。</p>
      <p>如果是直接雙擊打開 index.html，請改用 VS Code 的 Live Server 開啟。</p>
      <p class="small">錯誤訊息：${escapeHTML(err.message)}</p></div>`;
    return;
  }

  const meta = content.meta || {};
  document.title = meta.title || themeName;
  if (meta.lang) document.documentElement.lang = meta.lang;

  // 3. 依序組裝每個段落
  const sections = content.sections || [];
  for (const sec of sections) {
    const el = document.createElement('section');
    el.className = `block block--${sec.module}`;
    el.id = sec.id;
    app.appendChild(el);
    await mountBlock(el, sec);
  }

  buildNav(sections);

  // 段落是載入後才組出來的，瀏覽器一開始找不到 #unit2 之類的位置，
  // 所以組裝完成後，再手動跳到網址指定的段落一次。
  if (location.hash) {
    const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (target) target.scrollIntoView({ behavior: 'instant' });
  }
}

// 找到積木檔案（engine/modules/<module>.js）並呼叫它的 mount()
async function mountBlock(el, sec) {
  try {
    const mod = await import(`./modules/${sec.module}.js`);
    if (typeof mod.mount !== 'function') {
      throw new Error('這個積木沒有 export mount()');
    }
    await mod.mount(el, sec.data || {}, ctx);
  } catch (err) {
    // 積木還沒做好（或壞掉）時，顯示「灰盒」佔位，不讓整個網站掛掉
    console.warn(`[積木 ${sec.module}]`, err);
    const ph = await import('./modules/placeholder.js');
    ph.mount(el, { module: sec.module, data: sec.data, error: err.message }, ctx);
  }
}

// ---------- 主選單 ----------
function buildNav(sections) {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('site-nav');
  const ul = nav.querySelector('ul');

  sections
    .filter(s => s.nav !== false && s.title)
    .forEach(s => {
      const li = document.createElement('li');
      li.innerHTML = `<a href="#${s.id}">${escapeHTML(s.title)}</a>`;
      ul.appendChild(li);
    });

  const setOpen = open => {
    nav.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
  };
  toggle.addEventListener('click', () => setOpen(nav.hidden));
  // 點了選單項目就關起來
  ul.addEventListener('click', e => { if (e.target.closest('a')) setOpen(false); });
  // 按 Esc 也能關
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });
}

start();

# CLAUDE.md

給 Claude（以及 D 的 AI）的專案說明。每次開始工作前請先讀完。

## 專案背景

- 大學課程分組專題（第 3 組 W11）：「太陽神話」互動式展覽網站
- 參考網站：https://linys.ntmofa.gov.tw/ （林玉山寫生展）
- 三個單元：
  1. 太陽的雙面神話—恆常與失衡
  2. 災厄之災—多元文化的神話敘事（法厄同駕車、后羿射日、天照大神、諸神黃昏）
  3. 文明迴聲—對災厄的敘事與形
- 老師要求「模組化」：除了太陽神話，網站要能換成其他主題
- 網址：https://melody-0918.github.io/myth_web/ （GitHub Pages，從 `main` 的根目錄部署）
- Repo：https://github.com/melody-0918/myth_web

| 組員 | 角色 | 會改程式嗎 |
|---|---|---|
| A | 內容企劃（文組，之後用 Google 試算表填內容） | 不會 |
| B | 視覺設計（用 Figma） | 不會 |
| C | 前端架構（主機），本 repo 擁有者 | 會 |
| D | 互動特效積木（用自己的 AI 寫程式） | 會 |

A、B 的內容和設計還在討論中，目前用 `themes/test`、`themes/test-dark` 的假內容開發。

## 架構

比喻：**遊戲主機＋卡帶＋手把配件**。主機（engine）負責讀卡帶（theme）、把配件（積木）接上去；換一片卡帶就是另一個展覽。

| 資料夾 | 角色 | 誰負責 |
|---|---|---|
| `index.html` | 整頁外框，只載入 `engine/core.js` | C |
| `engine/` | 主機：讀 `?theme=`、載入 content.json / theme.css、依序組裝積木、產生選單 | C |
| `engine/modules/` | 積木：每個檔案畫一種區塊，export `mount(container, data, ctx)` | D（C 審核） |
| `themes/<主題名>/` | 主題包：`content.json`（內容）、`theme.css`（配色變數）、`images/` | A、B 的內容放這 |
| `docs/積木規則.md` | 寫新積木的完整規則 | C |

**鐵則：主機和積木都不可以寫死任何主題內容**（例如「太陽」、「后羿」、「剛好 4 個神話」）。主題相關的一切都只能出現在 `themes/` 裡。判斷方法：把太陽換成月亮，程式還能用嗎？

## 設計稿與頁面架構

- Figma 設計稿：https://www.figma.com/design/foMDHgvFOpTxZzQHDMLB7J/展覽網站

網站有三種頁面：

| 頁面 | 操作方式 | 內容 |
|---|---|---|
| 首頁 | 往下捲動 | 簡介、三個單元入口卡 |
| 單元頁 | 點擊任一處翻到下一頁（像投影片） | 各單元的內容頁 |
| 藏品總覽（EXHIBITIONS） | 往下捲動 | 列出所有藏品圖片與出處 |

每一頁都有**頂部導覽列**（☰、HOME、EXHIBITIONS）和**側邊選單**（CHAPTER 01～03）。

從設計稿歸納出的積木：

| 積木 | 檔名 | 用在哪 | 誰做 |
|---|---|---|---|
| 單元入口卡 | `unit-entry` | 首頁 | D |
| 單元開頭頁 | `unit-opening` | 單元頁 | D |
| 對照頁 | `compare` | 單元一-02（恆常／失衡） | D |
| 藏品展示 | `artifact` | 單元頁 | D |
| 文字卡片頁 | `text-card` | 單元頁 | C |
| 圖文卡片頁 | `text-image`（修改現有） | 單元頁 | C |
| 藏品總覽 | `collection-overview` | 藏品總覽頁 | D |

導覽列＋側邊選單要知道所有頁面，所以由**主機**負責，不做成積木。

- **單元二暫不處理**：只放已設計好的開頭頁，四個神話的內頁等設計出來再補；`cards` 積木先保留不動。

> ⚠️ **注意：目前主機只支援「單頁捲動」**（所有段落排在同一頁往下捲），還不支援多頁面和點擊翻頁，需要先升級主機才能做出設計稿的樣子。升級方式、新的 content.json 格式、分工與順序見 [docs/主機升級計畫.md](docs/主機升級計畫.md)。

## 技術限制

- 純 JavaScript + ES Modules（`import` / `export`），**不用框架**（不要 React / Vue / jQuery）
- **不需要 build**：沒有 npm、打包工具，檔案原封不動就能部署
- 直接部署到 GitHub Pages（根目錄有 `.nojekyll`，避免底線開頭的資料夾被忽略）
- 路徑一律用相對路徑（網站在 `/myth_web/` 底下，不是網域根目錄）
- 外部函式庫（GSAP、Leaflet 等）只能從 CDN 以 ES Module import，引入前要先問 C

## 積木規則重點

完整規則見 [docs/積木規則.md](docs/積木規則.md)，寫積木前必讀。重點：

| # | 規則 |
|---|---|
| 1 | 一個積木 = `engine/modules/<積木名>.js`（小寫英文加 `-`），CSS 放同層 `<積木名>.css` |
| 2 | 必須 `export function mount(container, data, ctx)` |
| 3 | 只能修改 `container` 裡面；不可自己 fetch content.json；圖片路徑一律用 `ctx.asset()` |
| 4 | 不可寫死內容或數量；檔案最上方用註解寫清楚 `data` 格式 |
| 5 | class 用 `m-<積木名>` 開頭；顏色字型只用 CSS 變數（`--color-*`、`--font-*`、`--radius`、`--space`） |
| 6 | 外部函式庫從 CDN 以 ES Module import，先跟 C 說 |
| 7 | 文字放進 innerHTML 前用 `utils.js` 的 `escapeHTML` / `paragraphs` |
| 8 | 互動用 `<button>` / `<a>`；尊重 `prefers-reduced-motion`；720px 以下要正常顯示 |

積木壞掉或不存在時，主機會自動顯示「灰盒」，不會讓整個網站掛掉。

## Git 流程

| 步驟 | 做法 |
|---|---|
| 1. 開始前 | 切回 `main` 並 pull 最新版 |
| 2. 開分支 | 每個工作一個分支：C 用 `c/功能名稱`，D 用 `d/功能名稱`（例如 `d/scroll-sun`） |
| 3. Commit | 訊息用**繁體中文**，一句話說清楚做了什麼 |
| 4. 完成後 | push 分支並開 Pull Request，**C 確認後才合併** |

- **絕對不要直接 commit 或 push 到 `main`**（main 一更新，網站就會跟著更新）

## 工作方式

- **修改前**：先說明要改哪些檔案、為什麼，等使用者同意再動手
- **push 前**：先給使用者看改動摘要（改了哪些檔案、各改了什麼）
- 不要順手改無關的檔案；發現其他問題時先提出來，不要直接改

## 溝通方式

- 使用者是學習中的學生，請用**繁體中文**
- 多用**表格**和**比喻**解釋做了什麼、為什麼這樣做
- 給終端機指令時，**一個指令一個區塊**，並在區塊前附一句說明它在做什麼

## 測試方式

不能直接雙擊 `index.html`（瀏覽器禁止 `file://` 讀取 content.json），要用本機伺服器開：

- VS Code 擴充套件 **Live Server**：對 `index.html` 按右鍵 → Open with Live Server
- 或在專案根目錄執行 `python -m http.server 8000`，再開 http://localhost:8000/

每次改動後都要確認：

| 網址 | 要確認的事 |
|---|---|
| `index.html?theme=test` | 畫面正常、瀏覽器 Console 沒有紅色錯誤 |
| `index.html?theme=test-dark` | 同上，而且配色有跟著變 |

註：`themes/test` 的第三單元故意用了還沒做的 `map` 積木，所以那一格顯示灰盒、Console 出現一則 `[積木 map]` 黃色警告是**正常的**。

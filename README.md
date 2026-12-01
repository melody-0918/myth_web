# 互動式展覽網站（模組化主機）

第 3 組 W11 專題。這是一台「主機」，可以插入不同的「主題包」，第一個主題是太陽神話。

## 怎麼執行

不能直接雙擊 `index.html`，因為瀏覽器禁止 `file://` 網頁讀取其他檔案（content.json）。

1. 用 VS Code 打開整個資料夾
2. 安裝擴充套件 **Live Server**
3. 對 `index.html` 按右鍵 → **Open with Live Server**

## 切換主題

在網址後面加 `?theme=主題名`：

| 網址 | 主題 |
|---|---|
| `index.html` | 預設主題（目前是 test） |
| `index.html?theme=test` | 測試主題（淺色） |
| `index.html?theme=test-dark` | 測試主題（深色） |

## 資料夾結構

```
index.html              整頁的外框
engine/                 主機（C、D 負責）
  core.js               讀主題、組裝積木、主選單
  base.css              共用樣式＋CSS 變數預設值
  utils.js              小工具
  modules/              積木
    hero.js             全螢幕標題
    text-image.js       圖文並排
    cards.js            可展開的卡片
    placeholder.js      灰盒（積木還沒做好時自動顯示）
themes/                 主題包（A、B 的內容放這）
  test/                 測試用
  test-dark/            測試用（證明可換主題）
docs/
  積木規則.md           寫新積木的規則（給 D／AI）
```

## 新增一個主題

1. 複製 `themes/test` 改名，例如 `themes/sun`
2. 改 `content.json`（內容）和 `theme.css`（配色）
3. 圖片放 `themes/sun/images/`
4. 打開 `index.html?theme=sun`

## 新增一個積木

請看 `docs/積木規則.md`。

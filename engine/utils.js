// utils.js —— 主機和積木都能用的小工具

// 防止內容裡的 < > 被當成 HTML 執行（安全性）
export function escapeHTML(str) {
  return String(str ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}

// 把一段或多段文字變成 <p>…</p>
// 可以傳字串，也可以傳字串陣列
export function paragraphs(text) {
  const list = Array.isArray(text) ? text : [text];
  return list.filter(Boolean).map(t => `<p>${escapeHTML(t)}</p>`).join('');
}

// 積木：placeholder —— 灰盒（佔位用）
// 當 content.json 寫了一個「還沒做好」的積木（例如 map），
// 主機會自動改用這個灰盒，顯示積木名稱和收到的資料。
// 好處：A 可以先寫內容、D 慢慢做積木，網站不會壞掉。
import { escapeHTML } from '../utils.js';

export function mount(container, data, ctx) {
  ctx.loadStyle(new URL('./placeholder.css', import.meta.url));
  const keys = data.data ? Object.keys(data.data).join('、') : '（無）';
  container.innerHTML = `
    <div class="inner m-ph">
      <p class="m-ph__label">［灰盒］積木「${escapeHTML(data.module)}」尚未完成</p>
      <p>收到的資料欄位：${escapeHTML(keys)}</p>
      <details><summary>查看完整資料</summary>
        <pre>${escapeHTML(JSON.stringify(data.data, null, 2))}</pre>
      </details>
      ${data.error ? `<p class="m-ph__err">原因：${escapeHTML(data.error)}</p>` : ''}
    </div>`;
}

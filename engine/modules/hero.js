// 積木：hero —— 全螢幕標題
// 適合：網站開場、每個單元的開頭
//
// data 格式：
// {
//   "title": "大標題",
//   "subtitle": "副標題（可省略）",
//   "background": "images/xxx.jpg（可省略）",
//   "hint": "往下滑動（可省略）"
// }
import { escapeHTML } from '../utils.js';

export function mount(container, data, ctx) {
  ctx.loadStyle(new URL('./hero.css', import.meta.url));

  const bg = data.background
    ? `style="background-image:url('${ctx.asset(data.background)}')"`
    : '';

  container.innerHTML = `
    <div class="m-hero" ${bg}>
      <div class="m-hero__text">
        <h1>${escapeHTML(data.title)}</h1>
        ${data.subtitle ? `<p class="m-hero__sub">${escapeHTML(data.subtitle)}</p>` : ''}
      </div>
      ${data.hint ? `<p class="m-hero__hint">${escapeHTML(data.hint)} ↓</p>` : ''}
    </div>`;
}

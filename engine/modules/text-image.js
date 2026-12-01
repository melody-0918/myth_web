// 積木：text-image —— 圖文並排
// 適合：一般說明段落
//
// data 格式：
// {
//   "heading": "段落標題",
//   "body": ["第一段文字", "第二段文字"],   // 字串或陣列都可以
//   "image": "images/xxx.jpg（可省略，省略就只有文字）",
//   "caption": "圖說／出處（可省略）",
//   "reverse": false                        // true = 圖在右邊
// }
import { escapeHTML, paragraphs } from '../utils.js';

export function mount(container, data, ctx) {
  ctx.loadStyle(new URL('./text-image.css', import.meta.url));

  const figure = data.image ? `
    <figure class="m-ti__fig">
      <img src="${ctx.asset(data.image)}" alt="${escapeHTML(data.caption || data.heading)}" loading="lazy">
      ${data.caption ? `<figcaption>${escapeHTML(data.caption)}</figcaption>` : ''}
    </figure>` : '';

  container.innerHTML = `
    <div class="inner m-ti ${data.reverse ? 'm-ti--reverse' : ''} ${data.image ? '' : 'm-ti--text-only'}">
      ${figure}
      <div class="m-ti__text">
        ${data.heading ? `<h2>${escapeHTML(data.heading)}</h2>` : ''}
        ${paragraphs(data.body)}
      </div>
    </div>`;
}

// 積木：cards —— 可點開的故事卡片
// 適合：多個並列的主題（例如四個神話、三個核心意涵）
// 卡片數量不限 —— 不要假設「剛好四張」
//
// data 格式：
// {
//   "heading": "區塊標題（可省略）",
//   "intro": "引言（可省略）",
//   "items": [
//     { "title": "卡片標題", "summary": "一句話摘要", "body": ["點開後的內文"], "image": "images/xxx.jpg（可省略）" }
//   ]
// }
import { escapeHTML, paragraphs } from '../utils.js';

export function mount(container, data, ctx) {
  ctx.loadStyle(new URL('./cards.css', import.meta.url));

  const items = data.items || [];
  const cards = items.map((it, i) => {
    const bodyId = `${container.id}-card-${i}`;
    return `
      <article class="m-cards__card">
        ${it.image ? `<img src="${ctx.asset(it.image)}" alt="" loading="lazy">` : ''}
        <h3>${escapeHTML(it.title)}</h3>
        ${it.summary ? `<p class="m-cards__summary">${escapeHTML(it.summary)}</p>` : ''}
        ${it.body ? `
          <button class="m-cards__more" aria-expanded="false" aria-controls="${bodyId}">展開 ＋</button>
          <div class="m-cards__body" id="${bodyId}" hidden>${paragraphs(it.body)}</div>` : ''}
      </article>`;
  }).join('');

  container.innerHTML = `
    <div class="inner">
      ${data.heading ? `<h2>${escapeHTML(data.heading)}</h2>` : ''}
      ${data.intro ? `<p>${escapeHTML(data.intro)}</p>` : ''}
      <div class="m-cards">${cards}</div>
    </div>`;

  // 點「展開」切換內文
  container.addEventListener('click', e => {
    const btn = e.target.closest('.m-cards__more');
    if (!btn) return;
    const body = document.getElementById(btn.getAttribute('aria-controls'));
    const open = body.hidden;
    body.hidden = !open;
    btn.setAttribute('aria-expanded', String(open));
    btn.textContent = open ? '收合 －' : '展開 ＋';
  });
}

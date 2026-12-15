// news.json を読み込み、最新3件をトップページのお知らせ欄に表示するスクリプト
const FALLBACK_NEWS = [
  {
    id: "news-2026-12-eiken",
    date: "2026.12",
    category: "イベント",
    title: "小学生のための「英検®デビュー」親子体験会を開催します",
    summary: "親子でワクワク体験しながら、英語や学びの最初のハードルをゆるく下げられる体験イベントのご案内です。",
    url: "#contact"
    ${item.url ? `<a href="${item.url}" target="_blank" rel="noopener noreferrer" class="news-link">詳しく見る →</a>` : ''}
  },
  {
    id: "news-2026-12-sakioya",
    date: "2026.12",
    category: "先おや",
    title: "「#先ゆくおやつ」次回開催のご案内（毎月第1木曜 14:30〜16:00）",
    summary: "おやつをつまみながら、高学年の「これから」やちょっとした心配を気軽にシェアするフライングおやつ会です。",
    url: "#sakioya"
  },
  {
    id: "news-2026-12-oyakonavi",
    date: "2026.12",
    category: "親子ナビ",
    title: "小4〜6年ママ向け「ゆんたくナビ」のヒントテーマを公開しました",
    summary: "家庭での声かけや学習ペース、ちょっと先の選択肢など、いつでも見返せるヒントをまとめています。",
    url: "#oyakonavi"
  }
];

function renderLatestNews(items) {
  const container = document.getElementById("latest-news-list");
  if (!container) return;

  // 先頭3件のみ表示（news.json の並び順を最新順にしておくとそのまま最新3件になります）
  const latestThree = Array.isArray(items) ? items.slice(0, 3) : FALLBACK_NEWS.slice(0, 3);

  container.innerHTML = latestThree
    .map(
      (item) => `
      <article class="news-item">
        <span class="news-date">${escapeHtml(item.date)}</span>
        <span class="news-badge">${escapeHtml(item.category)}</span>
        <div>
          <h3 class="news-title">${escapeHtml(item.title)}</h3>
          <p class="news-summary">${escapeHtml(item.summary)}</p>
        </div>
        <a href="${escapeAttr(item.url || "news-archive.html")}" class="news-link">詳しく見る →</a>
      </article>
    `
    )
    .join("");
}

function escapeHtml(value = "") {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function escapeAttr(value = "") {
  const trimmed = String(value).trim();
  if (/^(https?:\/\/|\/|#|\.|mailto:|tel:)/i.test(trimmed)) {
    return escapeHtml(trimmed);
  }
  return "#";
}

document.addEventListener("DOMContentLoaded", async () => {
  try {
    const response = await fetch("./news.json", { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const data = await response.json();
    renderLatestNews(data);
  } catch (error) {
    // file:// で直接開いた場合や通信エラー時はフォールバックを表示
    renderLatestNews(FALLBACK_NEWS);
  }
});

const FALLBACK_NEWS = [
  {
    id: "news-2026-12-kotoba-yokoku",
    date: "2026.12",
    category: "予告",
    title: "【予告】放課後子ども教室「ワタシのコトバ探究教室」（調整中）",
    summary: "小4〜6年向けの探究教室の予告です。日程や実施校は確定次第お知らせします。",
    url: "news-archive.html"
  }
];

function renderLatestNews(items) {
  const container = document.getElementById("latest-news-list");
  if (!container) return;

  const list = Array.isArray(items)
    ? items
    : Array.isArray(items && items.items)
      ? items.items
      : [];
  const latestOne = (list.length > 0 ? list : FALLBACK_NEWS).slice(0, 1);

  container.innerHTML = latestOne
    .map((item) => {
      const rawUrl = String(item.url || "news-archive.html").trim();
      const safeUrl = /^(https?:\/\/|\/|#|\.|[a-z0-9_-]+\.html)/i.test(rawUrl)
        ? escapeHtml(rawUrl)
        : "news-archive.html";

      return `
        <article class="news-item">
          <span class="news-date">${escapeHtml(item.date || "")}</span>
          <span class="news-badge">${escapeHtml(item.category || "お知らせ")}</span>
          <div>
            <h3 class="news-title">${escapeHtml(item.title || "")}</h3>
            <p class="news-summary">${escapeHtml(item.summary || "")}</p>
          </div>
          <a href="${safeUrl}" class="news-link">詳しく見る →</a>
        </article>
      `;
    })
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

document.addEventListener("DOMContentLoaded", async () => {
  try {
    const response = await fetch("./news.json", { cache: "no-store" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    renderLatestNews(data);
  } catch (error) {
    renderLatestNews(FALLBACK_NEWS);
  }
});

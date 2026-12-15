// news.json を読み込み、最新1件をトップページのお知らせ欄に表示するスクリプト
const FALLBACK_NEWS = [
  {
    id: "news-2026-12-eiken",
    date: "2026-12-09",
    category: "お知らせ",
    title: "小学生のための「英検®デビュー」親子体験フェスのご案内",
    summary: "小4〜6年の親子で気軽に英語の世界を体験できるイベントです。気になる方は詳細をチェックしてみてください。",
    url: "./eiken-chirashi2.png"
  }
];

function normalizeNewsList(raw) {
  const list = Array.isArray(raw)
    ? raw
    : Array.isArray(raw && raw.items)
      ? raw.items
      : [];

  return list
    .filter((item) => item && typeof item === "object")
    .map((item) => ({
      date: item.date || "",
      category: item.category || item.tag || "お知らせ",
      title: item.title || "",
      summary: item.summary || item.description || item.body || "",
      url: item.url || item.link || ""
    }));
}

function renderLatestNews(items) {
  const container = document.getElementById("latest-news-list");
  if (!container) return;

  const normalized = normalizeNewsList(items);
  const sourceList = normalized.length > 0 ? normalized : FALLBACK_NEWS;
  // 最新1件のみ表示
  const latestOne = sourceList.slice(0, 1);

  container.innerHTML = latestOne
    .map((item) => {
      const rawUrl = String(item.url || "").trim();
      const safeUrl = escapeAttr(rawUrl || "news-archive.html");
      const isExternalOrFile = /^(https?:\/\/|\.|\/)/i.test(rawUrl);
      const targetAttr = isExternalOrFile ? ' target="_blank" rel="noopener noreferrer"' : "";

      return `
        <article class="news-item">
          <span class="news-date">${escapeHtml(item.date)}</span>
          <span class="news-badge">${escapeHtml(item.category)}</span>
          <div>
            <h3 class="news-title">${escapeHtml(item.title)}</h3>
            <p class="news-summary">${escapeHtml(item.summary)}</p>
          </div>
          <a href="${safeUrl}"${targetAttr} class="news-link">詳しく見る →</a>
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
    // file:// で開いた場合や通信エラー時はフォールバックを表示
    renderLatestNews(FALLBACK_NEWS);
  }
});

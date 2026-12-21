// news.json を読み込み、最新1件をトップページのお知らせ欄に表示するスクリプト
const FALLBACK_NEWS = [
  {
    id: "news-2026-12-eiken",
    date: "2026.12",
    category: "イベント",
    title: "小学生のための「英検®デビュー」親子体験会を開催します",
    summary: "親子でワクワク体験しながら、英語や学びの最初のハードルをゆるく下げられる体験イベントのご案内です。",
    thumbnail: "./eiken-chirashi2.png",
    url: "news-archive.html"
  }
];

function normalizeNewsItems(raw) {
  const list = Array.isArray(raw)
    ? raw
    : Array.isArray(raw && raw.items)
      ? raw.items
      : [];

  return list.filter((item) => item && typeof item === "object");
}

function renderLatestNews(items) {
  const container = document.getElementById("latest-news-list");
  if (!container) return;

  const normalized = normalizeNewsItems(items);
  const sourceList = normalized.length > 0 ? normalized : FALLBACK_NEWS;
  const latestOne = sourceList.slice(0, 1);

  container.innerHTML = latestOne
    .map((item) => {
      const rawUrl = String(item.url || "news-archive.html").trim();
      const targetUrl = escapeAttr(rawUrl);
      const isExternalOrFile = /^(https?:\/\/|\.|\/)/i.test(rawUrl);
      const targetAttr = isExternalOrFile ? ' target="_blank" rel="noopener noreferrer"' : "";

      const rawThumb = String(item.thumbnail || "").trim();
      const thumbSrc = rawThumb ? escapeAttr(rawThumb) : "";
      const thumbHtml = thumbSrc
        ? `<a href="${targetUrl}"${targetAttr} class="news-thumb-link" aria-label="${escapeHtml(item.title)}の画像を開く">
             <img src="${thumbSrc}" alt="${escapeHtml(item.title)}のサムネイル" class="news-thumb" loading="lazy">
           </a>`
        : "";

      return `
      <article class="news-item ${thumbSrc ? "has-thumb" : ""}">
        ${thumbHtml}
        <div class="news-meta">
          <span class="news-date">${escapeHtml(item.date || "")}</span>
          <span class="news-badge">${escapeHtml(item.category || "お知らせ")}</span>
        </div>
        <div class="news-body">
          <h3 class="news-title">${escapeHtml(item.title || "")}</h3>
          <p class="news-summary">${escapeHtml(item.summary || "")}</p>
        </div>
        <a href="${targetUrl}"${targetAttr} class="news-link">詳しく見る →</a>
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
  return "news-archive.html";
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
    console.warn("news.json の読み込みに失敗したためフォールバックを表示します:", error);
    renderLatestNews(FALLBACK_NEWS);
  }
});

const postGrid = document.querySelector("#post-grid");
const allPosts = [...(posts || []), ...(documentPosts || [])];
const pageCategory = document.body.dataset.category || "all";
const hiddenAutoTexts = new Set([
  "Bu içerik arşivden otomatik eklendi. Dokümanın tamamına detay sayfasından ulaşabilirsin."
]);

function cleanText(text) {
  const value = (text || "").trim();
  return hiddenAutoTexts.has(value) ? "" : value;
}

function detectCategory(post) {
  const text = `${post.sourceFile || ""} ${post.title || ""}`.toLowerCase();
  if (text.includes("projects/") || text.includes("project") || text.includes("proje")) {
    return "projects";
  }
  if (text.includes("linux") || text.includes("kernel") || text.includes("u-boot")) {
    return "linux";
  }
  return "embedded";
}

function createCard(post) {
  const href = `./post.html?id=${post.id}`;
  const article = document.createElement("article");
  article.className = "post-card";
  article.tabIndex = 0;
  article.setAttribute("role", "group");
  article.setAttribute("aria-label", `${post.title} yazısını aç`);

  article.innerHTML = `
    <a class="card-overlay" href="${href}" aria-label="${post.title} yazısını aç"></a>
    <img src="${post.image}" alt="${post.title}" class="post-image" loading="lazy" />
    <div class="post-card-body">
      <h2>${post.title}</h2>
      <p class="excerpt">${cleanText(post.excerpt)}</p>
      <p class="preview">${post.preview}</p>
      <a class="read-more" href="${href}">Okumaya devam et</a>
    </div>
  `;
  return article;
}

function renderPosts() {
  if (!postGrid || !Array.isArray(allPosts)) return;
  const filteredPosts =
    pageCategory === "all"
      ? allPosts
      : allPosts.filter((post) => detectCategory(post) === pageCategory);
  filteredPosts.forEach((post) => postGrid.appendChild(createCard(post)));
}

renderPosts();

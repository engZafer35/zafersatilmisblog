const postGrid = document.querySelector("#post-grid");
const allPosts = [...(posts || []), ...(documentPosts || [])];
const pageCategory = document.body.dataset.category || "all";
const hiddenAutoSnippets = ["Bu içerik arşivden otomatik eklendi."];

function cleanText(text) {
  const value = (text || "").trim();
  return hiddenAutoSnippets.some((s) => value.includes(s)) ? "" : value;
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
  const isDoc = (post.id || "").startsWith("doc-");
  const excerptText = isDoc ? post.title : cleanText(post.excerpt);
  const previewText = isDoc
    ? (Array.isArray(post.content) && post.content[0] ? String(post.content[0]) : "")
    : (post.preview || "");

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
      ${excerptText ? `<p class="excerpt">${excerptText}</p>` : ""}
      ${previewText ? `<p class="preview">${previewText}</p>` : ""}
      <a class="read-more" href="${href}">Okumaya devam et</a>
    </div>
  `;
  return article;
}

function renderPosts() {
  if (!postGrid || !Array.isArray(allPosts)) return;
  const filteredPosts =
    pageCategory === "all"
      ? [...allPosts].sort((a, b) => {
          const ac = detectCategory(a);
          const bc = detectCategory(b);
          // Home page: Projects posts first
          if (ac === "projects" && bc !== "projects") return -1;
          if (bc === "projects" && ac !== "projects") return 1;
          return 0;
        })
      : allPosts.filter((post) => detectCategory(post) === pageCategory);
  filteredPosts.forEach((post) => postGrid.appendChild(createCard(post)));
}

renderPosts();

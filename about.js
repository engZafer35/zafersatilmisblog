const root = document.querySelector("#about-content");

async function loadReadme() {
  if (!root) return;

  const baseUrl =
    "https://raw.githubusercontent.com/engZafer35/engZafer35/main/README.md";
  const url = `${baseUrl}?t=${Date.now()}`;

  try {
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) throw new Error(`README alınamadı: ${res.status}`);
    const md = await res.text();

    if (!window.marked) throw new Error("Markdown renderer yüklenemedi");
    root.innerHTML = window.marked.parse(md, { mangle: false, headerIds: false });

    // External links: open in new tab
    root.querySelectorAll("a[href]").forEach((a) => {
      const href = a.getAttribute("href") || "";
      if (href.startsWith("http://") || href.startsWith("https://")) {
        a.setAttribute("target", "_blank");
        a.setAttribute("rel", "noopener noreferrer");
      }
    });

    // Some badge/image providers block requests based on referrer or cache aggressively.
    root.querySelectorAll("img").forEach((img) => {
      img.setAttribute("loading", "lazy");
      img.setAttribute("referrerpolicy", "no-referrer");
      const src = img.getAttribute("src") || "";
      if (src.includes("github-readme-stats.vercel.app/api")) {
        // Primary instance can be unstable; swap to a known mirror.
        const mirror = src.replace(
          "https://github-readme-stats.vercel.app",
          "https://github-readme-stats-git-masterrstaa-rickstaa.vercel.app"
        );
        const joiner = mirror.includes("?") ? "&" : "?";
        img.src = `${mirror}${joiner}cache_seconds=3600&v=${Date.now()}`;
        img.onerror = () => {
          // If mirror also fails, fall back to original without breaking layout.
          const j = src.includes("?") ? "&" : "?";
          img.src = `${src}${j}cache_seconds=3600&v=${Date.now()}`;
        };
      }
    });

    document.title = "About Me | Zafer'in Blogu";
  } catch (e) {
    const msg = (e && e.message) || String(e);
    root.innerHTML = `
      <div class="doc-error">
        GitHub README yüklenemedi: ${msg}<br />
        <a class="doc-link" href="https://github.com/engZafer35/engZafer35" target="_blank" rel="noopener noreferrer">
          GitHub deposunu aç
        </a>
      </div>
    `;
  }
}

loadReadme();


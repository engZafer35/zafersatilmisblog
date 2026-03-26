const detailRoot = document.querySelector("#post-detail");
const allPosts = [...(posts || []), ...(documentPosts || [])];
const hiddenAutoTexts = new Set([
  "Bu içerik arşivden otomatik eklendi. Dokümanın tamamına detay sayfasından ulaşabilirsin."
]);

function getPostFromQuery() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  return allPosts.find((post) => post.id === id);
}

function normalizeDocumentLinks(documentLinks, sourceFile) {
  if (Array.isArray(documentLinks)) return documentLinks;
  if (documentLinks && typeof documentLinks === "object") return [documentLinks];
  if (sourceFile) {
    return [
      {
        path: sourceFile,
        ext: sourceFile.split(".").pop().toLowerCase()
      }
    ];
  }
  return [];
}

function firstLinkByExt(links, exts) {
  const wanted = new Set(exts);
  return links.find((l) => wanted.has((l.ext || "").toLowerCase()));
}

function getDocUrl(link) {
  // Mirror all source docs under /blog-site/content
  return `./content/${encodeURI(link.path)}`;
}

async function renderTxtInto(el, url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`TXT okunamadı: ${res.status}`);
  const text = await res.text();
  el.innerHTML = `<h3>Doküman</h3><pre class="doc-text"></pre>`;
  el.querySelector(".doc-text").textContent = text;
}

async function renderDocxInto(el, url) {
  if (!window.mammoth) throw new Error("DOCX için mammoth yüklenemedi");
  const res = await fetch(url);
  if (!res.ok) throw new Error(`DOCX okunamadı: ${res.status}`);
  const arrayBuffer = await res.arrayBuffer();
  const result = await window.mammoth.convertToHtml({ arrayBuffer });
  el.innerHTML = `<h3>Doküman</h3><div class="doc-html"></div>`;
  el.querySelector(".doc-html").innerHTML = result.value || "";
}

async function renderPdfInto(el, url) {
  if (!window.pdfjsLib) throw new Error("PDF için pdfjs yüklenemedi");
  // Use bundled worker from same CDN
  window.pdfjsLib.GlobalWorkerOptions.workerSrc = "./vendor/pdfjs/pdf.worker.min.js";

  const loadingTask = window.pdfjsLib.getDocument(url);
  const pdf = await loadingTask.promise;

  el.innerHTML = `<h3>Doküman</h3><div class="pdf-pages"></div>`;
  const pagesRoot = el.querySelector(".pdf-pages");

  for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
    const page = await pdf.getPage(pageNum);
    const viewport = page.getViewport({ scale: 1.35 });
    const canvas = document.createElement("canvas");
    canvas.className = "pdf-canvas";
    const context = canvas.getContext("2d");
    canvas.width = Math.floor(viewport.width);
    canvas.height = Math.floor(viewport.height);
    pagesRoot.appendChild(canvas);
    await page.render({ canvasContext: context, viewport }).promise;
  }
}

async function renderDocumentInline(containerEl, links) {
  // Priority: txt -> pdf -> docx. No "open file" fallback UI.
  const txt = firstLinkByExt(links, ["txt"]);
  const pdf = firstLinkByExt(links, ["pdf"]);
  const docx = firstLinkByExt(links, ["docx"]);

  try {
    if (txt) return await renderTxtInto(containerEl, getDocUrl(txt));
    if (pdf) return await renderPdfInto(containerEl, getDocUrl(pdf));
    if (docx) return await renderDocxInto(containerEl, getDocUrl(docx));
  } catch (e) {
    const msg = (e && e.message) || String(e);
    containerEl.innerHTML = `<div class="doc-error">Doküman sayfa içine gömülemedi: ${msg}</div>`;
    return;
  }
  containerEl.innerHTML = `<div class="doc-error">Bu yazı için gömülebilir bir doküman bulunamadı.</div>`;
}

function renderDetail() {
  if (!detailRoot) return;
  const post = getPostFromQuery();

  if (!post) {
    detailRoot.innerHTML = `
      <h1>Yazı bulunamadı</h1>
      <p>İlgili içerik taşınmış olabilir veya bağlantı hatalıdır.</p>
    `;
    return;
  }

  const hiddenAutoParagraphs = new Set([
    "Bu içerik, mevcut teknik arşivinden otomatik olarak blog yapısına eklendi.",
    "Aynı içeriğin birden fazla formatı varsa (PDF/DOCX) tek başlık altında birleştirildi.",
    "Detay sayfasından uygun formatı seçip dokümanı açabilirsin."
  ]);
  const cleanedExcerpt = hiddenAutoTexts.has((post.excerpt || "").trim())
    ? ""
    : post.excerpt;

  const paragraphs = (post.content || [])
    .filter((paragraph) => !hiddenAutoParagraphs.has((paragraph || "").trim()))
    .map((paragraph) => `<p>${paragraph}</p>`)
    .join("");
  const links = normalizeDocumentLinks(post.documentLinks, post.sourceFile);

  detailRoot.innerHTML = `
    <img src="${post.image}" alt="${post.title}" class="detail-image" />
    <h1>${post.title}</h1>
    <p class="lead">${cleanedExcerpt}</p>
    ${links.length ? `<section id="doc-inline" class="doc-inline" aria-label="Doküman içeriği"></section>` : ""}
    ${paragraphs}
  `;

  document.title = `${post.title} | Zafer'in Blogu`;

  if (links.length) {
    const inline = document.querySelector("#doc-inline");
    if (inline) {
      renderDocumentInline(inline, links);
    }
  }
}

renderDetail();

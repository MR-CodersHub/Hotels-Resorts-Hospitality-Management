document.addEventListener('DOMContentLoaded', () => {
  const blogs = window.STAYSCAPE_BLOGS || [];
  if (!blogs.length) return;

  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get('id');
  const article = blogs.find((b) => b.id === requestedId) || blogs[0];

  document.title = `${article.title} | StayScape`;

  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  };

  const heroBg = document.getElementById('bdHeroBg');
  if (heroBg) {
    heroBg.style.backgroundImage = `url("${article.image}"), url("assets/Luxury Tropical Resort at Sunset.png")`;
  }

  const catEl = document.getElementById('bdCategory');
  if (catEl) {
    catEl.innerHTML = `<span></span> ${article.categoryLabel} · ${article.readTime}`;
  }

  setText('bdTitle', article.title);
  setText('bdExcerpt', article.excerpt);
  setText('bdAuthor', article.author);
  setText('bdDate', article.date);
  setText('bdAuthorSide', article.author);
  setText('bdAuthorRole', article.authorRole);
  setText('bdQuote', `"${article.quote}"`);

  const bodyEl = document.getElementById('bdParagraphs');
  if (bodyEl && article.paragraphs) {
    bodyEl.innerHTML = article.paragraphs.map((p) => `<p>${p}</p>`).join('');
  }

  const highlightsEl = document.getElementById('bdHighlights');
  if (highlightsEl && article.highlights) {
    highlightsEl.innerHTML = article.highlights
      .map((item) => `<li><i class="bi bi-check2-circle"></i><span>${item}</span></li>`)
      .join('');
  }

  const relatedEl = document.getElementById('bdRelatedGrid');
  if (relatedEl) {
    const others = blogs.filter((b) => b.id !== article.id).slice(0, 3);
    relatedEl.innerHTML = others
      .map(
        (item) => `
          <div class="col-lg-4 col-md-6">
            <a class="bd-related-card" href="blog-detail.html?id=${item.id}">
              <img src="${item.image}" alt="${item.title}" onerror="this.onerror=null;this.src='assets/Luxury Tropical Resort at Sunset.png'">
              <div class="bd-related-body">
                <small>${item.categoryLabel} · ${item.readTime}</small>
                <h3>${item.title}</h3>
                <span>Read Story <i class="bi bi-arrow-right ms-1"></i></span>
              </div>
            </a>
          </div>`
      )
      .join('');
  }
});

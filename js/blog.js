document.addEventListener('DOMContentLoaded', () => {
  const topicButtons = document.querySelectorAll('.blog-topic-filter');
  const storyItems = document.querySelectorAll('.blog-item');
  const countEl = document.getElementById('blogCount');
  const emptyEl = document.getElementById('noBlogs');
  const searchForm = document.getElementById('blogSearchForm');
  const searchInput = document.getElementById('blogQuery');
  const categorySelect = document.getElementById('blogCategorySelect');
  const resetBtn = document.getElementById('resetBlogFilters');

  let activeCat = 'all';
  let activeQuery = '';

  const applyBlogFilters = () => {
    let visible = 0;
    storyItems.forEach((item) => {
      const cat = (item.dataset.category || '').toLowerCase();
      const title = (item.dataset.title || '').toLowerCase();
      const author = (item.dataset.author || '').toLowerCase();

      const matchCat = activeCat === 'all' || cat === activeCat;
      const matchQuery = !activeQuery || title.includes(activeQuery) || author.includes(activeQuery) || cat.includes(activeQuery);

      if (matchCat && matchQuery) {
        item.classList.remove('d-none');
        visible += 1;
      } else {
        item.classList.add('d-none');
      }
    });

    if (countEl) countEl.textContent = visible < 10 ? `0${visible}` : `${visible}`;
    if (emptyEl) emptyEl.classList.toggle('is-visible', visible === 0);
  };

  topicButtons.forEach((btn) => {
    btn.addEventListener('click', (event) => {
      event.preventDefault();
      activeCat = btn.dataset.filter || 'all';
      topicButtons.forEach((b) => b.classList.toggle('active', b.dataset.filter === activeCat));
      if (categorySelect) categorySelect.value = activeCat;
      applyBlogFilters();
      if (btn.classList.contains('topic-tile-jump')) {
        const grid = document.getElementById('journal-grid');
        if (grid) grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  if (searchForm) {
    searchForm.addEventListener('submit', (event) => {
      event.preventDefault();
      activeQuery = searchInput ? searchInput.value.trim().toLowerCase() : '';
      activeCat = categorySelect ? categorySelect.value : 'all';
      topicButtons.forEach((b) => b.classList.toggle('active', b.dataset.filter === activeCat));
      applyBlogFilters();
      const grid = document.getElementById('journal-grid');
      if (grid) grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      activeQuery = searchInput.value.trim().toLowerCase();
      applyBlogFilters();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      activeCat = 'all';
      activeQuery = '';
      if (searchInput) searchInput.value = '';
      if (categorySelect) categorySelect.value = 'all';
      topicButtons.forEach((b) => b.classList.toggle('active', b.dataset.filter === 'all'));
      applyBlogFilters();
    });
  }

  document.querySelectorAll('.blog-bookmark').forEach((btn) => {
    btn.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      const icon = btn.querySelector('i');
      if (icon) {
        icon.classList.toggle('bi-bookmark');
        icon.classList.toggle('bi-bookmark-fill');
      }
      btn.classList.toggle('is-saved');
    });
  });

  const revealEls = document.querySelectorAll('.blog-page .reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el, idx) => {
      el.style.transitionDelay = `${(idx % 3) * 80}ms`;
      observer.observe(el);
    });
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  applyBlogFilters();
});

document.addEventListener('DOMContentLoaded', () => {
  const pills = document.querySelectorAll('#expFilterPills .exp-filter-btn');
  const items = document.querySelectorAll('#expGrid .exp-item');

  pills.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.filter;
      pills.forEach((p) => p.classList.remove('active'));
      btn.classList.add('active');

      items.forEach((card) => {
        card.style.display = cat === 'all' || card.dataset.cat === cat ? '' : 'none';
      });
    });
  });

  const revealEls = document.querySelectorAll('.experiences-page .reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }
});
document.addEventListener('DOMContentLoaded', () => {
  const pills = document.querySelectorAll('#offerFilterPills .offer-filter-btn');
  const items = document.querySelectorAll('#offersGrid .offer-item');
  const toast = document.getElementById('toastMessage');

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

  document.querySelectorAll('.offer-copy-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const code = btn.dataset.code;
      if (navigator.clipboard && code) {
        navigator.clipboard.writeText(code).catch(() => {});
      }
      if (toast) {
        toast.textContent = `Promo code ${code} copied — ready to apply at Reservations.`;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 2600);
      }
    });
  });

  const revealEls = document.querySelectorAll('.offers-page .reveal');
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
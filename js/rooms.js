document.addEventListener('DOMContentLoaded', () => {
  const filterButtons = document.querySelectorAll('.room-filter-btn');
  const categoryCards = document.querySelectorAll('.rm-cat-jump');
  const roomItems = document.querySelectorAll('.room-item');
  const countEl = document.getElementById('roomCount');
  const emptyEl = document.getElementById('noRooms');
  const searchForm = document.getElementById('roomSearchForm');
  const categorySelect = document.getElementById('roomCategorySelect');
  const guestsSelect = document.getElementById('roomGuestsSelect');
  const resetBtn = document.getElementById('resetRoomFilters');

  let activeCat = 'all';

  const applyRoomFilters = () => {
    let visible = 0;
    const minGuests = guestsSelect && guestsSelect.value ? parseInt(guestsSelect.value, 10) : 0;

    roomItems.forEach((item) => {
      const cat = (item.dataset.category || '').toLowerCase();
      const cap = parseInt(item.dataset.guests || '2', 10);

      const matchCat = activeCat === 'all' || cat === activeCat;
      const matchGuests = !minGuests || cap >= minGuests;

      if (matchCat && matchGuests) {
        item.classList.remove('d-none');
        visible += 1;
      } else {
        item.classList.add('d-none');
      }
    });

    if (countEl) countEl.textContent = visible < 10 ? `0${visible}` : `${visible}`;
    if (emptyEl) emptyEl.classList.toggle('is-visible', visible === 0);
  };

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCat = btn.dataset.filter || 'all';
      filterButtons.forEach((b) => b.classList.toggle('active', b.dataset.filter === activeCat));
      if (categorySelect) categorySelect.value = activeCat;
      applyRoomFilters();
    });
  });

  categoryCards.forEach((card) => {
    card.addEventListener('click', (event) => {
      event.preventDefault();
      activeCat = card.dataset.filter || 'all';
      filterButtons.forEach((b) => b.classList.toggle('active', b.dataset.filter === activeCat));
      if (categorySelect) categorySelect.value = activeCat;
      applyRoomFilters();
      const grid = document.getElementById('rooms-grid');
      if (grid) grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  if (searchForm) {
    searchForm.addEventListener('submit', (event) => {
      event.preventDefault();
      activeCat = categorySelect ? categorySelect.value : 'all';
      filterButtons.forEach((b) => b.classList.toggle('active', b.dataset.filter === activeCat));
      applyRoomFilters();
      const grid = document.getElementById('rooms-grid');
      if (grid) grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  if (guestsSelect) {
    guestsSelect.addEventListener('change', applyRoomFilters);
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      activeCat = 'all';
      if (categorySelect) categorySelect.value = 'all';
      if (guestsSelect) guestsSelect.value = '';
      filterButtons.forEach((b) => b.classList.toggle('active', b.dataset.filter === 'all'));
      applyRoomFilters();
    });
  }

  document.querySelectorAll('.room-fav-btn').forEach((btn) => {
    btn.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      const icon = btn.querySelector('i');
      if (icon) {
        icon.classList.toggle('bi-heart');
        icon.classList.toggle('bi-heart-fill');
      }
      btn.classList.toggle('is-saved');
    });
  });

  const revealEls = document.querySelectorAll('.rooms-page .reveal');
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

  applyRoomFilters();
});

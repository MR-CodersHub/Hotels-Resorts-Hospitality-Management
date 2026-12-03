document.addEventListener('DOMContentLoaded', () => {
  const filterButtons = document.querySelectorAll('.property-filter');
  const styleButtons = document.querySelectorAll('.style-filter-trigger');
  const propertyItems = document.querySelectorAll('.property-item');
  const countEl = document.getElementById('propertyCount');
  const emptyEl = document.getElementById('noProperties');
  const searchForm = document.getElementById('propertySearch');
  const destInput = document.getElementById('destination');
  const guestsSelect = document.getElementById('guests');
  const searchNote = document.getElementById('searchNote');
  const resetBtn = document.getElementById('resetFiltersBtn');

  let activeCategory = 'all';
  let activeQuery = '';

  const applyFilters = () => {
    let visible = 0;
    const minGuests = guestsSelect && guestsSelect.value ? parseInt(guestsSelect.value, 10) : 0;

    propertyItems.forEach((item) => {
      const cat = (item.dataset.category || '').toLowerCase();
      const loc = (item.dataset.location || '').toLowerCase();
      const title = (item.dataset.title || '').toLowerCase();
      const cap = parseInt(item.dataset.guests || '4', 10);

      const matchesCat = activeCategory === 'all' || cat === activeCategory;
      const matchesQuery = !activeQuery || loc.includes(activeQuery) || title.includes(activeQuery);
      const matchesGuests = !minGuests || cap >= minGuests;

      if (matchesCat && matchesQuery && matchesGuests) {
        item.classList.remove('d-none');
        visible += 1;
      } else {
        item.classList.add('d-none');
      }
    });

    if (countEl) {
      countEl.textContent = visible < 10 ? `0${visible}` : `${visible}`;
    }
    if (emptyEl) {
      emptyEl.classList.toggle('is-visible', visible === 0);
    }
  };

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.dataset.filter || 'all';
      applyFilters();
    });
  });

  styleButtons.forEach((card) => {
    card.addEventListener('click', (event) => {
      event.preventDefault();
      const targetFilter = card.dataset.filter || 'all';
      const matchingBtn = document.querySelector(`.property-filter[data-filter="${targetFilter}"]`);
      if (matchingBtn) {
        matchingBtn.click();
      }
      const listSection = document.getElementById('property-list');
      if (listSection) {
        listSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  if (searchForm) {
    searchForm.addEventListener('submit', (event) => {
      event.preventDefault();
      activeQuery = destInput ? destInput.value.trim().toLowerCase() : '';
      applyFilters();
      if (searchNote) {
        searchNote.textContent = activeQuery
          ? `Showing curated stays matching "${destInput.value.trim()}".`
          : 'Showing all curated StayScape sanctuaries.';
      }
      const listSection = document.getElementById('property-list');
      if (listSection) {
        listSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }

  if (destInput) {
    destInput.addEventListener('input', () => {
      activeQuery = destInput.value.trim().toLowerCase();
      applyFilters();
    });
  }

  if (guestsSelect) {
    guestsSelect.addEventListener('change', applyFilters);
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      activeCategory = 'all';
      activeQuery = '';
      if (destInput) destInput.value = '';
      if (guestsSelect) guestsSelect.value = '';
      filterButtons.forEach((b) => b.classList.toggle('active', b.dataset.filter === 'all'));
      if (searchNote) searchNote.textContent = 'Discover your next memorable escape.';
      applyFilters();
    });
  }

  document.querySelectorAll('.property-favourite').forEach((btn) => {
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

  applyFilters();
});

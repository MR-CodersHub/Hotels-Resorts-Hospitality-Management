document.addEventListener('DOMContentLoaded', () => {
  const services = window.STAYSCAPE_SERVICES || [];
  if (!services.length) return;

  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get('id');
  const service = services.find((s) => s.id === requestedId) || services[0];

  document.title = `${service.title} | StayScape`;

  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  };

  const heroBg = document.getElementById('svcHeroBg');
  if (heroBg) {
    heroBg.style.backgroundImage = `url("${service.image}"), url("assets/Luxury Tropical Resort at Sunset.png")`;
  }

  const eyebrowEl = document.getElementById('svcEyebrow');
  if (eyebrowEl) {
    eyebrowEl.innerHTML = `<span></span> ${service.eyebrow}`;
  }

  setText('svcTitle', service.title);
  setText('svcShortDesc', service.shortDesc);
  setText('svcAvailability', service.availability);
  setText('svcDuration', service.duration);
  setText('svcRate', service.rate);
  setText('svcFullDesc', service.fullDesc);
  setText('svcCardRate', service.rate);
  setText('svcBadge', service.badge);

  const galleryEl = document.getElementById('svcGallery');
  if (galleryEl && service.gallery) {
    galleryEl.innerHTML = service.gallery
      .map(
        (imgUrl, idx) => `
          <div class="col-md-4">
            <div class="svc-gallery-thumb" data-src="${imgUrl}">
              <img src="${imgUrl}" alt="${service.title} view ${idx + 1}" onerror="this.onerror=null;this.src='assets/Luxury Tropical Resort at Sunset.png'">
            </div>
          </div>`
      )
      .join('');

    galleryEl.querySelectorAll('.svc-gallery-thumb').forEach((thumb) => {
      thumb.addEventListener('click', () => {
        if (heroBg) {
          heroBg.style.backgroundImage = `url("${thumb.dataset.src}"), url("assets/Luxury Tropical Resort at Sunset.png")`;
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    });
  }

  const highlightsEl = document.getElementById('svcHighlights');
  if (highlightsEl && service.highlights) {
    highlightsEl.innerHTML = service.highlights
      .map(
        (item) => `<div class="svc-highlight-pill"><i class="bi bi-check2-circle"></i><span>${item}</span></div>`
      )
      .join('');
  }

  const pkgEl = document.getElementById('svcPackages');
  if (pkgEl && service.packages) {
    pkgEl.innerHTML = service.packages
      .map(
        (pkg) => `
          <div class="svc-pkg-row">
            <div>
              <h4>${pkg.name}</h4>
              <small>${pkg.detail}</small>
            </div>
            <div class="svc-pkg-price">${pkg.price}</div>
          </div>`
      )
      .join('');
  }

  const relatedEl = document.getElementById('relatedServicesGrid');
  if (relatedEl) {
    const others = services.filter((s) => s.id !== service.id).slice(0, 3);
    relatedEl.innerHTML = others
      .map(
        (item) => `
          <div class="col-lg-4 col-md-6">
            <a class="svc-related-card" href="service-details.html?id=${item.id}">
              <img src="${item.image}" alt="${item.title}" onerror="this.onerror=null;this.src='assets/Luxury Tropical Resort at Sunset.png'">
              <div class="svc-related-body">
                <small>${item.eyebrow}</small>
                <h3>${item.title}</h3>
                <span>${item.rate} · Explore <i class="bi bi-arrow-right ms-1"></i></span>
              </div>
            </a>
          </div>`
      )
      .join('');
  }

  const requestForm = document.getElementById('svcRequestForm');
  const toast = document.getElementById('toastMessage');
  if (requestForm) {
    requestForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const svcDate = document.getElementById('svcDate')?.value || '';
      const svcProperty = document.getElementById('svcProperty')?.value || '';
      const svcNotes = document.getElementById('svcNotes')?.value || '';

      const payload = {
        type: 'service',
        service: service.title,
        rate: service.rate || '',
        checkIn: svcDate,
        location: svcProperty,
        notes: svcNotes
      };

      try {
        sessionStorage.setItem('stayscape_booking', JSON.stringify(payload));
      } catch (_) {}

      if (toast) {
        toast.textContent = `Continuing to Reservations for ${service.title}...`;
        toast.classList.add('show');
      }

      const qs = new URLSearchParams(payload).toString();
      setTimeout(() => {
        window.location.href = `reservations.html?${qs}`;
      }, 450);
    });
  }
});

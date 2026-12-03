document.addEventListener('DOMContentLoaded', () => {
  const properties = window.STAYSCAPE_PROPERTIES || [];
  if (!properties.length) return;

  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get('id');
  const property = properties.find((p) => p.id === requestedId) || properties[0];

  document.title = `${property.name} | StayScape`;

  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  };

  const heroBg = document.getElementById('detailHeroBg');
  if (heroBg) {
    heroBg.style.backgroundImage = `url("${property.image}"), url("assets/Luxury Tropical Resort at Sunset.png")`;
  }

  const typeEl = document.getElementById('detailType');
  if (typeEl) {
    typeEl.innerHTML = `<span></span> ${property.typeLabel}`;
  }

  setText('detailTitle', property.name);
  setText('detailShortDesc', property.shortDesc);
  setText('detailLocation', property.location);
  setText('detailRating', property.rating);
  setText('detailReviews', property.reviews);
  setText('detailGuests', property.guests);
  setText('detailFullDesc', property.fullDesc);
  setText('detailArea', property.area);
  setText('detailBedrooms', property.bedrooms);
  setText('detailCap', property.guests);
  setText('detailPrice', property.price);
  setText('detailBadge', property.badge);

  const galleryEl = document.getElementById('detailGallery');
  if (galleryEl && property.gallery) {
    galleryEl.innerHTML = property.gallery
      .map(
        (imgUrl, idx) => `
          <div class="col-md-4">
            <div class="gallery-thumb" data-src="${imgUrl}">
              <img src="${imgUrl}" alt="${property.name} view ${idx + 1}" onerror="this.onerror=null;this.src='assets/Luxury Tropical Resort at Sunset.png'">
            </div>
          </div>`
      )
      .join('');

    galleryEl.querySelectorAll('.gallery-thumb').forEach((thumb) => {
      thumb.addEventListener('click', () => {
        if (heroBg) {
          heroBg.style.backgroundImage = `url("${thumb.dataset.src}"), url("assets/Luxury Tropical Resort at Sunset.png")`;
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    });
  }

  const amenitiesEl = document.getElementById('detailAmenities');
  if (amenitiesEl && property.amenities) {
    amenitiesEl.innerHTML = property.amenities
      .map(
        (item) => `<div class="detail-amenity-pill"><i class="bi bi-check2-circle"></i><span>${item}</span></div>`
      )
      .join('');
  }

  const suitesEl = document.getElementById('detailSuites');
  if (suitesEl && property.suites) {
    suitesEl.innerHTML = property.suites
      .map(
        (suite) => `
          <div class="suite-row-card">
            <div>
              <h4>${suite.name}</h4>
              <small>${suite.size}</small>
            </div>
            <div class="suite-price">
              <strong>${suite.price}</strong>
              <span>per night</span>
            </div>
          </div>`
      )
      .join('');
  }

  const relatedEl = document.getElementById('relatedPropertiesGrid');
  if (relatedEl) {
    const others = properties.filter((p) => p.id !== property.id).slice(0, 3);
    relatedEl.innerHTML = others
      .map(
        (item) => `
          <div class="col-lg-4 col-md-6">
            <a class="related-card" href="property-details.html?id=${item.id}">
              <img src="${item.image}" alt="${item.name}" onerror="this.onerror=null;this.src='assets/Luxury Tropical Resort at Sunset.png'">
              <div class="related-card-body">
                <small>${item.location.toUpperCase()} · ★ ${item.rating}</small>
                <h3>${item.name}</h3>
                <span>Starting from <strong>${item.price}</strong> / night</span>
              </div>
            </a>
          </div>`
      )
      .join('');
  }

  const bookingForm = document.getElementById('detailBookingForm');
  const toast = document.getElementById('toastMessage');
  if (bookingForm) {
    bookingForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const checkIn = document.getElementById('bookCheckIn')?.value || '';
      const checkOut = document.getElementById('bookCheckOut')?.value || '';
      const guests = document.getElementById('bookGuests')?.value || '2 Adults';

      const payload = {
        type: 'property',
        property: property.name,
        location: property.location,
        price: property.price || '',
        checkIn,
        checkOut,
        guests
      };

      try {
        sessionStorage.setItem('stayscape_booking', JSON.stringify(payload));
      } catch (_) {}

      if (toast) {
        toast.textContent = `Proceeding to Reservations for ${property.name}...`;
        toast.classList.add('show');
      }

      const qs = new URLSearchParams(payload).toString();
      setTimeout(() => {
        window.location.href = `reservations.html?${qs}`;
      }, 450);
    });
  }
});

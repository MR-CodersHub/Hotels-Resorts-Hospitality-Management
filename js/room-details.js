document.addEventListener('DOMContentLoaded', () => {
  const rooms = window.STAYSCAPE_ROOMS || [];
  if (!rooms.length) return;

  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get('id');
  const room = rooms.find((r) => r.id === requestedId) || rooms[0];

  document.title = `${room.name} | StayScape`;

  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  };

  const formatINR = (num) => `₹${num.toLocaleString('en-IN')}`;

  const heroBg = document.getElementById('rdHeroBg');
  if (heroBg) {
    heroBg.style.backgroundImage = `url("${room.image}"), url("assets/Luxury Tropical Resort at Sunset.png")`;
  }

  const catEl = document.getElementById('rdCategory');
  if (catEl) {
    catEl.innerHTML = `<span></span> ${room.categoryLabel}`;
  }

  setText('rdTitle', room.name);
  setText('rdShortDesc', room.shortDesc);
  setText('rdLocation', room.location);
  setText('rdSize', room.size);
  setText('rdGuests', room.guestsLabel);
  setText('rdFullDesc', room.fullDesc);
  setText('rdSpecSize', room.size);
  setText('rdSpecBed', room.bed);
  setText('rdSpecView', room.view);
  setText('rdWeekdayPrice', room.price);
  setText('rdWeekendPrice', room.weekendPrice);
  setText('rdCardPrice', room.price);
  setText('rdBadge', room.badge);

  const galleryEl = document.getElementById('rdGallery');
  if (galleryEl && room.gallery) {
    galleryEl.innerHTML = room.gallery
      .map(
        (imgUrl, idx) => `
          <div class="col-md-4">
            <div class="rd-gallery-thumb" data-src="${imgUrl}">
              <img src="${imgUrl}" alt="${room.name} view ${idx + 1}" onerror="this.onerror=null;this.src='assets/Luxury Tropical Resort at Sunset.png'">
            </div>
          </div>`
      )
      .join('');

    galleryEl.querySelectorAll('.rd-gallery-thumb').forEach((thumb) => {
      thumb.addEventListener('click', () => {
        if (heroBg) {
          heroBg.style.backgroundImage = `url("${thumb.dataset.src}"), url("assets/Luxury Tropical Resort at Sunset.png")`;
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    });
  }

  const amenitiesEl = document.getElementById('rdAmenities');
  if (amenitiesEl && room.amenities) {
    amenitiesEl.innerHTML = room.amenities
      .map((item) => `<div class="rd-amenity-pill"><i class="bi bi-check2-circle"></i><span>${item}</span></div>`)
      .join('');
  }

  const inclusionsEl = document.getElementById('rdInclusions');
  if (inclusionsEl && room.inclusions) {
    inclusionsEl.innerHTML = room.inclusions
      .map((item) => `<li><i class="bi bi-check2"></i><span>${item}</span></li>`)
      .join('');
  }

  // Live Pricing Calculator
  const nightsSelect = document.getElementById('rdNights');
  const planSelect = document.getElementById('rdRatePlan');

  const updatePricing = () => {
    const nights = parseInt(nightsSelect ? nightsSelect.value : '2', 10) || 2;
    const plan = planSelect ? planSelect.value : 'base';

    let perNightAddon = 0;
    if (plan === 'breakfast') perNightAddon = room.breakfastAddon || 1500;
    if (plan === 'all') perNightAddon = room.allInclusiveAddon || 4500;

    const roomTotal = room.priceNum * nights;
    const addonTotal = perNightAddon * nights;
    const taxTotal = Math.round((roomTotal + addonTotal) * 0.12);
    const grandTotal = roomTotal + addonTotal + taxTotal;

    setText('calcNights', nights);
    setText('calcRoomTotal', formatINR(roomTotal));
    setText('calcAddonTotal', formatINR(addonTotal));
    setText('calcTaxTotal', formatINR(taxTotal));
    setText('calcGrandTotal', formatINR(grandTotal));
  };

  if (nightsSelect) nightsSelect.addEventListener('change', updatePricing);
  if (planSelect) planSelect.addEventListener('change', updatePricing);
  updatePricing();

  const relatedEl = document.getElementById('rdRelatedGrid');
  if (relatedEl) {
    const others = rooms.filter((r) => r.id !== room.id).slice(0, 3);
    relatedEl.innerHTML = others
      .map(
        (item) => `
          <div class="col-lg-4 col-md-6">
            <a class="rd-related-card" href="room-details.html?id=${item.id}">
              <img src="${item.image}" alt="${item.name}" onerror="this.onerror=null;this.src='assets/Luxury Tropical Resort at Sunset.png'">
              <div class="rd-related-body">
                <small>${item.categoryLabel} · ${item.size}</small>
                <h3>${item.name}</h3>
                <span>From <strong>${item.price}</strong> / night</span>
              </div>
            </a>
          </div>`
      )
      .join('');
  }

  const bookingForm = document.getElementById('rdBookingForm');
  const toast = document.getElementById('toastMessage');
  if (bookingForm) {
    bookingForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const checkInVal = document.getElementById('rdCheckIn')?.value || '';
      const nights = parseInt(nightsSelect ? nightsSelect.value : '2', 10) || 2;
      const plan = planSelect ? planSelect.value : 'base';

      let perNightAddon = 0;
      if (plan === 'breakfast') perNightAddon = room.breakfastAddon || 1500;
      if (plan === 'all') perNightAddon = room.allInclusiveAddon || 4500;

      const roomTotal = room.priceNum * nights;
      const addonTotal = perNightAddon * nights;
      const taxTotal = Math.round((roomTotal + addonTotal) * 0.12);
      const grandTotal = roomTotal + addonTotal + taxTotal;

      const payload = {
        type: 'room',
        roomId: room.id,
        room: room.name,
        location: room.location,
        priceNum: room.priceNum,
        price: room.price,
        checkIn: checkInVal,
        nights: String(nights),
        plan,
        guests: room.guestsLabel || '2 Adults',
        roomTotal: String(roomTotal),
        addonTotal: String(addonTotal),
        taxTotal: String(taxTotal),
        grandTotal: String(grandTotal)
      };

      try {
        sessionStorage.setItem('stayscape_booking', JSON.stringify(payload));
      } catch (_) {}

      if (toast) {
        toast.textContent = `Proceeding to Reservations with ${room.name}...`;
        toast.classList.add('show');
      }

      const qs = new URLSearchParams(payload).toString();
      setTimeout(() => {
        window.location.href = `reservations.html?${qs}`;
      }, 450);
    });
  }
});

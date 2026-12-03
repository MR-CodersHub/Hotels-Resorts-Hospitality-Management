document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  let stored = {};
  try {
    const raw = sessionStorage.getItem('stayscape_booking');
    if (raw) stored = JSON.parse(raw);
  } catch (_) {}

  const pick = (key) => params.get(key) || stored[key] || '';

  const bookingType = pick('type');
  const roomIdParam = pick('roomId');
  const roomNameParam = pick('room');
  const propNameParam = pick('property');
  const serviceParam = pick('service');
  const activityParam = pick('activity');
  const offerParam = pick('offer');
  const codeParam = pick('code');
  const locationParam = pick('location');
  const checkInParam = pick('checkIn');
  const nightsParam = pick('nights');
  const planParam = pick('plan');
  const guestsParam = pick('guests');
  const notesParam = pick('notes');

  const rooms = window.STAYSCAPE_ROOMS || [];
  const elProp = document.getElementById('resProperty');
  const elRoom = document.getElementById('resRoom');
  const elCheckIn = document.getElementById('resCheckIn');
  const elNights = document.getElementById('resNights');
  const elGuests = document.getElementById('resGuests');
  const elPlan = document.getElementById('resPlan') || document.getElementById('resRatePlan');
  const elPromo = document.getElementById('resPromoCode');
  const elNotes = document.getElementById('resNotes');

  const formatINR = (num) => `₹${Math.max(0, Math.round(num)).toLocaleString('en-IN')}`;
  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };

  // Pre-fill banner if navigated with parameters
  const banner = document.getElementById('resPrefillBanner');
  const hasContext = Boolean(roomNameParam || propNameParam || serviceParam || activityParam || offerParam || locationParam || checkInParam);
  if (hasContext && banner) {
    banner.classList.remove('d-none');
    if (roomNameParam) {
      setText('resPrefillSource', 'PRE-FILLED FROM ROOM REQUEST');
      setText('resPrefillTitle', `${roomNameParam}${locationParam ? ' · ' + locationParam : ''}`);
      setText('sumTypeBadge', 'ROOM REQUEST');
    } else if (propNameParam) {
      setText('resPrefillSource', 'PRE-FILLED FROM PROPERTY RESERVATION');
      setText('resPrefillTitle', `${propNameParam}${locationParam ? ' · ' + locationParam : ''}`);
      setText('sumTypeBadge', 'PROPERTY STAY');
    } else if (serviceParam) {
      setText('resPrefillSource', 'PRE-FILLED FROM CONCIERGE SERVICE');
      setText('resPrefillTitle', `${serviceParam}${locationParam ? ' · ' + locationParam : ''}`);
      setText('sumTypeBadge', 'CONCIERGE SERVICE');
    } else if (activityParam) {
      setText('resPrefillSource', 'PRE-FILLED FROM EXPERIENCES');
      setText('resPrefillTitle', `${activityParam}${locationParam ? ' · ' + locationParam : ''}`);
      setText('sumTypeBadge', 'EXPERIENCE BOOKING');
    } else if (offerParam) {
      setText('resPrefillSource', 'SEASONAL OFFER APPLIED');
      setText('resPrefillTitle', `${offerParam}${codeParam ? ' (' + codeParam + ')' : ''}`);
      setText('sumTypeBadge', 'SEASONAL OFFER');
    }
  }

  // Match dropdown values cleanly
  if (locationParam && elProp) {
    const opts = Array.from(elProp.options);
    const hit = opts.find((o) => o.value.toLowerCase().includes(locationParam.toLowerCase()) || locationParam.toLowerCase().includes(o.value.split(',')[0].toLowerCase()));
    if (hit) elProp.value = hit.value;
  }
  if (propNameParam && elProp) {
    const opts = Array.from(elProp.options);
    const hit = opts.find((o) => o.value.toLowerCase().includes(propNameParam.toLowerCase()));
    if (hit) elProp.value = hit.value;
  }

  if (roomIdParam && elRoom) {
    elRoom.value = roomIdParam;
  } else if (roomNameParam && elRoom) {
    const hit = rooms.find((r) => r.name.toLowerCase() === roomNameParam.toLowerCase());
    if (hit) elRoom.value = hit.id;
  }

  if (checkInParam && elCheckIn) {
    elCheckIn.value = checkInParam;
  } else if (elCheckIn) {
    const nextWeek = new Date(Date.now() + 7 * 86400000);
    elCheckIn.value = nextWeek.toISOString().split('T')[0];
  }

  if (nightsParam && elNights) elNights.value = nightsParam;
  if (guestsParam && elGuests) {
    const hit = Array.from(elGuests.options).find((o) => guestsParam.includes(o.value));
    if (hit) elGuests.value = hit.value;
  }
  if (planParam && elPlan) elPlan.value = planParam;
  if (codeParam && elPromo) elPromo.value = codeParam;

  const extraNoteLines = [];
  if (serviceParam) extraNoteLines.push(`Requested Service: ${serviceParam} (${pick('rate') || 'Concierge Rate'})`);
  if (activityParam) extraNoteLines.push(`Selected Experience: ${activityParam} (${pick('price') ? '₹' + pick('price') : 'Activity'})`);
  if (offerParam) extraNoteLines.push(`Applied Offer: ${offerParam}`);
  if (notesParam) extraNoteLines.push(notesParam);
  if (extraNoteLines.length && elNotes) elNotes.value = extraNoteLines.join('\n');

  const PROMO_RATES = {
    SUNSET3X2: 0.30,
    EARLY25: 0.25,
    ROMANCE26: 0.20,
    SLOWSTAY35: 0.35,
    WELLNESS8K: 8000,
    FAMILYVILLA: 0.20,
    CHEFSTABLE: 0.15
  };

  let activePromoCode = codeParam ? codeParam.toUpperCase() : '';

  const calculateSummary = () => {
    const selectedOpt = elRoom?.options[elRoom.selectedIndex];
    const selectedRoomObj = rooms.find((r) => r.id === elRoom?.value);
    const nightlyRate = selectedRoomObj ? selectedRoomObj.priceNum : parseInt(selectedOpt?.dataset.price || '18500', 10);
    const roomTitle = selectedRoomObj ? selectedRoomObj.name : (roomNameParam || 'Ocean Horizon Suite');
    const nights = parseInt(elNights?.value || '2', 10) || 2;
    const planVal = elPlan?.value || 'base';

    let planPerNight = 0;
    let planLabel = 'Sanctuary Base';
    if (planVal === 'breakfast') {
      planPerNight = selectedRoomObj?.breakfastAddon || 1500;
      planLabel = 'Bed & Breakfast';
    } else if (planVal === 'all') {
      planPerNight = selectedRoomObj?.allInclusiveAddon || 4500;
      planLabel = 'All-Inclusive';
    }

    let addonTotal = 0;
    document.querySelectorAll('.res-addon:checked').forEach((cb) => {
      addonTotal += parseInt(cb.dataset.price || '0', 10);
    });
    if (activityParam && pick('price')) {
      addonTotal += parseInt(pick('price'), 10) || 0;
    }

    const roomTotal = nightlyRate * nights;
    const planTotal = planPerNight * nights;
    const subtotal = roomTotal + planTotal + addonTotal;

    let discountAmount = 0;
    const rule = PROMO_RATES[activePromoCode];
    if (rule) {
      discountAmount = rule < 1 ? Math.round(roomTotal * rule) : Math.min(rule, subtotal);
    }

    const taxable = Math.max(0, subtotal - discountAmount);
    const taxTotal = Math.round(taxable * 0.12);
    const grandTotal = taxable + taxTotal;

    setText('sumRoomName', serviceParam && bookingType === 'service' ? `${serviceParam} + ${roomTitle}` : roomTitle);
    setText('sumLocation', elProp?.value || locationParam || 'Azure Bay Retreat, Maldives');
    setText('sumCheckIn', elCheckIn?.value || 'Flexible Dates');
    setText('sumNights', `${nights} ${nights === 1 ? 'Night' : 'Nights'}`);
    setText('sumGuests', elGuests?.value || '2 Adults');
    setText('sumPlanLabel', planLabel);
    setText('sumRoomTotal', formatINR(roomTotal));
    setText('sumPlanTotal', formatINR(planTotal));
    setText('sumAddonsTotal', formatINR(addonTotal));
    setText('sumTaxTotal', formatINR(taxTotal));
    setText('sumGrandTotal', formatINR(grandTotal));

    const discRow = document.getElementById('sumDiscountRow');
    if (discRow) {
      if (discountAmount > 0) {
        discRow.classList.remove('d-none');
        setText('sumCodeText', activePromoCode);
        setText('sumDiscountTotal', `-${formatINR(discountAmount)}`);
      } else {
        discRow.classList.add('d-none');
      }
    }

    return { roomTitle, property: elProp?.value, checkIn: elCheckIn?.value, nights, guests: elGuests?.value, planLabel, grandTotal };
  };

  [elProp, elRoom, elCheckIn, elNights, elGuests, elPlan].forEach((el) => {
    if (el) el.addEventListener('change', calculateSummary);
  });
  document.querySelectorAll('.res-addon').forEach((cb) => cb.addEventListener('change', calculateSummary));

  const applyBtn = document.getElementById('applyPromoBtn');
  const toast = document.getElementById('toastMessage');
  if (applyBtn && elPromo) {
    applyBtn.addEventListener('click', () => {
      const code = elPromo.value.trim().toUpperCase();
      if (PROMO_RATES[code]) {
        activePromoCode = code;
        calculateSummary();
        if (toast) {
          toast.textContent = `Promo code ${code} applied to your summary.`;
          toast.classList.add('show');
          setTimeout(() => toast.classList.remove('show'), 2500);
        }
      } else {
        activePromoCode = '';
        calculateSummary();
        if (toast) {
          toast.textContent = 'Invalid promo code. Try SUNSET3X2 or EARLY25.';
          toast.classList.add('show');
          setTimeout(() => toast.classList.remove('show'), 2500);
        }
      }
    });
  }

  const clearBtn = document.getElementById('resClearPrefill');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      try { sessionStorage.removeItem('stayscape_booking'); } catch (_) {}
      window.location.href = 'reservations.html';
    });
  }

  calculateSummary();

  const form = document.getElementById('resBookingForm');
  const formPanel = document.getElementById('resFormPanel');
  const confCard = document.getElementById('resConfirmedCard');
  const receiptBox = document.getElementById('resReceiptDetails');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const summary = calculateSummary();
      const guestName = document.getElementById('resFullName')?.value || 'Guest';
      const guestEmail = document.getElementById('resEmail')?.value || '';
      const refCode = `SS-26-${Math.floor(1000 + Math.random() * 9000)}`;

      setText('confGuestName', guestName);
      if (receiptBox) {
        receiptBox.innerHTML = `
          <div class="res-receipt-row"><span>Reference ID</span><strong>${refCode}</strong></div>
          <div class="res-receipt-row"><span>Sanctuary</span><strong>${summary.property}</strong></div>
          <div class="res-receipt-row"><span>Room / Selection</span><strong>${summary.roomTitle}</strong></div>
          <div class="res-receipt-row"><span>Check-In &amp; Stay</span><strong>${summary.checkIn} · ${summary.nights} Nights</strong></div>
          <div class="res-receipt-row"><span>Confirmation Sent To</span><strong>${guestEmail}</strong></div>
          <div class="res-receipt-row"><span>Estimated Stay Total</span><strong>${formatINR(summary.grandTotal)}</strong></div>
        `;
      }

      if (formPanel && confCard) {
        formPanel.classList.add('d-none');
        confCard.classList.remove('d-none');
        window.scrollTo({ top: confCard.offsetTop - 110, behavior: 'smooth' });
      }
      try { sessionStorage.removeItem('stayscape_booking'); } catch (_) {}
      if (toast) {
        toast.textContent = `Reservation request ${refCode} confirmed.`;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 3200);
      }
    });
  }

  const newBtn = document.getElementById('resNewRequestBtn');
  if (newBtn && formPanel && confCard) {
    newBtn.addEventListener('click', () => {
      confCard.classList.add('d-none');
      formPanel.classList.remove('d-none');
    });
  }

  const revealEls = document.querySelectorAll('.reservations-page .reveal');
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
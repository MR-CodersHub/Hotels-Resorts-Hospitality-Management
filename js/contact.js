document.addEventListener('DOMContentLoaded', () => {
  const toast = document.getElementById('toastMessage');
  const notify = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2800);
  };

  // Inquiry purpose pills
  const topicPills = document.querySelectorAll('.inquiry-pill');
  const topicInput = document.getElementById('inquiryType');
  const slaNote = document.getElementById('inquirySla');
  const messageBox = document.getElementById('contactMessage');

  const slaMap = {
    'Room & Villa Booking': {
      sla: 'Average response: Under 15 minutes · 24/7 Reservations Desk',
      placeholder: 'Share your preferred dates, number of guests, or villa preferences...'
    },
    'Private Event / Wedding': {
      sla: 'Dedicated Celebrations Planner · Custom proposal within 4 hours',
      placeholder: 'Tell us your estimated guest count, preferred coast, and celebration dates...'
    },
    'Spa & Dining': {
      sla: 'Curated Experiences Team · Confirmed within 30 minutes',
      placeholder: 'Let us know your preferred spa rituals, twilight dining setup, or dietary notes...'
    },
    'Press & Partnerships': {
      sla: 'Brand & Partnerships Office · Reply within 1 business day',
      placeholder: 'Share publication details, collaboration ideas, or travel advisor credentials...'
    }
  };

  topicPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      topicPills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      const topic = pill.dataset.topic || 'Room & Villa Booking';
      if (topicInput) topicInput.value = topic;
      const meta = slaMap[topic];
      if (meta) {
        if (slaNote) slaNote.textContent = meta.sla;
        if (messageBox) messageBox.placeholder = meta.placeholder;
      }
    });
  });

  // Regional office prefill buttons
  const sanctuarySelect = document.getElementById('contactSanctuary');
  document.querySelectorAll('.office-select-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.sanctuary;
      if (sanctuarySelect && target) {
        sanctuarySelect.value = target;
      }
      const desk = document.getElementById('inquiry-desk');
      if (desk) desk.scrollIntoView({ behavior: 'smooth', block: 'start' });
      notify(`Selected ${target} concierge desk.`);
    });
  });

  // Copy contact email button
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', () => {
      const email = 'hello@stayscape.example';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(() => notify('Copied hello@stayscape.example to clipboard.'));
      } else {
        notify('Email: hello@stayscape.example');
      }
    });
  }

  // Interactive Arrival & Sanctuary Guide tabs + Live Map
  const arrivalTabs = document.querySelectorAll('.arrival-tab-btn');
  const arrivalData = {
    chennai: {
      title: 'Chennai Flagship House',
      address: '14 East Coast Promenade, Neelankarai, Chennai 600115',
      transfer: '35 mins from Chennai International Airport (MAA)',
      hours: '24/7 Flagship Concierge · Valet & EV Charging',
      query: '12.9489,80.2588',
      coords: '12.9489° N, 80.2588° E',
      zoom: 13
    },
    maldives: {
      title: 'Azure Bay Retreat · Maldives',
      address: 'South Malé Atoll Sanctuary Lagoon, Republic of Maldives',
      transfer: '25 mins by private speedboat from Velana Airport (MLE)',
      hours: '24/7 Island Butler & Seaplane Lounge',
      query: '4.1755,73.5093',
      coords: '4.1755° N, 73.5093° E',
      zoom: 12
    },
    bali: {
      title: 'Verdant Valley Resort · Bali',
      address: 'Jalan Raya Sayan Ridge, Ubud, Bali 80571, Indonesia',
      transfer: '65 mins private chauffeur from Ngurah Rai Airport (DPS)',
      hours: '24/7 Villa Desk · Sunrise Yoga Pavilion',
      query: '-8.5069,115.2625',
      coords: '8.5069° S, 115.2625° E',
      zoom: 13
    },
    coorg: {
      title: 'Mistwood Hideaway · Coorg',
      address: 'Madikeri Estate Ridge, Kodagu, Karnataka 571201',
      transfer: '2 hrs 15 mins scenic drive from Kannur Airport (CNN)',
      hours: '24/7 Estate Host · Dawn Plantation Walks',
      query: '12.4244,75.7382',
      coords: '12.4244° N, 75.7382° E',
      zoom: 13
    }
  };

  const arrTitle = document.getElementById('arrivalTitle');
  const arrAddr = document.getElementById('arrivalAddress');
  const arrTrans = document.getElementById('arrivalTransfer');
  const arrHours = document.getElementById('arrivalHours');
  const mapFrame = document.getElementById('sanctuaryMap');
  const mapCoords = document.getElementById('mapCoords');
  const openMapLink = document.getElementById('openMapLink');

  arrivalTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      arrivalTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      const info = arrivalData[tab.dataset.loc];
      if (!info) return;
      if (arrTitle) arrTitle.textContent = info.title;
      if (arrAddr) arrAddr.textContent = info.address;
      if (arrTrans) arrTrans.textContent = info.transfer;
      if (arrHours) arrHours.textContent = info.hours;
      if (mapFrame) {
        mapFrame.src = `https://maps.google.com/maps?q=${info.query}&z=${info.zoom}&output=embed`;
        mapFrame.title = `${info.title} Map`;
      }
      if (mapCoords) mapCoords.textContent = info.coords;
      if (openMapLink) openMapLink.href = `https://maps.google.com/?q=${info.query}`;
    });
  });

  // Contact form submission
  const form = document.getElementById('contactForm');
  const successBox = document.getElementById('contactSuccessBox');
  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const guestName = (document.getElementById('contactName')?.value || 'Guest').trim();
      const chosenTopic = topicInput ? topicInput.value : 'Stay Inquiry';
      if (successBox) {
        successBox.classList.remove('d-none');
        const msgEl = successBox.querySelector('p');
        if (msgEl) {
          msgEl.textContent = `Thank you, ${guestName}. Our concierge team has received your "${chosenTopic}" message and will respond shortly.`;
        }
      }
      notify('Your message has been sent to the StayScape concierge.');
      form.reset();
    });
  }

  // Reveal animations
  const revealEls = document.querySelectorAll('.contact-page .reveal');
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
});

document.addEventListener('DOMContentLoaded', () => {
  const stories = [
    {
      quote: '"StayScape made our vacation truly special. The service, comfort and views were beyond perfect!"',
      name: 'Sarah Mitchell',
      location: 'London, UK',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=85',
      initials: 'SM'
    },
    {
      quote: '"From sunset dinners overlooking the infinity pool to effortless concierge care, every moment felt thoughtfully curated."',
      name: 'Daniel Brooks',
      location: 'Melbourne, Australia',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=85',
      initials: 'DB'
    },
    {
      quote: '"The calm architecture, warm hospitality and coastal setting turned a short weekend escape into our favourite memory."',
      name: 'Priya Nair',
      location: 'Singapore',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=85',
      initials: 'PN'
    }
  ];

  let activeIndex = 0;
  const quoteEl = document.getElementById('guestQuote');
  const nameEl = document.getElementById('guestName');
  const locEl = document.getElementById('guestLocation');
  const avatarEl = document.getElementById('guestAvatar');
  const prevBtn = document.getElementById('prevStoryBtn');
  const nextBtn = document.getElementById('nextStoryBtn');

  function renderStory(index) {
    if (!quoteEl || !nameEl || !locEl || !avatarEl) return;
    const item = stories[index];
    quoteEl.textContent = item.quote;
    nameEl.textContent = item.name;
    locEl.textContent = item.location;
    avatarEl.src = item.avatar;
    avatarEl.alt = item.name;
  }

  if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => {
      activeIndex = (activeIndex - 1 + stories.length) % stories.length;
      renderStory(activeIndex);
    });

    nextBtn.addEventListener('click', () => {
      activeIndex = (activeIndex + 1) % stories.length;
      renderStory(activeIndex);
    });
  }
});

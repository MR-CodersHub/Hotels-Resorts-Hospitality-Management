document.addEventListener('DOMContentLoaded', () => {
  const themeBtn = document.getElementById('themeToggle');

  const syncThemeAttr = () => {
    const isDark = document.body.classList.contains('dark-mode');
    document.documentElement.setAttribute('data-bs-theme', isDark ? 'dark' : 'light');
    if (themeBtn) {
      themeBtn.innerHTML = isDark
        ? '<i class="bi bi-moon-stars-fill"></i>'
        : '<i class="bi bi-sun-fill"></i>';
    }
  };

  syncThemeAttr();
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      setTimeout(syncThemeAttr, 0);
    });
  }

  document.querySelectorAll('.stay-heart').forEach((button) => {
    button.addEventListener('click', (event) => {
      event.preventDefault();
      const icon = button.querySelector('i');
      if (icon) {
        icon.classList.toggle('bi-heart');
        icon.classList.toggle('bi-heart-fill');
      }
      button.classList.toggle('is-saved');
    });
  });
});

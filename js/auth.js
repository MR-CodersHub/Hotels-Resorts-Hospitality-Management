document.addEventListener('DOMContentLoaded', () => {
  const mode = document.body.dataset.authMode === 'register' ? 'register' : 'login';
  const tabBtns = document.querySelectorAll('.auth-tab-btn');
  const nameGroup = document.getElementById('authNameGroup');
  const confirmGroup = document.getElementById('authConfirmGroup');
  const titleEl = document.getElementById('authTitle');
  const subEl = document.getElementById('authSubtitle');
  const submitBtn = document.getElementById('authSubmitBtn');
  const form = document.getElementById('authForm');
  const formWrap = document.getElementById('authFormWrap');
  const successWrap = document.getElementById('authSuccessWrap');
  const successTitle = document.getElementById('authSuccessTitle');
  const successText = document.getElementById('authSuccessText');
  const toast = document.getElementById('toastMessage');

  let activeMode = mode;

  const setMode = (nextMode) => {
    activeMode = nextMode;
    tabBtns.forEach((btn) => btn.classList.toggle('active', btn.dataset.mode === nextMode));
    const isReg = nextMode === 'register';
    if (nameGroup) nameGroup.classList.toggle('d-none', !isReg);
    if (confirmGroup) confirmGroup.classList.toggle('d-none', !isReg);
    const nameInput = document.getElementById('authFullName');
    if (nameInput) nameInput.required = isReg;

    if (titleEl) titleEl.textContent = isReg ? 'Create Your StayScape Account' : 'Welcome Back to StayScape';
    if (subEl) {
      subEl.textContent = isReg
        ? 'Join to save favorite sanctuaries, manage reservations, and access seasonal offers.'
        : 'Sign in with your email and password or continue seamlessly with Google or Apple.';
    }
    if (submitBtn) {
      submitBtn.innerHTML = isReg
        ? 'Create Account <i class="bi bi-arrow-right ms-1"></i>'
        : 'Sign In <i class="bi bi-arrow-right ms-1"></i>';
    }
  };

  setMode(mode);

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      setMode(btn.dataset.mode || 'login');
    });
  });

  // Password visibility toggle
  document.querySelectorAll('.auth-pw-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.target);
      if (!target) return;
      const isPassword = target.type === 'password';
      target.type = isPassword ? 'text' : 'password';
      btn.innerHTML = isPassword ? '<i class="bi bi-eye-slash"></i>' : '<i class="bi bi-eye"></i>';
    });
  });

  const completeLogin = (providerLabel, emailLabel) => {
    try {
      localStorage.setItem('stayscape_user', JSON.stringify({ provider: providerLabel, email: emailLabel }));
    } catch (_) {}

    if (toast) {
      toast.textContent = `Signed in with ${providerLabel}. Welcome to StayScape!`;
      toast.classList.add('show');
    }

    if (formWrap && successWrap) {
      formWrap.classList.add('d-none');
      successWrap.classList.remove('d-none');
      if (successTitle) successTitle.textContent = `Welcome, ${emailLabel}`;
      if (successText) {
        successText.textContent = `Signed in via ${providerLabel}. Redirecting you to StayScape Home...`;
      }
    }

    setTimeout(() => {
      window.location.href = 'index.html';
    }, 1200);
  };

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('authEmail')?.value.trim() || 'StayScape Guest';
      const fullName = document.getElementById('authFullName')?.value.trim();
      const display = activeMode === 'register' && fullName ? fullName : email;
      completeLogin(activeMode === 'register' ? 'StayScape Account' : 'Email & Password', display);
    });
  }

  document.getElementById('btnGoogleAuth')?.addEventListener('click', () => {
    completeLogin('Google', 'Google Member');
  });

  document.getElementById('btnAppleAuth')?.addEventListener('click', () => {
    completeLogin('Apple', 'Apple ID Member');
  });
});
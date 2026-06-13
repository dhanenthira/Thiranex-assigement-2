document.addEventListener('DOMContentLoaded', () => {
  // ── MARQUEE CONTENT ──
  const marqueeItems = ['HTML', 'CSS', 'JavaScript', 'Node.js', 'MySQL', 'MongoDB', 'Git', 'Figma', 'React', 'Tailwind CSS'];
  const track = document.getElementById('marquee-track');
  if (track) {
    const full = [...marqueeItems, ...marqueeItems].map(t => `<div class="marquee-item"><span>✦</span>${t}</div>`).join('');
    track.innerHTML = full + full;
  }

  // ── THEME SWITCHER ──
  const themeToggleBtn = document.getElementById('theme-toggle');
  
  // Apply saved theme or default to dark
  const savedTheme = localStorage.getItem('theme') || 'dark';
  if (savedTheme === 'light') {
    document.body.classList.add('light-mode');
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const isLight = document.body.classList.toggle('light-mode');
      localStorage.setItem('theme', isLight ? 'light' : 'dark');
    });
  }

  // ── HAMBURGER MENU ──
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobile-nav-overlay');

  if (hamburger && mobileNav) {
    const toggleMenu = (open) => {
      hamburger.classList.toggle('active', open);
      mobileNav.classList.toggle('open', open);
      document.body.style.overflow = open ? 'hidden' : '';
      hamburger.setAttribute('aria-expanded', String(open));
    };

    hamburger.addEventListener('click', () => {
      const isOpen = mobileNav.classList.contains('open');
      toggleMenu(!isOpen);
    });

    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        toggleMenu(false);
      });
    });
  }

  // ── FORM VALIDATION ──
  const contactForm = document.getElementById('contact-form');
  const toast = document.getElementById('toast');
  const submitBtn = document.getElementById('submit-btn');

  const showToast = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3500);
  };

  const showError = (inputEl, errorEl, msg) => {
    inputEl.classList.add('invalid');
    errorEl.textContent = msg;
    errorEl.classList.add('show');
  };

  const clearError = (inputEl, errorEl) => {
    inputEl.classList.remove('invalid');
    errorEl.classList.remove('show');
  };

  if (contactForm) {
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const msgInput = document.getElementById('message');

    const nameErr = document.getElementById('name-err');
    const emailErr = document.getElementById('email-err');
    const msgErr = document.getElementById('message-err');

    // Clear errors on input
    nameInput?.addEventListener('input', () => clearError(nameInput, nameErr));
    emailInput?.addEventListener('input', () => clearError(emailInput, emailErr));
    msgInput?.addEventListener('input', () => clearError(msgInput, msgErr));

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      const nameVal = nameInput.value.trim();
      const emailVal = emailInput.value.trim();
      const msgVal = msgInput.value.trim();

      if (!nameVal) {
        showError(nameInput, nameErr, 'Please enter your name.');
        isValid = false;
      }
      
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailVal || !emailRegex.test(emailVal)) {
        showError(emailInput, emailErr, 'Please enter a valid email address.');
        isValid = false;
      }

      if (msgVal.length < 10) {
        showError(msgInput, msgErr, 'Please enter a message (min 10 characters).');
        isValid = false;
      }

      if (!isValid) return;

      // Mock Form Submission
      if (submitBtn) {
        submitBtn.disabled = true;
        const origText = submitBtn.innerHTML;
        submitBtn.innerHTML = 'Sending...';

        setTimeout(() => {
          showToast('✓ Message sent! I\'ll get back to you soon.');
          contactForm.reset();
          submitBtn.disabled = false;
          submitBtn.innerHTML = origText;
        }, 1200);
      }
    });
  }
});

(() => {
  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.main-nav');
  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      navToggle.classList.toggle('is-open', open);
      navToggle.setAttribute('aria-expanded', String(open));
    });
    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('is-open');
        navToggle.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });

  document.querySelectorAll('.reveal').forEach((item) => revealObserver.observe(item));

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const smartVideos = document.querySelectorAll('[data-smart-video]');
  if (!prefersReducedMotion && smartVideos.length) {
    const playVideo = (video) => {
      if (!video) return;
      const promise = video.play();
      if (promise && typeof promise.catch === 'function') promise.catch(() => {});
    };
    const videoObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const video = entry.target;
        if (entry.isIntersecting) {
          playVideo(video);
        } else {
          video.pause();
        }
      });
    }, { threshold: 0.28 });
    smartVideos.forEach((video) => {
      video.muted = true;
      video.playsInline = true;
      video.loop = true;
      video.setAttribute('muted', '');
      video.setAttribute('playsinline', '');
      video.setAttribute('loop', '');
      videoObserver.observe(video);
    });
  }

  const forms = document.querySelectorAll('[data-real-form]');
  forms.forEach((form) => {
    form.addEventListener('submit', async (event) => {
      event.preventDefault();

      const status = form.querySelector('.form-status');
      const button = form.querySelector('button[type="submit"]');
      const loadingMessage = form.getAttribute('data-loading-message') || 'Sending...';
      const successMessage = form.getAttribute('data-success-message') || 'Thank you. Your request has been sent successfully.';
      const errorMessage = form.getAttribute('data-error-message') || 'Something went wrong. Please try again.';

      if (status) status.textContent = loadingMessage;
      if (button) button.disabled = true;

      try {
        const response = await fetch(form.action, {
          method: 'POST',
          body: new FormData(form),
          headers: { Accept: 'application/json' }
        });

        if (response.ok) {
          form.reset();
          if (status) status.textContent = successMessage;
        } else {
          if (status) status.textContent = errorMessage;
        }
      } catch (error) {
        if (status) status.textContent = errorMessage;
      } finally {
        if (button) button.disabled = false;
      }
    });
  });
})();

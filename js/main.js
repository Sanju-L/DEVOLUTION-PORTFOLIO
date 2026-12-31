/* ==========================================================================
   DEVOLUTION — Global behaviour (navigation, reveals, transitions, config)
   ========================================================================== */

/* ---- SITE CONFIGURATION -------------------------------------------------
   Replace the placeholder values below with DEVOLUTION's real details.
   - email / whatsapp / socials fill every link on the site automatically.
   - formEndpoint: paste a Formspree (or similar) endpoint URL to make the
     contact form send messages. While empty, the form opens the visitor's
     email app instead (and tells them so) — it never pretends to send.
   ------------------------------------------------------------------------ */
window.DEVOLUTION = {
  email: 'devolution.ssk@gmail.com',
  whatsapp: '000000000000',                   // PLACEHOLDER — digits only, with country code
  formEndpoint: '',                           // e.g. 'https://formspree.io/f/xxxxxxx'
  socials: [
    { name: 'Instagram', url: 'https://www.instagram.com/devolution.ssk/' },
    { name: 'YouTube',   url: 'https://www.youtube.com/@DEVOLUTION-n5v' },
    { name: 'LinkedIn',  url: 'https://www.linkedin.com/in/devolution' }
  ]
};

(() => {
  'use strict';
  const cfg = window.DEVOLUTION;
  const doc = document.documentElement;
  const body = document.body;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- Logo fallback: if the logo file is missing, show a plain wordmark ---- */
  const swapLogo = (img) => {
    if (img.dataset.fallback) return;
    img.dataset.fallback = '1';
    const span = document.createElement('span');
    span.className = 'wordmark';
    span.textContent = 'DEVOLUTION';
    img.replaceWith(span);
  };
  document.querySelectorAll('img.brand-logo').forEach((img) => {
    if (img.complete && img.naturalWidth === 0) swapLogo(img);
    img.addEventListener('error', () => swapLogo(img));
  });

  /* ---- Sticky header: blur once scrolled ---- */
  const header = document.getElementById('siteHeader');
  const onScroll = () => header && header.classList.toggle('scrolled', window.scrollY > 12);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---- Mobile navigation ---- */
  const toggle = document.querySelector('.nav-toggle');
  const setNav = (open) => {
    body.classList.toggle('nav-open', open);
    if (toggle) {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    }
  };
  if (toggle) {
    toggle.addEventListener('click', () => setNav(!body.classList.contains('nav-open')));
    document.querySelectorAll('.main-nav a').forEach((a) => a.addEventListener('click', () => setNav(false)));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setNav(false); });
    window.addEventListener('resize', () => { if (window.innerWidth > 960) setNav(false); });
  }

  /* ---- Scroll reveal ---- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    window.observeReveals = (root = document) => root.querySelectorAll('.reveal:not(.is-visible)').forEach((el) => io.observe(el));
    window.observeReveals();
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    window.observeReveals = (root = document) => root.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
  }

  /* ---- Smooth page transitions between internal pages ---- */
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.target === '_blank' || a.hasAttribute('download')) return;
    if (a.protocol !== location.protocol || a.host !== location.host) return;
    if (a.pathname === location.pathname && a.search === location.search) return; // same page / hash only
    if (reduceMotion) return;
    e.preventDefault();
    body.classList.add('is-leaving');
    setTimeout(() => { window.location.href = a.href; }, 240);
  });
  window.addEventListener('pageshow', (e) => { if (e.persisted) body.classList.remove('is-leaving'); });

  /* ---- Fill contact details from config ---- */
  const contactIcons = {
    email: '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#4285F4" d="M5 13v24h8V20z"/><path fill="#34A853" d="M35 20v17h8V13z"/><path fill="#EA4335" d="M5 13 24 28l19-15-6-7-13 10L11 6z"/><path fill="#C5221F" d="m5 13 8 7v-8L11 6z"/><path fill="#FBBC04" d="m35 12 8 1-5-7-3 2z"/></svg>',
    whatsapp: '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#25D366" d="M24 4a19 19 0 0 0-16.2 29L5 43l10.3-2.7A19 19 0 1 0 24 4Z"/><path fill="#fff" d="M33.8 28.6c-.5-.3-3-1.5-3.5-1.7-.5-.2-.8-.3-1.1.3-.3.5-1.3 1.7-1.6 2-.3.3-.6.4-1.1.1-.5-.3-2.1-.8-4-2.5-1.5-1.3-2.5-3-2.8-3.5-.3-.5 0-.8.2-1 .2-.2.5-.6.8-.9.2-.3.3-.5.5-.8.2-.3.1-.6 0-.9-.1-.3-1.1-2.7-1.5-3.7-.4-1-.8-.9-1.1-.9h-.9c-.3 0-.9.1-1.4.6-.5.5-1.8 1.7-1.8 4.1s1.8 4.7 2 5c.3.3 3.5 5.4 8.5 7.5 1.2.5 2.1.8 2.8 1 .9.3 2.3.3 3.1.2 1-.1 3-1.2 3.4-2.3.4-1.1.4-2.1.3-2.3-.1-.2-.5-.4-1-.6Z"/></svg>',
    Instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none"/></svg>',
    YouTube: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23 7.1a3 3 0 0 0-2.1-2.2C19 4.4 12 4.4 12 4.4s-7 0-8.9.5A3 3 0 0 0 1 7.1 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.9 3 3 0 0 0 2.1 2.2c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.2 31 31 0 0 0 .5-4.9 31 31 0 0 0-.5-4.9ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z"/></svg>',
    LinkedIn: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5.2 3.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM3.5 9h3.4v11H3.5V9Zm5.5 0h3.3v1.5h.1a3.6 3.6 0 0 1 3.3-1.8c3.5 0 4.2 2.3 4.2 5.2V20h-3.5v-5.4c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9V20H9V9Z"/></svg>'
  };

  document.querySelectorAll('[data-email]').forEach((el) => {
    el.href = 'mailto:' + cfg.email;
    if (el.hasAttribute('data-email-text')) {
      el.classList.add('contact-logo-link');
      el.innerHTML = `${contactIcons.email}<span class="visually-hidden">Email ${cfg.email}</span>`;
      el.setAttribute('aria-label', `Email ${cfg.email}`);
    }
  });
  document.querySelectorAll('[data-email-address]').forEach((el) => { el.textContent = cfg.email; });
  document.querySelectorAll('[data-whatsapp]').forEach((el) => {
    el.href = 'https://wa.me/' + cfg.whatsapp + '?text=' + encodeURIComponent('Hello DEVOLUTION, I would like to discuss a project.');
    el.target = '_blank';
    el.rel = 'noopener noreferrer';
    if (el.hasAttribute('data-contact-card')) return;
    el.classList.add('contact-logo-link');
    el.innerHTML = `${contactIcons.whatsapp}<span class="visually-hidden">WhatsApp</span>`;
    el.setAttribute('aria-label', 'WhatsApp');
  });
  document.querySelectorAll('[data-socials]').forEach((ul) => {
    ul.innerHTML = cfg.socials.map((s) =>
      `<li><a href="${s.url}" target="_blank" rel="noopener noreferrer" aria-label="${s.name}" title="${s.name}">${contactIcons[s.name] || ''}<span class="visually-hidden">${s.name}</span></a></li>`).join('');
  });

  /* ---- Footer year ---- */
  document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

  /* ---- One-time homepage introduction (session scoped and easy to skip) ---- */
  const intro = document.getElementById('introScene');
  const introSkip = document.getElementById('introSkip');
  if (intro && introSkip) {
    const isHome = location.pathname.endsWith('/') || /(?:^|\/)index\.html$/i.test(location.pathname);
    const lowPower = (navigator.connection && navigator.connection.saveData)
      || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2);
    let shouldShow = false;
    if (isHome && !reduceMotion && !lowPower) {
      try {
        shouldShow = sessionStorage.getItem('devolution-intro-seen') !== '1';
        if (shouldShow) sessionStorage.setItem('devolution-intro-seen', '1');
      } catch (error) {
        shouldShow = false;
      }
    }

    if (isHome && shouldShow && !reduceMotion && !lowPower) {
      intro.setAttribute('aria-hidden', 'false');
      requestAnimationFrame(() => intro.classList.add('is-visible'));
      introSkip.focus({ preventScroll: true });

      let introTimer = window.setTimeout(dismissIntro, 2400);
      function dismissIntro() {
        window.clearTimeout(introTimer);
        document.removeEventListener('keydown', handleIntroKeydown);
        intro.classList.remove('is-visible');
        intro.classList.add('is-dismissing');
        intro.setAttribute('aria-hidden', 'true');
        window.setTimeout(() => {
          intro.remove();
          document.getElementById('main')?.focus({ preventScroll: true });
        }, 700);
      }
      introSkip.addEventListener('click', dismissIntro, { once: true });
      function handleIntroKeydown(event) {
        if (event.key === 'Escape') dismissIntro();
        if (event.key === 'Tab') {
          event.preventDefault();
          introSkip.focus({ preventScroll: true });
        }
      }
      document.addEventListener('keydown', handleIntroKeydown);
    } else {
      intro.remove();
    }
  }
})();

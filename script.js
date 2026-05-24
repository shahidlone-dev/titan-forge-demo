/* =============================================
   TITAN FORGE — COMPLETE JAVASCRIPT
   Clean · Optimised · Bug-free
============================================= */

'use strict';

/* ─── HELPERS ────────────────────────────── */
const $  = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

/* ─── LOADER ──────────────────────────────── */
(function initLoader() {
  const loader = $('#loader');
  if (!loader) return;

  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('hidden'), 1800);
  });
})();

/* ─── LENIS SMOOTH SCROLL ────────────────── */
let lenis;
(function initLenis() {
  if (typeof Lenis === 'undefined') return;

  lenis = new Lenis({
    duration: 1.25,
    smoothWheel: true,
    easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  });

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);
})();

/* ─── ANCHOR SCROLL ──────────────────────── */
(function initAnchorScroll() {
  $$('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href   = this.getAttribute('href');
      const target = $(href);
      if (!target) return;

      e.preventDefault();

      // Close mobile menu if open
      closeMobileMenu();

      if (lenis) {
        lenis.scrollTo(target, { offset: -80 });
      } else {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
})();

/* ─── NAVBAR ──────────────────────────────── */
(function initNavbar() {
  const navbar = $('#navbar');
  if (!navbar) return;

  let ticking = false;

  function updateNavbar() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(updateNavbar);
      ticking = true;
    }
  }, { passive: true });

  updateNavbar();
})();

/* ─── ACTIVE NAV LINKS ───────────────────── */
(function initActiveNav() {
  const sections  = $$('section[id]');
  const navLinks  = $$('.nav-link, .mob-link');

  function setActive() {
    let current = '';

    sections.forEach(section => {
      const top = section.offsetTop - 200;
      if (window.scrollY >= top) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      link.classList.toggle('active', href === `#${current}`);
    });
  }

  window.addEventListener('scroll', setActive, { passive: true });
  setActive();
})();

/* ─── MOBILE MENU ────────────────────────── */
const menuToggle = $('#menuToggle');
const mobileMenu = $('#mobileMenu');

function closeMobileMenu() {
  if (!menuToggle || !mobileMenu) return;
  menuToggle.classList.remove('active');
  mobileMenu.classList.remove('active');
  document.body.classList.remove('menu-open');
}

(function initMobileMenu() {
  if (!menuToggle || !mobileMenu) return;

  menuToggle.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('active');
    menuToggle.classList.toggle('active', isOpen);
    document.body.classList.toggle('menu-open', isOpen);
  });

  // Close on outside click
  mobileMenu.addEventListener('click', e => {
    if (e.target === mobileMenu || e.target.classList.contains('mobile-menu-bg')) {
      closeMobileMenu();
    }
  });

  // Close on Escape
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeMobileMenu();
  });
})();

/* ─── SCROLL PROGRESS BAR ────────────────── */
(function initScrollProgress() {
  const bar = $('#scrollProgress');
  if (!bar) return;

  function updateBar() {
    const scrollTop  = window.scrollY;
    const docHeight  = document.documentElement.scrollHeight - window.innerHeight;
    const progress   = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width  = progress + '%';
  }

  window.addEventListener('scroll', updateBar, { passive: true });
  updateBar();
})();

/* ─── CUSTOM CURSOR ──────────────────────── */
(function initCursor() {
  if (window.innerWidth <= 900) return;

  const ring = $('#cursorRing');
  const dot  = $('#cursorDot');
  if (!ring || !dot) return;

  let mouseX = 0, mouseY = 0;
  let ringX  = 0, ringY  = 0;

  window.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + 'px';
    dot.style.top  = mouseY + 'px';
  });

  // Smooth ring follow
  function animateRing() {
    ringX += (mouseX - ringX) * 0.14;
    ringY += (mouseY - ringY) * 0.14;
    ring.style.left = ringX + 'px';
    ring.style.top  = ringY + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  // Hover effect
  const hoverTargets = $$('a, button, .program-card, .trainer-card, .price-card, .testimonial-card, .img-main, .img-side');

  hoverTargets.forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('hovered'));
    el.addEventListener('mouseleave', () => ring.classList.remove('hovered'));
  });
})();

/* ─── AMBIENT GLOW ───────────────────────── */
(function initAmbientGlow() {
  if (window.innerWidth <= 900) return;

  const glow = $('#ambientGlow');
  if (!glow) return;

  let glowX = 0, glowY = 0;
  let currentX = 0, currentY = 0;

  window.addEventListener('mousemove', e => {
    glowX = e.clientX;
    glowY = e.clientY;
  });

  function animateGlow() {
    currentX += (glowX - currentX) * 0.08;
    currentY += (glowY - currentY) * 0.08;
    glow.style.left = currentX + 'px';
    glow.style.top  = currentY + 'px';
    requestAnimationFrame(animateGlow);
  }
  animateGlow();
})();

/* ─── SCROLL REVEAL ──────────────────────── */
(function initReveal() {
  const elements = $$('.reveal-up, .reveal-left, .reveal-right');
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

  elements.forEach(el => observer.observe(el));
})();

/* ─── ANIMATED COUNTERS ──────────────────── */
(function initCounters() {
  function animateCounter(el, target, suffix) {
    let start   = 0;
    const steps = 100;
    const increment = target / steps;

    function update() {
      start += increment;
      if (start < target) {
        el.textContent = Math.floor(start) + suffix;
        requestAnimationFrame(update);
      } else {
        el.textContent = target + suffix;
      }
    }
    update();
  }

  // Regular counters (with "+")
  const counters = $$('.counter');
  const counterObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el     = entry.target;
        const target = parseInt(el.dataset.target, 10);
        animateCounter(el, target, '+');
        counterObs.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => counterObs.observe(el));

  // Percentage counters (with "%")
  const pctCounters = $$('.counter-pct');
  const pctObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el     = entry.target;
        const target = parseInt(el.dataset.target, 10);
        animateCounter(el, target, '%');
        pctObs.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  pctCounters.forEach(el => pctObs.observe(el));
})();

/* ─── PARALLAX ───────────────────────────── */
(function initParallax() {
  if (window.innerWidth <= 768) return; // Skip on mobile for performance

  const parallaxEls = $$('.parallax[data-speed]');
  if (!parallaxEls.length) return;

  let ticking = false;

  function updateParallax() {
    const scrollY = window.scrollY;

    parallaxEls.forEach(el => {
      const speed = parseFloat(el.dataset.speed) || 0.1;
      const rect  = el.getBoundingClientRect();
      const viewH = window.innerHeight;

      if (rect.bottom >= 0 && rect.top <= viewH) {
        const yPos = -(scrollY * speed);
        el.style.transform = `translate3d(0, ${yPos}px, 0)`;
      }
    });

    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(updateParallax);
      ticking = true;
    }
  }, { passive: true });

  updateParallax();
})();
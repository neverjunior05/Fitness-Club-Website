/* ============================================
   Junior-Gym — Main JavaScript
   Features: Scroll animations, mobile menu,
   smooth scroll, form handling, scroll-to-top
   ============================================ */

'use strict';

// ─────────────────────────────────────────────
// DOM ELEMENTS
// ─────────────────────────────────────────────
const navbar       = document.getElementById('navbar');
const navToggle    = document.getElementById('nav-toggle');
const navLinks     = document.getElementById('nav-links');
const scrollTopBtn = document.getElementById('scroll-top');
const contactForm  = document.getElementById('contact-form');
const successMsg   = document.getElementById('form-success');
const allNavAnchors = document.querySelectorAll('.nav-links a[href^="#"]');
const fadeEls      = document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right, .fade-in-scale');

// ─────────────────────────────────────────────
// MOBILE MENU TOGGLE
// ─────────────────────────────────────────────
function openMenu() {
  navToggle.classList.add('active');
  navLinks.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeMenu() {
  navToggle.classList.remove('active');
  navLinks.classList.remove('open');
  document.body.style.overflow = '';
}

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.contains('open');
  isOpen ? closeMenu() : openMenu();
});

// Close menu when a nav link is clicked
allNavAnchors.forEach(anchor => {
  anchor.addEventListener('click', () => {
    closeMenu();
  });
});

// Close menu on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && navLinks.classList.contains('open')) {
    closeMenu();
  }
});

// Close menu on outside click
document.addEventListener('click', (e) => {
  if (
    navLinks.classList.contains('open') &&
    !navLinks.contains(e.target) &&
    !navToggle.contains(e.target)
  ) {
    closeMenu();
  }
});

// ─────────────────────────────────────────────
// NAVBAR SCROLL STATE
// ─────────────────────────────────────────────
function updateNavbar() {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}

// ─────────────────────────────────────────────
// SCROLL-TO-TOP BUTTON
// ─────────────────────────────────────────────
function updateScrollTopBtn() {
  if (window.scrollY > 500) {
    scrollTopBtn.classList.add('visible');
  } else {
    scrollTopBtn.classList.remove('visible');
  }
}

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ─────────────────────────────────────────────
// SCROLL-TRIGGERED ANIMATIONS
// Using Intersection Observer for performance
// ─────────────────────────────────────────────
const observerOptions = {
  root: null,
  rootMargin: '0px 0px -60px 0px',
  threshold: 0.12,
};

const observerCallback = (entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Handle staggered containers
      if (entry.target.classList.contains('stagger')) {
        entry.target.classList.add('visible');
      } else {
        entry.target.classList.add('visible');
      }
      // Unobserve after animating (one-time trigger)
      observer.unobserve(entry.target);
    }
  });
};

const observer = new IntersectionObserver(observerCallback, observerOptions);

// Observe fade elements
fadeEls.forEach(el => observer.observe(el));

// Observe stagger containers
const staggerContainers = document.querySelectorAll('.stagger');
staggerContainers.forEach(el => observer.observe(el));

// Also observe any elements with data-animate attribute (fallback helper)
const animatedElements = document.querySelectorAll(
  '.facility-card, .class-card, .value-card, .about-image, .contact-form, .contact-info'
);
animatedElements.forEach(el => {
  el.classList.add('fade-in');
  observer.observe(el);
});

// ─────────────────────────────────────────────
// SMOOTH SCROLL FOR ALL ANCHOR LINKS
// (handles offset for fixed navbar)
// ─────────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId  = this.getAttribute('href');
    if (targetId === '#') return;

    const target = document.querySelector(targetId);
    if (!target) return;

    e.preventDefault();
    const navHeight = navbar.offsetHeight;
    const targetPos = target.getBoundingClientRect().top + window.pageYOffset - navHeight - 10;

    window.scrollTo({
      top: targetPos,
      behavior: 'smooth',
    });
  });
});

// ─────────────────────────────────────────────
// COMBINED SCROLL HANDLER (throttled)
// ─────────────────────────────────────────────
let ticking = false;
window.addEventListener('scroll', () => {
  if (!ticking) {
    window.requestAnimationFrame(() => {
      updateNavbar();
      updateScrollTopBtn();
      ticking = false;
    });
    ticking = true;
  }
});

// Run once on load in case page is scrolled
updateNavbar();
updateScrollTopBtn();

// ─────────────────────────────────────────────
// CONTACT FORM HANDLING
// Frontend validation + user feedback
// ─────────────────────────────────────────────
contactForm.addEventListener('submit', function (e) {
  e.preventDefault();

  // Validate fields
  const nameField  = document.getElementById('form-name');
  const emailField = document.getElementById('form-email');
  const messageField = document.getElementById('form-message');

  let isValid = true;

  // Reset previous error styles
  [nameField, emailField, messageField].forEach(f => {
    f.style.borderColor = 'rgba(255,255,255,0.1)';
  });

  if (!nameField.value.trim()) {
    nameField.style.borderColor = '#f87171';
    nameField.focus();
    isValid = false;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailField.value.trim() || !emailPattern.test(emailField.value)) {
    emailField.style.borderColor = '#f87171';
    isValid = false;
    if (!nameField.value.trim()) return; // don't double focus
    emailField.focus();
  }

  if (!messageField.value.trim()) {
    messageField.style.borderColor = '#f87171';
    isValid = false;
    if (!nameField.value.trim()) return;
    if (!emailField.value.trim() || !emailPattern.test(emailField.value)) return;
    messageField.focus();
  }

  // Remove error styles when user starts typing
  [nameField, emailField, messageField].forEach(f => {
    f.addEventListener('input', function handler() {
      this.style.borderColor = 'rgba(255,255,255,0.1)';
      this.removeEventListener('input', handler);
    });
  });

  if (!isValid) return;

  // Simulate successful submission
  const submitBtn = contactForm.querySelector('.form-submit');
  const originalText = submitBtn.textContent;
  submitBtn.textContent = 'Sending...';
  submitBtn.disabled = true;
  submitBtn.style.opacity = '0.7';

  setTimeout(() => {
    contactForm.style.display = 'none';
    successMsg.classList.add('show');
    submitBtn.textContent = originalText;
    submitBtn.disabled = false;
    submitBtn.style.opacity = '1';

    // Optionally reset form after some time (commented out for showcase)
    setTimeout(() => {
      contactForm.reset();
      contactForm.style.display = '';
      successMsg.classList.remove('show');
    }, 4000);
  }, 1200);
});

// ─────────────────────────────────────────────
// FACILITY CARD CLICK — Lightbox (optional)
// ─────────────────────────────────────────────
const facilityCards = document.querySelectorAll('.facility-card');
facilityCards.forEach(card => {
  card.addEventListener('click', function () {
    const imgSrc = this.querySelector('img').src;
    const lightbox = document.createElement('div');
    lightbox.style.cssText = `
      position: fixed;
      inset: 0;
      z-index: 9999;
      background: rgba(0,0,0,0.92);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      animation: fadeInUp 0.3s ease;
    `;
    const img = document.createElement('img');
    img.src = imgSrc;
    img.style.cssText = `
      max-width: 90vw;
      max-height: 85vh;
      object-fit: contain;
      border-radius: 12px;
      box-shadow: 0 0 60px rgba(249,115,22,0.2);
    `;
    lightbox.appendChild(img);
    lightbox.addEventListener('click', () => lightbox.remove());
    document.body.appendChild(lightbox);
  });
});

// ─────────────────────────────────────────────
// PARALLAX EFFECT ON HERO (subtle)
// ─────────────────────────────────────────────
window.addEventListener('scroll', () => {
  const hero = document.querySelector('.hero-bg img');
  if (!hero) return;
  const scrolled = window.pageYOffset;
  if (scrolled < window.innerHeight) {
    hero.style.transform = `scale(1.05) translateY(${scrolled * 0.25}px)`;
  }
}, { passive: true });

// ─────────────────────────────────────────────
// COUNTER ANIMATION (if stats elements exist)
// ─────────────────────────────────────────────
function animateCounter(el, target, duration = 2000) {
  let start = 0;
  const increment = target / (duration / 16);
  const timer = setInterval(() => {
    start += increment;
    if (start >= target) {
      start = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(start) + '+';
  }, 16);
}

// ─────────────────────────────────────────────
// INITIALIZE ON DOM READY
// ─────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  // Trigger initial check for elements already in view
  setTimeout(() => {
    fadeEls.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight) {
        el.classList.add('visible');
        observer.unobserve(el);
      }
    });
    staggerContainers.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight) {
        el.classList.add('visible');
        observer.unobserve(el);
      }
    });
  }, 150);
});

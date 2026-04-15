// EMC v6 — main.js
(function() {
  'use strict';

  // Nav dark/light mode transition
  const nav = document.querySelector('.nav');
  const hero = document.querySelector('.hero, .ph');
  
  function updateNav() {
    if (!hero || !nav) return;
    const heroBottom = hero.getBoundingClientRect().bottom;
    if (heroBottom > 64) {
      nav.classList.add('nav--dark');
    } else {
      nav.classList.remove('nav--dark');
    }
  }

  // Only apply dark nav on pages with dark hero
  if (hero) {
    updateNav();
    window.addEventListener('scroll', updateNav, { passive: true });
  }

  // Hamburger menu
  const hamburger = document.querySelector('.nav__hamburger');
  const navLinks = document.querySelector('.nav__links');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
    // Close on link click
    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => navLinks.classList.remove('open'));
    });
  }

  // Scroll-triggered fade-up
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
})();

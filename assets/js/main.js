/* Small progressive enhancements. The site works fully without this file. */
(function () {
  'use strict';

  // Current year in the footer.
  var year = document.querySelector('[data-year]');
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  // Hairline under the header once the page has scrolled.
  var header = document.querySelector('.site-header');
  if (header) {
    var setHeaderState = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    setHeaderState();
    window.addEventListener('scroll', setHeaderState, { passive: true });
  }

  // Reveal blocks as they come into view.
  var reveals = document.querySelectorAll('[data-reveal]');
  if (!reveals.length) return;

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduced || typeof IntersectionObserver === 'undefined') {
    Array.prototype.forEach.call(reveals, function (el) {
      el.classList.add('is-in');
    });
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-in');
      observer.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });

  Array.prototype.forEach.call(reveals, function (el, i) {
    el.style.transitionDelay = Math.min(i, 4) * 70 + 'ms';
    observer.observe(el);
  });

  // Safety net. If the observer never runs (background tab, odd browser), anything
  // already sitting in the viewport gets shown anyway, so nothing is stuck invisible.
  window.setTimeout(function () {
    Array.prototype.forEach.call(reveals, function (el) {
      if (el.classList.contains('is-in')) return;
      if (el.getBoundingClientRect().top < window.innerHeight) {
        el.classList.add('is-in');
        observer.unobserve(el);
      }
    });
  }, 1200);
})();

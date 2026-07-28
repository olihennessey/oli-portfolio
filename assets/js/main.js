/* Small progressive enhancements. The site works fully without this file. */
(function () {
  'use strict';

  // Current year in the footer.
  var year = document.querySelector('[data-year]');
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  // Reading progress bar. Purely decorative, so it is built here rather than
  // sitting in every page's markup.
  var bar = document.createElement('div');
  bar.className = 'scroll-progress';
  bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);

  // Hairline under the header once the page has scrolled, plus progress.
  var header = document.querySelector('.site-header');
  var onScroll = function () {
    if (header) {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    }
    var scrollable = document.documentElement.scrollHeight - window.innerHeight;
    var progress = scrollable > 0 ? window.scrollY / scrollable : 0;
    bar.style.transform = 'scaleX(' + Math.min(1, Math.max(0, progress)) + ')';
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });

  // Cursor-tracked spotlight on the landing page cards.
  var cards = document.querySelectorAll('.card');
  Array.prototype.forEach.call(cards, function (card) {
    card.addEventListener('pointermove', function (event) {
      var box = card.getBoundingClientRect();
      card.style.setProperty('--mx', (event.clientX - box.left) + 'px');
      card.style.setProperty('--my', (event.clientY - box.top) + 'px');
    });
    card.addEventListener('pointerleave', function () {
      card.style.removeProperty('--mx');
      card.style.removeProperty('--my');
    });
  });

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

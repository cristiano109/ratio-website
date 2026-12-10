/**
 * RATIO — Founder Editions Carousel
 * Lightweight, dependency-free, accessible carousel.
 * - Slow auto-rotation, pauses on hover/focus/touch interaction
 * - Respects prefers-reduced-motion (disables auto-rotation entirely)
 * - Works independently per carousel instance (IT + EN pages each have one)
 */
(function () {
  'use strict';

  function initFounderCarousel(root) {
    var track = root.querySelector('.fe-track');
    var slides = Array.prototype.slice.call(root.querySelectorAll('.fe-slide'));
    var dotsWrap = root.querySelector('.fe-dots');
    var prevBtn = root.querySelector('.fe-arrow-prev');
    var nextBtn = root.querySelector('.fe-arrow-next');
    if (!track || slides.length === 0) return;

    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var index = 0;
    var autoTimer = null;
    var AUTO_INTERVAL = 7000; // slow rotation

    // Build dots
    var dots = [];
    if (dotsWrap) {
      slides.forEach(function (_, i) {
        var dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'fe-dot' + (i === 0 ? ' active' : '');
        dot.setAttribute('aria-label', 'Vai alla slide ' + (i + 1));
        dot.addEventListener('click', function () {
          goTo(i);
          restartAuto();
        });
        dotsWrap.appendChild(dot);
        dots.push(dot);
      });
    }

    function update() {
      track.style.transform = 'translateX(-' + (index * 100) + '%)';
      dots.forEach(function (d, i) {
        d.classList.toggle('active', i === index);
      });
      slides.forEach(function (s, i) {
        s.setAttribute('aria-hidden', i === index ? 'false' : 'true');
      });
    }

    function goTo(i) {
      index = (i + slides.length) % slides.length;
      update();
    }

    function next() { goTo(index + 1); }
    function prev() { goTo(index - 1); }

    if (nextBtn) nextBtn.addEventListener('click', function () { next(); restartAuto(); });
    if (prevBtn) prevBtn.addEventListener('click', function () { prev(); restartAuto(); });

    function startAuto() {
      if (reduceMotion || slides.length < 2) return;
      stopAuto();
      autoTimer = setInterval(next, AUTO_INTERVAL);
    }
    function stopAuto() {
      if (autoTimer) { clearInterval(autoTimer); autoTimer = null; }
    }
    function restartAuto() {
      stopAuto();
      startAuto();
    }

    // Pause on interaction
    ['mouseenter', 'focusin', 'touchstart'].forEach(function (evt) {
      root.addEventListener(evt, stopAuto, { passive: true });
    });
    ['mouseleave'].forEach(function (evt) {
      root.addEventListener(evt, startAuto, { passive: true });
    });
    root.addEventListener('focusout', function () {
      // Resume only if focus left the whole carousel
      setTimeout(function () {
        if (!root.contains(document.activeElement)) startAuto();
      }, 0);
    });

    // Basic swipe support
    var touchStartX = null;
    root.addEventListener('touchstart', function (e) {
      touchStartX = e.touches[0].clientX;
    }, { passive: true });
    root.addEventListener('touchend', function (e) {
      if (touchStartX === null) return;
      var dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 40) {
        if (dx < 0) next(); else prev();
      }
      touchStartX = null;
      restartAuto();
    }, { passive: true });

    // Keyboard support
    root.setAttribute('tabindex', '0');
    root.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { next(); restartAuto(); }
      if (e.key === 'ArrowLeft') { prev(); restartAuto(); }
    });

    update();
    startAuto();
  }

  function init() {
    var carousels = document.querySelectorAll('.fe-carousel[data-fe-carousel]');
    carousels.forEach(initFounderCarousel);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

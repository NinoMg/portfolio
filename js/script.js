/* ==========================================================================
   AGENDRA — Case Study
   Vanilla JS only: nav state on scroll, active-link scrollspy,
   IntersectionObserver-based reveal animations, footer year.
   No frameworks, no build step.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {

  /* ---- Footer year ---- */
  var yearEl = document.getElementById('year');
  if (yearEl) { yearEl.textContent = new Date().getFullYear(); }

  /* ---- Nav: shadow / border once the page scrolls ---- */
  var nav = document.getElementById('siteNav');
  var toggleNavState = function () {
    if (!nav) return;
    if (window.scrollY > 8) {
      nav.classList.add('is-scrolled');
    } else {
      nav.classList.remove('is-scrolled');
    }
  };
  toggleNavState();
  window.addEventListener('scroll', toggleNavState, { passive: true });

  /* ---- Scrollspy: highlight the nav link for the section in view ---- */
  var sections = Array.prototype.slice.call(document.querySelectorAll('main section[id]'));
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.site-nav .nav-link'));

  var setActiveLink = function (id) {
    navLinks.forEach(function (link) {
      var isMatch = link.getAttribute('href') === '#' + id;
      link.classList.toggle('active', isMatch);
    });
  };

  if ('IntersectionObserver' in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          setActiveLink(entry.target.id);
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

    sections.forEach(function (section) { spy.observe(section); });
  }

  /* ---- Scroll-reveal for elements marked .reveal ---- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

    revealEls.forEach(function (el, index) {
      // small stagger within the same section for a subtle cascade
      el.style.transitionDelay = (index % 3) * 60 + 'ms';
      revealObserver.observe(el);
    });
  }

  /* ---- Screenshot lightbox: fill the shared modal from whatever was clicked ---- */
  var screenshotModalEl = document.getElementById('screenshotModal');
  if (screenshotModalEl && window.bootstrap) {
    var modalImg = document.getElementById('screenshotModalImg');
    var modalCaption = document.getElementById('screenshotModalCaption');

    screenshotModalEl.addEventListener('show.bs.modal', function (event) {
      var trigger = event.relatedTarget;
      if (!trigger) return;
      var src = trigger.getAttribute('data-shot-src');
      var caption = trigger.getAttribute('data-shot-caption') || '';
      if (src) {
        modalImg.setAttribute('src', src);
        modalImg.setAttribute('alt', caption);
      }
      modalCaption.textContent = caption;
    });

    // Free the image reference once the modal is fully hidden.
    screenshotModalEl.addEventListener('hidden.bs.modal', function () {
      modalImg.removeAttribute('src');
    });
  }

  /* ---- Close mobile offcanvas automatically after a nav click ---- */
  var offcanvasEl = document.getElementById('navOffcanvas');
  if (offcanvasEl && window.bootstrap) {
    var offcanvasInstance = bootstrap.Offcanvas.getOrCreateInstance(offcanvasEl);
    offcanvasEl.querySelectorAll('a.nav-link').forEach(function (link) {
      link.addEventListener('click', function () { offcanvasInstance.hide(); });
    });
  }

});

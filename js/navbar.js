(function () {
  'use strict';

  const nav = document.querySelector('.site-nav');
  const toggle = document.querySelector('.site-menu-toggle');
  if (!nav || !toggle) return;

  function closeMenu(restoreFocus) {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    if (restoreFocus) toggle.focus();
  }

  nav.classList.add('is-enhanced');

  document.querySelectorAll('a[href="#carousel_987d"]').forEach(function (link) {
    link.addEventListener('click', function (event) {
      event.stopPropagation();
    });
  });

  toggle.addEventListener('click', function () {
    const open = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
  });

  nav.addEventListener('click', function (event) {
    if (event.target.closest('.site-menu a')) closeMenu(false);
  });

  document.addEventListener('click', function (event) {
    if (!nav.contains(event.target)) closeMenu(false);
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      closeMenu(true);
    }
  });

  window.addEventListener('resize', function () {
    if (!window.matchMedia('(max-width: 991.98px)').matches) closeMenu(false);
  });
})();

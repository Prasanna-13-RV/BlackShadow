// Mobile Navigation Menu Handler
(function() {
  'use strict';

  function initMobileMenu() {
    const menuToggle = document.querySelector('.menu-collapse a');
    const sidenav = document.querySelector('.u-sidenav');
    const menuOverlay = document.querySelector('.u-menu-overlay');
    const menuClose = document.querySelector('.u-menu-close');
    const body = document.body;

    if (!menuToggle || !sidenav || !menuOverlay) {
      return;
    }

    // Open menu
    function openMenu() {
      sidenav.classList.add('u-sidenav-open');
      menuOverlay.classList.add('u-menu-open');
      body.style.overflow = 'hidden';
    }

    // Close menu
    function closeMenu() {
      sidenav.classList.remove('u-sidenav-open');
      menuOverlay.classList.remove('u-menu-open');
      body.style.overflow = '';
    }

    // Toggle menu
    menuToggle.addEventListener('click', function(e) {
      e.preventDefault();
      if (sidenav.classList.contains('u-sidenav-open')) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    // Close menu when clicking overlay
    if (menuOverlay) {
      menuOverlay.addEventListener('click', closeMenu);
    }

    // Close menu when clicking close button
    if (menuClose) {
      menuClose.addEventListener('click', closeMenu);
    }

    // Close menu when clicking a nav link
    const navLinks = sidenav.querySelectorAll('.u-nav-link');
    navLinks.forEach(function(link) {
      link.addEventListener('click', function() {
        closeMenu();
      });
    });

    // Close menu on window resize if above mobile breakpoint
    let resizeTimer;
    window.addEventListener('resize', function() {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function() {
        if (window.innerWidth > 576) {
          closeMenu();
        }
      }, 250);
    });

    // Close menu on escape key
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && sidenav.classList.contains('u-sidenav-open')) {
        closeMenu();
      }
    });
  }

  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMobileMenu);
  } else {
    initMobileMenu();
  }
})();

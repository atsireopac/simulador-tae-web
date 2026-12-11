(function () {
  'use strict';

  /* 1. Accessible Mobile Navigation Drawer */
  var menuBtn = document.querySelector('[data-menu-toggle]');
  var nav = document.getElementById('site-nav');

  if (menuBtn && nav) {
    var closeMenu = function () {
      nav.classList.remove('is-open');
      menuBtn.setAttribute('aria-expanded', 'false');
      menuBtn.setAttribute('aria-label', 'Abrir menu de navegação');
    };

    menuBtn.addEventListener('click', function () {
      var willOpen = !nav.classList.contains('is-open');
      nav.classList.toggle('is-open', willOpen);
      menuBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      menuBtn.setAttribute(
        'aria-label',
        willOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'
      );
    });

    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) {
        closeMenu();
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        closeMenu();
        menuBtn.focus();
      }
    });

    document.addEventListener('click', function (event) {
      if (
        nav.classList.contains('is-open') &&
        !nav.contains(event.target) &&
        !menuBtn.contains(event.target)
      ) {
        closeMenu();
      }
    });
  }

  /* 2. Interactive App Preview Tabs in Hero */
  var previewRoot = document.querySelector('[data-app-preview]');
  if (previewRoot) {
    var tabs = previewRoot.querySelectorAll('[data-preview-tab]');
    var panels = previewRoot.querySelectorAll('[data-preview-panel]');

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var target = tab.getAttribute('data-preview-tab');

        tabs.forEach(function (btn) {
          var isSelected = btn === tab;
          btn.classList.toggle('is-active', isSelected);
          btn.setAttribute('aria-selected', isSelected ? 'true' : 'false');
        });

        panels.forEach(function (panel) {
          var matches = panel.getAttribute('data-preview-panel') === target;
          panel.hidden = !matches;
        });
      });
    });
  }

  /* 3. Active Section Highlighting on Privacy Policy TOC */
  var tocLinks = document.querySelectorAll('.policy-toc a[href^="#"]');
  if (tocLinks.length > 0 && 'IntersectionObserver' in window) {
    var linkById = new Map();
    var sections = [];

    tocLinks.forEach(function (link) {
      var id = link.getAttribute('href').slice(1);
      var target = document.getElementById(id);
      if (target) {
        linkById.set(id, link);
        sections.push(target);
      }
    });

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            tocLinks.forEach(function (a) {
              a.classList.remove('is-active');
            });
            var active = linkById.get(entry.target.id);
            if (active) {
              active.classList.add('is-active');
            }
          }
        });
      },
      { rootMargin: '-18% 0px -68% 0px', threshold: 0 }
    );

    sections.forEach(function (sec) {
      observer.observe(sec);
    });
  }
})();

/**
 * Harshit Jaiswal — Personal Profile SPA
 * Pure ES6+ Vanilla JS | Zero Dependencies | Zero Build
 */
(() => {
  'use strict';

  const THEME_STORAGE_KEY = 'hj_theme_override';

  /* -------------------------------------------------------
     1. Time-Based Dark Mode + Manual Override Toggle
     ------------------------------------------------------- */
  const themeToggleBtn = document.getElementById('theme-toggle');

  function getTimeBasedTheme() {
    const hour = new Date().getHours();
    return hour >= 18 || hour < 6 ? 'dark' : 'light';
  }

  function applyTheme(theme, persist = false) {
    document.documentElement.setAttribute('data-theme', theme);
    if (themeToggleBtn) {
      const nextTheme = theme === 'dark' ? 'light' : 'dark';
      themeToggleBtn.setAttribute('aria-label', `Switch to ${nextTheme} mode`);
      themeToggleBtn.setAttribute('title', `Switch to ${nextTheme} mode`);
    }
    if (persist) {
      try {
        localStorage.setItem(THEME_STORAGE_KEY, theme);
      } catch (_) {
        // Ignore storage quota or private mode restrictions
      }
    }
  }

  function initTheme() {
    let saved = null;
    try {
      saved = localStorage.getItem(THEME_STORAGE_KEY);
    } catch (_) {
      saved = null;
    }
    const initialTheme = saved === 'light' || saved === 'dark' ? saved : getTimeBasedTheme();
    applyTheme(initialTheme, false);

    if (themeToggleBtn) {
      themeToggleBtn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme') || 'light';
        const next = current === 'dark' ? 'light' : 'dark';
        applyTheme(next, true);
      });
    }
  }

  /* -------------------------------------------------------
     2. Dual-Mode SPA View Switcher (#career / #personal)
     ------------------------------------------------------- */
  const viewCareer = document.getElementById('view-career');
  const viewPersonal = document.getElementById('view-personal');
  const careerSubnav = document.getElementById('career-subnav');
  const viewTabs = document.querySelectorAll('.view-tab');
  const returnCareerBtn = document.getElementById('return-career-btn');

  function setActiveView(viewName, updateHash = true) {
    const isPersonal = viewName === 'personal';

    if (viewCareer) {
      viewCareer.hidden = isPersonal;
      viewCareer.classList.toggle('is-active', !isPersonal);
    }
    if (viewPersonal) {
      viewPersonal.hidden = !isPersonal;
      viewPersonal.classList.toggle('is-active', isPersonal);
    }
    if (careerSubnav) {
      careerSubnav.hidden = isPersonal;
    }

    viewTabs.forEach((tab) => {
      const active = tab.dataset.view === (isPersonal ? 'personal' : 'career');
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });

    if (updateHash) {
      const targetHash = isPersonal ? '#personal' : '#career';
      if (window.location.hash !== targetHash) {
        history.pushState(null, '', targetHash);
      }
    }

    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function syncViewFromHash() {
    const hash = (window.location.hash || '').toLowerCase();
    if (hash === '#personal') {
      setActiveView('personal', false);
    } else {
      // Any career section anchor (#experience, #projects, etc.) stays in Career view
      if (viewPersonal && !viewPersonal.hidden) {
        setActiveView('career', false);
      }
    }
  }

  function initViewSwitcher() {
    viewTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        setActiveView(tab.dataset.view, true);
      });
    });

    if (returnCareerBtn) {
      returnCareerBtn.addEventListener('click', () => {
        setActiveView('career', true);
      });
    }

    window.addEventListener('hashchange', syncViewFromHash);
    syncViewFromHash();
  }

  /* -------------------------------------------------------
     3. Projects Filter + Progressive Disclosure
     ------------------------------------------------------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = Array.from(document.querySelectorAll('.project-card'));
  const toggleProjectsBtn = document.getElementById('toggle-projects-btn');
  const projectsExpandWrap = document.getElementById('projects-expand-wrap');

  let currentFilter = 'all';
  let showAllProjects = false;

  function renderProjects() {
    projectCards.forEach((card) => {
      const category = card.dataset.category;
      const isFeatured = card.dataset.featured === 'true';

      let visible = false;
      if (currentFilter === 'all') {
        visible = showAllProjects || isFeatured;
      } else {
        visible = category === currentFilter;
      }

      card.hidden = !visible;
      if (visible) {
        card.classList.add('is-visible');
      }
    });

    if (projectsExpandWrap) {
      projectsExpandWrap.hidden = currentFilter !== 'all';
    }
    if (toggleProjectsBtn) {
      toggleProjectsBtn.setAttribute('aria-expanded', String(showAllProjects));
      toggleProjectsBtn.textContent = showAllProjects
        ? 'Show Featured Projects Only'
        : `Show All ${projectCards.length} Projects`;
    }
  }

  function initProjects() {
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        currentFilter = btn.dataset.filter || 'all';
        filterBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        renderProjects();
      });
    });

    if (toggleProjectsBtn) {
      toggleProjectsBtn.addEventListener('click', () => {
        showAllProjects = !showAllProjects;
        renderProjects();
      });
    }

    renderProjects();
  }

  /* -------------------------------------------------------
     4. Awards Progressive Disclosure
     ------------------------------------------------------- */
  const awardItems = Array.from(document.querySelectorAll('.award-item'));
  const toggleAwardsBtn = document.getElementById('toggle-awards-btn');
  let showAllAwards = false;

  function renderAwards() {
    awardItems.forEach((item) => {
      const isFeatured = item.dataset.featured === 'true';
      const visible = showAllAwards || isFeatured;
      item.hidden = !visible;
      if (visible) {
        item.classList.add('is-visible');
      }
    });

    if (toggleAwardsBtn) {
      toggleAwardsBtn.setAttribute('aria-expanded', String(showAllAwards));
      toggleAwardsBtn.textContent = showAllAwards
        ? 'Show Top 5 Awards Only'
        : `Show All ${awardItems.length} Awards`;
    }
  }

  function initAwards() {
    if (toggleAwardsBtn) {
      toggleAwardsBtn.addEventListener('click', () => {
        showAllAwards = !showAllAwards;
        renderAwards();
      });
    }
    renderAwards();
  }

  /* -------------------------------------------------------
     5. Intersection Observer Scroll-Triggered Animations
     ------------------------------------------------------- */
  function initScrollReveal() {
    const revealEls = document.querySelectorAll('.reveal');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -36px 0px',
      }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  /* -------------------------------------------------------
     6. Active Subnav Highlight on Scroll
     ------------------------------------------------------- */
  function initSubnavSpy() {
    const links = Array.from(document.querySelectorAll('.subnav-link'));
    if (!links.length || !('IntersectionObserver' in window)) return;

    const sectionMap = new Map();
    links.forEach((link) => {
      const id = link.getAttribute('href')?.slice(1);
      const section = id ? document.getElementById(id) : null;
      if (section) sectionMap.set(section, link);
    });

    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            links.forEach((l) => l.classList.remove('is-current'));
            const activeLink = sectionMap.get(entry.target);
            if (activeLink) activeLink.classList.add('is-current');
          }
        });
      },
      {
        rootMargin: '-25% 0px -65% 0px',
        threshold: 0,
      }
    );

    sectionMap.forEach((_, section) => spy.observe(section));
  }

  /* -------------------------------------------------------
     7. Avatar Graceful Fallback & Footer Year
     ------------------------------------------------------- */
  function initMisc() {
    const avatarFrame = document.getElementById('avatar-frame');
    const avatarImg = avatarFrame ? avatarFrame.querySelector('.avatar-img') : null;
    if (avatarImg) {
      avatarImg.addEventListener('error', () => {
        avatarFrame.classList.add('is-fallback');
      });
    }

    const yearEl = document.getElementById('current-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  /* -------------------------------------------------------
     Bootstrap
     ------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initViewSwitcher();
    initProjects();
    initAwards();
    initScrollReveal();
    initSubnavSpy();
    initMisc();
  });
})();

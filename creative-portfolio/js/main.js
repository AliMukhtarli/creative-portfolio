/* Shared site behaviour: theme, navigation, page transitions, back to top */

(function () {
  const THEME_KEY = "theme";
  const root = document.documentElement;
  const themeToggle = document.querySelector("[data-theme-toggle]");
  const menuToggle = document.querySelector("[data-menu-toggle]");
  const navLinks = document.querySelector("[data-nav-links]");
  const backToTop = document.querySelector("[data-back-to-top]");
  const pageTransition = document.querySelector("[data-page-transition]");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function getPreferredTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "light" || saved === "dark") {
      return saved;
    }
    return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (themeToggle) {
      const nextTheme = theme === "dark" ? "light" : "dark";
      themeToggle.setAttribute("aria-label", "Switch to " + nextTheme + " mode");
    }
  }

  function closeMenu() {
    if (!menuToggle || !navLinks) {
      return;
    }
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
    navLinks.classList.remove("is-open");
  }

  function openMenu() {
    if (!menuToggle || !navLinks) {
      return;
    }
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Close menu");
    navLinks.classList.add("is-open");
  }

  applyTheme(getPreferredTheme());

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      const current = root.getAttribute("data-theme") === "light" ? "light" : "dark";
      const next = current === "dark" ? "light" : "dark";
      localStorage.setItem(THEME_KEY, next);
      applyTheme(next);
    });
  }

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      if (expanded) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeMenu();
      }
    });
  }

  if (backToTop) {
    window.addEventListener("scroll", function () {
      backToTop.classList.toggle("is-visible", window.scrollY > 420);
    });

    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  /* Subtle fade when moving between the three local pages */
  function isLocalPageLink(anchor) {
    if (!anchor || !anchor.getAttribute("href")) {
      return false;
    }
    const href = anchor.getAttribute("href");
    return href === "index.html" || href === "about.html" || href === "contact.html";
  }

  document.querySelectorAll("a").forEach(function (anchor) {
    anchor.addEventListener("click", function (event) {
      if (!isLocalPageLink(anchor) || reduceMotion || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }
      if (anchor.getAttribute("aria-current") === "page") {
        return;
      }
      event.preventDefault();
      if (pageTransition) {
        pageTransition.classList.add("is-active");
      }
      document.body.classList.add("is-leaving");
      window.setTimeout(function () {
        window.location.href = anchor.href;
      }, 220);
    });
  });

  window.addEventListener("pageshow", function () {
    document.body.classList.remove("is-leaving");
    if (pageTransition) {
      pageTransition.classList.remove("is-active");
    }
  });
})();

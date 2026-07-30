/* Music Base Kamp — main.js
   Minimal vanilla JS: mobile nav, scroll state, section highlighting,
   reveal-on-scroll, and the (not-yet-wired) contact form. */

(function () {
  "use strict";

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------- mobile nav toggle ---------- */
  var navToggle = document.querySelector(".nav-toggle");
  var navMenu = document.getElementById("nav-menu");

  function closeMenu() {
    navMenu.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      var isOpen = navMenu.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navMenu.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeMenu();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && navMenu.classList.contains("is-open")) {
        closeMenu();
        navToggle.focus();
      }
    });
  }

  /* ---------- header shadow once scrolled ---------- */
  var header = document.querySelector(".site-header");

  function updateHeader() {
    header.classList.toggle("is-scrolled", window.scrollY > 4);
  }

  if (header) {
    window.addEventListener("scroll", updateHeader, { passive: true });
    updateHeader();
  }

  /* ---------- highlight the nav link for the section in view ---------- */
  var sectionLinks = document.querySelectorAll('.nav-menu a[href^="#"]');
  var sections = [];

  sectionLinks.forEach(function (link) {
    var section = document.querySelector(link.getAttribute("href"));
    if (section) sections.push({ link: link, section: section });
  });

  var hero = document.querySelector(".hero");

  function clearCurrentLinks() {
    sectionLinks.forEach(function (link) {
      link.removeAttribute("aria-current");
    });
  }

  if ("IntersectionObserver" in window && sections.length) {
    var sectionObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          if (entry.target === hero) {
            clearCurrentLinks();
            return;
          }
          var match = sections.find(function (item) {
            return item.section === entry.target;
          });
          if (match) {
            clearCurrentLinks();
            match.link.setAttribute("aria-current", "true");
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );

    sections.forEach(function (item) {
      sectionObserver.observe(item.section);
    });
    if (hero) sectionObserver.observe(hero);
  }

  /* ---------- reveal on scroll (skipped for reduced motion) ---------- */
  var revealTargets = document.querySelectorAll("[data-reveal]");

  if (
    !reducedMotion.matches &&
    "IntersectionObserver" in window &&
    revealTargets.length
  ) {
    document.body.classList.add("reveal-init");

    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.1 }
    );

    revealTargets.forEach(function (target) {
      revealObserver.observe(target);
    });
  }

  /* The contact form posts natively to Netlify Forms — no JS needed.
     See the CONTACT FORM comment in index.html. */

  /* ---------- footer year ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();

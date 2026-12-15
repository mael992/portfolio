// Portfolio — interactions légères : menu mobile, couleur de la barre, apparitions au défilement.
(function () {
  "use strict";

  var nav = document.getElementById("nav");
  var toggle = nav && nav.querySelector(".nav-toggle");
  var links = document.querySelectorAll(".nav-links a");

  // Menu mobile
  function closeMenu() {
    nav.classList.remove("is-open");
    if (toggle) {
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Ouvrir le menu");
    }
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
    });
    links.forEach(function (a) { a.addEventListener("click", closeMenu); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });
  }

  // Barre claire ou sombre selon la section sous la barre
  var themed = document.querySelectorAll("[data-nav]");
  function updateNav() {
    if (!nav) return;
    var y = nav.offsetHeight / 2;
    var theme = nav.dataset.default || "dark";
    themed.forEach(function (s) {
      var r = s.getBoundingClientRect();
      if (r.top <= y && r.bottom > y) theme = s.dataset.nav;
    });
    nav.classList.toggle("is-light", theme === "light");
  }

  // Lien actif dans la navigation
  var sections = Array.prototype.map.call(links, function (a) {
    var id = a.getAttribute("href");
    return id && id.charAt(0) === "#" ? document.querySelector(id) : null;
  });
  function updateActive() {
    var mid = window.innerHeight * 0.4;
    links.forEach(function (a, i) {
      var s = sections[i];
      if (!s) return;
      var r = s.getBoundingClientRect();
      a.setAttribute("aria-current", r.top <= mid && r.bottom > mid ? "true" : "false");
    });
  }

  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      updateNav();
      updateActive();
      ticking = false;
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  updateNav();
  updateActive();

  // Apparition douce des blocs
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("is-visible");
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("is-visible"); });
  }

  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();

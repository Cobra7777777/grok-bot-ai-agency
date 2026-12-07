/* ============================================================
 * TODO: Telegram contact
 * Replace TELEGRAM_URL with the real link, then save.
 * Example: const TELEGRAM_URL = "https://t.me/your_username";
 * This constant is the only Telegram URL on the site.
 * ============================================================ */
const TELEGRAM_URL = "https://t.me/TODO_SVYATOSLAV";

(function () {
  "use strict";

  var telegramLinks = document.querySelectorAll("[data-telegram]");
  for (var i = 0; i < telegramLinks.length; i++) {
    telegramLinks[i].setAttribute("href", TELEGRAM_URL);
    telegramLinks[i].setAttribute("target", "_blank");
    telegramLinks[i].setAttribute("rel", "noopener noreferrer");
  }

  var nav = document.getElementById("nav");
  var toggle = document.getElementById("nav-toggle");
  var panel = document.getElementById("nav-panel");

  function closeMenu() {
    if (!nav || !toggle) return;
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Відкрити меню");
  }

  function openMenu() {
    nav.classList.add("is-open");
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "Закрити меню");
  }

  if (toggle && nav && panel) {
    toggle.addEventListener("click", function () {
      if (nav.classList.contains("is-open")) closeMenu();
      else openMenu();
    });

    panel.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeMenu();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMenu();
    });

    document.addEventListener("click", function (event) {
      if (!nav.classList.contains("is-open")) return;
      if (nav.contains(event.target)) return;
      closeMenu();
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth >= 920) closeMenu();
    });

    window.addEventListener("scroll", function () {
      if (nav.classList.contains("is-open")) closeMenu();
    }, { passive: true });
  }

  var reveals = document.querySelectorAll(".reveal");

  function showAll() {
    for (var r = 0; r < reveals.length; r++) reveals[r].classList.add("is-in");
  }

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) {
    showAll();
    return;
  }

  var observer = new IntersectionObserver(
    function (entries) {
      for (var e = 0; e < entries.length; e++) {
        if (!entries[e].isIntersecting) continue;
        entries[e].target.classList.add("is-in");
        observer.unobserve(entries[e].target);
      }
    },
    { root: null, rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
  );

  for (var n = 0; n < reveals.length; n++) observer.observe(reveals[n]);
})();

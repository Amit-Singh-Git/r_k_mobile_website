/* ==========================================================================
   R K Mobile — Minimal progressive enhancement
   All content stays visible even if JavaScript fails or is disabled.
   ========================================================================== */

(function () {
  "use strict";

  var prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. Pause hero phone float on touch/pointer press, resume when released.
  var phone = document.getElementById("hero-phone");
  if (phone && !prefersReducedMotion) {
    var pausePhone = function () {
      phone.classList.add("is-paused");
    };
    var resumePhone = function () {
      phone.classList.remove("is-paused");
    };

    phone.addEventListener("pointerdown", pausePhone, { passive: true });
    phone.addEventListener("pointerup", resumePhone, { passive: true });
    phone.addEventListener("pointercancel", resumePhone, { passive: true });
    phone.addEventListener("touchstart", pausePhone, { passive: true });
    phone.addEventListener("touchend", resumePhone, { passive: true });
    phone.addEventListener("touchcancel", resumePhone, { passive: true });
  }

  // 2. Soft one-time reveal for at most 2 sections (About & Visit).
  var revealTargets = document.querySelectorAll(".reveal");
  if (
    prefersReducedMotion ||
    !revealTargets.length ||
    !("IntersectionObserver" in window)
  ) {
    return;
  }

  document.documentElement.classList.add("js-motion");

  var show = function (el) {
    el.classList.remove("reveal-hidden");
    el.classList.add("is-visible");
  };

  var revealPassed = function () {
    var vh = window.innerHeight || document.documentElement.clientHeight;
    revealTargets.forEach(function (el) {
      if (!el.classList.contains("reveal-hidden")) return;
      if (el.getBoundingClientRect().top < vh * 0.96) {
        show(el);
        observer.unobserve(el);
      }
    });
  };

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
          show(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.08,
      rootMargin: "0px 0px -16px 0px",
    }
  );

  var vh = window.innerHeight || document.documentElement.clientHeight;
  revealTargets.forEach(function (el) {
    var rect = el.getBoundingClientRect();
    // Only hide elements that actually start below the viewport.
    if (rect.top > vh * 0.92) {
      el.classList.add("reveal-hidden");
      observer.observe(el);
    } else {
      show(el);
    }
  });

  window.addEventListener("scroll", revealPassed, { passive: true });
  window.addEventListener("hashchange", revealPassed, { passive: true });

  // Safety fallback so nothing can remain hidden on unexpected viewports.
  window.setTimeout(function () {
    revealTargets.forEach(function (el) {
      if (el.classList.contains("reveal-hidden")) {
        show(el);
        observer.unobserve(el);
      }
    });
  }, 4500);
})();

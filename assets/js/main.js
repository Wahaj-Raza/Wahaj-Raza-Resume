/**
 * Wahaj Raza — Portfolio
 * Modern interactions: theme toggle, custom cursor, scroll progress,
 * counters, tilt cards, reveal animations, smooth scroll.
 */
(function () {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  /* ---------- Year ---------- */
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Theme toggle ---------- */
  const themeToggle = $("#themeToggle");
  const setTheme = (theme) => {
    document.documentElement.setAttribute("data-theme", theme);
    try { localStorage.setItem("theme", theme); } catch (e) {}
  };
  const savedTheme = (() => {
    try { return localStorage.getItem("theme"); } catch (e) { return null; }
  })();
  if (savedTheme) setTheme(savedTheme);
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "dark";
      setTheme(current === "light" ? "dark" : "light");
    });
  }

  /* ---------- Card spotlight (radial glow follows cursor) ---------- */
  const spotlightSel = ".skill-card, .project-card, .achievement-card, .contact-card, .timeline-content";
  if (window.matchMedia("(hover: hover)").matches) {
    document.addEventListener("mousemove", (e) => {
      const card = e.target.closest(spotlightSel);
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });
  }

  /* ---------- Scroll progress ---------- */
  const progressBar = $(".scroll-progress");
  const onScroll = () => {
    const h = document.documentElement;
    const scrolled = h.scrollTop / (h.scrollHeight - h.clientHeight);
    if (progressBar) progressBar.style.width = `${Math.min(100, scrolled * 100)}%`;

    // back to top
    const backToTop = $(".back-to-top");
    if (backToTop) backToTop.classList.toggle("active", window.scrollY > 300);

    // active nav
    const position = window.scrollY + window.innerHeight * 0.3;
    $$("#navbar .scrollto").forEach((link) => {
      if (!link.hash) return;
      const section = $(link.hash);
      if (!section) return;
      const inView = position >= section.offsetTop && position <= section.offsetTop + section.offsetHeight;
      link.classList.toggle("active", inView);
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("load", onScroll);

  /* ---------- Smooth scroll ---------- */
  $$(".scrollto").forEach((link) => {
    link.addEventListener("click", function (e) {
      const hash = this.getAttribute("href");
      if (!hash || !hash.startsWith("#")) return;
      const target = $(hash);
      if (!target) return;
      e.preventDefault();
      window.scrollTo({ top: target.offsetTop, behavior: "smooth" });
      // close mobile nav
      if (document.body.classList.contains("mobile-nav-active")) {
        document.body.classList.remove("mobile-nav-active");
      }
    });
  });

  /* ---------- Mobile nav ---------- */
  const mobileToggle = $(".mobile-nav-toggle");
  if (mobileToggle) {
    mobileToggle.addEventListener("click", function () {
      document.body.classList.toggle("mobile-nav-active");
      const icon = this.querySelector("i");
      if (icon) {
        icon.classList.toggle("bi-list");
        icon.classList.toggle("bi-x");
      }
      if (navigator.vibrate) navigator.vibrate(40);
    });
  }
  // close mobile nav when clicking outside
  document.addEventListener("click", (e) => {
    if (!document.body.classList.contains("mobile-nav-active")) return;
    if (e.target.closest("#header") || e.target.closest(".mobile-nav-toggle")) return;
    document.body.classList.remove("mobile-nav-active");
    const icon = mobileToggle && mobileToggle.querySelector("i");
    if (icon) {
      icon.classList.add("bi-list");
      icon.classList.remove("bi-x");
    }
  });

  /* ---------- Typed.js ---------- */
  if (window.Typed) {
    const typed = $(".typed");
    if (typed) {
      const items = typed.getAttribute("data-typed-items").split(",").map(s => s.trim());
      new Typed(".typed", {
        strings: items,
        loop: true,
        typeSpeed: 60,
        backSpeed: 30,
        backDelay: 1800,
        smartBackspace: true,
      });
    }
  }

  /* ---------- Counter animation ---------- */
  const counters = $$(".counter");
  const runCounter = (el) => {
    const target = parseFloat(el.getAttribute("data-target")) || 0;
    const decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);
    const duration = 1800;
    const start = performance.now();
    const easeOut = (t) => 1 - Math.pow(1 - t, 3);
    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const value = target * easeOut(t);
      el.textContent = decimals
        ? value.toFixed(decimals)
        : Math.floor(value).toLocaleString();
      if (t < 1) requestAnimationFrame(tick);
      else el.textContent = decimals ? target.toFixed(decimals) : Math.floor(target).toLocaleString();
    };
    requestAnimationFrame(tick);
  };
  if (counters.length && "IntersectionObserver" in window) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          runCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    counters.forEach((el) => counterObserver.observe(el));
  }

  /* ---------- Tilt effect on project cards ---------- */
  const tiltCards = $$(".tilt");
  const TILT_MAX = 6;
  tiltCards.forEach((card) => {
    let rect;
    const onEnter = () => { rect = card.getBoundingClientRect(); };
    const onMove = (e) => {
      if (!rect) rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(1000px) rotateX(${(-y * TILT_MAX).toFixed(2)}deg) rotateY(${(x * TILT_MAX).toFixed(2)}deg) translateY(-8px)`;
    };
    const onLeave = () => {
      card.style.transform = "";
    };
    card.addEventListener("mouseenter", onEnter);
    card.addEventListener("mousemove", onMove);
    card.addEventListener("mouseleave", onLeave);
  });

  /* ---------- AOS ---------- */
  if (window.AOS) {
    AOS.init({
      duration: 800,
      easing: "ease-out-cubic",
      once: true,
      offset: 60,
      mirror: false,
    });
  }

  /* ---------- Subtle hero parallax (orbs only) ---------- */
  const orbs = $$(".orb");
  if (orbs.length) {
    document.addEventListener("mousemove", (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      orbs.forEach((orb, i) => {
        const factor = (i + 1) * 8;
        orb.style.translate = `${x * factor}px ${y * factor}px`;
      });
    });
  }

})();

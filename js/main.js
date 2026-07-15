(() => {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasFinePointer = window.matchMedia("(pointer: fine)").matches;
  const hasGSAP = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
  const hasLenis = typeof window.Lenis !== "undefined";

  if (hasGSAP) window.gsap.registerPlugin(window.ScrollTrigger);

  /* ---------------------------------------------------------------------
   * Dark mode toggle (the blocking anti-FOUC class-set lives inline in
   * <head>; this just wires the button + persists the choice).
   * ------------------------------------------------------------------- */
  const themeToggle = document.getElementById("themeToggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const isDark = document.documentElement.classList.toggle("dark");
      localStorage.setItem("dvf-theme", isDark ? "dark" : "light");
    });
  }

  /* ---------------------------------------------------------------------
   * Preloader
   * ------------------------------------------------------------------- */
  const loader = document.getElementById("loader");
  function hideLoader() {
    if (loader) loader.classList.add("is-hidden");
  }
  window.addEventListener("load", hideLoader);
  // Safety net: never let a slow asset (e.g. a CDN script) trap the loader.
  setTimeout(hideLoader, 2500);

  /* ---------------------------------------------------------------------
   * Lenis smooth scroll (progressive enhancement — native scroll otherwise)
   * ------------------------------------------------------------------- */
  let lenis = null;
  if (!reduceMotion && hasLenis) {
    lenis = new window.Lenis({
      duration: 1.1,
      easing: (t) => 1 - Math.pow(1 - t, 3),
      smoothWheel: true,
    });
    if (hasGSAP) {
      lenis.on("scroll", window.ScrollTrigger.update);
      window.gsap.ticker.add((time) => lenis.raf(time * 1000));
      window.gsap.ticker.lagSmoothing(0);
    } else {
      requestAnimationFrame(function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      });
    }
  }

  function scrollToTop() {
    if (lenis) lenis.scrollTo(0, { duration: 1.1 });
    else window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  }

  /* ---------------------------------------------------------------------
   * Navbar: mobile menu (the header itself stays transparent at all times —
   * no scrolled-state background — so only the logo/links/CTA are visible).
   * ------------------------------------------------------------------- */

  const navToggle = document.getElementById("navToggle");
  const mobileNav = document.getElementById("mobileNav");
  const navIconPath = document.getElementById("navIconPath");
  function setMobileNav(open) {
    navToggle.setAttribute("aria-expanded", String(open));
    mobileNav.style.maxHeight = open ? mobileNav.scrollHeight + "px" : "0px";
    navIconPath.setAttribute("d", open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16");
  }
  if (navToggle && mobileNav) {
    setMobileNav(false);
    navToggle.addEventListener("click", () => {
      setMobileNav(navToggle.getAttribute("aria-expanded") !== "true");
    });
    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMobileNav(false));
    });
  }

  /* ---------------------------------------------------------------------
   * Scroll progress bar
   * ------------------------------------------------------------------- */
  const progressEl = document.getElementById("scrollProgress");
  const backToTop = document.getElementById("backToTop");
  function onScrollProgress() {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    const p = total > 0 ? window.scrollY / total : 0;
    if (progressEl) progressEl.style.transform = "scaleX(" + Math.min(Math.max(p, 0), 1) + ")";
    if (backToTop) {
      const show = window.scrollY > window.innerHeight * 0.8;
      backToTop.classList.toggle("opacity-0", !show);
      backToTop.classList.toggle("pointer-events-none", !show);
      backToTop.classList.toggle("translate-y-3", !show);
    }
  }
  window.addEventListener("scroll", onScrollProgress, { passive: true });
  onScrollProgress();
  if (backToTop) backToTop.addEventListener("click", scrollToTop);

  /* ---------------------------------------------------------------------
   * Custom cursor — fine-pointer devices only, layered on top of the
   * default cursor (never removes it unless this activates successfully).
   * ------------------------------------------------------------------- */
  if (hasFinePointer) {
    const dot = document.querySelector(".cursor-dot");
    const ring = document.querySelector(".cursor-ring");
    if (dot && ring) {
      let ringX = window.innerWidth / 2;
      let ringY = window.innerHeight / 2;
      let mouseX = ringX;
      let mouseY = ringY;
      let started = false;

      window.addEventListener(
        "mousemove",
        (e) => {
          mouseX = e.clientX;
          mouseY = e.clientY;
          dot.style.left = mouseX + "px";
          dot.style.top = mouseY + "px";
          if (!started) {
            started = true;
            document.body.classList.add("has-custom-cursor");
            ringX = mouseX;
            ringY = mouseY;
          }
        },
        { passive: true }
      );

      function renderRing() {
        ringX += (mouseX - ringX) * (reduceMotion ? 1 : 0.18);
        ringY += (mouseY - ringY) * (reduceMotion ? 1 : 0.18);
        ring.style.left = ringX + "px";
        ring.style.top = ringY + "px";
        requestAnimationFrame(renderRing);
      }
      requestAnimationFrame(renderRing);

      document.querySelectorAll("[data-cursor-hover]").forEach((el) => {
        el.addEventListener("mouseenter", () => document.body.classList.add("cursor-hover"));
        el.addEventListener("mouseleave", () => document.body.classList.remove("cursor-hover"));
      });
    }
  }

  /* ---------------------------------------------------------------------
   * Reveal-on-scroll. Elements are visible by default (see .reveal in
   * input.css) — this only opts them into a hidden starting state when an
   * animation engine is actually available, so a CDN failure never hides
   * content.
   * ------------------------------------------------------------------- */
  const revealEls = document.querySelectorAll("[data-reveal]");
  if (!reduceMotion && hasGSAP) {
    revealEls.forEach((el) => {
      const delay = Number(el.dataset.revealDelay || 0) / 1000;
      window.gsap.fromTo(
        el,
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        }
      );
    });
  } else if (!reduceMotion && "IntersectionObserver" in window && revealEls.length) {
    revealEls.forEach((el) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(28px)";
    });
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.transition = "opacity 0.8s cubic-bezier(0.22,1,0.36,1), transform 0.8s cubic-bezier(0.22,1,0.36,1)";
            entry.target.style.opacity = "";
            entry.target.style.transform = "";
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  }

  /* ---------------------------------------------------------------------
   * Hero parallax (GSAP only — purely decorative, safe to skip otherwise)
   * ------------------------------------------------------------------- */
  if (!reduceMotion && hasGSAP) {
    document.querySelectorAll("[data-parallax]").forEach((el) => {
      const factor = Number(el.dataset.parallax || 0.1);
      window.gsap.to(el, {
        y: () => window.innerHeight * factor,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
      });
    });
  }

  /* ---------------------------------------------------------------------
   * "Como funciona" timeline — the connecting line draws in with scroll.
   * ------------------------------------------------------------------- */
  if (!reduceMotion && hasGSAP) {
    const line = document.querySelector(".timeline-line");
    if (line) {
      line.style.transformOrigin = "top";
      window.gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: line.parentElement,
            start: "top 70%",
            end: "bottom 80%",
            scrub: true,
          },
        }
      );
    }
  }

  /* ---------------------------------------------------------------------
   * Shared carousel engine. The track is always a real horizontally-
   * scrollable, snap-enabled element — that alone is a working
   * touch/trackpad/arrow-key carousel with no JS required. Cards scale and
   * fade based on distance from the centered card, so it never feels
   * static, whether driven by native scroll, arrow buttons, or (portfolio
   * only) a pinned scroll-scrub.
   *
   * options:
   *   trackId       (required) — the scrollable track element's id
   *   cardSelector   (required) — selector for cards within the track
   *   dotsSelector   — a container to fill with progress dots
   *   prevId/nextId  — arrow buttons that step one card at a time
   *   pin: { stageId } — desktop-only: pins stageId and drives the track
   *                      from vertical scroll instead of native scroll
   * ------------------------------------------------------------------- */
  function initCarousel({ trackId, cardSelector, dotsSelector, prevId, nextId, pin }) {
    const track = document.getElementById(trackId);
    const cards = track ? track.querySelectorAll(cardSelector) : [];
    const dotsWrap = dotsSelector ? document.querySelector(dotsSelector) : null;
    if (!track || !cards.length) return;

    if (dotsWrap) {
      cards.forEach((_, i) => {
        const dot = document.createElement("span");
        dot.className = "dot" + (i === 0 ? " is-active" : "");
        dotsWrap.appendChild(dot);
      });
    }
    const dots = dotsWrap ? dotsWrap.querySelectorAll(".dot") : [];

    function updateCards(progress) {
      const pos = progress * (cards.length - 1);
      cards.forEach((card, i) => {
        const dist = Math.abs(i - pos);
        const scale = Math.max(0.86, 1 - dist * 0.14);
        const opacity = Math.max(0.4, 1 - dist * 0.45);
        card.style.transform = "scale(" + scale.toFixed(3) + ")";
        card.style.opacity = opacity.toFixed(3);
      });
      if (dots.length) {
        const active = Math.round(pos);
        dots.forEach((d, i) => d.classList.toggle("is-active", i === active));
      }
    }

    const prevBtn = prevId ? document.getElementById(prevId) : null;
    const nextBtn = nextId ? document.getElementById(nextId) : null;
    function step(dir) {
      const style = window.getComputedStyle(track);
      const gap = parseFloat(style.columnGap || style.gap || "0") || 0;
      const amount = (cards[0].getBoundingClientRect().width + gap) * dir;
      track.scrollBy({ left: amount, behavior: reduceMotion ? "auto" : "smooth" });
    }
    function updateArrows() {
      const max = track.scrollWidth - track.clientWidth;
      if (prevBtn) prevBtn.disabled = track.scrollLeft <= 2;
      if (nextBtn) nextBtn.disabled = track.scrollLeft >= max - 2;
    }
    if (prevBtn) prevBtn.addEventListener("click", () => step(-1));
    if (nextBtn) nextBtn.addEventListener("click", () => step(1));
    updateArrows();

    if (reduceMotion) return; // stays a plain, fully-visible native snap-scroller

    let pinActive = false;

    if (pin && hasGSAP) {
      const stage = document.getElementById(pin.stageId);
      if (stage) {
        window.ScrollTrigger.matchMedia({
          "(min-width: 1024px)": () => {
            pinActive = true;
            const getMax = () => track.scrollWidth - track.clientWidth;
            const st = window.ScrollTrigger.create({
              trigger: stage,
              start: "top top+=80",
              end: () => "+=" + getMax() * 1.6,
              pin: true,
              scrub: 0.4,
              onUpdate: (self) => {
                track.scrollLeft = self.progress * getMax();
                updateCards(self.progress);
                updateArrows();
              },
            });
            return () => {
              pinActive = false;
              st.kill();
            };
          },
        });
      }
    }

    track.addEventListener(
      "scroll",
      () => {
        if (pinActive) return; // the GSAP onUpdate above already handled it
        const max = track.scrollWidth - track.clientWidth;
        updateCards(max > 0 ? track.scrollLeft / max : 0);
        updateArrows();
      },
      { passive: true }
    );

    updateCards(0);
  }

  initCarousel({ trackId: "portfolioTrack", cardSelector: ".portfolio-card", dotsSelector: ".portfolio-dots", prevId: "portfolioPrev", nextId: "portfolioNext", pin: { stageId: "portfolioStage" } });
  initCarousel({ trackId: "servicesTrack", cardSelector: ".service-card", dotsSelector: ".services-dots", prevId: "servicesPrev", nextId: "servicesNext" });
  initCarousel({ trackId: "resultsTrack", cardSelector: ".results-card", dotsSelector: ".results-dots", prevId: "resultsPrev", nextId: "resultsNext" });

  /* ---------------------------------------------------------------------
   * Animated counters — independent of GSAP so the stat numbers always
   * animate even if the CDN scripts fail to load.
   * ------------------------------------------------------------------- */
  const counters = document.querySelectorAll("[data-counter]");
  if (counters.length) {
    const animate = (el) => {
      const target = parseFloat(el.dataset.counter);
      const suffix = el.dataset.suffix || "";
      if (reduceMotion) {
        el.textContent = target + suffix;
        return;
      }
      const duration = 1400;
      const start = performance.now();
      function tick(now) {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.floor(eased * target) + suffix;
        if (p < 1) requestAnimationFrame(tick);
        else el.textContent = target + suffix;
      }
      requestAnimationFrame(tick);
    };
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animate(entry.target);
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.6 }
      );
      counters.forEach((el) => io.observe(el));
    } else {
      counters.forEach(animate);
    }
  }

  /* ---------------------------------------------------------------------
   * Footer year
   * ------------------------------------------------------------------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();

(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /* --------------------------------------------------------------------------
     1. PROJECT CASE STUDY DATA (for interactive Architecture Lightbox Modal)
     -------------------------------------------------------------------------- */
  const PROJECTS = {
    trace: {
      meta: "Sep 2026 · 1st Prize — IGGNITRON 24-Hour Hackathon (KPR Institute of Technology)",
      title: "TRACE — Traceable Reasoning & Compliance Engine",
      img: "assets/aistudio/image_6a5f5e25.png",
      alt: "TRACE Copilot legal and compliance AI assistant interface",
      desc: "An enterprise AI system engineered in 24 hours for regulatory document intelligence, automated obligation extraction, and verifiable graph-backed compliance reasoning.",
      highlights: [
        "Extracts regulatory obligations from unstructured policies into structured Neo4j provenance graphs.",
        "Runs hybrid local Llama 3.1 reasoning paired with pgvector passage citations to prevent ungrounded answers.",
        "Includes an interactive Compliance Copilot built with Next.js, TypeScript, and FastAPI."
      ],
      stack: "Next.js · TypeScript · FastAPI · Llama 3.1 · Ollama · Neo4j · pgvector",
      links: [
        { label: "Open Live App ↗", href: "https://trace-ten-bice.vercel.app/", primary: true },
        { label: "View on GitHub ↗", href: "https://github.com/hayk015/TRACE", primary: false }
      ]
    },
    echohive: {
      meta: "Dec 2026 · Live Deployed AI Organizational Memory Platform",
      title: "EchoHive — Citation-Grounded Org Memory AI",
      img: "assets/aistudio/image_e91d8f4c.png",
      alt: "EchoHive organizational memory chat workspace interface",
      desc: "A secure organizational memory engine that preserves team decisions across projects with strict access control enforced prior to LLM retrieval.",
      highlights: [
        "Pre-LLM dataset RBAC/ACL enforcement ensures private team records never leak into unauthorized prompts.",
        "3-lane git-style decision history with evolution diffs showing how and why engineering choices changed.",
        "Cross-project Echo precedent discovery powered by Cognee semantic graphs, pgvector, and Gemini AI."
      ],
      stack: "React 19 · TypeScript · Node.js · Gemini AI · PostgreSQL · pgvector · Cognee",
      links: [
        { label: "Open Live App ↗", href: "https://echo-hive-five.vercel.app/", primary: true },
        { label: "View on GitHub ↗", href: "https://github.com/Nimaai2007/Echo-Hive", primary: false }
      ]
    },
    aegis: {
      meta: "2026 · Live Deployed Explainable ML & Threat Intelligence SOC",
      title: "AEGIS-NIDS — Explainable & Trust-Aware Network Defense",
      img: "assets/aistudio/aegis_nids_ui.png",
      alt: "AEGIS-NIDS SOC dashboard showing ensemble latency, defense state, and flow telemetry",
      desc: "A full-stack Network Intrusion Detection and Prevention System combining deterministic rules, calibrated supervised ML ensembles, unsupervised zero-day anomaly detection, and TreeSHAP/LIME explainability.",
      highlights: [
        "3-layer detection engine: Suricata/decision-tree rules, calibrated Random Forest/XGBoost/Extra Trees ensemble on 14 NetFlow v3 features, and GMM-EM + Isolation Forest zero-day detection.",
        "Real-time TreeSHAP/LIME reliability scoring, Case-Based Reasoning memory, and Population Stability Index (PSI) drift monitoring.",
        "Node.js 22 + TypeScript + Express backend with node:sqlite WAL persistence, Suricata/Zeek/tshark ingestion, active IPS firewall enforcement, and air-gapped SOC dashboard."
      ],
      stack: "Node.js 22 · TypeScript · Express · SQLite · XGBoost · Random Forest · TreeSHAP · Tailwind CSS",
      links: [
        { label: "Open Live App ↗", href: "https://aegis-nids-psi.vercel.app/", primary: true },
        { label: "View on GitHub ↗", href: "https://github.com/hayk015/AEGIS-NIDS", primary: false }
      ]
    },
    apuroopaa: {
      meta: "2026 · Live Brand Showcase & Product Catalog · Coimbatore",
      title: "Apuroopaa Silvers — Luxury Silverware Catalog UI",
      img: "assets/aistudio/image_93b2caec.png",
      alt: "Apuroopaa Silvers handcrafted pure silver jewelry brand catalog interface",
      desc: "A refined editorial brand website and interactive product catalog crafted for Coimbatore's Apuroopaa Silvers, pairing heritage silverware storytelling with catalog browsing and direct inquiry.",
      highlights: [
        "Showcases handcrafted pure silver beads malas, sacred adornments, and heirloom collections with full-bleed editorial carousels.",
        "Integrates a live per-gram silver rate ticker, instant catalog search, wishlist, and bag preview alongside WhatsApp inquiry links.",
        "Built as a fast, responsive frontend catalog storefront without payment gateway or order tracking overhead."
      ],
      stack: "React · Next.js · TypeScript · Tailwind CSS · Brand & Catalog UI/UX · Vercel",
      links: [
        { label: "Open Live Site ↗", href: "https://apuroopaa.vercel.app/", primary: true }
      ]
    },
    sqc: {
      meta: "Apr 2026 · 3rd Prize InnovatX CIT · 2nd Prize Paper Presentation (SNS)",
      title: "SQC Analyzer — Statistical Quality Control AI",
      img: "assets/aistudio/sqc_analyzer_grid.jpg",
      alt: "SQC Analyzer statistical process control precision grid",
      desc: "An applied statistical analytics engine designed to monitor real-world fibre industry process stability, variance shifts, and control-chart anomalies.",
      highlights: [
        "Automates X-bar, R-chart, and variance tracking diagnostics for continuous industrial quality assurance.",
        "Earned 3rd Prize at InnovatX 2026 (CIT Coimbatore) and 2nd Prize for SPC research paper at SNS College of Technology.",
        "Implemented with Python scientific libraries (SciPy, NumPy, pandas) and R statistical modeling."
      ],
      stack: "Python · SciPy · NumPy · pandas · R · Statistical Process Control",
      links: [
        {
          label: "Verify SPC Certificate ↗",
          href: "https://drive.google.com/file/d/1GNfyApYEPhgy5nMhjMsPZ1DBG1D3O-qy/view?usp=sharing",
          primary: true
        }
      ]
    }
  };

  /* --------------------------------------------------------------------------
     2. HEADER SCROLL GLASS + ACTIVE NAV SPY + MOBILE MENU
     -------------------------------------------------------------------------- */
  const header = document.getElementById("siteHeader");
  const navLinks = Array.from(document.querySelectorAll(".pf-nav-link"));
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");

  function syncHeaderScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  }

  function closeMobileDrawer() {
    if (!mobileMenuBtn || !mobileDrawer) return;
    mobileMenuBtn.setAttribute("aria-expanded", "false");
    mobileDrawer.hidden = true;
  }

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener("click", () => {
      const isOpen = mobileMenuBtn.getAttribute("aria-expanded") === "true";
      mobileMenuBtn.setAttribute("aria-expanded", String(!isOpen));
      mobileDrawer.hidden = isOpen;
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMobileDrawer);
    });
  }

  const spySections = navLinks
    .map((link) => {
      const id = link.getAttribute("href")?.replace("#", "");
      return id ? { id, el: document.getElementById(id), link } : null;
    })
    .filter((item) => item && item.el);

  function updateActiveNav() {
    const scrollPos = window.scrollY + 180;
    let current = null;
    for (const item of spySections) {
      if (item.el.offsetTop <= scrollPos) {
        current = item;
      }
    }
    navLinks.forEach((l) => l.classList.remove("is-active"));
    if (current) current.link.classList.add("is-active");
  }

  window.addEventListener(
    "scroll",
    () => {
      syncHeaderScroll();
      updateActiveNav();
    },
    { passive: true }
  );
  syncHeaderScroll();
  updateActiveNav();

  /* --------------------------------------------------------------------------
     3. PORTFON SCROLL-DRIVEN PARALLAX ON HERO DISPLAY, ARCH & FLOATING BOXES
     -------------------------------------------------------------------------- */
  const heroDisplayWord = document.getElementById("heroDisplayWord");
  const heroArch = document.querySelector(".pf-hero-arch-frame");
  const floatPills = Array.from(document.querySelectorAll(".pf-hero-pill"));

  if (!prefersReducedMotion && heroDisplayWord && heroArch) {
    let ticking = false;
    window.addEventListener(
      "scroll",
      () => {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(() => {
          const y = Math.min(window.scrollY, 680);
          heroDisplayWord.style.transform = `translate3d(0, ${y * 0.16}px, 0)`;
          heroArch.style.transform = `translate3d(0, ${y * 0.06}px, 0)`;
          floatPills.forEach((pill, idx) => {
            const dir = idx % 2 === 0 ? -1 : 1;
            pill.style.marginTop = `${y * 0.07 * dir}px`;
          });
          ticking = false;
        });
      },
      { passive: true }
    );
  }

  /* --------------------------------------------------------------------------
     3B. SCROLL-DRIVEN MOVING BOXES: HERO -> ABOUT ME GLIDE
     The two boxes (Projects Built & Shipped + Hackathon & Research Prizes)
     travel smoothly from Hero's lower-right stack down into About Me's top row.
     -------------------------------------------------------------------------- */
  const mainContent = document.getElementById("main-content");
  const travelBox1 = document.getElementById("travelCounter1");
  const travelBox2 = document.getElementById("travelCounter2");
  const heroAnchor1 = document.getElementById("heroCounter1");
  const heroAnchor2 = document.getElementById("heroCounter2");
  const aboutAnchor1 = document.getElementById("aboutStatProjects");
  const aboutAnchor2 = document.getElementById("aboutStatPrizes");

  if (
    !prefersReducedMotion &&
    mainContent &&
    travelBox1 &&
    travelBox2 &&
    heroAnchor1 &&
    heroAnchor2 &&
    aboutAnchor1 &&
    aboutAnchor2
  ) {
    let travelEnabled = false;
    let rects = null;
    let currentP = 0;
    let targetP = 0;
    let rafId = 0;

    function getLayoutRectInMain(el) {
      let left = 0;
      let top = 0;
      let node = el;
      while (node && node !== mainContent) {
        left += node.offsetLeft;
        top += node.offsetTop;
        node = node.offsetParent;
      }
      return {
        left,
        top,
        width: el.offsetWidth,
        height: el.offsetHeight
      };
    }

    function easeInOutCubic(t) {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    function computeTargetProgress() {
      if (!rects) return 0;
      const startScroll = 16;
      const endScroll = Math.max(260, rects.e1.top - window.innerHeight * 0.42);
      const raw = (window.scrollY - startScroll) / (endScroll - startScroll);
      return Math.max(0, Math.min(1, raw));
    }

    function applyBoxState(boxEl, startRect, endRect, rawProgress, opts) {
      const localRaw = Math.max(
        0,
        Math.min(1, (rawProgress - opts.delay) / opts.span)
      );
      const e = easeInOutCubic(localRaw);
      const arc = Math.sin(e * Math.PI);

      const x =
        startRect.left + (endRect.left - startRect.left) * e + arc * opts.arcX;
      const y = startRect.top + (endRect.top - startRect.top) * e;
      const w = startRect.width + (endRect.width - startRect.width) * e;
      const h = startRect.height + (endRect.height - startRect.height) * e;
      const rot = arc * opts.tiltDeg;
      const scale = 1 + arc * 0.025;
      const opacity = opts.startOpacity + (1 - opts.startOpacity) * Math.min(1, e * 1.35);

      boxEl.style.width = `${w.toFixed(2)}px`;
      boxEl.style.height = `${h.toFixed(2)}px`;
      boxEl.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
      boxEl.style.opacity = opacity.toFixed(3);

      const flying = localRaw > 0.02 && localRaw < 0.98;
      const landed = localRaw >= 0.98;
      boxEl.classList.toggle("is-flying", flying);
      boxEl.classList.toggle("is-landed", landed);
    }

    function renderTravelBoxes(p) {
      if (!rects) return;
      applyBoxState(travelBox1, rects.s1, rects.e1, p, {
        delay: 0,
        span: 0.92,
        arcX: -28,
        tiltDeg: -2.4,
        startOpacity: 1
      });
      applyBoxState(travelBox2, rects.s2, rects.e2, p, {
        delay: 0.08,
        span: 0.92,
        arcX: 18,
        tiltDeg: 2.4,
        startOpacity: 0.72
      });
    }

    function stepTravel() {
      const diff = targetP - currentP;
      if (Math.abs(diff) < 0.0008) {
        currentP = targetP;
        renderTravelBoxes(currentP);
        rafId = 0;
        return;
      }
      currentP += diff * 0.14;
      renderTravelBoxes(currentP);
      rafId = window.requestAnimationFrame(stepTravel);
    }

    function requestTravelTick() {
      if (!travelEnabled) return;
      targetP = computeTargetProgress();
      if (!rafId) {
        rafId = window.requestAnimationFrame(stepTravel);
      }
    }

    function syncTravelSetup() {
      const shouldEnable = window.innerWidth > 860;
      travelEnabled = shouldEnable;
      document.documentElement.classList.toggle("pf-travel-active", shouldEnable);

      if (!shouldEnable) {
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
        return;
      }

      rects = {
        s1: getLayoutRectInMain(heroAnchor1),
        s2: getLayoutRectInMain(heroAnchor2),
        e1: getLayoutRectInMain(aboutAnchor1),
        e2: getLayoutRectInMain(aboutAnchor2)
      };

      targetP = computeTargetProgress();
      currentP = targetP;
      renderTravelBoxes(currentP);
    }

    window.addEventListener("scroll", requestTravelTick, { passive: true });
    window.addEventListener("resize", syncTravelSetup, { passive: true });
    window.addEventListener("load", syncTravelSetup);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(syncTravelSetup);
    }
    syncTravelSetup();
  }

  /* --------------------------------------------------------------------------
     4. SCROLL REVEAL & COUNTER COUNT-UP
     -------------------------------------------------------------------------- */
  function animateCounter(el) {
    if (el.dataset.counted === "1") return;
    el.dataset.counted = "1";

    const target = parseFloat(el.dataset.target || "0");
    const decimals = parseInt(el.dataset.dec || "0", 10);
    const pad = parseInt(el.dataset.pad || "0", 10);

    if (prefersReducedMotion) {
      let text = decimals > 0 ? target.toFixed(decimals) : String(Math.round(target));
      if (pad > 0 && decimals === 0) text = text.padStart(pad, "0");
      el.textContent = text;
      return;
    }

    const duration = 950;
    const start = performance.now();

    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = target * eased;
      let formatted =
        decimals > 0 ? value.toFixed(decimals) : String(Math.round(value));
      if (pad > 0 && decimals === 0) {
        formatted = formatted.padStart(pad, "0");
      }
      el.textContent = formatted;
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    }
    requestAnimationFrame(step);
  }

  const revealEls = Array.from(document.querySelectorAll("[data-reveal]"));
  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    document.documentElement.classList.add("js-anim");

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            entry.target.querySelectorAll(".pf-count").forEach(animateCounter);
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -28px 0px" }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
    document.querySelectorAll(".pf-hero .pf-count, .pf-travel-layer .pf-count").forEach(animateCounter);
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
    document.querySelectorAll(".pf-count").forEach(animateCounter);
  }

  /* --------------------------------------------------------------------------
     5. INTERACTIVE CORE CAPABILITIES EXPANDABLE DECK
     -------------------------------------------------------------------------- */
  const servicePanels = Array.from(document.querySelectorAll(".pf-service-panel"));
  function activateService(index) {
    servicePanels.forEach((panel, i) => {
      const active = i === index;
      panel.classList.toggle("is-active", active);
      panel.setAttribute("aria-selected", String(active));
    });
  }

  servicePanels.forEach((panel, idx) => {
    panel.addEventListener("click", () => activateService(idx));
    panel.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        const next = (idx + 1) % servicePanels.length;
        activateService(next);
        servicePanels[next].focus();
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        const prev = (idx - 1 + servicePanels.length) % servicePanels.length;
        activateService(prev);
        servicePanels[prev].focus();
      }
    });
  });

  /* --------------------------------------------------------------------------
     6. INTERACTIVE HONOURS & RECOGNITION CAROUSEL
     -------------------------------------------------------------------------- */
  const honoursTrack = document.getElementById("honoursTrack");
  const honoursDots = document.getElementById("honoursDots");
  const honourPrev = document.getElementById("honourPrev");
  const honourNext = document.getElementById("honourNext");

  if (honoursTrack && honoursDots) {
    const slides = Array.from(honoursTrack.children);
    let currentSlide = 0;

    function getVisibleCount() {
      return window.innerWidth <= 860 ? 1 : 2;
    }

    function getMaxIndex() {
      return Math.max(0, slides.length - getVisibleCount());
    }

    function buildDots() {
      const totalPositions = getMaxIndex() + 1;
      honoursDots.innerHTML = "";
      for (let i = 0; i < totalPositions; i++) {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "pf-dot-btn" + (i === currentSlide ? " is-active" : "");
        dot.setAttribute("role", "tab");
        dot.setAttribute("aria-label", `Show honours slide ${i + 1}`);
        dot.setAttribute("aria-selected", String(i === currentSlide));
        dot.addEventListener("click", () => goToSlide(i));
        honoursDots.appendChild(dot);
      }
    }

    function goToSlide(index) {
      const maxIdx = getMaxIndex();
      currentSlide = Math.max(0, Math.min(index, maxIdx));
      const slideWidth = slides[0]?.getBoundingClientRect().width || 0;
      const gap = 20;
      honoursTrack.style.transform = `translate3d(-${
        currentSlide * (slideWidth + gap)
      }px, 0, 0)`;

      Array.from(honoursDots.children).forEach((dot, i) => {
        const active = i === currentSlide;
        dot.classList.toggle("is-active", active);
        dot.setAttribute("aria-selected", String(active));
      });
    }

    if (honourPrev) {
      honourPrev.addEventListener("click", () => {
        const maxIdx = getMaxIndex();
        goToSlide(currentSlide <= 0 ? maxIdx : currentSlide - 1);
      });
    }

    if (honourNext) {
      honourNext.addEventListener("click", () => {
        const maxIdx = getMaxIndex();
        goToSlide(currentSlide >= maxIdx ? 0 : currentSlide + 1);
      });
    }

    window.addEventListener("resize", () => {
      buildDots();
      goToSlide(Math.min(currentSlide, getMaxIndex()));
    });

    buildDots();
    goToSlide(0);
  }

  /* --------------------------------------------------------------------------
     7. INTERACTIVE FAQ ACCORDION
     -------------------------------------------------------------------------- */
  const faqItems = Array.from(document.querySelectorAll(".pf-faq-item"));
  faqItems.forEach((item) => {
    const trigger = item.querySelector(".pf-faq-trigger");
    if (!trigger) return;
    trigger.addEventListener("click", () => {
      const willOpen = !item.classList.contains("is-open");
      faqItems.forEach((other) => {
        other.classList.remove("is-open");
        other.querySelector(".pf-faq-trigger")?.setAttribute("aria-expanded", "false");
      });
      if (willOpen) {
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });

  /* --------------------------------------------------------------------------
     8. CREDENTIALS CATEGORY FILTER
     -------------------------------------------------------------------------- */
  const filterBtns = Array.from(document.querySelectorAll("[data-cert-filter]"));
  const certCards = Array.from(document.querySelectorAll("[data-cert-cat]"));

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.certFilter || "all";
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });

      certCards.forEach((card) => {
        const match = filter === "all" || card.dataset.certCat === filter;
        card.hidden = !match;
        if (match) card.classList.add("is-visible");
      });
    });
  });

  /* --------------------------------------------------------------------------
     9. PROJECT ARCHITECTURE LIGHTBOX MODAL
     -------------------------------------------------------------------------- */
  const modal = document.getElementById("projectModal");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalImg = document.getElementById("modalImg");
  const modalMeta = document.getElementById("modalMeta");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalHighlights = document.getElementById("modalHighlights");
  const modalStack = document.getElementById("modalStack");
  const modalLinks = document.getElementById("modalLinks");
  let lastFocusedEl = null;

  function openProjectModal(projectId) {
    const data = PROJECTS[projectId];
    if (!data || !modal) return;

    lastFocusedEl = document.activeElement;
    modalImg.src = data.img;
    modalImg.alt = data.alt;
    modalMeta.textContent = data.meta;
    modalTitle.textContent = data.title;
    modalDesc.textContent = data.desc;
    modalStack.textContent = data.stack;

    modalHighlights.innerHTML = "";
    data.highlights.forEach((point) => {
      const li = document.createElement("li");
      li.textContent = point;
      modalHighlights.appendChild(li);
    });

    modalLinks.innerHTML = "";
    data.links.forEach((link) => {
      const a = document.createElement("a");
      a.href = link.href;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = link.label;
      a.className = link.primary ? "pf-modal-primary-link" : "pf-ghost-btn";
      modalLinks.appendChild(a);
    });

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modalCloseBtn?.focus();
  }

  function closeProjectModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  document.querySelectorAll("[data-open-project]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      openProjectModal(trigger.dataset.openProject);
    });
  });

  modalCloseBtn?.addEventListener("click", closeProjectModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeProjectModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeProjectModal();
      closeMobileDrawer();
    }
  });

  /* --------------------------------------------------------------------------
     9B. PROJECT BROWSER FRAMES: LIVE SCALED IFRAMES & FULL-UI TOGGLES
     -------------------------------------------------------------------------- */
  const VIRTUAL_DESKTOP_WIDTH = 1280;
  const previewCards = Array.from(document.querySelectorAll("[data-preview-card]"));

  function syncIframeScale(stage) {
    const iframe = stage.querySelector(".pf-project-iframe");
    if (!iframe) return;
    const width = stage.clientWidth;
    if (width <= 0) return;
    const scale = width / VIRTUAL_DESKTOP_WIDTH;
    iframe.style.transform = `scale(${scale})`;
  }

  function syncAllIframeScales() {
    previewCards.forEach((card) => {
      const stage = card.querySelector(".pf-browser-stage");
      if (stage) syncIframeScale(stage);
    });
  }

  previewCards.forEach((card) => {
    const stage = card.querySelector(".pf-browser-stage");
    const iframeWrap = card.querySelector(".pf-browser-iframe-wrap");
    const iframe = card.querySelector(".pf-project-iframe");
    const imgWrap = card.querySelector(".pf-browser-img-wrap");
    const modeBtns = Array.from(card.querySelectorAll("[data-preview-mode]"));

    if (iframe && iframeWrap) {
      iframe.addEventListener("load", () => {
        iframeWrap.classList.add("is-loaded");
      });
    }

    modeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.dataset.previewMode;
        const showLive = mode === "live";

        modeBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });

        if (iframeWrap) iframeWrap.hidden = !showLive;
        if (imgWrap) imgWrap.hidden = showLive;
        if (showLive && stage) {
          syncIframeScale(stage);
        }
      });
    });
  });

  if ("ResizeObserver" in window) {
    const stageObserver = new ResizeObserver((entries) => {
      entries.forEach((entry) => syncIframeScale(entry.target));
    });
    previewCards.forEach((card) => {
      const stage = card.querySelector(".pf-browser-stage");
      if (stage) stageObserver.observe(stage);
    });
  } else {
    window.addEventListener("resize", syncAllIframeScales, { passive: true });
  }
  syncAllIframeScales();

  /* --------------------------------------------------------------------------
     9C. PROJECT NUMBER BOLD HIGHLIGHT AS USER STARTS TO VIEW
     -------------------------------------------------------------------------- */
  const projectCards = Array.from(document.querySelectorAll(".pf-project-card"));

  if (projectCards.length > 0) {
    let viewTicking = false;

    function syncViewingProjectNumbers() {
      viewTicking = false;
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const rects = projectCards.map((card) => card.getBoundingClientRect());

      projectCards.forEach((card, idx) => {
        const r = rects[idx];
        const nextRect = rects[idx + 1];
        const enteredView = r.top < vh * 0.88 && r.bottom > 110;
        const coveredByNext =
          Boolean(nextRect) && nextRect.top <= r.top + r.height * 0.42;
        card.classList.toggle("is-viewing", enteredView && !coveredByNext);
      });
    }

    function requestProjectNumSync() {
      if (viewTicking) return;
      viewTicking = true;
      window.requestAnimationFrame(syncViewingProjectNumbers);
    }

    window.addEventListener("scroll", requestProjectNumSync, { passive: true });
    window.addEventListener("resize", requestProjectNumSync, { passive: true });
    window.addEventListener("load", syncViewingProjectNumbers);
    syncViewingProjectNumbers();
  }

  /* --------------------------------------------------------------------------
     10. CONTACT FORM VALIDATION & MAILTO HANDOFF
     -------------------------------------------------------------------------- */
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");
  let userTouchedForm = false;

  if (contactForm) {
    contactForm.addEventListener("input", () => {
      userTouchedForm = true;
    });
  }

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const firstName = document.getElementById("firstName")?.value.trim() || "";
      const lastName = document.getElementById("lastName")?.value.trim() || "";
      const email = document.getElementById("senderEmail")?.value.trim() || "";
      const note = document.getElementById("projectNote")?.value.trim() || "";

      formStatus.classList.remove("is-error");

      if (!firstName || !email || !note) {
        formStatus.textContent =
          "Please fill in your name, email address, and message.";
        formStatus.classList.add("is-error");
        return;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        formStatus.textContent = "Please enter a valid email address.";
        formStatus.classList.add("is-error");
        return;
      }

      const fullName = [firstName, lastName].filter(Boolean).join(" ");
      const subject = encodeURIComponent(`Portfolio Inquiry from ${fullName}`);
      const body = encodeURIComponent(
        `Hi Hayakreev,\n\n${note}\n\nBest regards,\n${fullName}\n${email}`
      );

      formStatus.textContent = `Message prepared for ${fullName}. Opening your email client to send to hayakreevr.2007@gmail.com.`;
      contactForm.reset();

      const mailtoLink = document.createElement("a");
      mailtoLink.href = `mailto:hayakreevr.2007@gmail.com?subject=${subject}&body=${body}`;
      mailtoLink.click();
    });
  }

  /* --------------------------------------------------------------------------
     11. SMOOTH FINE-POINTER CUSTOM CURSOR
     -------------------------------------------------------------------------- */
  const cursorOuter = document.getElementById("cursorOuter");
  const cursorDot = document.getElementById("cursorDot");
  const isFinePointer = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
  ).matches;

  if (!prefersReducedMotion && isFinePointer && cursorOuter && cursorDot) {
    let mouseX = -120;
    let mouseY = -120;
    let outerX = -120;
    let outerY = -120;
    let cursorVisible = false;

    const interactiveSelector =
      "a, button, input, textarea, [role='tab'], .pf-browser-img-wrap, .pf-award-card, .pf-cert-card, .pf-bento-card, .pf-cap-card";

    document.addEventListener(
      "mousemove",
      (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        if (!cursorVisible) {
          outerX = mouseX;
          outerY = mouseY;
          cursorVisible = true;
          cursorOuter.classList.remove("is-hidden");
          cursorDot.classList.remove("is-hidden");
        }
        cursorDot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;

        const hovering = Boolean(e.target?.closest?.(interactiveSelector));
        cursorOuter.classList.toggle("is-hover", hovering);
        cursorDot.classList.toggle("is-hover", hovering);
      },
      { passive: true }
    );

    document.addEventListener("mousedown", () => {
      cursorOuter.classList.add("is-down");
    });

    document.addEventListener("mouseup", () => {
      cursorOuter.classList.remove("is-down");
    });

    document.addEventListener("mouseleave", () => {
      cursorVisible = false;
      cursorOuter.classList.add("is-hidden");
      cursorDot.classList.add("is-hidden");
    });

    function animateOuterCursor() {
      outerX += (mouseX - outerX) * 0.16;
      outerY += (mouseY - outerY) * 0.16;
      cursorOuter.style.transform = `translate3d(${outerX}px, ${outerY}px, 0)`;
      requestAnimationFrame(animateOuterCursor);
    }
    requestAnimationFrame(animateOuterCursor);
  }

  /* --------------------------------------------------------------------------
     12. MULTI-COLOR COLLABORATIVE POINTERS + LIVE TEXT TYPING ENGINE
     6 distinct, high-contrast harmonious pointer colors with character-by-character
     typing, blinking caret, Figma bounding boxes, and click ripples!
     -------------------------------------------------------------------------- */
  if (!prefersReducedMotion) {
    const POINTER_PROFILES = {
      hayakreev: { label: "Hayakreev", color: "#3458ff" }, // Electric Cobalt
      trace: { label: "TRACE · AI", color: "#10b981" },    // Emerald Mint
      echohive: { label: "EchoHive", color: "#f43f5e" },   // Vibrant Coral
      ux: { label: "UI / UX", color: "#f59e0b" },          // Warm Amber
      graph: { label: "Graph AI", color: "#8b5cf6" },      // Vivid Violet
      reviewer: { label: "Reviewer", color: "#06b6d4" }    // Cyan Sky
    };

    const originalTextStore = new WeakMap();

    function ensureOriginalText(target) {
      if (!originalTextStore.has(target)) {
        const cleanText = (target.textContent || "").replace(/\s+/g, " ").trim();
        originalTextStore.set(target, {
          text: cleanText,
          html: target.innerHTML
        });
      }
      return originalTextStore.get(target);
    }

    function createPointerNode(profileKey) {
      const profile = POINTER_PROFILES[profileKey] || POINTER_PROFILES.hayakreev;
      const el = document.createElement("div");
      el.className = "collab-pointer";
      el.style.setProperty("--pointer-color", profile.color);
      el.innerHTML = `
        <svg class="collab-pointer-arrow" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4.5 3.5L19.5 10.6L12.4 13.1L9.8 20.2L4.5 3.5Z" fill="${profile.color}" stroke="#ffffff" stroke-width="1.7" stroke-linejoin="round"/>
        </svg>
        <span class="collab-pointer-tag">${profile.label}<span class="collab-pointer-typing-pill"></span></span>
      `;
      return { el, color: profile.color, label: profile.label };
    }

    function getRelativePoint(stage, selector, rx = 0.5, ry = 0.5) {
      const stageRect = stage.getBoundingClientRect();
      const target =
        typeof selector === "string"
          ? stage.parentElement?.querySelector(selector)
          : selector;
      if (!target || stageRect.width === 0) {
        return {
          x: stageRect.width * rx,
          y: stageRect.height * ry,
          rect: null,
          target: null
        };
      }
      const r = target.getBoundingClientRect();
      return {
        x: r.left - stageRect.left + r.width * rx,
        y: r.top - stageRect.top + r.height * ry,
        rect: {
          left: r.left - stageRect.left,
          top: r.top - stageRect.top,
          width: r.width,
          height: r.height
        },
        target
      };
    }

    function spawnRipple(stage, x, y, color) {
      const ripple = document.createElement("div");
      ripple.className = "collab-ripple";
      ripple.style.setProperty("--pointer-color", color);
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;
      stage.appendChild(ripple);
      window.setTimeout(() => ripple.remove(), 700);
    }

    function showSelectionBox(stage, rect, color, label) {
      if (!rect) return null;
      const box = document.createElement("div");
      box.className = "collab-selection-box";
      box.style.setProperty("--pointer-color", color);
      box.style.left = `${rect.left - 6}px`;
      box.style.top = `${rect.top - 6}px`;
      box.style.width = `${rect.width + 12}px`;
      box.style.height = `${rect.height + 12}px`;
      if (label) {
        const tag = document.createElement("span");
        tag.className = "collab-selection-label";
        tag.textContent = label;
        box.appendChild(tag);
      }
      stage.appendChild(box);
      requestAnimationFrame(() => box.classList.add("is-visible"));
      return box;
    }

    function removeSelectionBox(box) {
      if (!box) return;
      box.classList.remove("is-visible");
      window.setTimeout(() => box.remove(), 320);
    }

    function animatePointerPath(stage, profileKey, steps, startDelay = 0) {
      const { el, color, label } = createPointerNode(profileKey);
      const typingPill = el.querySelector(".collab-pointer-typing-pill");
      stage.appendChild(el);

      let cancelled = false;
      const timers = [];
      const restoreTasks = [];

      function schedule(fn, ms) {
        const id = window.setTimeout(() => {
          if (!cancelled && stage.isConnected) fn();
        }, ms);
        timers.push(id);
      }

      function moveTo(fromX, fromY, toX, toY, duration, onArrive) {
        const start = performance.now();
        function frame(now) {
          if (cancelled || !stage.isConnected) return;
          const t = Math.min((now - start) / duration, 1);
          const ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
          const arcY = Math.sin(t * Math.PI) * -16;
          const cx = fromX + (toX - fromX) * ease;
          const cy = fromY + (toY - fromY) * ease + arcY;
          el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
          if (t < 1) {
            requestAnimationFrame(frame);
          } else if (onArrive) {
            onArrive();
          }
        }
        requestAnimationFrame(frame);
      }

      function performLiveTyping(target, step, box, done) {
        const { text: fullText, html: origHtml } = ensureOriginalText(target);
        if (!fullText) {
          done();
          return;
        }

        // Preserve layout height so typing never causes page jump
        const prevMinHeight = target.style.minHeight;
        target.style.minHeight = `${Math.ceil(target.getBoundingClientRect().height)}px`;

        const textSpan = document.createElement("span");
        const caret = document.createElement("span");
        caret.className = "collab-caret";
        caret.style.setProperty("--caret-color", color);

        target.textContent = "";
        target.appendChild(textSpan);
        target.appendChild(caret);

        if (typingPill) typingPill.textContent = " · typing";

        const restore = () => {
          target.innerHTML = origHtml;
          target.style.minHeight = prevMinHeight;
          if (typingPill) typingPill.textContent = "";
          removeSelectionBox(box);
        };
        restoreTasks.push(restore);

        let idx = 0;
        const speed = step.typeSpeed || 28;
        const stageRect = stage.getBoundingClientRect();

        function typeNext() {
          if (cancelled || !stage.isConnected) {
            restore();
            return;
          }
          idx++;
          textSpan.textContent = fullText.slice(0, idx);

          // Follow the live blinking caret smoothly with the colored pointer!
          const caretRect = caret.getBoundingClientRect();
          if (caretRect.width > 0 || caretRect.height > 0) {
            const px = caretRect.left - stageRect.left + 4;
            const py = caretRect.top - stageRect.top + caretRect.height * 0.65;
            el.style.transform = `translate3d(${px}px, ${py}px, 0)`;
          }

          if (idx < fullText.length) {
            schedule(typeNext, speed);
          } else {
            schedule(() => {
              restore();
              done();
            }, step.dwell || 520);
          }
        }

        schedule(typeNext, 110);
      }

      function performPlaceholderTyping(inputEl, previewText, step, box, done) {
        if (!inputEl || userTouchedForm || document.activeElement === inputEl) {
          removeSelectionBox(box);
          done();
          return;
        }
        const origPlaceholder = inputEl.getAttribute("placeholder") || "";
        if (typingPill) typingPill.textContent = " · typing";

        const restore = () => {
          if (!userTouchedForm) inputEl.setAttribute("placeholder", origPlaceholder);
          if (typingPill) typingPill.textContent = "";
          removeSelectionBox(box);
        };
        restoreTasks.push(restore);

        let idx = 0;
        function tick() {
          if (cancelled || userTouchedForm || document.activeElement === inputEl) {
            restore();
            done();
            return;
          }
          idx++;
          inputEl.setAttribute("placeholder", previewText.slice(0, idx) + "|");
          if (idx < previewText.length) {
            schedule(tick, step.typeSpeed || 34);
          } else {
            inputEl.setAttribute("placeholder", previewText);
            schedule(() => {
              restore();
              done();
            }, step.dwell || 900);
          }
        }
        schedule(tick, 120);
      }

      schedule(() => {
        const first = getRelativePoint(
          stage,
          steps[0].selector,
          steps[0].rx ?? 0.5,
          steps[0].ry ?? 0.5
        );
        const entryX = steps[0].entryX ?? Math.max(24, first.x - 160);
        const entryY = steps[0].entryY ?? Math.max(24, first.y - 70);

        el.style.transform = `translate3d(${entryX}px, ${entryY}px, 0)`;
        el.classList.add("is-active");

        let curX = entryX;
        let curY = entryY;

        function runStep(i) {
          if (cancelled || i >= steps.length) {
            schedule(() => {
              el.classList.remove("is-active");
              schedule(() => el.remove(), 420);
            }, 600);
            return;
          }
          const step = steps[i];
          const pt = getRelativePoint(
            stage,
            step.selector,
            step.rx ?? 0.5,
            step.ry ?? 0.5
          );
          moveTo(curX, curY, pt.x, pt.y, step.duration || 820, () => {
            curX = pt.x;
            curY = pt.y;
            if (step.click || step.typeText || step.typePlaceholder) {
              spawnRipple(stage, pt.x, pt.y, color);
            }

            let box = null;
            if ((step.select || step.typeText || step.typePlaceholder) && pt.rect) {
              box = showSelectionBox(stage, pt.rect, color, step.boxLabel || label);
            }

            if (step.typeText && pt.target) {
              performLiveTyping(pt.target, step, box, () => {
                // Re-sync pointer coordinates to end of text
                const afterPt = getRelativePoint(stage, pt.target, 0.92, 0.55);
                curX = afterPt.x;
                curY = afterPt.y;
                runStep(i + 1);
              });
              return;
            }

            if (step.typePlaceholder && pt.target) {
              performPlaceholderTyping(
                pt.target,
                step.typePlaceholder,
                step,
                box,
                () => runStep(i + 1)
              );
              return;
            }

            schedule(() => {
              removeSelectionBox(box);
              runStep(i + 1);
            }, step.dwell || 520);
          });
        }

        runStep(0);
      }, startDelay);

      return () => {
        cancelled = true;
        timers.forEach((id) => window.clearTimeout(id));
        restoreTasks.forEach((fn) => fn());
        el.remove();
      };
    }

    const STAGE_SCENES = {
      heroCollabStage: [
        {
          profile: "hayakreev",
          delay: 420,
          steps: [
            {
              selector: "#heroHeadlineType",
              rx: 0.14,
              ry: 0.45,
              duration: 780,
              typeText: true,
              typeSpeed: 34,
              boxLabel: "Hayakreev · editing",
              dwell: 520
            },
            {
              selector: "#heroCounter1",
              rx: 0.5,
              ry: 0.5,
              duration: 840,
              select: true,
              click: true,
              dwell: 580
            }
          ]
        },
        {
          profile: "trace",
          delay: 760,
          steps: [
            {
              selector: "#heroFloatPill2",
              rx: 0.5,
              ry: 0.5,
              duration: 820,
              click: true,
              select: true,
              dwell: 620
            },
            {
              selector: "#heroCounter2",
              rx: 0.5,
              ry: 0.5,
              duration: 820,
              click: true,
              dwell: 520
            }
          ]
        },
        {
          profile: "ux",
          delay: 1120,
          steps: [
            {
              selector: "#heroFloatPill1",
              rx: 0.5,
              ry: 0.5,
              duration: 820,
              click: true,
              select: true,
              dwell: 580
            },
            {
              selector: "#heroGreetingType",
              rx: 0.15,
              ry: 0.5,
              duration: 780,
              typeText: true,
              typeSpeed: 36,
              boxLabel: "UI / UX · typing",
              dwell: 520
            }
          ]
        }
      ],
      aboutCollabStage: [
        {
          profile: "ux",
          delay: 240,
          steps: [
            {
              selector: "#aboutCardType",
              rx: 0.18,
              ry: 0.45,
              duration: 800,
              typeText: true,
              typeSpeed: 32,
              boxLabel: "UI / UX · editing",
              dwell: 600
            },
            {
              selector: "#aboutTiltedPill",
              rx: 0.5,
              ry: 0.5,
              duration: 740,
              click: true,
              select: true,
              dwell: 560
            }
          ]
        },
        {
          profile: "graph",
          delay: 640,
          steps: [
            {
              selector: "#aboutStatHackathon",
              rx: 0.5,
              ry: 0.45,
              duration: 860,
              select: true,
              click: true,
              dwell: 640
            },
            {
              selector: ".pf-about-top-right .pf-btn",
              rx: 0.5,
              ry: 0.5,
              duration: 820,
              click: true,
              dwell: 500
            }
          ]
        }
      ],
      projectsCollabStage: [
        {
          profile: "trace",
          delay: 220,
          steps: [
            {
              selector: "#projTitle1",
              rx: 0.15,
              ry: 0.5,
              duration: 780,
              typeText: true,
              typeSpeed: 34,
              boxLabel: "TRACE · AI",
              dwell: 600
            },
            {
              selector: "[data-project-id='trace'] .pf-btn",
              rx: 0.5,
              ry: 0.5,
              duration: 760,
              click: true,
              dwell: 520
            }
          ]
        },
        {
          profile: "echohive",
          delay: 620,
          steps: [
            {
              selector: "#projTitle2",
              rx: 0.15,
              ry: 0.5,
              duration: 860,
              typeText: true,
              typeSpeed: 34,
              boxLabel: "EchoHive · live",
              dwell: 620
            }
          ]
        }
      ],
      capCollabStage: [
        {
          profile: "graph",
          delay: 240,
          steps: [
            {
              selector: "#services-heading",
              rx: 0.2,
              ry: 0.45,
              duration: 820,
              typeText: true,
              typeSpeed: 28,
              boxLabel: "Graph AI · typing",
              dwell: 580
            },
            {
              selector: "#capCardAI",
              rx: 0.5,
              ry: 0.62,
              duration: 820,
              select: true,
              click: true,
              dwell: 620
            }
          ]
        },
        {
          profile: "reviewer",
          delay: 680,
          steps: [
            {
              selector: "#capCardUI",
              rx: 0.5,
              ry: 0.65,
              duration: 840,
              select: true,
              click: true,
              dwell: 620
            },
            {
              selector: "#capTallCard",
              rx: 0.5,
              ry: 0.52,
              duration: 840,
              click: true,
              dwell: 520
            }
          ]
        }
      ],
      awardsCollabStage: [
        {
          profile: "ux",
          delay: 220,
          steps: [
            {
              selector: "#awards-heading",
              rx: 0.18,
              ry: 0.45,
              duration: 800,
              typeText: true,
              typeSpeed: 32,
              boxLabel: "Verified · 03",
              dwell: 560
            }
          ]
        },
        {
          profile: "trace",
          delay: 600,
          steps: [
            {
              selector: "#awardTitle1",
              rx: 0.45,
              ry: 0.5,
              duration: 820,
              select: true,
              click: true,
              dwell: 640
            }
          ]
        }
      ],
      credsCollabStage: [
        {
          profile: "hayakreev",
          delay: 220,
          steps: [
            {
              selector: "#creds-heading",
              rx: 0.18,
              ry: 0.45,
              duration: 820,
              typeText: true,
              typeSpeed: 32,
              boxLabel: "Verified · 06",
              dwell: 580
            }
          ]
        },
        {
          profile: "echohive",
          delay: 620,
          steps: [
            {
              selector: ".pf-filter-bar",
              rx: 0.5,
              ry: 0.5,
              duration: 780,
              click: true,
              dwell: 450
            },
            {
              selector: ".pf-cert-card",
              rx: 0.5,
              ry: 0.45,
              duration: 840,
              select: true,
              click: true,
              dwell: 680
            }
          ]
        }
      ],
      faqCollabStage: [
        {
          profile: "reviewer",
          delay: 220,
          steps: [
            {
              selector: "#faq-heading",
              rx: 0.18,
              ry: 0.45,
              duration: 820,
              typeText: true,
              typeSpeed: 28,
              boxLabel: "Reviewer · Q&A",
              dwell: 580
            },
            {
              selector: ".pf-faq-item.is-open .pf-faq-trigger",
              rx: 0.55,
              ry: 0.5,
              duration: 800,
              click: true,
              select: true,
              dwell: 620
            }
          ]
        }
      ],
      footerCollabStage: [
        {
          profile: "hayakreev",
          delay: 200,
          steps: [
            {
              selector: "#footerHeadlineType",
              rx: 0.15,
              ry: 0.45,
              duration: 820,
              typeText: true,
              typeSpeed: 32,
              boxLabel: "Hayakreev · typing",
              dwell: 640
            },
            {
              selector: ".pf-footer-direct .pf-btn",
              rx: 0.5,
              ry: 0.5,
              duration: 780,
              click: true,
              dwell: 540
            }
          ]
        },
        {
          profile: "ux",
          delay: 540,
          steps: [
            {
              selector: "#projectNote",
              rx: 0.45,
              ry: 0.45,
              duration: 840,
              typePlaceholder: "Hi Hayakreev, let's collaborate on an AI/ML project...",
              typeSpeed: 34,
              boxLabel: "UI / UX · drafting",
              dwell: 950
            },
            {
              selector: "#contactSubmitBtn",
              rx: 0.5,
              ry: 0.5,
              duration: 780,
              click: true,
              dwell: 540
            }
          ]
        },
        {
          profile: "trace",
          delay: 920,
          steps: [
            {
              selector: ".pf-footer-nav",
              rx: 0.48,
              ry: 0.5,
              duration: 860,
              click: true,
              select: true,
              dwell: 620
            }
          ]
        },
        {
          profile: "echohive",
          delay: 1220,
          steps: [
            {
              selector: ".pf-footer-socials",
              rx: 0.5,
              ry: 0.5,
              duration: 840,
              click: true,
              dwell: 560
            }
          ]
        }
      ]
    };

    const activeCleanups = new Map();
    const playedStages = new Set();

    function playStage(stageId, force = false) {
      if (!force && playedStages.has(stageId)) return;
      const stage = document.getElementById(stageId);
      const scene = STAGE_SCENES[stageId];
      if (!stage || !scene) return;

      const prevCleanups = activeCleanups.get(stageId);
      if (prevCleanups) {
        prevCleanups.forEach((fn) => fn());
      }
      stage.innerHTML = "";
      playedStages.add(stageId);

      const cleanups = scene.map((actor) =>
        animatePointerPath(stage, actor.profile, actor.steps, actor.delay)
      );
      activeCleanups.set(stageId, cleanups);
    }

    if ("IntersectionObserver" in window) {
      const stageObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const stageId = entry.target.dataset.collabStageId;
              if (stageId) playStage(stageId);
            }
          });
        },
        { threshold: 0.2 }
      );

      Object.keys(STAGE_SCENES).forEach((stageId) => {
        const stageEl = document.getElementById(stageId);
        const parentSection = stageEl?.parentElement;
        if (parentSection) {
          parentSection.dataset.collabStageId = stageId;
          stageObserver.observe(parentSection);
        }
      });
    }

    const replayBtn = document.getElementById("replayFooterAnim");
    if (replayBtn) {
      replayBtn.addEventListener("click", () => {
        playedStages.clear();
        playStage("footerCollabStage", true);
      });
    }
  }
})();

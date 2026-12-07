"use strict";

(function () {
  var prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ================================================================
     1. SUBTLE FINE-POINTER CURSOR
     ================================================================ */
  (function initCustomCursor() {
    var outer = document.getElementById("cursorOuter");
    var dot = document.getElementById("cursorDot");
    var isFinePointer =
      window.matchMedia && window.matchMedia("(pointer: fine)").matches;

    if (!outer || !dot || !isFinePointer || prefersReducedMotion) {
      if (outer) outer.style.display = "none";
      if (dot) dot.style.display = "none";
      return;
    }

    var mx = window.innerWidth / 2;
    var my = window.innerHeight / 2;
    var ox = mx;
    var oy = my;
    var visible = false;

    outer.style.opacity = "0";
    dot.style.opacity = "0";

    document.addEventListener(
      "mousemove",
      function (e) {
        mx = e.clientX;
        my = e.clientY;
        dot.style.left = mx + "px";
        dot.style.top = my + "px";
        if (!visible) {
          visible = true;
          outer.style.opacity = "";
          dot.style.opacity = "1";
        }
      },
      { passive: true }
    );

    document.addEventListener("mouseleave", function () {
      visible = false;
      outer.style.opacity = "0";
      dot.style.opacity = "0";
    });

    function tickCursor() {
      ox += (mx - ox) * 0.16;
      oy += (my - oy) * 0.16;
      outer.style.left = ox + "px";
      outer.style.top = oy + "px";
      requestAnimationFrame(tickCursor);
    }
    requestAnimationFrame(tickCursor);

    var interactiveSelector =
      "a, button, input, textarea, [role='tab'], .m-proj-card, .m-jcard";

    document.addEventListener(
      "mouseover",
      function (e) {
        if (e.target && e.target.closest(interactiveSelector)) {
          outer.classList.add("hov");
        }
      },
      { passive: true }
    );

    document.addEventListener(
      "mouseout",
      function (e) {
        if (e.target && e.target.closest(interactiveSelector)) {
          outer.classList.remove("hov");
        }
      },
      { passive: true }
    );
  })();

  /* ================================================================
     2. MAGNETTO FLOATING FROSTED-GLASS BOTTOM NAVIGATION DOCK
     ================================================================ */
  (function initBottomDock() {
    var menuBtn = document.getElementById("dockMenuBtn");
    var mobileMenu = document.getElementById("dockMobileMenu");
    var mobileLinks = mobileMenu
      ? Array.prototype.slice.call(mobileMenu.querySelectorAll(".dock-m-link"))
      : [];
    var dockLinks = Array.prototype.slice.call(
      document.querySelectorAll(".dock-link")
    );

    function setMobileOpen(open) {
      if (!menuBtn || !mobileMenu) return;
      mobileMenu.classList.toggle("open", open);
      menuBtn.setAttribute("aria-expanded", String(open));
      menuBtn.textContent = open ? "Close" : "Menu";
      mobileLinks.forEach(function (link) {
        link.setAttribute("tabindex", open ? "0" : "-1");
      });
    }

    if (menuBtn && mobileMenu) {
      menuBtn.addEventListener("click", function () {
        var isOpen = mobileMenu.classList.contains("open");
        setMobileOpen(!isOpen);
      });

      mobileLinks.forEach(function (link) {
        link.addEventListener("click", function () {
          setMobileOpen(false);
        });
      });

      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && mobileMenu.classList.contains("open")) {
          setMobileOpen(false);
          menuBtn.focus();
        }
      });

      document.addEventListener("click", function (e) {
        if (!mobileMenu.classList.contains("open")) return;
        if (
          !mobileMenu.contains(e.target) &&
          !menuBtn.contains(e.target)
        ) {
          setMobileOpen(false);
        }
      });
    }

    /* Active dock link spy */
    var sectionIds = [
      "hero",
      "projects",
      "about",
      "capabilities",
      "credentials",
      "contact",
    ];
    var sections = sectionIds
      .map(function (id) {
        return document.getElementById(id);
      })
      .filter(Boolean);

    function setActiveDock(id) {
      dockLinks.forEach(function (link) {
        var matches = link.getAttribute("href") === "#" + id;
        link.classList.toggle("active", matches);
        if (matches) {
          link.setAttribute("aria-current", "page");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }

    if ("IntersectionObserver" in window && sections.length > 0) {
      var visibleRatios = {};
      var spyObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            visibleRatios[entry.target.id] = entry.isIntersecting
              ? entry.intersectionRatio
              : 0;
          });
          var bestId = null;
          var bestRatio = 0;
          sectionIds.forEach(function (id) {
            if ((visibleRatios[id] || 0) > bestRatio) {
              bestRatio = visibleRatios[id];
              bestId = id;
            }
          });
          if (bestId) setActiveDock(bestId);
        },
        {
          threshold: [0.1, 0.25, 0.45, 0.65],
          rootMargin: "-10% 0px -25% 0px",
        }
      );

      sections.forEach(function (sec) {
        spyObserver.observe(sec);
      });
    }
  })();

  /* ================================================================
     3. INTERACTIVE CAPABILITIES SWITCHER (LEFT 156px CAPSULE)
     ================================================================ */
  var CAPABILITY_DATA = {
    ai: {
      img: "/src/assets/images/capability_ai_systems_1796663746805.jpg",
      alt: "Optical prism monolith representing AI, ML, and LLM reasoning pipelines",
      desc:
        "Hybrid local Llama 3.1 & Gemini reasoning pipelines, Ollama runtime, Python ML (NumPy, pandas, SciPy, Matplotlib), supervised learning, and Statistical Process Control.",
      stack: "Python · Llama 3.1 · Gemini API · Ollama · SciPy · R",
      accent: "#0099ff",
    },
    fullstack: {
      img: "/src/assets/images/capability_design_craft_1796663747435.jpg",
      alt: "Minimal brushed aluminum studio architecture representing full-stack web engineering",
      desc:
        "Production-grade TypeScript & Java software built with React 19, Next.js, FastAPI, and Node.js — featuring RBAC/ACL enforcement, streaming AI responses, and responsive performance.",
      stack: "Next.js · React 19 · TypeScript · Java · FastAPI · Node.js",
      accent: "#059669",
    },
    graphs: {
      img: "/src/assets/images/project_trace_engine_1796663742614.jpg",
      alt: "Luminous 3D knowledge graph representing Neo4j, Cognee, and pgvector provenance",
      desc:
        "Citation-grounded knowledge graphs and hybrid semantic search combining Neo4j provenance, Cognee memory layers, PostgreSQL pgvector embeddings, and clause-level auditability.",
      stack: "Neo4j · Cognee · PostgreSQL · pgvector · Graph RAG · SQL",
      accent: "#8b5cf6",
    },
    design: {
      img: "/src/assets/images/project_cricket_ui_1796663745566.jpg",
      alt: "Modular isometric interface cards representing Figma design systems and UI/UX craft",
      desc:
        "End-to-end interface architecture from Figma wireframes and modular design systems to fluid, accessible multi-breakpoint web experiences with deliberate motion choreography.",
      stack: "Figma · Design Systems · Prototyping · Accessibility · Motion",
      accent: "#f97316",
    },
  };

  function activateCapability(key, withPing) {
    var data = CAPABILITY_DATA[key];
    if (!data) return;

    var tabs = Array.prototype.slice.call(
      document.querySelectorAll("#capTabs .m-cap-btn")
    );
    var imgEl = document.getElementById("capImage");
    var descEl = document.getElementById("capDesc");
    var stackEl = document.getElementById("capStack");
    var copyBlock = document.getElementById("capCopyBlock");

    tabs.forEach(function (btn) {
      var active = btn.getAttribute("data-cap") === key;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    if (imgEl && imgEl.getAttribute("src") !== data.img) {
      imgEl.style.opacity = "0.25";
      window.setTimeout(function () {
        imgEl.setAttribute("src", data.img);
        imgEl.setAttribute("alt", data.alt);
        imgEl.style.opacity = "1";
      }, 110);
    }

    if (descEl) descEl.textContent = data.desc;
    if (stackEl) stackEl.textContent = data.stack;

    if (withPing && copyBlock) {
      copyBlock.style.setProperty("--ping-color", data.accent);
      copyBlock.classList.add("collab-ping");
      window.setTimeout(function () {
        copyBlock.classList.remove("collab-ping");
      }, 420);
    }
  }

  (function initCapabilitiesTabs() {
    var tabs = Array.prototype.slice.call(
      document.querySelectorAll("#capTabs .m-cap-btn")
    );
    tabs.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-cap");
        activateCapability(key, true);
      });
    });
  })();

  /* ================================================================
     4. TABULAR METRICS COUNTER (RIGHT 156px CAPSULE)
     ================================================================ */
  var metricsAnimated = false;

  function animateMetrics() {
    if (metricsAnimated) return;
    metricsAnimated = true;

    var nodes = Array.prototype.slice.call(
      document.querySelectorAll("#metricsBand .stat-num")
    );
    if (!nodes.length) return;

    function formatValue(val, decimals, pad, suffix) {
      var out = decimals > 0 ? val.toFixed(decimals) : String(Math.round(val));
      if (pad > 0 && decimals === 0) {
        while (out.length < pad) out = "0" + out;
      }
      return out + (suffix || "");
    }

    if (prefersReducedMotion) {
      nodes.forEach(function (el) {
        var target = parseFloat(el.getAttribute("data-target") || "0");
        var dec = parseInt(el.getAttribute("data-dec") || "0", 10);
        var pad = parseInt(el.getAttribute("data-pad") || "0", 10);
        var suffix = el.getAttribute("data-suffix") || "";
        el.textContent = formatValue(target, dec, pad, suffix);
      });
      return;
    }

    var duration = 1050;
    var start = performance.now();

    function step(now) {
      var progress = Math.min(1, (now - start) / duration);
      var eased = 1 - Math.pow(1 - progress, 3);
      nodes.forEach(function (el) {
        var target = parseFloat(el.getAttribute("data-target") || "0");
        var dec = parseInt(el.getAttribute("data-dec") || "0", 10);
        var pad = parseInt(el.getAttribute("data-pad") || "0", 10);
        var suffix = el.getAttribute("data-suffix") || "";
        el.textContent = formatValue(target * eased, dec, pad, suffix);
      });
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    }
    requestAnimationFrame(step);
  }

  /* ================================================================
     5. CONTACT FORM VALIDATION & MAILTO HANDOFF
     ================================================================ */
  (function initContactForm() {
    var form = document.getElementById("contactForm");
    var statusEl = document.getElementById("formStatus");
    if (!form || !statusEl) return;

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var firstName = (
        document.getElementById("firstName").value || ""
      ).trim();
      var lastName = (document.getElementById("lastName").value || "").trim();
      var email = (document.getElementById("senderEmail").value || "").trim();
      var note = (document.getElementById("projectNote").value || "").trim();

      if (!firstName) {
        statusEl.textContent = "Please enter your first name.";
        document.getElementById("firstName").focus();
        return;
      }
      if (!email || email.indexOf("@") < 1 || email.indexOf(".") < 3) {
        statusEl.textContent = "Please enter a valid email address.";
        document.getElementById("senderEmail").focus();
        return;
      }
      if (!note) {
        statusEl.textContent = "Please include a short message.";
        document.getElementById("projectNote").focus();
        return;
      }

      var fullName = lastName ? firstName + " " + lastName : firstName;
      var subject = encodeURIComponent(
        "Portfolio Inquiry from " + fullName
      );
      var body = encodeURIComponent(
        "Hi Hayakreev,\n\n" +
          note +
          "\n\nBest regards,\n" +
          fullName +
          "\n" +
          email
      );

      statusEl.textContent =
        "Draft prepared for hayakreevr.2007@gmail.com — opening mail client...";

      var mailLink = document.createElement("a");
      mailLink.href =
        "mailto:hayakreevr.2007@gmail.com?subject=" + subject + "&body=" + body;
      mailLink.style.display = "none";
      document.body.appendChild(mailLink);
      mailLink.click();
      document.body.removeChild(mailLink);
    });
  })();

  /* ================================================================
     6. CONTENT-WIDE COLLABORATIVE MULTI-POINTER ENGINE
     Figma/Conduit-style I-beam typing carets, multi-agent arrow cursors,
     live drag-selection bounding boxes (W x H + 4 corner handles),
     and hot-pink vertical wipe guide.
     ================================================================ */
  var CURSOR_SVG =
    '<svg class="collab-cursor-svg" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
    '<path d="M4.2 3.2L19.6 10.7L12.6 12.8L10.3 19.7L4.2 3.2Z" fill="currentColor" stroke="#ffffff" stroke-width="1.6" stroke-linejoin="round"/>' +
    "</svg>";

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function createStageController(stageEl) {
    var timers = [];
    var rafs = [];
    var cancelled = false;
    var activeRunId = 0;

    function clearStage() {
      cancelled = true;
      activeRunId += 1;
      timers.forEach(function (id) {
        clearTimeout(id);
      });
      rafs.forEach(function (id) {
        cancelAnimationFrame(id);
      });
      timers = [];
      rafs = [];
      if (stageEl) stageEl.innerHTML = "";
    }

    function beginRun() {
      clearStage();
      cancelled = false;
      return activeRunId;
    }

    function wait(ms, runId, fn) {
      var id = window.setTimeout(function () {
        if (cancelled || runId !== activeRunId) return;
        fn();
      }, ms);
      timers.push(id);
      return id;
    }

    function tween(duration, runId, onUpdate, onDone, easeFn) {
      var start = performance.now();
      var ease = easeFn || easeInOutCubic;

      function frame(now) {
        if (cancelled || runId !== activeRunId) return;
        var raw = duration <= 0 ? 1 : Math.min(1, (now - start) / duration);
        onUpdate(ease(raw), raw);
        if (raw < 1) {
          var rid = requestAnimationFrame(frame);
          rafs.push(rid);
        } else if (onDone) {
          onDone();
        }
      }
      var firstId = requestAnimationFrame(frame);
      rafs.push(firstId);
    }

    function getRelativeRect(el) {
      if (!stageEl || !el) return null;
      var s = stageEl.getBoundingClientRect();
      var r = el.getBoundingClientRect();
      return {
        left: r.left - s.left,
        top: r.top - s.top,
        width: r.width,
        height: r.height,
        right: r.right - s.left,
        bottom: r.bottom - s.top,
      };
    }

    function spawnCursor(label, color, fg) {
      var el = document.createElement("div");
      el.className = "collab-cursor";
      el.style.setProperty("--ptr-color", color);
      el.style.setProperty("--ptr-fg", fg || "#ffffff");
      el.style.color = color;
      el.innerHTML =
        CURSOR_SVG + '<span class="collab-cursor-tag">' + label + "</span>";
      stageEl.appendChild(el);
      return el;
    }

    function moveCursor(cursorEl, x, y, scale) {
      var sc = typeof scale === "number" ? scale : 1;
      cursorEl.style.transform =
        "translate3d(" +
        x.toFixed(1) +
        "px," +
        y.toFixed(1) +
        "px,0) scale(" +
        sc +
        ")";
    }

    /* 1) Inline labeled I-beam typing caret directly inside real text elements */
    function typeWithCaret(el, lines, opts, runId, onDone) {
      if (!el) {
        if (onDone) onDone();
        return;
      }
      var color = (opts && opts.color) || "#f97316";
      var fg = (opts && opts.fg) || "#ffffff";
      var label = (opts && opts.label) || "Copy";
      var charMs = (opts && opts.charMs) || 34;
      var holdMs = (opts && opts.holdMs) || 460;

      var fullText = Array.isArray(lines) ? lines.join("\n") : String(lines);
      el.innerHTML = "";

      var textFrag = document.createElement("span");
      var caret = document.createElement("span");
      caret.className = "collab-inline-caret";
      caret.setAttribute("aria-hidden", "true");
      caret.style.setProperty("--ptr-color", color);
      caret.style.setProperty("--ptr-fg", fg);
      caret.innerHTML =
        '<span class="collab-caret-bar"></span>' +
        '<span class="collab-caret-tag">' +
        label +
        "</span>";

      el.appendChild(textFrag);
      el.appendChild(caret);

      var idx = 0;

      function renderTyped(count) {
        var slice = fullText.slice(0, count);
        textFrag.innerHTML = "";
        var parts = slice.split("\n");
        parts.forEach(function (part, i) {
          textFrag.appendChild(document.createTextNode(part));
          if (i < parts.length - 1) {
            textFrag.appendChild(document.createElement("br"));
          }
        });
      }

      function nextChar() {
        if (cancelled || runId !== activeRunId) {
          /* Restore full text cleanly if cancelled mid-type */
          renderTyped(fullText.length);
          if (caret.parentNode) caret.parentNode.removeChild(caret);
          return;
        }
        idx += 1;
        renderTyped(idx);
        if (idx < fullText.length) {
          var ch = fullText.charAt(idx - 1);
          var jitter = ch === "\n" ? charMs * 3 : ch === " " ? charMs * 0.7 : charMs;
          wait(jitter, runId, nextChar);
        } else {
          wait(holdMs, runId, function () {
            caret.style.opacity = "0";
            wait(260, runId, function () {
              if (caret.parentNode) caret.parentNode.removeChild(caret);
              if (onDone) onDone();
            });
          });
        }
      }

      nextChar();
    }

    /* 2) Figma drag-selection bounding box with 4 corner handles + live W x H readout */
    function dragBoxElement(targetEl, opts, runId, onDone) {
      if (!stageEl || !targetEl) {
        if (onDone) onDone();
        return;
      }
      var rect = getRelativeRect(targetEl);
      if (!rect || rect.width < 10 || rect.height < 10) {
        if (onDone) onDone();
        return;
      }

      var color = (opts && opts.color) || "#10b981";
      var fg = (opts && opts.fg) || "#07140f";
      var tint = (opts && opts.tint) || "rgba(16, 185, 129, 0.14)";
      var label = (opts && opts.label) || "Button";
      var pad = typeof (opts && opts.pad) === "number" ? opts.pad : 6;
      var radius = (opts && opts.radius) || "14px";
      var revealTarget = Boolean(opts && opts.revealTarget);
      var dragMs = (opts && opts.dragMs) || 640;

      var x0 = rect.left - pad;
      var y0 = rect.top - pad;
      var fullW = rect.width + pad * 2;
      var fullH = rect.height + pad * 2;

      var box = document.createElement("div");
      box.className = "collab-sel-box";
      box.style.setProperty("--ptr-color", color);
      box.style.setProperty("--ptr-fg", fg);
      box.style.setProperty("--ptr-tint", tint);
      box.style.borderRadius = radius;
      box.style.transform =
        "translate3d(" + x0.toFixed(1) + "px," + y0.toFixed(1) + "px,0)";
      box.style.width = "8px";
      box.style.height = "8px";
      box.innerHTML =
        '<span class="collab-handle collab-handle--tl"></span>' +
        '<span class="collab-handle collab-handle--tr"></span>' +
        '<span class="collab-handle collab-handle--bl"></span>' +
        '<span class="collab-handle collab-handle--br"></span>' +
        '<span class="collab-dim-chip">0 × 0</span>';
      stageEl.appendChild(box);

      var dimChip = box.querySelector(".collab-dim-chip");
      var cursor = spawnCursor(label, color, fg);

      if (revealTarget) {
        targetEl.style.opacity = "0";
        targetEl.style.transform = "scale(0.95)";
      }

      var entryX = x0 - 34;
      var entryY = y0 - 26;
      moveCursor(cursor, entryX, entryY, 1);

      tween(
        260,
        runId,
        function (e) {
          cursor.style.opacity = String(Math.min(1, e * 1.6));
          moveCursor(
            cursor,
            entryX + (x0 - entryX) * e,
            entryY + (y0 - entryY) * e,
            1
          );
        },
        function () {
          box.style.opacity = "1";
          tween(
            dragMs,
            runId,
            function (e) {
              var w = Math.max(12, fullW * e);
              var h = Math.max(12, fullH * e);
              box.style.width = w.toFixed(1) + "px";
              box.style.height = h.toFixed(1) + "px";
              dimChip.textContent =
                Math.round(w) + " × " + Math.round(h);
              moveCursor(cursor, x0 + w, y0 + h, 1);

              if (revealTarget) {
                targetEl.style.opacity = String(Math.min(1, e * 1.15));
                targetEl.style.transform =
                  "scale(" + (0.95 + 0.05 * e).toFixed(4) + ")";
              }
            },
            function () {
              if (revealTarget) {
                targetEl.style.opacity = "1";
                targetEl.style.transform = "";
              }
              wait(360, runId, function () {
                tween(
                  300,
                  runId,
                  function (e) {
                    var fade = 1 - e;
                    box.style.opacity = String(fade);
                    cursor.style.opacity = String(fade);
                    moveCursor(
                      cursor,
                      x0 + fullW + 18 * e,
                      y0 + fullH + 10 * e,
                      1
                    );
                  },
                  function () {
                    if (box.parentNode) box.parentNode.removeChild(box);
                    if (cursor.parentNode) cursor.parentNode.removeChild(cursor);
                    if (onDone) onDone();
                  },
                  easeOutCubic
                );
              });
            },
            easeInOutCubic
          );
        },
        easeOutCubic
      );
    }

    /* 3) Collaborative arrow cursor visiting & pinging a sequence of content items */
    function clickVisitList(elements, opts, runId, onDone) {
      var list = Array.prototype.slice.call(elements || []).filter(Boolean);
      if (!stageEl || !list.length) {
        if (onDone) onDone();
        return;
      }

      var color = (opts && opts.color) || "#0099ff";
      var fg = (opts && opts.fg) || "#ffffff";
      var label = (opts && opts.label) || "Layout";
      var stepMs = (opts && opts.stepMs) || 260;
      var pauseMs = (opts && opts.pauseMs) || 120;
      var onVisit = opts && opts.onVisit;

      var cursor = spawnCursor(label, color, fg);
      var firstRect = getRelativeRect(list[0]);
      if (!firstRect) {
        if (cursor.parentNode) cursor.parentNode.removeChild(cursor);
        if (onDone) onDone();
        return;
      }

      var currX = firstRect.left + Math.min(firstRect.width * 0.45, 70) - 36;
      var currY = firstRect.top - 28;
      moveCursor(cursor, currX, currY, 1);

      var i = 0;

      function visitNext() {
        if (cancelled || runId !== activeRunId) return;
        if (i >= list.length) {
          tween(
            260,
            runId,
            function (e) {
              cursor.style.opacity = String(1 - e);
              moveCursor(cursor, currX + 20 * e, currY + 14 * e, 1);
            },
            function () {
              if (cursor.parentNode) cursor.parentNode.removeChild(cursor);
              if (onDone) onDone();
            },
            easeOutCubic
          );
          return;
        }

        var item = list[i];
        var rect = getRelativeRect(item);
        if (!rect) {
          i += 1;
          visitNext();
          return;
        }

        var targetX = rect.left + Math.min(rect.width * 0.52, rect.width - 14);
        var targetY = rect.top + rect.height * 0.52;
        var fromX = currX;
        var fromY = currY;

        tween(
          stepMs,
          runId,
          function (e) {
            cursor.style.opacity = "1";
            currX = fromX + (targetX - fromX) * e;
            currY = fromY + (targetY - fromY) * e;
            moveCursor(cursor, currX, currY, 1);
          },
          function () {
            /* Tactile tap + outline ping on real DOM content */
            moveCursor(cursor, currX, currY, 0.86);
            item.style.setProperty("--ping-color", color);
            item.classList.add("collab-ping");
            if (onVisit) onVisit(item, i);

            wait(95, runId, function () {
              moveCursor(cursor, currX, currY, 1);
            });

            wait(pauseMs + 160, runId, function () {
              item.classList.remove("collab-ping");
              i += 1;
              visitNext();
            });
          },
          easeInOutCubic
        );
      }

      visitNext();
    }

    /* 4) Hot-pink vertical Motion wipe guide unveiling the oversized wordmark */
    function wipeRevealWordmark(wordmarkEl, opts, runId, onDone) {
      if (!stageEl || !wordmarkEl) {
        if (onDone) onDone();
        return;
      }

      var rect = getRelativeRect(wordmarkEl);
      if (!rect || rect.width < 20) {
        if (onDone) onDone();
        return;
      }

      var label = (opts && opts.label) || "Motion";
      var duration = (opts && opts.duration) || 980;

      var guide = document.createElement("div");
      guide.className = "collab-wipe-guide";
      guide.style.height = rect.height + 28 + "px";
      guide.innerHTML =
        '<span class="collab-wipe-tag">' + label + "</span>";
      stageEl.appendChild(guide);

      wordmarkEl.style.clipPath = "inset(0 100% 0 0)";
      guide.style.opacity = "1";

      tween(
        duration,
        runId,
        function (e) {
          var x = rect.left + rect.width * e;
          var y = rect.top - 12;
          guide.style.transform =
            "translate3d(" + x.toFixed(1) + "px," + y.toFixed(1) + "px,0)";
          var rightClip = ((1 - e) * 100).toFixed(2);
          wordmarkEl.style.clipPath = "inset(0 " + rightClip + "% 0 0)";
        },
        function () {
          wordmarkEl.style.clipPath = "inset(0 0% 0 0)";
          wait(280, runId, function () {
            tween(
              280,
              runId,
              function (e) {
                guide.style.opacity = String(1 - e);
              },
              function () {
                if (guide.parentNode) guide.parentNode.removeChild(guide);
                if (onDone) onDone();
              },
              easeOutCubic
            );
          });
        },
        easeInOutCubic
      );
    }

    return {
      beginRun: beginRun,
      clearStage: clearStage,
      wait: wait,
      typeWithCaret: typeWithCaret,
      dragBoxElement: dragBoxElement,
      clickVisitList: clickVisitList,
      wipeRevealWordmark: wipeRevealWordmark,
    };
  }

  /* ================================================================
     7. PER-SECTION CONTENT-WIDE POINTER CHOREOGRAPHIES
     ================================================================ */
  function observeOnce(el, callback, threshold) {
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      callback();
      return;
    }
    var fired = false;
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting && !fired) {
            fired = true;
            io.unobserve(el);
            callback();
          }
        });
      },
      { threshold: typeof threshold === "number" ? threshold : 0.22 }
    );
    io.observe(el);
  }

  /* 01. HERO CAPSULE */
  var heroCtrl = createStageController(
    document.getElementById("heroCollabStage")
  );
  function playHeroShowcase() {
    if (prefersReducedMotion) return;
    var runId = heroCtrl.beginRun();

    var headline = document.getElementById("heroHeadline");
    var bio = document.getElementById("heroBio");
    var rightBox = document.getElementById("heroRightBox");
    var primaryCta = document.getElementById("heroPrimaryCta");
    var glassLinks = document.querySelectorAll("#heroActions .m-btn--glass");

    /* Orange Copy caret types HAYAKREEV RAJA */
    heroCtrl.typeWithCaret(
      headline,
      ["HAYAKREEV", "RAJA"],
      { label: "Copy", color: "#f97316", fg: "#ffffff", charMs: 44, holdMs: 420 },
      runId
    );

    /* Blue Bio caret types the intro statement inside the frosted right card */
    heroCtrl.wait(320, runId, function () {
      heroCtrl.typeWithCaret(
        bio,
        "At the intersection of machine learning and clean product craft, I build traceable compliance engines, organizational memory graphs, and deployed AI systems that reason with proof.",
        { label: "Bio", color: "#0099ff", fg: "#ffffff", charMs: 12, holdMs: 360 },
        runId
      );
    });

    /* Violet Card drag box frames the glass bio card */
    heroCtrl.wait(260, runId, function () {
      heroCtrl.dragBoxElement(
        rightBox,
        {
          label: "Profile Card",
          color: "#8b5cf6",
          fg: "#ffffff",
          tint: "rgba(139, 92, 246, 0.12)",
          radius: "34px",
          pad: 5,
          dragMs: 620,
          revealTarget: false,
        },
        runId
      );
    });

    /* Emerald Button drag box frames Explore More CTA, then Gold Links taps EchoHive & TRACE */
    heroCtrl.wait(1150, runId, function () {
      heroCtrl.dragBoxElement(
        primaryCta,
        {
          label: "Button",
          color: "#10b981",
          fg: "#07140f",
          tint: "rgba(16, 185, 129, 0.14)",
          radius: "999px",
          pad: 5,
          dragMs: 540,
          revealTarget: false,
        },
        runId,
        function () {
          heroCtrl.clickVisitList(
            glassLinks,
            {
              label: "Live Apps",
              color: "#eab308",
              fg: "#111111",
              stepMs: 260,
              pauseMs: 140,
            },
            runId
          );
        }
      );
    });
  }

  /* 02. PROJECTS 2x2 FULL-BLEED CARDS */
  var projectsCtrl = createStageController(
    document.getElementById("projectsCollabStage")
  );
  function playProjectsShowcase() {
    if (prefersReducedMotion) return;
    var runId = projectsCtrl.beginRun();

    var firstGlass = document.querySelector("#projects .m-proj-glass");
    var titles = document.querySelectorAll("#projects .m-proj-title");
    var liveLinks = document.querySelectorAll("#projects .m-proj-btn");

    /* Blue Case Study drag-selects the first frosted content block */
    projectsCtrl.dragBoxElement(
      firstGlass,
      {
        label: "Case Study",
        color: "#0099ff",
        fg: "#ffffff",
        tint: "rgba(0, 153, 255, 0.12)",
        radius: "36px",
        pad: 6,
        dragMs: 620,
        revealTarget: false,
      },
      runId
    );

    /* Violet Work cursor taps across all 4 project titles */
    projectsCtrl.wait(280, runId, function () {
      projectsCtrl.clickVisitList(
        titles,
        {
          label: "Projects",
          color: "#8b5cf6",
          fg: "#ffffff",
          stepMs: 280,
          pauseMs: 120,
        },
        runId
      );
    });

    /* Gold Deploy cursor checks the Live App / GitHub buttons */
    projectsCtrl.wait(650, runId, function () {
      projectsCtrl.clickVisitList(
        liveLinks,
        {
          label: "Links",
          color: "#eab308",
          fg: "#111111",
          stepMs: 240,
          pauseMs: 90,
        },
        runId
      );
    });
  }

  /* 03. ABOUT 156px CAPSULE + 46px FROSTED GLASS PANEL */
  var aboutCtrl = createStageController(
    document.getElementById("aboutCollabStage")
  );
  function playAboutShowcase() {
    if (prefersReducedMotion) return;
    var runId = aboutCtrl.beginRun();

    var aboutHd = document.getElementById("about-hd");
    var glassCard = document.getElementById("aboutGlassCard");
    var specRows = document.querySelectorAll("#aboutSpecs .m-spec-row");

    aboutCtrl.typeWithCaret(
      aboutHd,
      "CRAFTING AI THAT REASONS WITH PROOF.",
      {
        label: "Editorial",
        color: "#f97316",
        fg: "#ffffff",
        charMs: 26,
        holdMs: 360,
      },
      runId
    );

    aboutCtrl.wait(240, runId, function () {
      aboutCtrl.dragBoxElement(
        glassCard,
        {
          label: "Glass Panel",
          color: "#10b981",
          fg: "#07140f",
          tint: "rgba(16, 185, 129, 0.08)",
          radius: "46px",
          pad: 6,
          dragMs: 680,
          revealTarget: false,
        },
        runId
      );
    });

    aboutCtrl.wait(420, runId, function () {
      aboutCtrl.clickVisitList(
        specRows,
        {
          label: "Identity",
          color: "#8b5cf6",
          fg: "#ffffff",
          stepMs: 220,
          pauseMs: 90,
        },
        runId
      );
    });
  }

  /* 04. INSTITUTIONS CAPSULE */
  var instCtrl = createStageController(
    document.getElementById("instCollabStage")
  );
  function playInstitutionsShowcase() {
    if (prefersReducedMotion) return;
    var runId = instCtrl.beginRun();
    var tiles = document.querySelectorAll("#instLogos .m-logo-tile");

    instCtrl.clickVisitList(
      tiles,
      {
        label: "Verified",
        color: "#0099ff",
        fg: "#ffffff",
        stepMs: 220,
        pauseMs: 85,
      },
      runId
    );
  }

  /* 05. TWIN CAPSULES: CAPABILITIES + METRICS */
  var capCtrl = createStageController(
    document.getElementById("capCollabStage")
  );
  function playCapabilitiesShowcase() {
    animateMetrics();
    if (prefersReducedMotion) return;
    var runId = capCtrl.beginRun();

    var tabBtns = document.querySelectorAll("#capTabs .m-cap-btn");
    var metricItems = document.querySelectorAll("#metricsBand .m-metric-item");

    capCtrl.clickVisitList(
      tabBtns,
      {
        label: "Architect",
        color: "#eab308",
        fg: "#111111",
        stepMs: 260,
        pauseMs: 110,
      },
      runId
    );

    capCtrl.wait(220, runId, function () {
      capCtrl.clickVisitList(
        metricItems,
        {
          label: "Metrics",
          color: "#10b981",
          fg: "#07140f",
          stepMs: 270,
          pauseMs: 110,
        },
        runId
      );
    });
  }

  /* 06. CREDENTIALS & HONOURS CAPSULE */
  var credsCtrl = createStageController(
    document.getElementById("credsCollabStage")
  );
  function playCredentialsShowcase() {
    if (prefersReducedMotion) return;
    var runId = credsCtrl.beginRun();

    var credsHd = document.getElementById("creds-hd");
    var certCards = document.querySelectorAll("#certsGrid .m-jcard");
    var honourRows = document.querySelectorAll("#honoursList .m-honour-row");

    credsCtrl.typeWithCaret(
      credsHd,
      "CREDENTIALS",
      {
        label: "Copy",
        color: "#f97316",
        fg: "#ffffff",
        charMs: 42,
        holdMs: 360,
      },
      runId
    );

    credsCtrl.wait(240, runId, function () {
      credsCtrl.clickVisitList(
        certCards,
        {
          label: "Verify",
          color: "#0099ff",
          fg: "#ffffff",
          stepMs: 220,
          pauseMs: 85,
        },
        runId
      );
    });

    credsCtrl.wait(620, runId, function () {
      credsCtrl.clickVisitList(
        honourRows,
        {
          label: "Honours",
          color: "#ec4899",
          fg: "#ffffff",
          stepMs: 260,
          pauseMs: 110,
        },
        runId
      );
    });
  }

  /* 07. CONTACT CAPSULE + FROSTED FORM */
  var contactCtrl = createStageController(
    document.getElementById("contactCollabStage")
  );
  function playContactShowcase() {
    if (prefersReducedMotion) return;
    var runId = contactCtrl.beginRun();

    var contactHd = document.getElementById("contact-hd");
    var channels = document.querySelectorAll("#contactChannels a");
    var submitBtn = document.getElementById("contactSubmitBtn");

    contactCtrl.typeWithCaret(
      contactHd,
      "Have an AI project, internship, or research collaboration in mind? Let's bring your vision to life.",
      {
        label: "Copy",
        color: "#f97316",
        fg: "#ffffff",
        charMs: 16,
        holdMs: 320,
      },
      runId
    );

    contactCtrl.wait(280, runId, function () {
      contactCtrl.clickVisitList(
        channels,
        {
          label: "Connect",
          color: "#0099ff",
          fg: "#ffffff",
          stepMs: 260,
          pauseMs: 110,
        },
        runId
      );
    });

    contactCtrl.wait(560, runId, function () {
      contactCtrl.dragBoxElement(
        submitBtn,
        {
          label: "Form",
          color: "#10b981",
          fg: "#07140f",
          tint: "rgba(16, 185, 129, 0.16)",
          radius: "12px",
          pad: 5,
          dragMs: 560,
          revealTarget: false,
        },
        runId
      );
    });
  }

  /* 08. FOOTER MULTI-AGENT SHOWCASE (Conduit Video Signature Sequence) */
  var footerCtrl = createStageController(
    document.getElementById("footerCollabStage")
  );
  function playFooterShowcase() {
    if (prefersReducedMotion) return;
    var runId = footerCtrl.beginRun();

    var headline = document.getElementById("footerHeadline");
    var sub = document.getElementById("footerSub");
    var cta = document.getElementById("footerCta");
    var wordmark = document.getElementById("footerWordmark");

    var colSitemap = document.querySelectorAll(
      '[data-collab-col="sitemap"] li'
    );
    var colProjects = document.querySelectorAll(
      '[data-collab-col="projects"] li'
    );
    var colSocial = document.querySelectorAll('[data-collab-col="social"] li');

    /* Orange Copy types headline then subtitle */
    footerCtrl.typeWithCaret(
      headline,
      ["Let's build", "intelligent systems."],
      {
        label: "Copy",
        color: "#f97316",
        fg: "#ffffff",
        charMs: 32,
        holdMs: 220,
      },
      runId,
      function () {
        footerCtrl.typeWithCaret(
          sub,
          "M.Sc AI & ML student at CIT Coimbatore building explainable AI engines, knowledge graphs, and responsive web applications.",
          {
            label: "Copy",
            color: "#f97316",
            fg: "#ffffff",
            charMs: 12,
            holdMs: 360,
          },
          runId
        );
      }
    );

    /* Three simultaneous column agents: Layout (blue), UI (violet), Agent #1 (gold) */
    footerCtrl.wait(220, runId, function () {
      footerCtrl.clickVisitList(
        colSitemap,
        {
          label: "Layout",
          color: "#0099ff",
          fg: "#ffffff",
          stepMs: 210,
          pauseMs: 80,
        },
        runId
      );
    });

    footerCtrl.wait(340, runId, function () {
      footerCtrl.clickVisitList(
        colProjects,
        {
          label: "UI",
          color: "#8b5cf6",
          fg: "#ffffff",
          stepMs: 230,
          pauseMs: 90,
        },
        runId
      );
    });

    footerCtrl.wait(480, runId, function () {
      footerCtrl.clickVisitList(
        colSocial,
        {
          label: "Agent #1",
          color: "#eab308",
          fg: "#111111",
          stepMs: 230,
          pauseMs: 90,
        },
        runId
      );
    });

    /* Emerald Button drags selection box over the footer CTA */
    footerCtrl.wait(980, runId, function () {
      footerCtrl.dragBoxElement(
        cta,
        {
          label: "Button",
          color: "#10b981",
          fg: "#07140f",
          tint: "rgba(16, 185, 129, 0.16)",
          radius: "999px",
          pad: 6,
          dragMs: 560,
          revealTarget: true,
        },
        runId
      );
    });

    /* Hot-Pink Motion vertical wipe reveals HAYAKREEV wordmark */
    footerCtrl.wait(1260, runId, function () {
      footerCtrl.wipeRevealWordmark(
        wordmark,
        { label: "Motion", duration: 960 },
        runId
      );
    });
  }

  /* Wire triggers across all capsules */
  window.addEventListener("DOMContentLoaded", function () {
    window.setTimeout(playHeroShowcase, 260);

    observeOnce(
      document.getElementById("projects"),
      playProjectsShowcase,
      0.16
    );
    observeOnce(document.getElementById("about"), playAboutShowcase, 0.24);
    observeOnce(
      document.getElementById("institutions"),
      playInstitutionsShowcase,
      0.28
    );
    observeOnce(
      document.getElementById("capabilities"),
      playCapabilitiesShowcase,
      0.22
    );
    observeOnce(
      document.getElementById("credentials"),
      playCredentialsShowcase,
      0.18
    );
    observeOnce(document.getElementById("contact"), playContactShowcase, 0.22);
    observeOnce(
      document.getElementById("collabFooter"),
      playFooterShowcase,
      0.22
    );

    var replayBtn = document.getElementById("replayFooterAnim");
    if (replayBtn) {
      replayBtn.addEventListener("click", function () {
        playFooterShowcase();
      });
    }
  });
})();

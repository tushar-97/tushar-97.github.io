(() => {
  const SPREAD_COUNT = 30;
  const spreadQuery = window.matchMedia(
    "(min-width: 768px) and (orientation: landscape), (min-width: 960px)"
  );

  const albumEl = document.getElementById("album");
  const counterEl = document.getElementById("counter");
  const progressFillEl = document.getElementById("progressFill");
  const modeToggleEl = document.getElementById("modeToggle");

  const deckEl = document.getElementById("deck");
  const deckStageEl = document.getElementById("deckStage");
  const deckPrevEl = document.getElementById("deckPrev");
  const deckNextEl = document.getElementById("deckNext");
  const deckScrubberEl = document.getElementById("deckScrubber");

  const lbEl = document.getElementById("lightbox");
  const lbStageEl = document.getElementById("lbStage");
  const lbCounterEl = document.getElementById("lbCounter");
  const lbPrevEl = document.getElementById("lbPrev");
  const lbNextEl = document.getElementById("lbNext");
  const lbCloseEl = document.getElementById("lbClose");
  const lbZoomEl = document.getElementById("lbZoom");

  const pad = (n) => String(n).padStart(2, "0");

  // Desktop/landscape slides: Cover + 30 double-page spreads (31 total)
  const spreadSlides = [
    { type: "single", src: "images/cover.webp", w: 1200, h: 1800, alt: "Akanksha and Tushar — Album Cover" },
    ...Array.from({ length: SPREAD_COUNT }, (_, idx) => {
      const n = idx + 1;
      return {
        type: "spread",
        left: `images/spread-${pad(n)}-l.webp`,
        right: `images/spread-${pad(n)}-r.webp`,
        altLeft: `Wedding album spread ${n}, left page`,
        altRight: `Wedding album spread ${n}, right page`,
      };
    }),
  ];

  // Portrait phone slides: Cover + 60 individual 3:2 pages (61 total)
  const singleSlides = [
    spreadSlides[0],
    ...Array.from({ length: SPREAD_COUNT }, (_, idx) => {
      const n = idx + 1;
      return [
        { type: "single", src: `images/spread-${pad(n)}-l.webp`, w: 1800, h: 1200, alt: `Wedding album page ${n * 2 - 1}` },
        { type: "single", src: `images/spread-${pad(n)}-r.webp`, w: 1800, h: 1200, alt: `Wedding album page ${n * 2}` },
      ];
    }).flat(),
  ];

  const state = {
    mode: "scroll", // "scroll" | "book"
    useSpreads: spreadQuery.matches,
    deckIndex: 0,
    lbOpen: false,
    lbIndex: 0,
    zoomed: false,
    panX: 0,
    panY: 0,
  };

  const getSlides = () => (state.useSpreads ? spreadSlides : singleSlides);

  function markLoaded(img) {
    if (img.complete && img.naturalWidth > 0) {
      img.classList.add("loaded");
    } else {
      img.addEventListener("load", () => img.classList.add("loaded"), { once: true });
    }
  }

  function buildAlbum() {
    const frag = document.createDocumentFragment();

    // Cover
    const coverBtn = document.createElement("button");
    coverBtn.type = "button";
    coverBtn.className = "cover-frame reveal is-visible";
    coverBtn.dataset.spreadIdx = "0";
    coverBtn.dataset.singleIdx = "0";
    coverBtn.setAttribute("aria-label", "Open cover photo");

    const coverImg = document.createElement("img");
    coverImg.src = "images/cover.webp";
    coverImg.width = 1200;
    coverImg.height = 1800;
    coverImg.alt = "Akanksha and Tushar — Album Cover";
    coverImg.fetchPriority = "high";
    coverImg.decoding = "async";
    markLoaded(coverImg);

    coverBtn.appendChild(coverImg);
    coverBtn.addEventListener("click", () => openLightboxForElement(coverBtn));
    frag.appendChild(coverBtn);

    // 30 spreads
    for (let i = 1; i <= SPREAD_COUNT; i++) {
      const spread = document.createElement("div");
      spread.className = "spread reveal";
      spread.dataset.spreadIdx = String(i);

      const leftIdx = i * 2 - 1;
      const rightIdx = i * 2;

      const makePage = (side, singleIdx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "page-btn";
        btn.dataset.spreadIdx = String(i);
        btn.dataset.singleIdx = String(singleIdx);
        btn.setAttribute("aria-label", `Open album page ${singleIdx}`);

        const img = document.createElement("img");
        img.src = `images/spread-${pad(i)}-${side}.webp`;
        img.width = 1800;
        img.height = 1200;
        img.alt = `Wedding album spread ${i}, ${side === "l" ? "left" : "right"} page`;
        img.loading = i <= 2 ? "eager" : "lazy";
        img.decoding = "async";
        markLoaded(img);

        btn.appendChild(img);
        btn.addEventListener("click", () => openLightboxForElement(btn));
        return btn;
      };

      spread.appendChild(makePage("l", leftIdx));
      spread.appendChild(makePage("r", rightIdx));
      frag.appendChild(spread);
    }

    albumEl.appendChild(frag);
  }

  function openLightboxForElement(el) {
    const idx = state.useSpreads
      ? Number(el.dataset.spreadIdx || 0)
      : Number(el.dataset.singleIdx || 0);
    openLightbox(idx);
  }

  function renderSlide(container, slide) {
    container.innerHTML = "";
    const frame = document.createElement("div");
    frame.className = `slide-frame ${slide.type === "spread" ? "is-spread" : "is-single"}`;

    if (slide.type === "spread") {
      const l = document.createElement("img");
      l.src = slide.left;
      l.width = 1800;
      l.height = 1200;
      l.alt = slide.altLeft;
      l.decoding = "async";

      const r = document.createElement("img");
      r.src = slide.right;
      r.width = 1800;
      r.height = 1200;
      r.alt = slide.altRight;
      r.decoding = "async";

      frame.append(l, r);
    } else {
      const img = document.createElement("img");
      img.src = slide.src;
      img.width = slide.w;
      img.height = slide.h;
      img.alt = slide.alt;
      img.decoding = "async";
      frame.appendChild(img);
    }

    container.appendChild(frame);
    return frame;
  }

  function preloadNeighbors(slides, idx) {
    [idx - 1, idx + 1, idx + 2].forEach((n) => {
      if (n < 0 || n >= slides.length) return;
      const s = slides[n];
      if (s.type === "spread") {
        new Image().src = s.left;
        new Image().src = s.right;
      } else {
        new Image().src = s.src;
      }
    });
  }

  function updateCounter(currentOneBased, total) {
    counterEl.textContent = `${currentOneBased} / ${total}`;
    const pct = total > 1 ? ((currentOneBased - 1) / (total - 1)) * 100 : 100;
    progressFillEl.style.width = `${pct}%`;
  }

  /* ---- Scroll mode tracking ---- */
  function updateScrollProgress() {
    if (state.mode !== "scroll") return;
    const targets = state.useSpreads
      ? albumEl.querySelectorAll(".cover-frame, .spread")
      : albumEl.querySelectorAll(".cover-frame, .page-btn");
    if (!targets.length) return;

    const mid = window.innerHeight * 0.45;
    let activeIdx = 0;
    for (let i = 0; i < targets.length; i++) {
      const rect = targets[i].getBoundingClientRect();
      if (rect.top <= mid) activeIdx = i;
      else break;
    }

    state.deckIndex = activeIdx;
    updateCounter(activeIdx + 1, targets.length);
  }

  let scrollRaf = 0;
  window.addEventListener(
    "scroll",
    () => {
      if (scrollRaf) return;
      scrollRaf = requestAnimationFrame(() => {
        scrollRaf = 0;
        updateScrollProgress();
      });
    },
    { passive: true }
  );

  /* ---- Book / Flip mode ---- */
  function renderDeck() {
    const slides = getSlides();
    state.deckIndex = Math.max(0, Math.min(state.deckIndex, slides.length - 1));
    renderSlide(deckStageEl, slides[state.deckIndex]);
    deckPrevEl.disabled = state.deckIndex === 0;
    deckNextEl.disabled = state.deckIndex === slides.length - 1;
    deckScrubberEl.max = String(slides.length - 1);
    deckScrubberEl.value = String(state.deckIndex);
    updateCounter(state.deckIndex + 1, slides.length);
    preloadNeighbors(slides, state.deckIndex);
  }

  function setMode(nextMode) {
    state.mode = nextMode;
    document.body.dataset.mode = nextMode;
    const isBook = nextMode === "book";
    deckEl.hidden = !isBook;
    document.body.classList.toggle("no-scroll", isBook || state.lbOpen);
    modeToggleEl.setAttribute("aria-label", isBook ? "Switch to scroll view" : "Switch to book view");
    modeToggleEl.setAttribute("title", isBook ? "Switch to scroll view" : "Switch to book view");

    if (isBook) {
      renderDeck();
    } else {
      // Scroll to current item smoothly
      const targets = state.useSpreads
        ? albumEl.querySelectorAll(".cover-frame, .spread")
        : albumEl.querySelectorAll(".cover-frame, .page-btn");
      const target = targets[state.deckIndex];
      if (target) {
        target.scrollIntoView({ behavior: "instant", block: "center" });
      }
      updateScrollProgress();
    }
  }

  modeToggleEl.addEventListener("click", () => {
    setMode(state.mode === "scroll" ? "book" : "scroll");
  });

  deckPrevEl.addEventListener("click", () => {
    if (state.deckIndex > 0) {
      state.deckIndex--;
      renderDeck();
    }
  });

  deckNextEl.addEventListener("click", () => {
    const slides = getSlides();
    if (state.deckIndex < slides.length - 1) {
      state.deckIndex++;
      renderDeck();
    }
  });

  deckScrubberEl.addEventListener("input", () => {
    state.deckIndex = Number(deckScrubberEl.value);
    renderDeck();
  });

  let deckDidSwipe = false;

  deckStageEl.addEventListener("click", () => {
    if (deckDidSwipe) {
      deckDidSwipe = false;
      return;
    }
    openLightbox(state.deckIndex);
  });

  /* ---- Lightbox ---- */
  function resetZoom() {
    state.zoomed = false;
    state.panX = 0;
    state.panY = 0;
    lbEl.classList.remove("is-zoomed");
    const frame = lbStageEl.querySelector(".slide-frame");
    if (frame) frame.style.transform = "";
  }

  function applyZoomTransform() {
    const frame = lbStageEl.querySelector(".slide-frame");
    if (!frame) return;
    if (!state.zoomed) {
      frame.style.transform = "";
      return;
    }
    const scale = state.useSpreads ? 2.1 : 2.2;
    frame.style.transform = `translate3d(${state.panX}px, ${state.panY}px, 0) scale(${scale})`;
  }

  function toggleZoom() {
    state.zoomed = !state.zoomed;
    state.panX = 0;
    state.panY = 0;
    lbEl.classList.toggle("is-zoomed", state.zoomed);
    applyZoomTransform();
  }

  function renderLightbox() {
    const slides = getSlides();
    state.lbIndex = Math.max(0, Math.min(state.lbIndex, slides.length - 1));
    resetZoom();
    renderSlide(lbStageEl, slides[state.lbIndex]);
    lbCounterEl.textContent = `${state.lbIndex + 1} / ${slides.length}`;
    lbPrevEl.disabled = state.lbIndex === 0;
    lbNextEl.disabled = state.lbIndex === slides.length - 1;
    preloadNeighbors(slides, state.lbIndex);
  }

  function openLightbox(idx) {
    state.lbOpen = true;
    state.lbIndex = idx;
    lbEl.hidden = false;
    document.body.classList.add("no-scroll");
    renderLightbox();
  }

  function closeLightbox() {
    state.lbOpen = false;
    resetZoom();
    lbEl.hidden = true;
    document.body.classList.toggle("no-scroll", state.mode === "book");
  }

  lbCloseEl.addEventListener("click", closeLightbox);
  lbZoomEl.addEventListener("click", toggleZoom);
  lbPrevEl.addEventListener("click", () => {
    if (state.lbIndex > 0) {
      state.lbIndex--;
      renderLightbox();
    }
  });
  lbNextEl.addEventListener("click", () => {
    const slides = getSlides();
    if (state.lbIndex < slides.length - 1) {
      state.lbIndex++;
      renderLightbox();
    }
  });

  // Close lightbox on backdrop click
  lbStageEl.addEventListener("click", (e) => {
    if (e.target === lbStageEl) {
      closeLightbox();
    }
  });

  /* ---- Touch swipe & zoomed drag ---- */
  function attachSwipe(el, onPrev, onNext, options = {}) {
    let startX = 0;
    let startY = 0;
    let lastX = 0;
    let lastY = 0;
    let dragging = false;
    let moved = false;
    let lastTap = 0;

    el.addEventListener("pointerdown", (e) => {
      if (e.button && e.button !== 0) return;
      dragging = true;
      moved = false;
      startX = lastX = e.clientX;
      startY = lastY = e.clientY;
    });

    el.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      if (Math.hypot(e.clientX - startX, e.clientY - startY) > 6) {
        moved = true;
      }
      if (options.isZoomed && options.isZoomed()) {
        state.panX += dx;
        state.panY += dy;
        applyZoomTransform();
      }
    });

    const end = (e) => {
      if (!dragging) return;
      dragging = false;
      const totalDx = e.clientX - startX;
      const totalDy = e.clientY - startY;

      if (options.isZoomed && options.isZoomed()) {
        if (!moved && options.onTap) {
          options.onTap();
        }
        return;
      }

      if (Math.abs(totalDx) > 48 && Math.abs(totalDx) > Math.abs(totalDy) * 1.2) {
        if (totalDx < 0) onNext();
        else onPrev();
        return;
      }

      if (!moved && options.onDoubleTap) {
        const now = Date.now();
        if (now - lastTap < 280) {
          lastTap = 0;
          options.onDoubleTap();
        } else {
          lastTap = now;
        }
      }
    };

    el.addEventListener("pointerup", end);
    el.addEventListener("pointercancel", () => {
      dragging = false;
    });
  }

  attachSwipe(
    deckStageEl,
    () => {
      deckDidSwipe = true;
      if (state.deckIndex > 0) {
        state.deckIndex--;
        renderDeck();
      }
    },
    () => {
      deckDidSwipe = true;
      if (state.deckIndex < getSlides().length - 1) {
        state.deckIndex++;
        renderDeck();
      }
    }
  );

  attachSwipe(
    lbStageEl,
    () => {
      if (state.lbIndex > 0) {
        state.lbIndex--;
        renderLightbox();
      }
    },
    () => {
      if (state.lbIndex < getSlides().length - 1) {
        state.lbIndex++;
        renderLightbox();
      }
    },
    {
      isZoomed: () => state.zoomed,
      onDoubleTap: toggleZoom,
    }
  );

  /* ---- Keyboard navigation ---- */
  window.addEventListener("keydown", (e) => {
    if (state.lbOpen) {
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft" && state.lbIndex > 0) {
        state.lbIndex--;
        renderLightbox();
      } else if (e.key === "ArrowRight" && state.lbIndex < getSlides().length - 1) {
        state.lbIndex++;
        renderLightbox();
      } else if (e.key === "z" || e.key === " ") {
        e.preventDefault();
        toggleZoom();
      }
      return;
    }

    if (state.mode === "book") {
      if (e.key === "ArrowLeft" && state.deckIndex > 0) {
        state.deckIndex--;
        renderDeck();
      } else if ((e.key === "ArrowRight" || e.key === " ") && state.deckIndex < getSlides().length - 1) {
        e.preventDefault();
        state.deckIndex++;
        renderDeck();
      } else if (e.key === "Escape") {
        setMode("scroll");
      }
    }
  });

  /* ---- Orientation / resize adaptation ---- */
  function mapIndexAcrossModes(idx, fromSpreads, toSpreads) {
    if (fromSpreads === toSpreads) return idx;
    if (idx === 0) return 0;
    return toSpreads ? Math.ceil(idx / 2) : idx * 2 - 1;
  }

  spreadQuery.addEventListener("change", (e) => {
    const prev = state.useSpreads;
    state.useSpreads = e.matches;
    state.deckIndex = mapIndexAcrossModes(state.deckIndex, prev, state.useSpreads);
    state.lbIndex = mapIndexAcrossModes(state.lbIndex, prev, state.useSpreads);
    if (state.lbOpen) renderLightbox();
    if (state.mode === "book") renderDeck();
    else updateScrollProgress();
  });

  /* ---- Init ---- */
  buildAlbum();

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "120px 0px", threshold: 0.01 }
    );
    albumEl.querySelectorAll(".reveal:not(.is-visible)").forEach((el) => io.observe(el));
  } else {
    albumEl.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
  }

  updateScrollProgress();
})();

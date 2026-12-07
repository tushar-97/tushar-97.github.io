(() => {
  const SPREAD_COUNT = 30;
  const spreadQuery = window.matchMedia(
    "(min-width: 768px) and (orientation: landscape), (min-width: 960px)"
  );

  const stageEl = document.getElementById("stage");
  const counterEl = document.getElementById("counter");
  const progressFillEl = document.getElementById("progressFill");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const zoomBtn = document.getElementById("zoomBtn");
  const scrubberEl = document.getElementById("scrubber");

  const pad = (n) => String(n).padStart(2, "0");

  // Laptop / landscape: Cover + 30 double-page spreads (31 total)
  const spreadSlides = [
    {
      type: "single",
      cover: true,
      src: "images/cover.webp",
      w: 1200,
      h: 1800,
      alt: "Akanksha and Tushar — Album Cover",
    },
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

  // Portrait phone: Cover + 60 individual 3:2 pages (61 total)
  const singleSlides = [
    spreadSlides[0],
    ...Array.from({ length: SPREAD_COUNT }, (_, idx) => {
      const n = idx + 1;
      return [
        {
          type: "single",
          src: `images/spread-${pad(n)}-l.webp`,
          w: 1800,
          h: 1200,
          alt: `Wedding album page ${n * 2 - 1}`,
        },
        {
          type: "single",
          src: `images/spread-${pad(n)}-r.webp`,
          w: 1800,
          h: 1200,
          alt: `Wedding album page ${n * 2}`,
        },
      ];
    }).flat(),
  ];

  const preloaded = new Set();

  const state = {
    useSpreads: spreadQuery.matches,
    index: 0,
    zoomed: false,
    panX: 0,
    panY: 0,
  };

  const getSlides = () => (state.useSpreads ? spreadSlides : singleSlides);

  function preload(src) {
    if (preloaded.has(src)) return;
    preloaded.add(src);
    const img = new Image();
    img.decoding = "async";
    img.src = src;
  }

  function preloadAround(idx) {
    const slides = getSlides();
    [-2, -1, 1, 2, 3].forEach((offset) => {
      const i = idx + offset;
      if (i < 0 || i >= slides.length) return;
      const s = slides[i];
      if (s.type === "spread") {
        preload(s.left);
        preload(s.right);
      } else {
        preload(s.src);
      }
    });
  }

  function resetZoom() {
    state.zoomed = false;
    state.panX = 0;
    state.panY = 0;
    document.body.classList.remove("is-zoomed");
    const card = stageEl.querySelector(".page-card");
    if (card) {
      card.style.transition = "";
      card.style.transform = "";
    }
  }

  function applyZoomTransform(animate = true) {
    const card = stageEl.querySelector(".page-card");
    if (!card) return;
    card.style.transition = animate ? "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)" : "none";
    if (!state.zoomed) {
      card.style.transform = "";
      return;
    }
    const scale = state.useSpreads ? 2.1 : 2.2;
    card.style.transform = `translate3d(${state.panX}px, ${state.panY}px, 0) scale(${scale})`;
  }

  function toggleZoom() {
    state.zoomed = !state.zoomed;
    state.panX = 0;
    state.panY = 0;
    document.body.classList.toggle("is-zoomed", state.zoomed);
    applyZoomTransform(true);
  }

  function render(direction = "jump") {
    const slides = getSlides();
    state.index = Math.max(0, Math.min(state.index, slides.length - 1));
    state.zoomed = false;
    state.panX = 0;
    state.panY = 0;
    document.body.classList.remove("is-zoomed");

    const slide = slides[state.index];
    const card = document.createElement("div");
    card.className = [
      "page-card",
      slide.type === "spread" ? "is-spread" : "is-single",
      slide.cover ? "is-cover" : "",
      direction === "next" ? "enter-next" : direction === "prev" ? "enter-prev" : "enter-jump",
    ]
      .filter(Boolean)
      .join(" ");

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

      card.append(l, r);
    } else {
      const img = document.createElement("img");
      img.src = slide.src;
      img.width = slide.w;
      img.height = slide.h;
      img.alt = slide.alt;
      img.decoding = "async";
      if (slide.cover) img.fetchPriority = "high";
      card.appendChild(img);
    }

    stageEl.innerHTML = "";
    stageEl.appendChild(card);

    counterEl.textContent = `${state.index + 1} / ${slides.length}`;
    const pct = slides.length > 1 ? (state.index / (slides.length - 1)) * 100 : 100;
    progressFillEl.style.width = `${pct}%`;

    prevBtn.disabled = state.index === 0;
    nextBtn.disabled = state.index === slides.length - 1;
    scrubberEl.max = String(slides.length - 1);
    scrubberEl.value = String(state.index);

    preloadAround(state.index);
  }

  function goPrev() {
    if (state.index <= 0) return false;
    state.index--;
    render("prev");
    return true;
  }

  function goNext() {
    if (state.index >= getSlides().length - 1) return false;
    state.index++;
    render("next");
    return true;
  }

  prevBtn.addEventListener("click", goPrev);
  nextBtn.addEventListener("click", goNext);
  zoomBtn.addEventListener("click", toggleZoom);

  scrubberEl.addEventListener("input", () => {
    state.index = Number(scrubberEl.value);
    render("jump");
  });

  /* ---- Interactive drag-to-swipe + zoomed pan + double-tap zoom ---- */
  let pointerId = null;
  let startX = 0;
  let startY = 0;
  let lastX = 0;
  let lastY = 0;
  let dragging = false;
  let moved = false;
  let lastTapAt = 0;

  stageEl.addEventListener("pointerdown", (e) => {
    if (e.button && e.button !== 0) return;
    pointerId = e.pointerId;
    stageEl.setPointerCapture(pointerId);
    dragging = true;
    moved = false;
    startX = lastX = e.clientX;
    startY = lastY = e.clientY;

    const card = stageEl.querySelector(".page-card");
    if (card && !state.zoomed) {
      card.style.transition = "none";
    }
  });

  stageEl.addEventListener("pointermove", (e) => {
    if (!dragging || e.pointerId !== pointerId) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;

    const totalDx = e.clientX - startX;
    const totalDy = e.clientY - startY;
    if (Math.hypot(totalDx, totalDy) > 6) moved = true;

    if (state.zoomed) {
      state.panX += dx;
      state.panY += dy;
      applyZoomTransform(false);
      return;
    }

    const card = stageEl.querySelector(".page-card");
    if (!card) return;

    // Gentle resistance at first/last page edges
    const atStart = state.index === 0 && totalDx > 0;
    const atEnd = state.index === getSlides().length - 1 && totalDx < 0;
    const damp = atStart || atEnd ? 0.25 : 0.85;
    const shift = totalDx * damp;
    const tilt = Math.max(-9, Math.min(9, shift * -0.025));
    card.style.transform = `translate3d(${shift}px, 0, 0) rotateY(${tilt}deg)`;
  });

  function finishDrag(e) {
    if (!dragging || e.pointerId !== pointerId) return;
    dragging = false;
    if (stageEl.hasPointerCapture(pointerId)) {
      stageEl.releasePointerCapture(pointerId);
    }

    const totalDx = e.clientX - startX;
    const totalDy = e.clientY - startY;

    if (state.zoomed) {
      if (!moved) {
        const now = Date.now();
        if (now - lastTapAt < 280) {
          lastTapAt = 0;
          resetZoom();
        } else {
          lastTapAt = now;
        }
      }
      return;
    }

    const threshold = Math.min(90, window.innerWidth * 0.14);
    if (Math.abs(totalDx) > threshold && Math.abs(totalDx) > Math.abs(totalDy) * 1.1) {
      const turned = totalDx < 0 ? goNext() : goPrev();
      if (turned) return;
    }

    // Snap back if threshold wasn't crossed
    const card = stageEl.querySelector(".page-card");
    if (card) {
      card.style.transition = "transform 240ms cubic-bezier(0.22, 1, 0.36, 1)";
      card.style.transform = "";
    }

    if (!moved) {
      const now = Date.now();
      if (now - lastTapAt < 280) {
        lastTapAt = 0;
        toggleZoom();
      } else {
        lastTapAt = now;
      }
    }
  }

  stageEl.addEventListener("pointerup", finishDrag);
  stageEl.addEventListener("pointercancel", finishDrag);

  /* ---- Trackpad horizontal swipe / mouse wheel ---- */
  let wheelLockUntil = 0;
  window.addEventListener(
    "wheel",
    (e) => {
      if (state.zoomed) return;
      const now = Date.now();
      if (now < wheelLockUntil) return;
      const dominant = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (Math.abs(dominant) < 28) return;
      wheelLockUntil = now + 380;
      if (dominant > 0) goNext();
      else goPrev();
    },
    { passive: true }
  );

  /* ---- Keyboard navigation ---- */
  window.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") {
      e.preventDefault();
      goNext();
    } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
      e.preventDefault();
      goPrev();
    } else if (e.key === "Home") {
      state.index = 0;
      render("jump");
    } else if (e.key === "End") {
      state.index = getSlides().length - 1;
      render("jump");
    } else if (e.key === "z" || e.key === "Z") {
      toggleZoom();
    } else if (e.key === "Escape" && state.zoomed) {
      resetZoom();
    }
  });

  /* ---- Orientation / resize adaptation ---- */
  function mapIndex(idx, fromSpreads, toSpreads) {
    if (fromSpreads === toSpreads) return idx;
    if (idx === 0) return 0;
    return toSpreads ? Math.ceil(idx / 2) : idx * 2 - 1;
  }

  spreadQuery.addEventListener("change", (e) => {
    const prev = state.useSpreads;
    state.useSpreads = e.matches;
    state.index = mapIndex(state.index, prev, state.useSpreads);
    render("jump");
  });

  render("jump");
})();

(() => {
  "use strict";

  const PAPER_COLOR = "#F3EEE4";
  const DIAMOND_STEP = 3.5;

  // Cache loaded images by src so navigating back to #home renders instantaneously.
  const imageCache = new Map();
  // Track the latest render token per canvasId so stale async onload/onerror callbacks are ignored.
  const renderTokens = new Map();
  let nextToken = 1;

  function showCanvas(canvas, fallback) {
    canvas.hidden = false;
    if (fallback) fallback.hidden = true;
  }

  function showFallback(canvas, fallback) {
    canvas.hidden = true;
    if (fallback) fallback.hidden = false;
  }

  function floodFillBackdrop(d, W, H) {
    const isBg = new Uint8Array(W * H);
    const q = [];

    const seed = (x, y) => {
      const p = y * W + x;
      const i = p * 4;
      if (!isBg[p] && (d[i + 3] < 16 || (d[i] > 235 && d[i + 1] > 235 && d[i + 2] > 235))) {
        isBg[p] = 1;
        q.push(p);
      }
    };

    if (W <= 0 || H <= 0) return isBg;

    for (let x = 0; x < W; x++) {
      seed(x, 0);
      if (H > 1) seed(x, 1);
    }
    const maxSideY = Math.min(H, Math.ceil(H * 0.65));
    for (let y = 0; y < maxSideY; y++) {
      seed(0, y);
      if (W > 1) seed(W - 1, y);
    }

    let head = 0;
    while (head < q.length) {
      const p = q[head++];
      const x = p % W;
      const y = (p - x) / W;

      if (x > 0) {
        const np = p - 1;
        if (!isBg[np]) {
          const i = np * 4;
          if (d[i + 3] < 16 || (d[i] > 224 && d[i + 1] > 224 && d[i + 2] > 224)) {
            isBg[np] = 1;
            q.push(np);
          }
        }
      }
      if (x < W - 1) {
        const np = p + 1;
        if (!isBg[np]) {
          const i = np * 4;
          if (d[i + 3] < 16 || (d[i] > 224 && d[i + 1] > 224 && d[i + 2] > 224)) {
            isBg[np] = 1;
            q.push(np);
          }
        }
      }
      if (y > 0) {
        const np = p - W;
        if (!isBg[np]) {
          const i = np * 4;
          if (d[i + 3] < 16 || (d[i] > 224 && d[i + 1] > 224 && d[i + 2] > 224)) {
            isBg[np] = 1;
            q.push(np);
          }
        }
      }
      if (y < H - 1) {
        const np = p + W;
        if (!isBg[np]) {
          const i = np * 4;
          if (d[i + 3] < 16 || (d[i] > 224 && d[i + 1] > 224 && d[i + 2] > 224)) {
            isBg[np] = 1;
            q.push(np);
          }
        }
      }
    }

    return isBg;
  }

  // Classify each pixel into palette-harmonized Risograph ink (preserves blue blazer & tie).
  function harmonizePixelColor(r, g, b) {
    const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    const isBlueish = (b - r) > 22 && b > 85;
    if (isBlueish) {
      return lum > 0.62 ? "#5A9ED4" : "#24578C";
    }
    if (lum < 0.28) return "#171B26"; // Carbon ink for hair/eyebrows/eyes
    if (lum < 0.50) return "#3B3738"; // Deep warm charcoal for facial contours
    if (lum < 0.72) return "#B85C42"; // Warm terracotta/vermilion skin midtone
    return "#D7A267";                 // Warm golden-ochre highlight
  }

  function getLogicalSize(canvas) {
    const storedW = Number(canvas.dataset.logicalW);
    const storedH = Number(canvas.dataset.logicalH);
    if (storedW > 0 && storedH > 0) return { W: storedW, H: storedH };

    const attrW = parseInt(canvas.getAttribute("width"), 10);
    const attrH = parseInt(canvas.getAttribute("height"), 10);
    const W = attrW > 0 ? attrW : (canvas.clientWidth || 156);
    const H = attrH > 0 ? attrH : (canvas.clientHeight || 188);
    canvas.dataset.logicalW = String(W);
    canvas.dataset.logicalH = String(H);
    return { W, H };
  }

  function drawRisograph(canvas, fallback, img) {
    const pctx = canvas.getContext("2d");
    if (!pctx || !img.width || !img.height) {
      showFallback(canvas, fallback);
      return;
    }

    const { W, H } = getLogicalSize(canvas);
    const off = document.createElement("canvas");
    off.width = W;
    off.height = H;
    const octx = off.getContext("2d");
    if (!octx) {
      showFallback(canvas, fallback);
      return;
    }

    // Crop cover with upper-face focus.
    const ir = img.width / img.height;
    const cr = W / H;
    let sw = img.width;
    let sh = img.height;
    let sx = 0;
    let sy = 0;
    if (ir > cr) {
      sw = img.height * cr;
      sx = (img.width - sw) / 2;
    } else {
      sh = img.width / cr;
      sy = (img.height - sh) * 0.14;
    }

    let d;
    try {
      octx.drawImage(img, sx, sy, sw, sh, 0, 0, W, H);
      d = octx.getImageData(0, 0, W, H).data;
    } catch (_err) {
      // SecurityError (e.g. tainted canvas under file://) or canvas read error.
      showFallback(canvas, fallback);
      return;
    }

    const isBg = floodFillBackdrop(d, W, H);

    // Render crisp high-DPI vector diamonds while keeping logical 3.5px step.
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const targetW = Math.round(W * dpr);
    const targetH = Math.round(H * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    pctx.save();
    pctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    pctx.fillStyle = PAPER_COLOR;
    pctx.fillRect(0, 0, W, H);

    for (let y = 1.5; y < H; y += DIAMOND_STEP) {
      for (let x = 1.5; x < W; x += DIAMOND_STEP) {
        const px = Math.min(W - 1, Math.round(x));
        const py = Math.min(H - 1, Math.round(y));
        const p = py * W + px;
        if (isBg[p]) continue;

        const i = p * 4;
        const r = d[i];
        const g = d[i + 1];
        const b = d[i + 2];
        const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
        const dark = Math.max(0.12, 1 - lum * 0.96);
        const rad = dark * (DIAMOND_STEP * 0.64);

        pctx.fillStyle = harmonizePixelColor(r, g, b);
        pctx.beginPath();
        pctx.moveTo(x, y - rad);
        pctx.lineTo(x + rad, y);
        pctx.lineTo(x, y + rad);
        pctx.lineTo(x - rad, y);
        pctx.closePath();
        pctx.fill();
      }
    }

    pctx.restore();
    showCanvas(canvas, fallback);
  }

  function render(canvasId, fallbackId, src) {
    const canvas = document.getElementById(canvasId);
    const fallback = fallbackId ? document.getElementById(fallbackId) : null;
    if (!canvas) return;

    if (!src) {
      showFallback(canvas, fallback);
      return;
    }

    const token = nextToken++;
    renderTokens.set(canvasId, token);

    const cached = imageCache.get(src);
    if (cached) {
      if (cached.status === "loaded") {
        drawRisograph(canvas, fallback, cached.img);
        return;
      }
      if (cached.status === "error") {
        showFallback(canvas, fallback);
        return;
      }
      // Still loading: attach waiter so the latest DOM node receives the result.
      cached.waiters.push({ canvasId, fallbackId, token });
      return;
    }

    const img = new Image();
    const entry = {
      img,
      status: "loading",
      waiters: [{ canvasId, fallbackId, token }]
    };
    imageCache.set(src, entry);

    const flushWaiters = (ok) => {
      const waiters = entry.waiters;
      entry.waiters = [];
      for (const w of waiters) {
        if (renderTokens.get(w.canvasId) !== w.token) continue;
        const cEl = document.getElementById(w.canvasId);
        const fEl = w.fallbackId ? document.getElementById(w.fallbackId) : null;
        if (!cEl) continue;
        if (ok) drawRisograph(cEl, fEl, img);
        else showFallback(cEl, fEl);
      }
    };

    img.onload = () => {
      entry.status = "loaded";
      flushWaiters(true);
    };

    img.onerror = () => {
      entry.status = "error";
      flushWaiters(false);
    };

    img.src = src;

    // Handle synchronously completed cached images on browsers that don't fire onload later.
    if (img.complete && img.naturalWidth > 0 && entry.status === "loading") {
      entry.status = "loaded";
      flushWaiters(true);
    }
  }

  window.PortraitRenderer = { render };
})();

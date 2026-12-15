// Moshi brand kit: the moving ground of the app look (see SKILL.md, "App look").
// A port of the admin app's intake background in moshi-frontend: apps/admin-app/components/app-shell/hero-light-field.tsx,
// with the per-theme values from apps/admin-app/styles/onboarding/step-intake-hero.css (in app.css here).
// A colour wash band and a glyph field on a fixed, viewport-sized canvas behind the content; film grain on top (app.css).
// It drifts and breathes over time, bends towards the pointer, and ripples on a click, as in the app.
// Under prefers-reduced-motion it draws one still frame. It pauses while the tab is hidden.
// Use: link app.css, wrap the page content in .app-content, and load this file at the end of <body>.
// Theme: app.css follows the system setting; data-theme or class="dark" on <html> overrides it. The field redraws on either change.
(function () {
  var CHARS = " .,:;+*?%S#@";
  var FLOW = [[239, 211, 172], [174, 211, 187], [144, 194, 221], [190, 167, 231]]; // FLOW_COLORS
  var LOBES = [{ x: 0.08, y: 0.65, rx: 0.24, ry: 0.33 }, { x: 0.94, y: 0.27, rx: 0.27, ry: 0.34 },
               { x: 0.81, y: 0.88, rx: 0.25, ry: 0.24 }, { x: 0.24, y: 0.08, rx: 0.24, ry: 0.25 }];
  function hash(x, y) { var v = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return v - Math.floor(v); }
  function noise(x, y) {
    var xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
    var u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    function l(a, b, p) { return a + (b - a) * p; }
    return l(l(hash(xi, yi), hash(xi + 1, yi), u), l(hash(xi, yi + 1), hash(xi + 1, yi + 1), u), v);
  }

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  var coarse = window.matchMedia("(pointer: coarse)");
  var scheme = window.matchMedia("(prefers-color-scheme: dark)");
  var layer = document.createElement("div");
  layer.className = "ground";
  layer.setAttribute("aria-hidden", "true");
  var cv = document.createElement("canvas");
  layer.appendChild(cv);
  var ctx = cv.getContext("2d");
  var flowCanvas = document.createElement("canvas"), flowCtx = flowCanvas.getContext("2d"), flowPixels = null;
  if (!ctx || !flowCtx) return;
  document.body.prepend(layer);
  var flowValues = new Float32Array(0), points = [], glyphs = [], glyphInk = "";
  var width = 0, height = 0, ratio = 0, step = 12, strength = 0.52, wash = 0.46;
  var time = 0, frame = 0, lastDraw = 0;
  var pointer = { x: 0, y: 0, targetX: 0, targetY: 0, active: false, strength: 0 };
  var ripples = [];

  function readTheme() {
    var cs = getComputedStyle(layer);
    strength = parseFloat(cs.getPropertyValue("--field-strength"));
    wash = parseFloat(cs.getPropertyValue("--field-wash"));
    if (isNaN(strength)) strength = 0.52;
    if (isNaN(wash)) wash = 0.46;
    var ink = cs.getPropertyValue("--field-ink").trim() || "60 80 60";
    if (ink === glyphInk) return;
    glyphInk = ink;
    glyphs = CHARS.split("").map(function (ch) {
      var g = document.createElement("canvas"); g.width = 36; g.height = 36;
      var c = g.getContext("2d");
      if (!c) return g;
      c.font = "27px monospace"; c.textAlign = "center"; c.textBaseline = "middle";
      c.fillStyle = "rgb(" + ink + ")"; c.fillText(ch, 18, 18);
      return g;
    });
  }

  function drawFlow() {
    var cols = flowCanvas.width, rows = flowCanvas.height, px = flowPixels.data, fieldSize = Math.max(width, height);
    for (var row = 0; row < rows; row++) for (var col = 0; col < cols; col++) {
      var x = col / cols, y = row / rows;
      if (pointer.strength > 0) {
        var dx = x * width - pointer.x, dy = y * height - pointer.y;
        var pull = Math.exp(-(dx * dx + dy * dy) / 32000) * pointer.strength;
        x -= (dy / fieldSize) * pull * 0.35;
        y += (dx / fieldSize) * pull * 0.35;
      }
      var rippleOffset = 0;
      for (var i = 0; i < ripples.length; i++) {
        var rp = ripples[i], edge = (Math.hypot(x * width - rp.x, y * height - rp.y) - rp.radius) / 26;
        rippleOffset += Math.sin(edge * 2) * Math.exp(-edge * edge) * rp.fade * 0.025;
      }
      var warp = noise(x * 2 + time * 0.04, y * 2 - time * 0.025);
      var fold = noise(x * 5 + warp + time * 0.08, y * 5 + warp - time * 0.06);
      var detail = noise(x * 12 + warp * 2 - time * 0.04, y * 12 + time * 0.05);
      var d = y - 0.55 + (x - 0.5) * 0.2 + (warp - 0.5) * 0.35 + (fold - 0.5) * 0.14 + (detail - 0.5) * 0.045 + rippleOffset;
      var band = Math.exp(-Math.pow(d / 0.19, 4));
      var pos = Math.max(0, Math.min(2.999, (d / 0.32 + 0.5) * 3)), k = Math.floor(pos), t = pos - k;
      var from = FLOW[k], to = FLOW[k + 1] || from, p = (row * cols + col) * 4;
      px[p] = from[0] + (to[0] - from[0]) * t;
      px[p + 1] = from[1] + (to[1] - from[1]) * t;
      px[p + 2] = from[2] + (to[2] - from[2]) * t;
      px[p + 3] = band * wash * (0.78 + detail * 0.22) * 255;
      flowValues[row * cols + col] = band * (0.5 + fold * 0.5);
    }
    flowCtx.putImageData(flowPixels, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(flowCanvas, 0, 0, width, height);
  }

  function draw() {
    if (document.hidden || !width || !height) return;
    for (var r = 0; r < ripples.length; r++) {
      var age = time - ripples[r].started;
      ripples[r].radius = age * 150;
      ripples[r].fade = Math.max(0, 1 - age / 2.4);
    }
    ctx.clearRect(0, 0, width, height);
    var lobes = LOBES.map(function (l, n) {
      return { x: (l.x + Math.sin(time * 0.13 + n * 2) * 0.08) * width, y: (l.y + Math.cos(time * 0.1 + n * 3) * 0.09) * height,
               rx: l.rx * width * (1 + Math.sin(time * 0.16 + n) * 0.18), ry: l.ry * height * (1 + Math.cos(time * 0.12 + n) * 0.18) };
    });
    drawFlow();
    for (var i = 0; i < points.length; i++) {
      var pt = points[i], density = 0;
      for (var j = 0; j < 4; j++) {
        var lb = lobes[j], lx = (pt.x - lb.x) / lb.rx, ly = (pt.y - lb.y) / lb.ry;
        density += Math.exp(-(lx * lx + ly * ly) * 2);
      }
      var dx = pt.x - pointer.x, dy = pt.y - pointer.y;
      var influence = pointer.strength > 0 ? Math.exp(-(dx * dx + dy * dy) / 22000) * pointer.strength : 0;
      var pulse = 0;
      for (var q = 0; q < ripples.length; q++) {
        var e = (Math.hypot(pt.x - ripples[q].x, pt.y - ripples[q].y) - ripples[q].radius) / 26;
        pulse += Math.exp(-e * e) * ripples[q].fade;
      }
      var breathing = 0.66 + Math.sin(pt.breathingPhase + time * 0.5) * 0.24;
      var flow = 0.22 + Math.sin(pt.flowX + Math.sin(pt.flowY + time * 0.12)) * 0.15 + Math.cos(pt.waveY - time * 0.15) * 0.12;
      var ribbon = flowValues[pt.flowIndex] || 0;
      var value = Math.max(0, Math.min(1, (density * 0.65 + flow + ribbon * 0.18) * breathing + influence * 0.62 + pulse * 0.48));
      if (value < 0.09) continue;
      var glyph = glyphs[Math.min(CHARS.length - 1, Math.floor(value * CHARS.length))];
      ctx.globalAlpha = value * strength * (0.65 + pt.seed * 0.35);
      var size = step * (0.86 + value * 0.2);
      ctx.drawImage(glyph, pt.x - size / 2 - dx * influence * 0.035, pt.y - size / 2 - dy * influence * 0.035, size, size);
    }
    ctx.globalAlpha = 1;
    layer.classList.add("on");
  }

  function tick(now) {
    frame = 0;
    var interval = width < 640 ? 50 : 1000 / 30;
    if (now - lastDraw >= interval) {
      var delta = Math.min((now - (lastDraw || now)) / 1000, 0.1);
      lastDraw = now;
      time += delta;
      var ease = 1 - Math.exp(-delta * 8);
      pointer.x += (pointer.targetX - pointer.x) * ease;
      pointer.y += (pointer.targetY - pointer.y) * ease;
      pointer.strength += ((pointer.active ? 1 : 0) - pointer.strength) * ease;
      while (ripples[0] && time - ripples[0].started > 2.4) ripples.shift();
      draw();
    }
    frame = requestAnimationFrame(tick);
  }

  function syncAnimation() {
    cancelAnimationFrame(frame);
    frame = 0; lastDraw = 0;
    if (reduced.matches) { pointer.active = false; pointer.strength = 0; ripples.length = 0; }
    if (document.hidden || !width || !height) return;
    draw();
    if (!reduced.matches) frame = requestAnimationFrame(tick);
  }

  function resize() {
    var w = layer.clientWidth, h = layer.clientHeight, dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    // touch phones change the height as the address bar moves: the canvas stretches to the layer, so skip small changes there
    var addressBar = coarse.matches && Math.abs(h - height) < 120;
    if (w === width && dpr === ratio && (h === height || addressBar)) return;
    width = w; height = h; ratio = dpr;
    if (!width || !height) { cancelAnimationFrame(frame); frame = 0; return; }
    cv.width = Math.round(width * ratio); cv.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    flowCanvas.width = width < 640 ? 96 : 144;
    flowCanvas.height = Math.max(1, Math.round(flowCanvas.width * height / width));
    flowPixels = flowCtx.createImageData(flowCanvas.width, flowCanvas.height);
    flowValues = new Float32Array(flowCanvas.width * flowCanvas.height);
    step = width < 640 ? 14 : 12;
    points = [];
    for (var y = 0; y < height; y += step) for (var x = 0; x < width; x += step) {
      var hs = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453, px = x + step / 2, py = y + step / 2;
      points.push({ x: px, y: py, seed: hs - Math.floor(hs),
        flowIndex: Math.min(flowCanvas.height - 1, Math.floor((py / height) * flowCanvas.height)) * flowCanvas.width + Math.min(flowCanvas.width - 1, Math.floor((px / width) * flowCanvas.width)),
        breathingPhase: px * 0.012 + py * 0.008, flowX: px * 0.008, flowY: py * 0.006, waveY: py * 0.009 });
    }
    syncAnimation();
  }

  function move(e) {
    if (reduced.matches || e.pointerType === "touch") return;
    pointer.targetX = e.clientX; pointer.targetY = e.clientY;
    if (!pointer.active && pointer.strength < 0.01) { pointer.x = pointer.targetX; pointer.y = pointer.targetY; }
    pointer.active = true;
  }
  function leave() { pointer.active = false; }
  function ripple(e) {
    // the app's intake screen does not scroll; on a scrolling page a touch starts a scroll, so ripple only on mouse and pen
    if (reduced.matches || e.pointerType === "touch") return;
    if (e.target instanceof Element && e.target.closest("a, button, input, textarea, select, [role='button'], [role='radio'], [contenteditable]")) return;
    ripples.push({ x: e.clientX, y: e.clientY, started: time, radius: 0, fade: 1 });
    if (ripples.length > 3) ripples.shift();
  }

  function safe(fn) { return function (e) { try { fn(e); } catch (err) { cancelAnimationFrame(frame); frame = 0; } }; }
  readTheme();
  var timer;
  window.addEventListener("resize", function () { clearTimeout(timer); timer = setTimeout(safe(resize), 150); });
  var onTheme = safe(function () { readTheme(); if (!frame) draw(); });
  new MutationObserver(onTheme).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "class"] });
  if (scheme.addEventListener) scheme.addEventListener("change", onTheme);
  window.addEventListener("pointermove", move, { passive: true });
  document.documentElement.addEventListener("pointerleave", leave);
  window.addEventListener("pointerdown", ripple, { passive: true });
  document.addEventListener("visibilitychange", safe(syncAnimation));
  if (reduced.addEventListener) reduced.addEventListener("change", safe(syncAnimation));
  safe(resize)();
})();

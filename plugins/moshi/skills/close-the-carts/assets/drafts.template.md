# Cart recovery review

Copy the fenced HTML into a private artifact. Repeat the list item once per draft in review order.
List failed drafts separately by lead in chat. Do not give failed drafts a send number.
Replace the double braces with HTML-escaped text. Preserve every message verbatim, including line breaks.
Use the organization name when available. The summary gives the draft count and review status.
Keep all IDs, links to customer profiles and send actions out of the page. Ask for decisions in chat.

````html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Cart recovery drafts</title>
<style>
/* Theme values: the app's light and dark tokens, and the field's ink, strength and wash per theme. */
:root { color-scheme: light; --app-bg: oklch(0.958147 0 0); --app-text: oklch(0.225591 0.006566 258.364);
  --app-title: oklch(0.18 0.04 260); --app-sub: oklch(0.42 0.025 252);
  --field-ink: 60 80 60; --field-strength: .52; --field-wash: .46; --grain-blend: multiply; --grain-opacity: .06; }
/* CSS cannot share one rule between a selector and a media query, so the dark values appear twice. Keep the two copies the same. */
:root[data-theme="dark"], :root.dark { color-scheme: dark; --app-bg: oklch(0.075 0.001 250); --app-text: oklch(0.96 0.003 250);
  --app-title: oklch(0.97 0.005 262); --app-sub: oklch(0.72 0.014 262);
  --field-ink: 120 120 120; --field-strength: .56; --field-wash: .24; --grain-blend: screen; --grain-opacity: .04; }
@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { color-scheme: dark; --app-bg: oklch(0.075 0.001 250); --app-text: oklch(0.96 0.003 250);
  --app-title: oklch(0.97 0.005 262); --app-sub: oklch(0.72 0.014 262);
  --field-ink: 120 120 120; --field-strength: .56; --field-wash: .24; --grain-blend: screen; --grain-opacity: .04; } }

html { background: var(--app-bg); color: var(--app-text); }

/* Use installed fonts and system fallbacks in the self-contained viewer. */
.app-display { font-family: "SF Pro Rounded", ui-rounded, system-ui, sans-serif; font-weight: 600; letter-spacing: -0.03em; line-height: 1.05; text-wrap: balance; color: var(--app-title); }
.app-sub { line-height: 1.45; text-wrap: balance; color: var(--app-sub); }
.app-body { font-family: ui-rounded, system-ui, sans-serif; }
.app-label { font-family: "Geist Mono", ui-monospace, monospace; font-weight: 500; letter-spacing: .06em; text-transform: uppercase; color: var(--app-sub); }

/* Ground: app-field.js adds div.ground as the first child of <body>. Page content sits above it in .app-content. */
.app-content { position: relative; z-index: 1; }
.ground { position: fixed; inset: 0; z-index: 0; pointer-events: none; }
.ground canvas { display: block; width: 100%; height: 100%; opacity: 0;
  -webkit-mask-image: radial-gradient(ellipse 42% 38% at 50% 48%, rgb(0 0 0 / .15) 15%, black 100%);
  mask-image: radial-gradient(ellipse 42% 38% at 50% 48%, rgb(0 0 0 / .15) 15%, black 100%); }
.ground.on canvas { opacity: 1; }
@media (prefers-reduced-motion: no-preference) { .ground canvas { transition: opacity 600ms cubic-bezier(0.65, 0, 0.35, 1); } }

/* Film grain on top of the field: the app's .app--hero .app-stage::after */
.ground::after { content: ""; position: absolute; inset: 0; opacity: var(--grain-opacity); mix-blend-mode: var(--grain-blend);
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='grain'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23grain)' opacity='.45'/%3E%3C/svg%3E"); }

/* Focus: every control shows a ring in the text colour when the keyboard reaches it. */
:focus-visible { outline: 2px solid var(--app-text); outline-offset: 2px; }
:root {
  --surface: light-dark(white, #1d1e20);
  --surface-2: light-dark(var(--app-bg), #2c2d2f);
  --border: light-dark(oklch(.92494 0 0), #35373b);
  --border-strong: light-dark(oklch(.869944 0 0), #55575d);
  --text: var(--app-text);
  --text-2: var(--app-sub);
  --hd: "SF Pro Rounded", ui-rounded, system-ui, sans-serif;
  --mono: "Geist Mono", ui-monospace, monospace;
  --r: 10px;
  --r-lg: 12px;
}
* { box-sizing: border-box }
body { margin: 0; color: var(--text); font: 15px/1.45 ui-rounded,system-ui,sans-serif; font-variant-numeric: tabular-nums }
.wrap { padding: clamp(16px, 3.5vw, 36px); display: grid; grid-template-columns: minmax(0,1fr); gap: 16px; overflow-wrap: anywhere }
.hd { display: flex; flex-wrap: wrap; gap: 10px 16px; align-items: center; justify-content: space-between; border-bottom: 1px solid var(--border-strong); padding-bottom: 15px }
.wordmark { display: inline-flex; color: light-dark(#1e1e1e,#f9f9f7) }
.wordmark svg { width: 87px; height: auto }
.hd .app-label { font-size: 11px }
h1 { font: 600 clamp(27px,4.3vw,39px)/1.08 var(--hd); color: var(--app-title); letter-spacing: -.03em; margin: 0; text-wrap: balance }
p { margin: 0 }
.panel { background: var(--surface); border: 1px solid var(--border); border-radius: var(--r-lg); padding: 18px; min-width: 0 }
.label { display: flex; align-items: center; gap: 8px; font: 500 11px/1.35 var(--mono); text-transform: uppercase; letter-spacing: .06em; color: var(--text-2) }
.label::before { content: ""; width: 7px; height: 7px; border-radius: 2px; background: #a78bde; flex: none }
.wrap { gap: 12px }
.summary { margin: 0 0 4px; color: var(--text-2) }
ol { list-style: none; display: grid; gap: 8px; padding: 0; margin: 0 }
.panel { padding: 14px 18px; display: grid; gap: 4px 14px; grid-template-columns: auto minmax(0, 1fr) }
.number { grid-row: span 3; color: var(--text-2); font: 500 13px/1.7 var(--mono) }
.row { display: flex; flex-wrap: wrap; gap: 5px 14px; align-items: baseline }
h2 { margin: 0; font: 600 17px/1.25 var(--hd); color: var(--app-title) }
.channel, .product { font-size: 13px; color: var(--text-2) }
.value { margin-left: auto; font-weight: 600 }
.time { font: 500 12px/1.3 var(--mono); color: var(--text-2) }
blockquote { margin: 2px 0 0; padding-left: 12px; border-left: 2px solid #a78bde; white-space: pre-wrap }
@media (max-width: 500px) {
  .panel { padding: 12px; column-gap: 8px }
  .time { width: 100% }
}
</style>
</head>
<body>
<main class="app-content wrap">
  <header class="hd"><span class="wordmark" role="img" aria-label="Moshi"><svg xmlns="http://www.w3.org/2000/svg" width="122" height="36" viewBox="134 134 731 216" fill="currentColor"><path d="M437.72 191.62C457.56 190.56 475.95 193.81 492.37 205.27C502.22 212.14 516.23 226.9 514.07 239.98C511.5 255.58 478.17 249.29 484.33 270.21C487.73 281.76 512.21 278.61 514.12 292.71C516.05 306.94 500.27 322.41 489.24 329.28C461.78 346.38 418.07 344.59 392.99 323.69C384.63 316.72 372.5 301.99 376.61 290.37C380.94 278.11 405.03 281.36 406.27 268.01C407.6 253.68 393.31 254.35 384.18 249.32C366.62 239.64 380.56 219.6 390.93 210.28C403.34 199.12 421.09 192.51 437.72 191.62ZM442.65 228.28C420.53 230.57 418.19 257.58 420.83 276.18C423.06 291.88 427.65 304.45 446.41 304C467.98 303.49 470.39 279.34 469.47 260.98C468.57 243.12 462.96 226.17 442.65 228.27V228.28Z"/><path d="M836.67 187.241C850.024 187.241 860.85 176.415 860.85 163.061C860.85 149.707 850.024 138.881 836.67 138.881C823.316 138.881 812.49 149.707 812.49 163.061C812.49 176.415 823.316 187.241 836.67 187.241Z"/><path d="M138.901 204.411C138.901 204.311 138.901 204.201 138.911 204.101C139.431 198.591 142.891 194.121 148.651 193.471C173.441 190.701 151.941 228.401 168.601 234.501C182.061 239.421 187.351 220.571 193.181 211.961C205.281 194.081 225.091 187.591 246.061 193.521C259.441 197.301 268.621 208.901 272.741 221.791C273.501 224.171 276.741 224.461 277.881 222.231L277.911 222.161C289.291 200.011 307.291 188.331 332.891 192.421C357.421 196.341 366.351 217.381 366.811 240.081V317.861C366.801 330.571 356.501 340.851 343.791 340.851V340.871C331.081 340.871 320.781 330.571 320.781 317.861V250.051C320.781 249.971 320.781 249.891 320.781 249.811C317.691 220.911 276.471 221.911 275.841 252.391V317.841C275.851 330.551 265.551 340.851 252.841 340.851C240.131 340.851 229.831 330.551 229.831 317.841V252.231C229.831 252.161 229.831 252.081 229.831 252.011C229.041 219.951 185.151 222.771 184.901 253.401C184.901 253.461 184.901 253.511 184.901 253.571C184.901 255.461 184.901 293.781 184.901 317.851C184.901 330.561 174.601 340.861 161.891 340.861C149.181 340.861 138.881 330.561 138.881 317.851V204.411H138.901Z"/><path d="M690.779 138.891C701.739 138.891 710.639 145.131 710.639 160.251C710.049 177.301 707.069 191.271 694.199 203.201C688.079 208.871 679.519 212.971 677.079 221.671C673.389 234.791 684.019 245.521 697.149 241.451C706.259 238.621 711.069 225.031 716.099 217.421C727.599 200.021 740.699 191.821 762.269 193.201C788.769 194.891 801.609 215.671 803.439 240.161C803.479 240.681 803.499 241.211 803.499 241.741V317.461C803.489 330.391 793.009 340.861 780.079 340.861H779.569C767.359 340.861 757.459 330.961 757.459 318.751V253.881C757.459 253.291 757.459 252.691 757.399 252.091C754.519 221.631 713.589 224.521 710.689 254.271C710.629 254.871 710.609 255.481 710.609 256.091V318.521C710.609 330.861 700.619 340.861 688.279 340.861H686.889C674.579 340.861 664.609 330.881 664.609 318.581V160.271C664.609 146.091 673.499 138.901 684.469 138.901H690.779V138.891Z"/><path d="M646.21 265.221C655.88 275.221 657.31 289.961 653.68 302.991C642.36 343.571 577.99 348.561 546.34 332.021C542.71 330.121 539.41 327.901 536.45 325.391C523.76 314.631 529.07 293.891 545.27 290.101C553.25 288.231 561.79 290.961 566.74 297.501C569.64 301.331 573.69 304.151 578.93 305.761C588.6 308.731 610.44 308.211 611.76 294.781C612.99 282.301 596.6 288.341 592.77 276.341C588.94 264.341 597.34 254.861 608.72 253.171C622.02 251.191 636.82 255.521 646.2 265.231L646.21 265.221Z"/><path d="M640.461 207.769C640.531 207.839 640.611 207.909 640.681 207.979C651.241 218.219 646.081 236.159 631.771 239.569L627.911 240.489C620.721 242.199 613.071 239.649 608.691 233.689C606.111 230.179 602.471 227.529 597.841 226.139C588.821 223.429 568.471 224.249 566.921 236.559C565.281 249.589 581.091 243.629 585.571 254.539C590.481 266.519 581.991 277.099 570.011 278.769C549.751 281.589 525.721 267.579 523.661 246.079C521.151 219.869 538.691 200.939 562.941 194.569C586.261 188.449 622.141 190.269 640.461 207.779V207.769Z"/><path d="M837.47 267.461C834.17 256.241 841.6 252.431 850.09 249.241C856.57 246.801 860.85 240.611 860.85 233.691V215.571C860.85 202.221 850.02 191.391 836.67 191.391C823.32 191.391 812.49 202.221 812.49 215.571V316.741C812.49 330.091 823.32 340.921 836.67 340.921C850.02 340.921 860.85 330.091 860.85 316.741V292.581C860.85 285.581 856.46 279.351 849.88 276.951C844.13 274.851 838.94 272.451 837.47 267.461Z"/></svg></span><span class="app-label">{{organization}} · Cart recovery</span></header>
  <h1>Cart recovery drafts</h1>
  <p class="summary">{{summary}}</p>
  <ol aria-label="Drafts for review">
    <li class="panel">
      <span class="number">{{number}}</span>
      <div class="row">
        <h2>{{name}}</h2>
        <span class="channel">{{channel}}</span>
        <span class="value">{{cart value}}</span>
        <span class="time">{{time left}}</span>
      </div>
      <p class="product">{{product names}} · {{offer}}</p>
      <blockquote>{{message}}</blockquote>
    </li>
  </ol>
</main>
<script type="text/javascript">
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
</script>
</body>
</html>
````

  // ---------- Gray-Scott on a grid ----------
  // Karl Sims' form: Da = 1, Db = 0.5, a 3 x 3 Laplacian, dt = 1. ax and ay stretch the spreading of v along x or y,
  // which lines stripes up. Inside a shape (mask), a neighbour outside counts as the cell itself: nothing flows out.
  function Dish(w, h, mask) {
    this.w = w; this.h = h; this.mask = mask;
    this.A = new Float32Array(w * h); this.B = new Float32Array(w * h);
    this.A2 = new Float32Array(w * h); this.B2 = new Float32Array(w * h);
    this.f = 0.03; this.k = 0.062; this.ax = 1; this.ay = 1;
    this.clear();
  }
  Dish.prototype.clear = function () { this.A.fill(1); this.B.fill(0); this.A2.fill(1); this.B2.fill(0); };
  Dish.prototype.seed = function (count, size, rnd) { for (var s = 0; s < count; s++) this.paint(rnd() * this.w, rnd() * this.h, size); };
  Dish.prototype.paint = function (cx, cy, size) {
    for (var y = -size; y <= size; y++) for (var x = -size; x <= size; x++) {
      var px = Math.round(cx + x), py = Math.round(cy + y);
      if (px < 1 || py < 1 || px >= this.w - 1 || py >= this.h - 1) continue;
      var i = py * this.w + px; if (this.mask && !this.mask[i]) continue;
      this.A[i] = 0.5; this.B[i] = 0.5;
    }
  };
  Dish.prototype.step = function (n) {
    var w = this.w, h = this.h, f = this.f, k = this.k, M = this.mask;
    var ex = 0.2 * this.ax, ey = 0.2 * this.ay, ec = 0.05 * Math.min(this.ax, this.ay), sum = 2 * ex + 2 * ey + 4 * ec;
    for (var t = 0; t < n; t++) {
      var A = this.A, B = this.B, A2 = this.A2, B2 = this.B2, i;
      var a = function (j) { return !M || M[j] ? A[j] : A[i]; }, b = function (j) { return !M || M[j] ? B[j] : B[i]; };
      for (var y = 1; y < h - 1; y++) for (var x = 1; x < w - 1; x++) {
        i = y * w + x;
        if (M && !M[i]) continue;
        var la = 0.2 * (a(i - 1) + a(i + 1) + a(i - w) + a(i + w)) + 0.05 * (a(i - w - 1) + a(i - w + 1) + a(i + w - 1) + a(i + w + 1)) - A[i];
        var lb = (ex * (b(i - 1) + b(i + 1)) + ey * (b(i - w) + b(i + w)) + ec * (b(i - w - 1) + b(i - w + 1) + b(i + w - 1) + b(i + w + 1))) / sum - B[i];
        var abb = A[i] * B[i] * B[i];
        A2[i] = A[i] + la - abb + f * (1 - A[i]);
        B2[i] = B[i] + 0.5 * lb + abb - (k + f) * B[i];
      }
      this.A = A2; this.B = B2; this.A2 = A; this.B2 = B;
    }
  };


  // Figure: the dish, its live formula and Pearson's map of F and k. The map is the only setting: a click near a
  // named point snaps to it and starts that pattern again; a drag changes F and k on the running dish.
  var PRESETS = { spots: [0.03, 0.062], stripes: [0.0545, 0.062], maze: [0.029, 0.057], worms: [0.078, 0.061] };
  var KMIN = 0.045, KMAX = 0.07, FMIN = 0, FMAX = 0.09;
  $$('[data-fig="dish"]').forEach(function (box) {
    var S = 160, dish = new Dish(S, S), canvas = $('canvas.sim', box), c = canvas.getContext('2d');
    var img = c.createImageData(S, S), out = $('.fig-foot output', box), pad = $('canvas.pad', box), pc = pad.getContext('2d');
    var W = pad.width, H = pad.height;
    var X = function (k) { return (k - KMIN) / (KMAX - KMIN) * W; }, Y = function (f) { return H - (f - FMIN) / (FMAX - FMIN) * H; };
    var near = function (px, py) {
      var best = null, d = 14;
      Object.keys(PRESETS).forEach(function (p) { var dd = Math.hypot(X(PRESETS[p][1]) - px, Y(PRESETS[p][0]) - py); if (dd < d) { d = dd; best = p; } });
      return best;
    };
    var drawPad = function () {
      pc.clearRect(0, 0, W, H); pc.strokeStyle = LINE; pc.lineWidth = 1;
      for (var g = 1; g < 5; g++) { pc.beginPath(); pc.moveTo(g * W / 5, 0); pc.lineTo(g * W / 5, H); pc.moveTo(0, g * H / 5); pc.lineTo(W, g * H / 5); pc.stroke(); }
      var mx = X(dish.k), my = Y(dish.f), here = near(mx, my);
      pc.font = '12px "IBM Plex Mono", monospace'; pc.textBaseline = 'middle';
      Object.keys(PRESETS).forEach(function (p) {
        var x = X(PRESETS[p][1]), y = Y(PRESETS[p][0]);
        pc.fillStyle = p === here ? INK : FAINT; pc.beginPath(); pc.arc(x, y, 3.5, 0, 7); pc.fill();
        pc.fillText(p, x + 8 > W - 50 ? x - 52 : x + 8, y);
      });
      pc.strokeStyle = INK; pc.lineWidth = 2; pc.beginPath(); pc.arc(mx, my, 7, 0, 7); pc.stroke();
    };
    var show = function () {
      var f = dish.f.toFixed(4), k = dish.k.toFixed(4);
      $$('[data-val="f"]', box).forEach(function (e) { e.textContent = f; });
      $$('[data-val="k"]', box).forEach(function (e) { e.textContent = k; });
      pad.setAttribute('aria-valuetext', 'F ' + f + ', k ' + k);
      drawPad();
    };
    var draw = function () {
      var B = dish.B, d = img.data;
      for (var i = 0; i < S * S; i++) { var v = Math.min(1, B[i] * 2.6); d[4 * i] = 251 - v * 221; d[4 * i + 1] = 248 - v * 190; d[4 * i + 2] = 240 - v * 133; d[4 * i + 3] = 255; }
      c.putImageData(img, 0, 0);
    };
    var go = function () { if (!run.on && !still) { run.start(); pause.textContent = 'pause'; } if (still) { dish.step(3000); draw(); } };
    var preset = function (name) {
      var p = PRESETS[name]; dish.f = p[0]; dish.k = p[1];
      dish.clear(); dish.seed(14, 3, rng(11)); show();
      out.textContent = '"' + name + '", started again from a few drops. Drag the marker away from it, or draw on the dish.';
    };
    var setParams = function (f, k) {
      dish.f = Math.min(FMAX, Math.max(FMIN + 0.005, f)); dish.k = Math.min(KMAX, Math.max(KMIN, k)); show();
      var here = near(X(dish.k), Y(dish.f));
      out.textContent = (here ? 'Near "' + here + '". ' : '') + 'The dish keeps its pattern and changes it from there; a small move can switch it.';
    };
    var run = loop(box, function () { dish.step(10); draw(); });
    var pause = $('[data-action="pause"]', box);
    pause.addEventListener('click', function () {
      if (run.on) { run.stop(); pause.textContent = 'play'; } else { run.start(); pause.textContent = 'pause'; }
    });
    var where = function (e) { var r = pad.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * W, (e.clientY - r.top) / r.height * H]; };
    var dragging = false;
    pad.addEventListener('pointerdown', function (e) {
      dragging = true; pad.setPointerCapture(e.pointerId);
      var p = where(e), name = near(p[0], p[1]);
      if (name) preset(name); else setParams(FMIN + (1 - p[1] / H) * (FMAX - FMIN), KMIN + p[0] / W * (KMAX - KMIN));
      go();
    });
    pad.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      var p = where(e); setParams(FMIN + (1 - p[1] / H) * (FMAX - FMIN), KMIN + p[0] / W * (KMAX - KMIN));
    });
    pad.addEventListener('pointerup', function () { dragging = false; });
    pad.addEventListener('keydown', function (e) {
      var s = e.shiftKey ? 0.002 : 0.0005, f = dish.f, k = dish.k;
      if (e.key === 'ArrowUp') f += s; else if (e.key === 'ArrowDown') f -= s; else if (e.key === 'ArrowRight') k += s; else if (e.key === 'ArrowLeft') k -= s; else return;
      e.preventDefault(); setParams(f, k); go();
    });
    var drawing = false;
    var at = function (e) { var r = canvas.getBoundingClientRect(); dish.paint((e.clientX - r.left) / r.width * S, (e.clientY - r.top) / r.height * S, 3); if (!run.on) draw(); };
    canvas.addEventListener('pointerdown', function (e) { drawing = true; canvas.setPointerCapture(e.pointerId); at(e); });
    canvas.addEventListener('pointermove', function (e) { if (drawing) at(e); });
    canvas.addEventListener('pointerup', function () { drawing = false; });
    hold(box, out, ['"stripes", started again from a few drops. Drag the marker away from it, or draw on the dish.',
      'Near "stripes". The dish keeps its pattern and changes it from there; a small move can switch it.']);
    preset('spots'); dish.step(1500); draw();
    out.textContent = 'This is "spots". Click another named point on the map, or drag the marker.';
    if (still) pause.textContent = 'play'; else run.start();
  });

// Pattern figures for "How a cat gets its stripes": Young's patch of skin, the dish with its map of F and k, the
// two stages of a coat and the cat composer. Loaded only on pages with data-island="turing";
// the helpers come from notebook.js. Rules: docs/post-manual.md, section 9, and docs/interactive-figures.md.
(function () {
  var N = window.Notebook, $ = N.$, $$ = N.$$;
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var css = getComputedStyle(document.documentElement);
  var color = function (name, fallback) { return css.getPropertyValue(name).trim() || fallback; };
  var PEN = color('--pen', '#1e3a6b'), RED = color('--accent', '#a8321f'), PAPER = color('--paper', '#fbf8f0'), INK = color('--ink', '#211e17');
  var FAINT = color('--ink-faint', '#8f8873'), LINE = color('--line', '#ddd3bd');

  // Runs a frame function only while the figure is on screen; the frame returns false when it is done.
  function loop(box, frame) {
    var on = false, visible = false, id = 0;
    var tick = function () { if (on && visible && frame() !== false) id = requestAnimationFrame(tick); else { id = 0; if (on && visible) on = false; } };
    new IntersectionObserver(function (e) { visible = e[0].isIntersecting; if (visible && on && !id) tick(); }).observe(box);
    return { start: function () { on = true; if (visible && !id) tick(); }, stop: function () { on = false; }, get on() { return on; } };
  }
  function rng(seed) { var r = seed; return function () { r = (r * 9301 + 49297) % 233280; return r / 233280; }; }
  function choose(group, value, attr) { $$('[' + attr + ']', group).forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute(attr) === value); }); }

  // Gives a figure the height of its longest output sentence, so the page never jumps (notebook.js, figures).
  function hold(box, out, texts) {
    N.figures.push({ box: box, states: texts, show: function (t) { out.textContent = t; }, save: function () { return out.textContent; } });
  }

  // ---------- Young's model: activate near, inhibit far ----------
  // Young (1984): each pigment cell is on or off. An "on" cell helps every cell within R1 and holds back every cell
  // in the ring out to the reach. A cell turns on when the help it gets beats the hold-back, off when it loses.
  // The hold-back per cell is scaled by the ring's size, so "strength" is the ring's total against the disc's total:
  // the reach then changes only the spacing, and the strength the shape.
  var R1 = 2.3;
  function Young(n, reach, strength) {
    var R = Math.ceil(reach), inner = 0, ring = 0, off = [];
    for (var dy = -R; dy <= R; dy++) for (var dx = -R; dx <= R; dx++) {
      var d = Math.hypot(dx, dy);
      if (d <= R1) inner++; else if (d <= reach) ring++;
    }
    this.w = ring ? strength * inner / ring : 0;
    for (dy = -R; dy <= R; dy++) for (dx = -R; dx <= R; dx++) {
      d = Math.hypot(dx, dy);
      if (d <= R1) off.push(dy, dx, 1); else if (d <= reach) off.push(dy, dx, -this.w);
    }
    this.n = n; this.off = off; this.cells = new Uint8Array(n * n);
    var r = rng(5);
    for (var i = 0; i < n * n; i++) this.cells[i] = r() < 0.5 ? 1 : 0;
  }
  Young.prototype.step = function () {
    var n = this.n, g = this.cells, o = this.off, next = new Uint8Array(n * n);
    for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) {
      var s = 0;
      for (var k = 0; k < o.length; k += 3) if (g[((y + o[k] + n) % n) * n + (x + o[k + 1] + n) % n]) s += o[k + 2];
      next[y * n + x] = s > 0 ? 1 : s < 0 ? 0 : g[y * n + x];
    }
    this.cells = next;
  };
  Young.prototype.dark = function () { var s = 0; for (var i = 0; i < this.cells.length; i++) s += this.cells[i]; return s / this.cells.length; };

  // Figure: the patch of skin, with the rule of one cell drawn over it at the same scale. The rule follows the
  // pointer; at rest it sits on the middle of a dark mark, where it shows why the mark stops where it does.
  $$('[data-fig="young"]').forEach(function (box) {
    var patch = $('canvas.patch', box), pc = patch.getContext('2d'), rule = $('canvas.rule', box), rc = rule.getContext('2d'), at = null;
    var reachIn = $('input[data-p="reach"]', box), strengthIn = $('input[data-p="strength"]', box), out = $('.fig-foot output', box);
    var n = patch.width, img = pc.createImageData(n, n), model, t;
    var shape = function (f) {
      if (f > 0.97) return 'all dark: the hold-back is too weak to leave gaps';
      if (f > 0.7) return 'mostly dark, with light gaps';
      if (f > 0.4) return 'stripes and mazes';
      if (f > 0.03) return 'dark spots on light';
      return 'all light: the hold-back wins everywhere';
    };
    var say = function (reach, strength, f) {
      return 'Reach ' + reach + ' cells, strength ' + strength.toFixed(2) + ': ' + shape(f) + '. A longer reach spaces the marks wider; a stronger hold-back breaks stripes into spots.';
    };
    var draw = function () {
      var c = model.cells, d = img.data;
      for (var i = 0; i < n * n; i++) {
        var on = c[i]; d[4 * i] = on ? 43 : 201; d[4 * i + 1] = on ? 33 : 164; d[4 * i + 2] = on ? 24 : 108; d[4 * i + 3] = 255;
      }
      pc.putImageData(img, 0, 0);
    };
    // The rule over cell (cx, cy): the disc it helps (blue) and the ring it holds back (red), in cells of the patch.
    var drawRule = function () {
      var reach = +reachIn.value, W = rule.width, k = W / n, p = at || centre();
      var x = (p[0] + 0.5) * k, y = (p[1] + 0.5) * k;
      rc.clearRect(0, 0, W, W);
      rc.lineWidth = 2;
      rc.fillStyle = 'rgba(168,50,31,.18)'; rc.beginPath(); rc.arc(x, y, reach * k, 0, 7); rc.arc(x, y, R1 * k, 0, 7, true); rc.fill('evenodd');
      rc.strokeStyle = RED; rc.setLineDash([6, 4]); rc.beginPath(); rc.arc(x, y, reach * k, 0, 7); rc.stroke(); rc.setLineDash([]);
      rc.fillStyle = 'rgba(30,58,107,.28)'; rc.strokeStyle = PEN; rc.beginPath(); rc.arc(x, y, R1 * k, 0, 7); rc.fill(); rc.stroke();
      rc.fillStyle = PAPER; rc.strokeStyle = INK; rc.lineWidth = 1.5; rc.fillRect(x - k / 2, y - k / 2, k, k); rc.strokeRect(x - k / 2, y - k / 2, k, k);
    };
    // A dark cell whose whole disc is dark: the middle of a mark. The middle of the patch if there is none.
    var centre = function () {
      var c = model.cells, best = [n >> 1, n >> 1], bestD = 1e9;
      for (var y = 3; y < n - 3; y++) for (var x = 3; x < n - 3; x++) {
        if (!c[y * n + x] || !c[(y - 2) * n + x] || !c[(y + 2) * n + x] || !c[y * n + x - 2] || !c[y * n + x + 2]) continue;
        var d = Math.abs(x - n / 2) + Math.abs(y - n / 2);
        if (d < bestD) { bestD = d; best = [x, y]; }
      }
      return best;
    };
    rule.parentNode.addEventListener('pointermove', function (e) {
      var r = patch.getBoundingClientRect();
      at = [Math.floor((e.clientX - r.left) / r.width * n), Math.floor((e.clientY - r.top) / r.height * n)]; drawRule();
    });
    rule.parentNode.addEventListener('pointerleave', function () { at = null; drawRule(); });
    var start = function () {
      var reach = +reachIn.value, strength = +strengthIn.value;
      $('[data-val="reach"]', box).textContent = reach + ' cells';
      $('[data-val="strength"]', box).textContent = strength.toFixed(2);
      model = new Young(n, reach, strength); t = 0; draw(); drawRule();
      if (still) { while (t++ < 12) model.step(); finish(); } else run.start();
    };
    var finish = function () { draw(); drawRule(); out.textContent = say(+reachIn.value, +strengthIn.value, model.dark()); };
    var run = loop(box, function () {
      model.step(); draw();
      if (++t >= 12) { finish(); return false; }
    });
    [reachIn, strengthIn].forEach(function (inp) { inp.addEventListener('input', start); });
    hold(box, out, [say(10, 2, 0.5).replace('stripes and mazes', 'all dark: the hold-back is too weak to leave gaps')]);
    model = new Young(n, +reachIn.value, +strengthIn.value);
    for (t = 0; t < 12; t++) model.step();
    draw(); drawRule(); out.textContent = say(+reachIn.value, +strengthIn.value, model.dark());
  });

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

  // Figure: the two stages of a tabby coat, three panels drawn from one run of the dish's model. Not interactive.
  $$('[data-fig="stages"]').forEach(function (box) {
    var canv = $$('canvas', box), W = canv[0].width, H = canv[0].height;
    var G = 60, R = 40, dish = new Dish(G, R);
    dish.f = 0.0545; dish.k = 0.062; dish.ax = 4; dish.seed(24, 2, rng(3)); dish.step(2500);
    var v = function (x, y) { return Math.min(1, dish.B[Math.min(R - 1, Math.floor(y / H * R)) * G + Math.min(G - 1, Math.floor(x / W * G))] * 3); };
    canv.forEach(function (canvas, n) {
      var c = canvas.getContext('2d'), x, y, val;
      if (n === 0) {
        var img = c.createImageData(W, H), d = img.data;
        for (y = 0; y < H; y++) for (x = 0; x < W; x++) { val = v(x, y); var o = 4 * (y * W + x); d[o] = 251 - val * 160; d[o + 1] = 246 - val * 140; d[o + 2] = 238 - val * 90; d[o + 3] = 255; }
        c.putImageData(img, 0, 0); return;
      }
      for (y = 6; y < H; y += 10) for (x = 6 + (y / 10 % 2) * 5; x < W; x += 10) {
        val = v(x, y); c.beginPath();
        if (n === 1) { c.arc(x, y, 3, 0, 7); c.lineWidth = 1.2; c.strokeStyle = PEN; if (val > 0.45) { c.fillStyle = PEN; c.fill(); } c.stroke(); }
        else { c.moveTo(x, y); c.lineTo(x + 7, y - 9); c.lineWidth = 2.6; c.lineCap = 'round'; c.strokeStyle = val > 0.45 ? '#2b2118' : '#c9a46c'; c.stroke(); }
      }
    });
  });

  // ---------- Cat composer ----------
  // Three settings, one per mechanism: pigment (and the X mosaic), the tabby pattern, white spotting.
  var COLORS = { black: ['#1f1b18', '#9a8466'], grey: ['#545c66', '#b7babe'], orange: ['#b4561e', '#eab070'], tortie: ['#1f1b18', '#9a8466'] };
  var PATTERNS = { mackerel: [0.0545, 0.062, 4], blotched: [0.029, 0.057, 1], spotted: [0.03, 0.062, 1], ticked: null };
  // A sitting cat, body to the right, in a 160 x 160 box: body, head, ears, then the tail as a thick stroke. With
  // grow > 0 every part is drawn that much bigger, which gives the outline.
  function catShape(c, s, grow) {
    grow = grow || 0;
    c.save(); c.scale(s / 160, s / 160); c.lineWidth = grow; c.lineJoin = 'round';
    var part = function (path) { c.fill(path); if (grow) c.stroke(path); };
    part(new Path2D('M50 64 C38 84 36 116 40 150 L118 150 C134 150 138 126 127 106 C117 88 94 74 72 62 Z'));
    var head = new Path2D(); head.ellipse(56, 46, 22, 19, 0, 0, 7); part(head);
    part(new Path2D('M37 38 L35 13 L53 29 Z')); part(new Path2D('M59 28 L75 12 L77 38 Z'));
    c.lineWidth = 11 + grow; c.lineCap = 'round';
    c.stroke(new Path2D('M114 147 C140 153 154 146 151 124 C150 114 144 108 141 102'));
    c.restore();
  }
  $$('[data-fig="cat"]').forEach(function (box) {
    // The coat is computed on a 160 x 160 grid (fur), then drawn smooth on the bigger visible canvas, with an
    // outline, a soft shadow on the ground, a little shading and the face on top.
    var S = 160, canvas = $('canvas', box), c = canvas.getContext('2d'), out = $('.fig-foot output', box), D = canvas.width;
    var fur = document.createElement('canvas'); fur.width = fur.height = S;
    var fc = fur.getContext('2d');
    var off = document.createElement('canvas'); off.width = off.height = S;
    var oc = off.getContext('2d'); oc.fillStyle = oc.strokeStyle = '#000'; catShape(oc, S);
    var alpha = oc.getImageData(0, 0, S, S).data, mask = new Uint8Array(S * S);
    for (var i = 0; i < S * S; i++) mask[i] = alpha[4 * i + 3] > 128 ? 1 : 0;
    var state = { color: 'black', pattern: 'mackerel', white: 0 };
    var q = new URLSearchParams(location.search).get('cat');
    if (q) q.split(';').forEach(function (kv) { var p = kv.split(':'); if (p[0] in state) state[p[0]] = p[0] === 'white' ? +p[1] || 0 : p[1]; });
    if (!COLORS[state.color]) state.color = 'black';
    if (!(state.pattern in PATTERNS)) state.pattern = 'mackerel';
    var dish = null, frames = 0;
    var noise = function (seed, cell) {
      var r = rng(seed), g = Math.ceil(S / cell) + 2, vals = [];
      for (var j = 0; j < g * g; j++) vals.push(r());
      return function (x, y) {
        var gx = x / cell, gy = y / cell, x0 = Math.floor(gx), y0 = Math.floor(gy), tx = gx - x0, ty = gy - y0;
        var s = function (a, b) { return vals[(b + 1) * g + a + 1]; };
        tx = tx * tx * (3 - 2 * tx); ty = ty * ty * (3 - 2 * ty);
        return (s(x0, y0) * (1 - tx) + s(x0 + 1, y0) * tx) * (1 - ty) + (s(x0, y0 + 1) * (1 - tx) + s(x0 + 1, y0 + 1) * tx) * ty;
      };
    };
    var hex = function (h) { return [1, 3, 5].map(function (o) { return parseInt(h.slice(o, o + 2), 16); }); };
    var wn = noise(3, 18), pn = noise(9, 28), tick = noise(21, 2);
    var rebuild = function () {
      var p = PATTERNS[state.pattern];
      if (!p) { dish = null; render(); save(); return; }
      dish = new Dish(S, S, mask); dish.f = p[0]; dish.k = p[1]; dish.ay = p[2];
      dish.seed(70, 2, rng(5)); frames = 0; run.start();
    };
    var render = function () {
      var img = fc.createImageData(S, S), d = img.data, pal = COLORS[state.color], tortie = state.color === 'tortie';
      var dark = hex(pal[0]), light = hex(pal[1]), dark2 = hex(COLORS.orange[0]), light2 = hex(COLORS.orange[1]);
      for (var y = 0; y < S; y++) for (var x = 0; x < S; x++) {
        var j = y * S + x, o = 4 * j;
        if (!mask[j]) { d[o + 3] = 0; continue; }
        var val;
        if (!dish) val = 0.25 + 0.3 * tick(x, y);
        else { val = Math.min(1, dish.B[j] * 3.2); val = val * val * (3 - 2 * val); }
        var orange = tortie && pn(x, y) > 0.5, dk = orange ? dark2 : dark, lt = orange ? light2 : light;
        var col = [0, 1, 2].map(function (n) { return lt[n] + (dk[n] - lt[n]) * val; });
        var whiteness = 0.65 * (y / S) + 0.35 * wn(x, y) + (x > 40 && x < 80 && y > 60 && y < 110 ? 0.15 : 0);
        if (whiteness > 1.05 - state.white) col = [250, 248, 244];
        d[o] = col[0]; d[o + 1] = col[1]; d[o + 2] = col[2]; d[o + 3] = 255;
      }
      fc.putImageData(img, 0, 0);
      // Shading on the fur only: light from the top left, a shadow under the head.
      fc.globalCompositeOperation = 'source-atop';
      var g = fc.createLinearGradient(30, 20, 140, 150); g.addColorStop(0, 'rgba(255,255,255,.10)'); g.addColorStop(1, 'rgba(0,0,0,.22)');
      fc.fillStyle = g; fc.fillRect(0, 0, S, S);
      var r = fc.createRadialGradient(60, 68, 2, 60, 68, 20); r.addColorStop(0, 'rgba(0,0,0,.22)'); r.addColorStop(1, 'rgba(0,0,0,0)');
      fc.fillStyle = r; fc.fillRect(0, 0, S, S);
      fc.globalCompositeOperation = 'source-over';

      c.clearRect(0, 0, D, D);
      c.save(); c.scale(D / S, D / S);
      c.fillStyle = 'rgba(60,45,30,.16)'; c.beginPath(); c.ellipse(94, 151, 64, 5, 0, 0, 7); c.fill();
      c.restore();
      c.fillStyle = c.strokeStyle = '#2a2420'; catShape(c, D, 3);
      c.save(); c.translate(0, D / S); catShape(c, D, 2.5); c.restore();
      c.imageSmoothingEnabled = true; c.drawImage(fur, 0, 0, D, D);
      c.save(); c.scale(D / S, D / S); face(d); c.restore();
    };
    // Details in the 160 grid: inner ears, front legs, eyes, nose, mouth and whiskers. The lines take the colour
    // that contrasts with the fur under the mouth, so they show on a black cat and on a white one.
    var face = function (d) {
      var o = 4 * (55 * S + 56), lum = 0.3 * d[o] + 0.6 * d[o + 1] + 0.1 * d[o + 2], ink = lum > 110 ? '#2a1f1a' : '#e9dccb';
      c.fillStyle = 'rgba(217,140,140,.65)';
      c.fill(new Path2D('M40 34 L39 20 L49 29 Z')); c.fill(new Path2D('M63 29 L72 19 L73 34 Z'));
      c.strokeStyle = 'rgba(42,36,32,.45)'; c.lineWidth = 1.2; c.lineCap = 'round';
      c.beginPath(); c.moveTo(58, 112); c.quadraticCurveTo(61, 132, 59, 150); c.stroke();
      c.beginPath(); c.moveTo(46, 150); c.lineTo(46, 147); c.moveTo(52, 150); c.lineTo(52, 147); c.moveTo(66, 150); c.lineTo(66, 147); c.stroke();
      [48, 64].forEach(function (x) {
        c.fillStyle = '#c9b458'; c.beginPath(); c.ellipse(x, 43, 4.6, 3.4, 0, 0, 7); c.fill();
        c.strokeStyle = ink; c.lineWidth = 0.8; c.stroke();
        c.fillStyle = '#1a1714'; c.beginPath(); c.ellipse(x, 43, 1.3, 3, 0, 0, 7); c.fill();
        c.fillStyle = '#fff'; c.beginPath(); c.arc(x + 1.4, 41.8, 0.8, 0, 7); c.fill();
      });
      c.fillStyle = '#d98c8c'; c.beginPath(); c.moveTo(53, 50); c.lineTo(59, 50); c.lineTo(56, 53.5); c.closePath(); c.fill();
      c.strokeStyle = ink; c.lineWidth = 1.1; c.beginPath();
      c.moveTo(56, 53.5); c.lineTo(56, 55.5);
      c.moveTo(56, 55.5); c.quadraticCurveTo(54, 58, 51.5, 56.5);
      c.moveTo(56, 55.5); c.quadraticCurveTo(58, 58, 60.5, 56.5);
      c.stroke();
      c.lineWidth = 0.5; c.globalAlpha = 0.8; c.beginPath();
      [[49, 53, 31, 49], [49, 54.5, 30, 54.5], [49, 56, 31, 60], [63, 53, 81, 49], [63, 54.5, 82, 54.5], [63, 56, 81, 60]].forEach(function (w) {
        c.moveTo(w[0], w[1]); c.lineTo(w[2], w[3]);
      });
      c.stroke(); c.globalAlpha = 1;
    };
    var describe = function () {
      var white = state.white > 0.2, coat = state.color === 'tortie' ? (white ? 'calico' : 'tortoiseshell') : state.color + (white ? ' and white' : '');
      return 'Your cat: ' + coat + ', ' + (state.pattern === 'ticked' ? 'ticked' : state.pattern + ' tabby') + '.' +
        (state.color === 'tortie' ? ' Almost always a female: the mosaic needs two X chromosomes.' : '');
    };
    var save = function () {
      history.replaceState(null, '', '?cat=' + encodeURIComponent('color:' + state.color + ';pattern:' + state.pattern + ';white:' + state.white) + location.hash);
    };
    var run = loop(box, function () {
      dish.step(still ? 3000 : 40); render();
      if (still || ++frames > 90) { save(); return false; }
    });
    var white = $('input[data-p="white"]', box), whiteOut = white.parentNode.querySelector('output');
    var sync = function () {
      choose(box, state.color, 'data-color'); choose(box, state.pattern, 'data-pattern');
      white.value = state.white; whiteOut.textContent = Math.round(state.white * 100) + '%';
      out.textContent = describe();
    };
    $$('[data-color]', box).forEach(function (b) { b.addEventListener('click', function () { state.color = b.dataset.color; sync(); render(); save(); }); });
    $$('[data-pattern]', box).forEach(function (b) { b.addEventListener('click', function () { state.pattern = b.dataset.pattern; sync(); rebuild(); }); });
    white.addEventListener('input', function () { state.white = +white.value; sync(); render(); });
    white.addEventListener('change', save);
    $('[data-action="random"]', box).addEventListener('click', function () {
      var pick = function (o) { var k = Object.keys(o); return k[Math.floor(Math.random() * k.length)]; };
      state.color = pick(COLORS); state.pattern = pick(PATTERNS); state.white = Math.random() < 0.5 ? 0 : Math.round(Math.random() * 20) / 20;
      sync(); rebuild();
    });
    $('[data-action="save"]', box).addEventListener('click', function () {
      var a = document.createElement('a'); a.download = 'my-cat.png'; a.href = canvas.toDataURL('image/png'); a.click();
    });
    var all = [];
    Object.keys(COLORS).forEach(function (col) { Object.keys(PATTERNS).forEach(function (pat) { [0, 1].forEach(function (w) {
      var keep = { color: state.color, pattern: state.pattern, white: state.white };
      state.color = col; state.pattern = pat; state.white = w; all.push(describe()); Object.assign(state, keep);
    }); }); });
    hold(box, out, all);
    sync(); rebuild();
  });
})();

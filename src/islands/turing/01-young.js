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
    var finish = function () { draw(); drawRule(); if (out) out.textContent = say(+reachIn.value, +strengthIn.value, model.dark()); };
    var run = loop(box, function () {
      model.step(); draw();
      if (++t >= 12) { finish(); return false; }
    });
    [reachIn, strengthIn].forEach(function (inp) { inp.addEventListener('input', start); });
    hold(box, out, [say(10, 2, 0.5).replace('stripes and mazes', 'all dark: the hold-back is too weak to leave gaps')]);
    model = new Young(n, +reachIn.value, +strengthIn.value);
    for (t = 0; t < 12; t++) model.step();
    draw(); drawRule(); if (out) out.textContent = say(+reachIn.value, +strengthIn.value, model.dark());
  });

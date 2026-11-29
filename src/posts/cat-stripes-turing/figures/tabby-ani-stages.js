// tabby-ani-stages: a figure of ../index.md.
  // Figure: the two stages of a tabby coat, three panels drawn from one run of the dish's model; the
  // three are stacked and shown one at a time.
  $$('[data-fig="tabby-ani-stages"]').forEach(function (box) {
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

  // One stage at a time, fading from one to the next.
  $$('[data-fig="stages]').forEach(function (box) {
    var canv = $$('canvas', box), steps = $$('.anim-steps li', box), pause = $('[data-action="pause"]', box), n = 0, timer = 0;
    var show = function (i) { n = i; canv.forEach(function (c, j) { c.style.opacity = j === n ? 1 : 0; }); mark(steps, n); };
    var start = function () { timer = setInterval(function () { show((n + 1) % 3); }, 3500); pause.textContent = 'pause'; };
    show(0);
    pause.addEventListener('click', function () {
      if (still) { show((n + 1) % 3); return; }
      if (timer) { clearInterval(timer); timer = 0; pause.textContent = 'play'; } else start();
    });
    if (still) pause.textContent = 'next'; else start();
  });

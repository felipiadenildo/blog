  // ---------- Animated sketches ----------
  // A sketch whose curves move: frame(t) draws the moment t seconds into a cycle of `period` seconds. It runs only
  // on screen, has pause, and under reduced motion it starts paused on its last frame.
  function animate(box, period, frame) {
    var pause = $('[data-action="pause"]', box), t0 = 0, held = period - 0.01, t = held;
    var run = loop(box, function () { t = ((performance.now() - t0) / 1000) % period; frame(t); });
    var play = function () { t0 = performance.now() - (t === held ? 0 : t) * 1000; run.start(); pause.textContent = 'pause'; };
    frame(held);
    pause.addEventListener('click', function () { if (run.on) { run.stop(); pause.textContent = 'play'; } else play(); });
    if (still) pause.textContent = 'play'; else play();
  }
  var gauss = function (x, c, w) { return Math.exp(-Math.pow((x - c) / w, 2) / 2); };
  var ease = function (a) { a = Math.max(0, Math.min(1, a)); return a * a * (3 - 2 * a); };
  // Marks the step of the list under an animation that the picture is showing.
  var mark = function (items, n) { items.forEach(function (li, i) { li.classList.toggle('now', i === n); }); };
  var points = function (xs, f) { return xs.map(function (x) { return x + ',' + f(x).toFixed(1); }).join(' '); };

  // Figure: one substance that only spreads, beside two that react and spread.
  $$('[data-fig="ink"]').forEach(function (box) {
    $$('polyline:not([data-curve])', box).forEach(function (p) { p.style.display = 'none'; });
    $$('.trail-label', box).forEach(function (g) { g.style.display = 'none'; });
    var ink = $('[data-curve="ink"]', box), tur = $('[data-curve="turing"]', box);
    var xs = [], noise = [], r = rng(3);
    for (var i = 0; i <= 100; i++) { xs.push(i * 3.4); noise.push((r() - 0.5) * 6); }
    animate(box, 6, function (t) {
      var a = ease(t / 4.5), s = 8 + 52 * a, amp = 90 * 8 / s;
      ink.setAttribute('points', xs.map(function (x) { return (20 + x).toFixed(1) + ',' + (142 - amp * gauss(x, 170, s)).toFixed(1); }).join(' '));
      tur.setAttribute('points', xs.map(function (x, i) {
        var c = 0.5 + 0.5 * Math.cos(2 * Math.PI * (x - 30) / 68);
        return (400 + x).toFixed(1) + ',' + ((1 - a) * (138 + noise[i]) + a * (140 - 90 * Math.pow(c, 4))).toFixed(1);
      }).join(' '));
    });
  });

  // Figure: activate near, inhibit far, on one line of tissue, in three moments that blend into each other.
  $$('[data-fig="activate"]').forEach(function (box) {
    var act = $('[data-curve="act"]', box), inh = $('[data-curve="inh"]', box), reach = $('[data-part="reach"]', box), steps = $$('.anim-steps li', box);
    var base = 156, xs = [];
    for (var x = 0; x <= 760; x += 4) xs.push(x);
    var F = [
      { a: function (x) { return 10 + 22 * gauss(x, 380, 14); }, i: function () { return 16; } },
      { a: function (x) { return 8 + 110 * gauss(x, 380, 16); }, i: function (x) { return 12 + 44 * gauss(x, 380, 90); } },
      { a: function (x) { return 6 + 112 * gauss(x, 380, 16) + 98 * (gauss(x, 140, 16) + gauss(x, 620, 16)); },
        i: function (x) { return 14 + 30 * (gauss(x, 380, 90) + gauss(x, 140, 90) + gauss(x, 620, 90)); } }];
    // Seconds: hold, blend, hold, blend, hold.
    var marks = [1, 2.6, 3.6, 5.2, 8];
    animate(box, 8, function (t) {
      var k = t < marks[0] ? [0, 0, 0] : t < marks[1] ? [0, 1, ease((t - marks[0]) / 1.6)] : t < marks[2] ? [1, 1, 0] : t < marks[3] ? [1, 2, ease((t - marks[2]) / 1.6)] : [2, 2, 0];
      var A = F[k[0]], B = F[k[1]], m = k[2];
      act.setAttribute('points', points(xs, function (x) { return base - ((1 - m) * A.a(x) + m * B.a(x)); }));
      inh.setAttribute('points', points(xs, function (x) { return base - ((1 - m) * A.i(x) + m * B.i(x)); }));
      mark(steps, m > 0.5 ? k[1] : k[0]);
      reach.style.opacity = k[0] === 2 ? 1 : k[1] === 2 ? m : 0;
    });
  });

  // Figure: the two stages of a coat in one frame that fades from one stage to the next.
  $$('[data-fig="stages"][data-cycle]').forEach(function (box) {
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

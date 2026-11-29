// tabby-ani-activate: a figure of ../index.md.
  // Figure: activate near, inhibit far, on one line of tissue, in three moments that blend into each other.
  $$('[data-fig="tabby-ani-activate"]').forEach(function (box) {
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

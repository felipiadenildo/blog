// tabby-ani-ink: a figure of ../index.md.
  // Figure: one substance that only spreads, beside two that react and spread.
  $$('[data-fig="tabby-ani-ink"]').forEach(function (box) {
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

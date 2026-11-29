// tabby-lib-animate: shared by the figures of ../index.md.
// The clock of the animated sketches (tabby-ani-ink, tabby-ani-activate) and the marked step under them (also
// tabby-ani-stages).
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

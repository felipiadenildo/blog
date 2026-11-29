// tabby-lab-cat: a figure of ../index.md.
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
  $$('[data-fig="tabby-lab-cat"]').forEach(function (box) {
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
    Object.keys(COLORS).forEach(function (col) {
      Object.keys(PATTERNS).forEach(function (pat) {
        [0, 1].forEach(function (w) {
          var keep = { color: state.color, pattern: state.pattern, white: state.white };
          state.color = col; state.pattern = pat; state.white = w; all.push(describe()); Object.assign(state, keep);
        });
      });
    });
    hold(box, out, all);
    sync(); rebuild();
  });

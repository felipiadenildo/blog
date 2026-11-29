  // ---------- Scribbles ----------

  // Pencil doodles anywhere outside the text column and the margin notes, as in a used notebook. Which doodle,
  // where, how big and how tilted come from the page address, so a page looks the same on every visit. The sticky
  // contents list passes over them: whatever it covers fades out while it is there.
  var SCRIBBLES = ['edit-pencil', 'send-email-paper-plane-1', 'shape-cube', 'music-clef', 'design-process-pen-idea',
    'link-paperclip', 'ruler-t', 'text-formating-eraser-2', 'plugin-jigsaw-puzzle', 'multimedia-controls-loop-arrow',
    'board-game-dice-pawn', 'book-flip-page', 'time-hourglass-triangle', 'alert-alarm-clock', 'calendar-date',
    'party-balloon', 'board-game-chess-figures', 'card-game-symbols', 'accounting-calculator', 'accounting-abacus',
    'color-palette', 'copy-paste-cut-scissors', 'office-tape-2', 'music-note-1', 'smiley-thumbs-up', 'fireworks-2',
    'camera', 'headphones-1', 'learning-programming-flag', 'business-metaphor-boat-success', 'smiley-shine-big-eyes',
    'book-bookmark'];
  var doodleBase = (($('link[rel="icon"]') || {}).href || '').replace(/favicon\.svg$/, 'doodles/');
  function seeded(text) {
    var h = 2166136261;
    for (var i = 0; i < text.length; i++) { h ^= text.charCodeAt(i); h = Math.imul(h, 16777619); }
    return function () {   // mulberry32
      h |= 0; h = h + 0x6D2B79F5 | 0;
      var t = Math.imul(h ^ h >>> 15, 1 | h);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function pageBox(el, pad) {
    var r = el.getBoundingClientRect();
    return { left: r.left + scrollX - pad, right: r.right + scrollX + pad, top: r.top + scrollY - pad, bottom: r.bottom + scrollY + pad };
  }
  function scribble() {
    $$('.scribble').forEach(function (s) { s.remove(); });
    var body = $('.post-body');
    if (!body || !doodleBase || innerWidth <= 62 * 16) return;
    var rand = seeded(location.pathname);
    var br = pageBox(body, 0), edge = 10;
    var sides = [{ l: edge, r: br.left - 28 }, { l: br.right + 28, r: innerWidth + scrollX - edge - 16 }]
      .filter(function (s) { return s.r - s.l >= 40; });
    var taken = $$('.to-margin, .side-note, .feedback-reply, .post-head, .card.placed, .doodle:not(.collides), .code.over, .series-box, .toc details, .topbar')
      .map(function (el) { return pageBox(el, 18); });
    var top = br.top, bottom = br.bottom, last = -1;
    for (var y = top + 120 + rand() * 200; y < bottom - 80; y += 240 + rand() * 360) {
      sides.forEach(function (side) {
        var place = rand() < 0.62, size = 26 + rand() * 84, x = side.l + rand() * Math.max(0, side.r - side.l - size);
        var yy = y + rand() * 160, rot = -40 + rand() * 80, alpha = 0.26 + rand() * 0.2, pick = Math.floor(rand() * SCRIBBLES.length);
        if (!place || size > side.r - side.l) return;
        if (pick === last) pick = (pick + 1) % SCRIBBLES.length;
        var box = { left: x, right: x + size, top: yy, bottom: yy + size };
        if (taken.some(function (q) { return box.left < q.right && box.right > q.left && box.top < q.bottom && box.bottom > q.top; })) return;
        last = pick;
        taken.push({ left: x - 18, right: x + size + 18, top: yy - 18, bottom: yy + size + 18 });
        var d = document.createElement('span');
        d.className = 'scribble';
        d.setAttribute('aria-hidden', 'true');
        d.style.cssText = 'left:' + x.toFixed(0) + 'px;top:' + yy.toFixed(0) + 'px;width:' + size.toFixed(0) + 'px;height:' + size.toFixed(0) +
          'px;rotate:' + rot.toFixed(0) + 'deg;opacity:' + alpha.toFixed(2) + ';--src:url(' + doodleBase + SCRIBBLES[pick] + '.svg)';
        document.body.appendChild(d);
      });
    }
    underToc();
  }
  var tocBox = $('.toc details');
  function underToc() {
    var t = tocBox && innerWidth > 78 * 16 ? tocBox.getBoundingClientRect() : null;
    $$('.scribble, .doodle-anchor.left .doodle').forEach(function (d) {
      var r = d.getBoundingClientRect();
      d.classList.toggle('under', !!t && r.left < t.right + 6 && r.right > t.left - 6 && r.top < t.bottom + 6 && r.bottom > t.top - 6);
    });
  }
  addEventListener('scroll', function () { requestAnimationFrame(underToc); }, { passive: true });

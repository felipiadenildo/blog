  // ---------- Margin column ----------

  // A doodle never covers anything: one that comes near a note, the post-it, an open card, another doodle or the
  // window edge is left out.
  function checkDoodles() {
    var others = $$('.to-margin, .side-note, .post-head .sticky, .card.placed');
    var placed = [];
    $$('.doodle').forEach(function (d) {
      d.classList.remove('collides');
      var r = d.getBoundingClientRect();
      if (!r.width) return;
      var hit = others.map(function (o) { return o.getBoundingClientRect(); }).concat(placed).some(function (q) {
        return r.left < q.right + 8 && r.right > q.left - 8 && r.top < q.bottom + 8 && r.bottom > q.top - 8;
      });
      if (hit || r.right > innerWidth - 8 || r.left < 8) d.classList.add('collides'); else placed.push(r);
    });
  }

  // Term cards open beside the term: in the margin column, or under the term when there is no margin column.
  function placeCard(btn, card) {
    var body = (btn.closest('.post-body') || document.body).getBoundingClientRect(), b = btn.getBoundingClientRect();
    var wide = innerWidth > 62 * 16;
    var top = wide ? b.top - 6 : b.bottom + 8;
    if (wide) $$('.to-margin, .side-note').forEach(function (n) {
      var r = n.getBoundingClientRect();
      if (r.bottom > top && r.top < top + 120) top = r.bottom + 10;
    });
    card.classList.add('placed');
    card.style.left = (wide ? body.right + 35 : body.left) + scrollX + 'px';
    card.style.top = top + scrollY + 'px';
    card.style.width = wide ? '15rem' : body.width + 'px';
  }
  $$('.term').forEach(function (btn) {
    var card = document.getElementById(btn.getAttribute('popovertarget'));
    if (!card) return;
    card.addEventListener('toggle', function (e) {
      if (e.newState === 'open') placeCard(btn, card); else card.classList.remove('placed');
      checkDoodles();
      scribble();
    });
    addEventListener('resize', function () { if (card.matches(':popover-open')) placeCard(btn, card); });
  });

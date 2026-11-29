// elm-cod-expand: expand: only on code that scrolls sideways. On wide screens the block grows over the contents and margin columns
  // and is laid over the text below it (a negative bottom margin cancels the extra height), so nothing on the page
  // moves. On narrow screens it only wraps, in place.
  function checkCode() {
    $$('.code').forEach(function (c) {
      var btn = $('.expand', c), pre = $('pre', c);
      if (!btn || !pre) return;
      btn.hidden = !c.classList.contains('wide') && pre.scrollWidth <= pre.clientWidth + 1;
    });
  }
  function setWide(c, on) {
    var btn = $('.expand', c);
    if (on === c.classList.contains('wide')) return;
    if (on && innerWidth > 78 * 16) {
      var before = c.offsetHeight, margin = parseFloat(getComputedStyle(c).marginBottom);
      c.classList.add('wide', 'over');
      c.style.marginBottom = (margin - (c.offsetHeight - before)) + 'px';
    } else {
      c.classList.toggle('wide', on);
      c.classList.remove('over');
      c.style.marginBottom = '';
    }
    btn.setAttribute('aria-expanded', String(on));
    btn.textContent = on ? 'collapse' : 'expand';
    layout();
  }
  $$('.code .expand').forEach(function (btn) {
    btn.addEventListener('click', function (e) { e.stopPropagation(); setWide(btn.closest('.code'), !btn.closest('.code').classList.contains('wide')); });
  });
  document.addEventListener('click', function (e) {
    $$('.code.over').forEach(function (c) { if (!c.contains(e.target)) setWide(c, false); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') $$('.code.over').forEach(function (c) { setWide(c, false); });
  });

  $$('.sticker').forEach(function (s) {
    s.addEventListener('click', function () {
      var card = s.closest('.reveal');
      card.classList.add('peeled');
      $('.answer', card).focus();
    });
  });

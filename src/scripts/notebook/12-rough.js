  // ---------- Hand-drawn marks (rough-notation), decoration only ----------

  function drawMarks() {
    if (!window.RoughNotation) return;
    var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    $$('[data-mark]').forEach(function (el) {
      RoughNotation.annotate(el, { type: el.dataset.mark, color: '#a8321f', padding: [2, 8], animate: !still }).show();
    });
  }

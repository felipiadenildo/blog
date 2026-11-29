// pag-passes: layout passes.

  function layout() {
    if (toc) toc.open = innerWidth > 78 * 16;
    reserveHeights();
    checkCode();
    snapToRules();
    alignToRules();
    checkDoodles();
    scribble();
  }
  // After the scripts of the posts' figures (deferred, so they run before DOMContentLoaded) have registered their figures.
  document.addEventListener('DOMContentLoaded', function () { document.fonts.ready.then(layout); });
  addEventListener('resize', function () { $$('.code.over').forEach(function (c) { setWide(c, false); }); layout(); });
  $$('img').forEach(function (img) { if (!img.complete) img.addEventListener('load', layout); });
  addEventListener('load', function () { layout(); drawMarks(); });

  // The page corners (previous and next post) appear only when the reader reaches the end of the page.
  var atEnd = function () {
    var end = scrollY + innerHeight >= document.documentElement.scrollHeight - innerHeight * 0.6;
    document.body.classList.toggle('at-end', end);
  };
  addEventListener('scroll', function () { requestAnimationFrame(atEnd); }, { passive: true });
  atEnd();

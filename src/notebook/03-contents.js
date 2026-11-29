  // ---------- Contents ----------

  var toc = $('#toc-details');
  var links = $$('.toc a');
  var heads = links.map(function (a) { return document.getElementById(decodeURIComponent(a.hash.slice(1))); });
  function markCurrent() {
    var current = 0;
    heads.forEach(function (h, i) { if (h && h.getBoundingClientRect().top < innerHeight * 0.3) current = i; });
    links.forEach(function (a, i) { a.setAttribute('aria-current', String(i === current)); });
  }
  if (links.length) {
    addEventListener('scroll', function () { requestAnimationFrame(markCurrent); }, { passive: true });
    markCurrent();
  }

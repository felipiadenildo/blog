// pag-links: the # of a heading and the label of a figure, table or listing copy a link to that spot, to cite it or point
  // at it in a comment. The link still jumps there as usual.
  $$('h2 .anchor, .fig-label').forEach(function (a) {
    a.addEventListener('click', function () { copyText(location.origin + location.pathname + a.hash, LINK_COPIED); });
  });
  $$('[data-copy-link]').forEach(function (b) {
    b.addEventListener('click', function () { copyText(b.dataset.copyLink, LINK_COPIED); });
  });
  $$('[data-share]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (navigator.share) navigator.share({ title: b.dataset.title, url: b.dataset.url }).catch(function () {});
      else copyText(b.dataset.url, LINK_COPIED);
    });
  });

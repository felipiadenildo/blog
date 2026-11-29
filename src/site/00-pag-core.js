// pag-core: the page's scripts. Every page works without them; they add the alignment to the ruled lines and the
// behaviour of the figures. Each part starts only if its element is on the page.

  var LH = 28;
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return [].slice.call((root || document).querySelectorAll(sel)); };

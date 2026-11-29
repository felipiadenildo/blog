// Felipi's Notebook: layout helpers and the interactive figures. Every page works without this file; it adds the
// alignment to the ruled lines and the behavior of the figures. Each figure starts only if its element is on the page.

  var LH = 28;
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return [].slice.call((root || document).querySelectorAll(sel)); };

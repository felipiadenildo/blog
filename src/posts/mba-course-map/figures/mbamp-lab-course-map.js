// mbamp-lab-course-map: a figure of ../index.md.
// Course map: choosing a cell of the dot map names its subjects in the figure's foot.
  var N = window.Notebook, $ = N.$, $$ = N.$$;
  var box = $('[data-fig="mbamp-lab-course-map"]');
  if (!box) return;
  var out = $('output', box);
  var cells = $$('.cell', box);
  var current = null;

  function show(i) {
    current = i;
    cells.forEach(function (c, k) { c.setAttribute('aria-pressed', String(k === i)); });
    if (i === null) { out.textContent = 'No cell chosen.'; return; }
    var c = cells[i];
    out.textContent = c.dataset.where + ': ' + c.dataset.names.split('; ').join(', ') + '.';
  }

  cells.forEach(function (c, k) {
    c.addEventListener('click', function () { show(current === k ? null : k); });
  });
  $('[data-action="clear"]', box).addEventListener('click', function () { show(null); });
  // For the one-height rule: the empty state and the cell with the longest list.
  var longest = cells.reduce(function (best, c, k) { return c.dataset.names.length > cells[best].dataset.names.length ? k : best; }, 0);
  N.figures.push({ box: box, states: [null, longest], show: show, save: function () { return current; } });

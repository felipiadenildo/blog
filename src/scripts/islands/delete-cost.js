// What one delete costs: step 1 sets the pages on screen, step 2 deletes a task and fills the request log. The
// pages can be changed afterwards to compare. The HTML holds the state after a delete with 3 pages.
// Loaded only on pages with data-island="delete-cost"; the helpers come from notebook.js.
(function () {
  var N = window.Notebook, $ = N.$, $$ = N.$$;
  var cost = $('[data-island="delete-cost"]');
  if (cost) {
    var c = { pages: 3, deleted: false };
    var drawCost = function (st) {
      var rows = [];
      if (st.deleted) {
        rows.push('<tr><td>tasks.delete</td><td>mutation</td><td class="ok">ok</td></tr>');
        for (var i = 1; i <= st.pages; i++) rows.unshift('<tr><td>tasks.list</td><td>query</td><td class="ok">ok, page ' + i + '</td></tr>');
      } else rows.push('<tr><td colspan="3" class="empty">no requests yet</td></tr>');
      $('tbody', cost).innerHTML = rows.join('');
      $$('.pages span', cost).forEach(function (p, i) { p.hidden = i >= st.pages; });
      $('output', cost).textContent = st.deleted
        ? (st.pages + 1) + ' requests: the delete, then ' + st.pages + ' tasks.list, one per page on screen, one after another. Change the pages to compare.'
        : st.pages + (st.pages === 1 ? ' page is' : ' pages are') + ' on screen. Now delete a task.';
      $$('[data-pages]', cost).forEach(function (b) { b.setAttribute('aria-pressed', String(Number(b.dataset.pages) === st.pages)); });
      $('[data-action="delete"]', cost).disabled = st.deleted;
      $('[data-action="reset"]', cost).disabled = !st.deleted;
      N.markSteps(cost, [st.deleted, st.deleted], st.deleted ? 0 : 1);
    };
    $$('[data-pages]', cost).forEach(function (b) {
      b.addEventListener('click', function () { c.pages = Number(b.dataset.pages); drawCost(c); });
    });
    $('[data-action="delete"]', cost).addEventListener('click', function () { c.deleted = true; drawCost(c); });
    $('[data-action="reset"]', cost).addEventListener('click', function () { c.deleted = false; drawCost(c); });
    var costStates = [];
    [1, 2, 3, 4].forEach(function (n) { costStates.push({ pages: n, deleted: false }, { pages: n, deleted: true }); });
    N.figures.push({ box: cost, states: costStates, show: drawCost, save: function () { return { pages: c.pages, deleted: c.deleted }; } });
    c.deleted = false;
    drawCost(c);
  }
})();

// The ghost task: the same task deleted in two tabs. Step 2 deletes it in tab A; step 3 tries again in tab B,
// where the server answers NOT_FOUND. Whether tab B refetches depends on step 1, which can be changed at the end
// to compare.
// Loaded only on pages with data-island="ghost-task"; the helpers come from notebook.js.
(function () {
  var N = window.Notebook, $ = N.$, $$ = N.$$;
  var ghost = $('[data-island="ghost-task"]');
  if (ghost) {
    var g = { step: 0, refetch: 'success' };
    var drawGhost = function (st) {
      var a = $('[data-tab="a"]', ghost), bTab = $('[data-tab="b"]', ghost);
      $('.target', a).className = 'target' + (st.step >= 1 ? ' gone' : '');
      var stays = st.step >= 2 && st.refetch === 'success';
      $('.target', bTab).className = 'target' + (st.step >= 2 && !stays ? ' gone' : stays ? ' ghost' : '');
      $('.note', a).textContent = st.step >= 1 ? 'tasks.delete: ok, list refetched' : '';
      $('.note', bTab).textContent = st.step < 2 ? (st.step === 1 ? 'still shows the task (not refetched)' : '')
        : stays ? 'tasks.delete: NOT_FOUND, list not refetched' : 'tasks.delete: NOT_FOUND, list refetched';
      $('output', ghost).textContent = ['Both tabs show the same list. Keep or change step I, then delete in step II.',
        'Tab A deleted the task. Tab B was opened before, so it still shows it.',
        (stays ? 'The server answers NOT_FOUND, and with "only on success" nothing refetches: the task stays in tab B.'
          : 'The server answers NOT_FOUND, and "always" refetches anyway: the task disappears from tab B.') +
          ' Switch the rule in step I to compare.'][st.step];
      $('[data-go="1"]', ghost).disabled = st.step !== 0;
      $('[data-go="2"]', ghost).disabled = st.step !== 1;
      $('[data-go="0"]', ghost).disabled = st.step === 0;
      $$('[data-refetch]', ghost).forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.refetch === st.refetch)); });
      N.markSteps(ghost, [st.step >= 1, st.step >= 1, st.step >= 2], st.step === 2 ? 0 : st.step + 1);
    };
    $$('[data-go]', ghost).forEach(function (b) {
      b.addEventListener('click', function () { g.step = Number(b.dataset.go); drawGhost(g); });
    });
    $$('[data-refetch]', ghost).forEach(function (b) {
      b.addEventListener('click', function () { g.refetch = b.dataset.refetch; drawGhost(g); });
    });
    var ghostStates = [];
    [0, 1, 2].forEach(function (step) { ['success', 'settled'].forEach(function (r) { ghostStates.push({ step: step, refetch: r }); }); });
    N.figures.push({ box: ghost, states: ghostStates, show: drawGhost, save: function () { return { step: g.step, refetch: g.refetch }; } });
    drawGhost(g);
  }
})();

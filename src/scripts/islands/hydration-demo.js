// Hydration demo: clicks before "Hydrate" have no handler to run.
// Loaded only on pages with data-island="hydration-demo"; the helpers come from notebook.js.
(function () {
  var N = window.Notebook, $ = N.$, $$ = N.$$;
  var demo = $('[data-island="hydration-demo"]');
  if (demo) {
    var del = $('.mini button', demo), task = $('.mini span', demo), timers = [];
    var h = { clicks: 0, phase: 0, deleted: false };   // phase: 0 plain HTML, 1 and 2 loading, 3 hydrated
    var initial = $('.status', demo).textContent;
    var showDemo = function (st) {
      var msg = st.deleted ? 'Task deleted: the click handler ran.'
        : st.phase === 1 ? 'Loading the JavaScript...'
        : st.phase === 2 ? 'React renders the list and compares it with the HTML...'
        : st.phase === 3 ? 'Hydrated: the button has its click handler now.'
        : st.clicks ? 'Clicked ' + st.clicks + (st.clicks === 1 ? ' time' : ' times') + ': nothing ran, no handler yet.'
        : initial;
      $('.status', demo).textContent = msg;
      demo.classList.toggle('hydrated', st.phase === 3);
      task.style.textDecoration = st.deleted ? 'line-through' : '';
      $('[data-action="reset"]', demo).disabled = !st.clicks && !st.phase;
      $('[data-action="hydrate"]', demo).disabled = st.phase > 0;
      var done = [st.clicks > 0, st.phase === 3, st.deleted];
      N.markSteps(demo, done, done.indexOf(false));
    };
    var go = function () { showDemo(h); };
    del.addEventListener('click', function () {
      if (h.phase === 3) h.deleted = true;
      else if (h.phase === 0) h.clicks++;
      go();
    });
    $('[data-action="hydrate"]', demo).addEventListener('click', function () {
      if (h.phase) return;
      h.phase = 1; go();
      timers.push(setTimeout(function () { h.phase = 2; go(); }, 700));
      timers.push(setTimeout(function () { h.phase = 3; go(); }, 1400));
    });
    $('[data-action="reset"]', demo).addEventListener('click', function () {
      timers.forEach(clearTimeout); timers = [];
      h = { clicks: 0, phase: 0, deleted: false }; go();
    });
    N.figures.push({ box: demo, show: showDemo, save: function () { return h; },
      states: [{ clicks: 0, phase: 0 }, { clicks: 12, phase: 0 }, { phase: 1 }, { phase: 2 }, { phase: 3 }, { phase: 3, deleted: true }] });
    go();
  }
})();

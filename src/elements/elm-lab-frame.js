// elm-lab-frame: the frame every interactive figure shares. The figures of a post (src/posts/<slug>/figures/)
// use $, $$, figures and markSteps through window.Notebook.

  // A figure keeps one height whatever the reader clicks: each figure lists its states, and the box is given the
  // height of the tallest one, so the page below never jumps.
  var figures = [];
  function reserveHeights() {
    figures.forEach(function (f) {
      f.box.style.minHeight = '';
      var max = 0, now = f.save();
      f.states.forEach(function (st) { f.show(st); max = Math.max(max, f.box.offsetHeight); });
      f.show(now);
      f.box.style.minHeight = max + 'px';
    });
  }
  // Numbered steps: done ones get a tick, the next one is underlined.
  function markSteps(box, done, current) {
    $$('.fig-steps li', box).forEach(function (li, i) {
      li.classList.toggle('done', done[i]);
      li.classList.toggle('current', i === current);
    });
  }

  window.Notebook = { $: $, $$: $$, figures: figures, markSteps: markSteps };

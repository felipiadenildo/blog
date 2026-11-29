// Guess cards: a sticker covers each answer; the count says how many were checked.
// Loaded only on pages with data-island="guess" (any number of figures); the helpers come from notebook.js.
(function () {
  var N = window.Notebook, $ = N.$, $$ = N.$$;
  $$('[data-island="guess"]').forEach(function (guess) {
    var stickers = $$('.sticker', guess);
    var drawGuess = function () {
      var n = $$('.reveal.peeled', guess).length;
      $('output', guess).textContent = n === 0 ? 'None checked yet.'
        : n < stickers.length ? n + ' of ' + stickers.length + ' checked.'
        : guess.dataset.done || 'All checked. The build output below (Listing 2) confirms each one.';
      $('[data-action="restick"]', guess).disabled = n === 0;
      N.markSteps(guess, [n === stickers.length], n === stickers.length ? -1 : 0);
    };
    stickers.forEach(function (st) { st.addEventListener('click', drawGuess); });
    $('[data-action="restick"]', guess).addEventListener('click', function () {
      $$('.reveal', guess).forEach(function (r) { r.classList.remove('peeled'); });
      drawGuess();
    });
    drawGuess();
  });
})();

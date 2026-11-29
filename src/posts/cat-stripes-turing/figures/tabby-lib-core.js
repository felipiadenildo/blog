// tabby-lib-core: shared by the figures of ../index.md.
// Colours from the page, a frame loop that runs only on screen, a seeded random, the pressed button of a group and
// the fixed height of a figure. $ and $$ come from blog.js (src/elements/elm-lab-frame.js).
  var N = window.Notebook, $ = N.$, $$ = N.$$;
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var css = getComputedStyle(document.documentElement);
  var color = function (name, fallback) { return css.getPropertyValue(name).trim() || fallback; };
  var PEN = color('--pen', '#1e3a6b'), RED = color('--accent', '#a8321f'), PAPER = color('--paper', '#fbf8f0'), INK = color('--ink', '#211e17');
  var FAINT = color('--ink-faint', '#8f8873'), LINE = color('--line', '#ddd3bd');

  // Runs a frame function only while the figure is on screen; the frame returns false when it is done.
  function loop(box, frame) {
    var on = false, visible = false, id = 0;
    var tick = function () { if (on && visible && frame() !== false) id = requestAnimationFrame(tick); else { id = 0; if (on && visible) on = false; } };
    new IntersectionObserver(function (e) { visible = e[0].isIntersecting; if (visible && on && !id) tick(); }).observe(box);
    return { start: function () { on = true; if (visible && !id) tick(); }, stop: function () { on = false; }, get on() { return on; } };
  }
  function rng(seed) { var r = seed; return function () { r = (r * 9301 + 49297) % 233280; return r / 233280; }; }
  function choose(group, value, attr) { $$('[' + attr + ']', group).forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute(attr) === value); }); }

  // Gives a figure the height of its longest output sentence, so the page never jumps (src/elements/elm-lab-frame.js).
  function hold(box, out, texts) {
    if (!out) return;
    N.figures.push({ box: box, states: texts, show: function (t) { out.textContent = t; }, save: function () { return out.textContent; } });
  }

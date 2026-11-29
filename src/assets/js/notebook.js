// Felipi's Notebook: layout helpers and the interactive figures. Every page works without this file; it adds the
// alignment to the ruled lines and the behavior of the figures. Each figure starts only if its element is on the page.

(function () {
  var LH = 28;
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return [].slice.call((root || document).querySelectorAll(sel)); };

  // ---------- Text on the rules ----------

  // Round an element's height (plus margins) up to whole lines, so whatever follows starts on a rule.
  function roundUp(el, withTopMargin) {
    el.style.marginBottom = '';
    var cs = getComputedStyle(el);
    var h = el.getBoundingClientRect().height + parseFloat(cs.marginBottom) + (withTopMargin ? parseFloat(cs.marginTop) : 0);
    var r = h % LH;
    if (r > 0.5 && LH - r > 0.5) el.style.marginBottom = (parseFloat(cs.marginBottom) + LH - r) + 'px';
  }
  function snapToRules() {
    $$('.post-head, .page-head, .post-body > :not(.to-margin):not(.over), .page-body > *').forEach(function (el) { roundUp(el, true); });
  }

  // The y position of an element's first baseline, measured with an empty inline-block.
  function baselineOf(el) {
    var probe = document.createElement('span');
    probe.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline';
    el.insertBefore(probe, el.firstChild);
    var y = probe.getBoundingClientRect().top + scrollY;
    probe.remove();
    return y;
  }

  // The rules go 2px under the body text's baseline. Text in other fonts is nudged a few pixels with translate
  // (which moves nothing around it) so its baseline lands on a rule as well.
  var ON_RULE = '.topbar nav a, .post-head h1, .post-head .series, .dek, .post-head .meta, .post-body h2, .post-body h3, ' +
    '.post-body dt, .mnote, .side-note, .foot p, .page-head h1, .page-head p, .page-body h2, .page-body h3, ' +
    '.entry .series, .entry .meta, .end-matter > p, .site-foot p';
  function alignToRules() {
    var ref = $('.post-body > p:not(.mnote)') || $('.page-body p') || $('.page-head p');
    if (!ref) return;
    $$(ON_RULE).forEach(function (el) { el.style.translate = ''; });
    var body = baselineOf(ref) % LH;
    document.body.style.setProperty('--rule-shift', ((body + 3 - LH) % LH) + 'px');
    $$(ON_RULE).forEach(function (el) {
      if (!el.getClientRects().length || el.closest('.sticky, .series-box, .card')) return;
      var d = ((body - baselineOf(el) % LH) % LH + LH) % LH;
      if (d > LH / 2) d -= LH;
      if (Math.abs(d) > 0.5) el.style.translate = '0 ' + d.toFixed(1) + 'px';
    });
  }

  // ---------- Margin column ----------

  // A doodle never covers anything: one that comes near a note, the post-it, an open card, another doodle or the
  // window edge is left out.
  function checkDoodles() {
    var others = $$('.to-margin, .side-note, .post-head .sticky, .card.placed');
    var placed = [];
    $$('.doodle').forEach(function (d) {
      d.classList.remove('collides');
      var r = d.getBoundingClientRect();
      if (!r.width) return;
      var hit = others.map(function (o) { return o.getBoundingClientRect(); }).concat(placed).some(function (q) {
        return r.left < q.right + 8 && r.right > q.left - 8 && r.top < q.bottom + 8 && r.bottom > q.top - 8;
      });
      if (hit || r.right > innerWidth - 8 || r.left < 8) d.classList.add('collides'); else placed.push(r);
    });
  }

  // Term cards open beside the term: in the margin column, or under the term when there is no margin column.
  function placeCard(btn, card) {
    var body = (btn.closest('.post-body') || document.body).getBoundingClientRect(), b = btn.getBoundingClientRect();
    var wide = innerWidth > 62 * 16;
    var top = wide ? b.top - 6 : b.bottom + 8;
    if (wide) $$('.to-margin, .side-note').forEach(function (n) {
      var r = n.getBoundingClientRect();
      if (r.bottom > top && r.top < top + 120) top = r.bottom + 10;
    });
    card.classList.add('placed');
    card.style.left = (wide ? body.right + 35 : body.left) + scrollX + 'px';
    card.style.top = top + scrollY + 'px';
    card.style.width = wide ? '15rem' : body.width + 'px';
  }
  $$('.term').forEach(function (btn) {
    var card = document.getElementById(btn.getAttribute('popovertarget'));
    if (!card) return;
    card.addEventListener('toggle', function (e) {
      if (e.newState === 'open') placeCard(btn, card); else card.classList.remove('placed');
      checkDoodles();
      scribble();
    });
    addEventListener('resize', function () { if (card.matches(':popover-open')) placeCard(btn, card); });
  });

  // ---------- Contents ----------

  var toc = $('#toc-details');
  var links = $$('.toc a');
  var heads = links.map(function (a) { return document.getElementById(decodeURIComponent(a.hash.slice(1))); });
  function markCurrent() {
    var current = 0;
    heads.forEach(function (h, i) { if (h && h.getBoundingClientRect().top < innerHeight * 0.3) current = i; });
    links.forEach(function (a, i) { a.setAttribute('aria-current', String(i === current)); });
  }
  if (links.length) {
    addEventListener('scroll', function () { requestAnimationFrame(markCurrent); }, { passive: true });
    markCurrent();
  }

  // ---------- Small pieces ----------

  var toast = $('.toast'), toastTimer;
  function say(text) {
    if (!toast) return;
    toast.textContent = text;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 1800);
  }
  // The few words this script writes, in the page language (the layout's words are in src/_data/i18n.js).
  var COPIED = 'Copied', LINK_COPIED = 'Link copied';

  function copyText(text, message) {
    if (!navigator.clipboard) return;
    navigator.clipboard.writeText(text).then(function () { say(message); });
  }

  $$('.copy').forEach(function (b) {
    b.addEventListener('click', function () { copyText(b.dataset.copy, COPIED); });
  });

  // The # of a heading and the label of a figure, table or listing copy a link to that spot, to cite it or point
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

  // Progress and usefulness are answered by circling a word, and can be changed. Both are kept in this browser.
  // Progress marks the parts lists and the index; usefulness is also counted as a GoatCounter event (no cookies),
  // once per answer, when the site has GoatCounter. Its reply appears in the margin.
  var PROGRESS = 'notebook:progress', USEFUL = 'notebook:useful';
  var pagePath = (($('main[data-path]') || {}).dataset || {}).path;
  function readMap(key) { try { return JSON.parse(localStorage.getItem(key)) || {}; } catch (e) { return {}; } }
  function writeMap(key, path, value) {
    var all = readMap(key); all[path] = value;
    try { localStorage.setItem(key, JSON.stringify(all)); } catch (e) {}
  }
  var progressNames = { read: 'read it', tried: 'tried it', explain: 'can explain it' };
  function markProgress() {
    var all = readMap(PROGRESS);
    $$('li[data-path], .entry[data-path], td[data-path]').forEach(function (el) {
      var level = all[el.dataset.path];
      el.classList.toggle('is-studied', !!level);
      if (level) el.title = 'You marked: ' + progressNames[level]; else el.removeAttribute('title');
    });
  }
  function circleGroup(group, key, onPick) {
    var saved = readMap(key)[pagePath];
    $$('input', group).forEach(function (r) {
      r.checked = r.value === saved;
      r.addEventListener('change', function () { writeMap(key, pagePath, r.value); onPick(r.value, true); });
    });
    if (saved) onPick(saved, false);
  }
  var progress = $('[data-progress]');
  if (progress) circleGroup(progress, PROGRESS, markProgress);
  markProgress();

  var feedback = $('[data-feedback]');
  if (feedback) {
    circleGroup(feedback, USEFUL, function (value, fresh) {
      if (fresh && window.goatcounter && window.goatcounter.count && pagePath) {
        window.goatcounter.count({ path: 'useful-' + value + pagePath, title: document.title, event: true });
      }
      $('.feedback-reply', feedback).innerHTML = value === 'yes' ? '← Thanks, glad it helped.'
        : '← Thanks. What was missing? Say it in a comment or <a href="' + feedback.dataset.issues + '">an issue</a>.';
    });
  }

  // Share exists only where the system has a share sheet (phones, some desktops); elsewhere "copy link" is enough.
  if (!navigator.share) $$('.share-item').forEach(function (el) { el.remove(); });

  // Comments: giscus loads only when the reader gets near the comments.
  var comments = $('.giscus-frame');
  if (comments && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entries, obs) {
      if (!entries[0].isIntersecting) return;
      obs.disconnect();
      var d = comments.dataset, sc = document.createElement('script');
      sc.src = 'https://giscus.app/client.js';
      sc.async = true;
      sc.crossOrigin = 'anonymous';
      [['repo', d.repo], ['repo-id', d.repoId], ['category', d.category], ['category-id', d.categoryId], ['mapping', 'pathname'],
        ['strict', '1'], ['reactions-enabled', '1'], ['emit-metadata', '0'], ['input-position', 'top'], ['theme', d.theme], ['lang', 'en']]
        .forEach(function (kv) { sc.setAttribute('data-' + kv[0], kv[1]); });
      comments.innerHTML = '';
      comments.appendChild(sc);
    }, { rootMargin: '400px' }).observe(comments);
  }

  // Cards opened from a button (parts of a subject, cite this post, a step's prompt): under the button, or above it when there is
  // no room below. They float over the page, so nothing moves.
  $$('.parts-btn, .cite-btn, .prompt-btn, .ref-btn').forEach(function (btn) {
    var card = document.getElementById(btn.getAttribute('popovertarget'));
    if (!card) return;
    card.addEventListener('toggle', function (e) {
      if (e.newState !== 'open') return card.classList.remove('placed');
      card.classList.add('placed');
      var b = btn.getBoundingClientRect(), h = card.offsetHeight;
      var top = b.bottom + 8 + h > innerHeight && b.top - 8 - h > 0 ? b.top - 8 - h : b.bottom + 8;
      card.style.left = Math.max(8, Math.min(b.left, innerWidth - card.offsetWidth - 8)) + scrollX + 'px';
      card.style.top = top + scrollY + 'px';
      scribble();
    });
  });

  // Expand: only on code that scrolls sideways. On wide screens the block grows over the contents and margin columns
  // and is laid over the text below it (a negative bottom margin cancels the extra height), so nothing on the page
  // moves. On narrow screens it only wraps, in place.
  function checkCode() {
    $$('.code').forEach(function (c) {
      var btn = $('.expand', c), pre = $('pre', c);
      if (!btn || !pre) return;
      btn.hidden = !c.classList.contains('wide') && pre.scrollWidth <= pre.clientWidth + 1;
    });
  }
  function setWide(c, on) {
    var btn = $('.expand', c);
    if (on === c.classList.contains('wide')) return;
    if (on && innerWidth > 78 * 16) {
      var before = c.offsetHeight, margin = parseFloat(getComputedStyle(c).marginBottom);
      c.classList.add('wide', 'over');
      c.style.marginBottom = (margin - (c.offsetHeight - before)) + 'px';
    } else {
      c.classList.toggle('wide', on);
      c.classList.remove('over');
      c.style.marginBottom = '';
    }
    btn.setAttribute('aria-expanded', String(on));
    btn.textContent = on ? 'collapse' : 'expand';
    layout();
  }
  $$('.code .expand').forEach(function (btn) {
    btn.addEventListener('click', function (e) { e.stopPropagation(); setWide(btn.closest('.code'), !btn.closest('.code').classList.contains('wide')); });
  });
  document.addEventListener('click', function (e) {
    $$('.code.over').forEach(function (c) { if (!c.contains(e.target)) setWide(c, false); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') $$('.code.over').forEach(function (c) { setWide(c, false); });
  });

  $$('.sticker').forEach(function (s) {
    s.addEventListener('click', function () {
      var card = s.closest('.reveal');
      card.classList.add('peeled');
      $('.answer', card).focus();
    });
  });

  // ---------- Figures ----------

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
  // Each interactive figure has its own script in islands/, added by the build only where the figure is used.
  // Formulas: "copy LaTeX" puts the formula's source on the clipboard (data-tex, written at build time).
  $$('.math-copy').forEach(function (b) {
    b.addEventListener('click', function () {
      navigator.clipboard.writeText(b.parentNode.dataset.tex).then(function () {
        b.textContent = 'copied'; setTimeout(function () { b.textContent = 'copy LaTeX'; }, 1500);
      });
    });
  });

  window.Notebook = { $: $, $$: $$, figures: figures, markSteps: markSteps };


  // ---------- Scribbles ----------

  // Pencil doodles anywhere outside the text column and the margin notes, as in a used notebook. Which doodle,
  // where, how big and how tilted come from the page address, so a page looks the same on every visit. The sticky
  // contents list passes over them: whatever it covers fades out while it is there.
  var SCRIBBLES = ['edit-pencil', 'send-email-paper-plane-1', 'shape-cube', 'music-clef', 'design-process-pen-idea',
    'link-paperclip', 'ruler-t', 'text-formating-eraser-2', 'plugin-jigsaw-puzzle', 'multimedia-controls-loop-arrow',
    'board-game-dice-pawn', 'book-flip-page', 'time-hourglass-triangle', 'alert-alarm-clock', 'calendar-date',
    'party-balloon', 'board-game-chess-figures', 'card-game-symbols', 'accounting-calculator', 'accounting-abacus',
    'color-palette', 'copy-paste-cut-scissors', 'office-tape-2', 'music-note-1', 'smiley-thumbs-up', 'fireworks-2',
    'camera', 'headphones-1', 'learning-programming-flag', 'business-metaphor-boat-success', 'smiley-shine-big-eyes',
    'book-bookmark'];
  var doodleBase = (($('link[rel="icon"]') || {}).href || '').replace(/favicon\.svg$/, 'doodles/');
  function seeded(text) {
    var h = 2166136261;
    for (var i = 0; i < text.length; i++) { h ^= text.charCodeAt(i); h = Math.imul(h, 16777619); }
    return function () {   // mulberry32
      h |= 0; h = h + 0x6D2B79F5 | 0;
      var t = Math.imul(h ^ h >>> 15, 1 | h);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function pageBox(el, pad) {
    var r = el.getBoundingClientRect();
    return { left: r.left + scrollX - pad, right: r.right + scrollX + pad, top: r.top + scrollY - pad, bottom: r.bottom + scrollY + pad };
  }
  function scribble() {
    $$('.scribble').forEach(function (s) { s.remove(); });
    var body = $('.post-body');
    if (!body || !doodleBase || innerWidth <= 62 * 16) return;
    var rand = seeded(location.pathname);
    var br = pageBox(body, 0), edge = 10;
    var sides = [{ l: edge, r: br.left - 28 }, { l: br.right + 28, r: innerWidth + scrollX - edge - 16 }]
      .filter(function (s) { return s.r - s.l >= 40; });
    var taken = $$('.to-margin, .side-note, .feedback-reply, .post-head, .card.placed, .doodle:not(.collides), .code.over, .series-box, .toc details, .topbar')
      .map(function (el) { return pageBox(el, 18); });
    var top = br.top, bottom = br.bottom, last = -1;
    for (var y = top + 120 + rand() * 200; y < bottom - 80; y += 240 + rand() * 360) {
      sides.forEach(function (side) {
        var place = rand() < 0.62, size = 26 + rand() * 84, x = side.l + rand() * Math.max(0, side.r - side.l - size);
        var yy = y + rand() * 160, rot = -40 + rand() * 80, alpha = 0.26 + rand() * 0.2, pick = Math.floor(rand() * SCRIBBLES.length);
        if (!place || size > side.r - side.l) return;
        if (pick === last) pick = (pick + 1) % SCRIBBLES.length;
        var box = { left: x, right: x + size, top: yy, bottom: yy + size };
        if (taken.some(function (q) { return box.left < q.right && box.right > q.left && box.top < q.bottom && box.bottom > q.top; })) return;
        last = pick;
        taken.push({ left: x - 18, right: x + size + 18, top: yy - 18, bottom: yy + size + 18 });
        var d = document.createElement('span');
        d.className = 'scribble';
        d.setAttribute('aria-hidden', 'true');
        d.style.cssText = 'left:' + x.toFixed(0) + 'px;top:' + yy.toFixed(0) + 'px;width:' + size.toFixed(0) + 'px;height:' + size.toFixed(0) +
          'px;rotate:' + rot.toFixed(0) + 'deg;opacity:' + alpha.toFixed(2) + ';--src:url(' + doodleBase + SCRIBBLES[pick] + '.svg)';
        document.body.appendChild(d);
      });
    }
    underToc();
  }
  var tocBox = $('.toc details');
  function underToc() {
    var t = tocBox && innerWidth > 78 * 16 ? tocBox.getBoundingClientRect() : null;
    $$('.scribble, .doodle-anchor.left .doodle').forEach(function (d) {
      var r = d.getBoundingClientRect();
      d.classList.toggle('under', !!t && r.left < t.right + 6 && r.right > t.left - 6 && r.top < t.bottom + 6 && r.bottom > t.top - 6);
    });
  }
  addEventListener('scroll', function () { requestAnimationFrame(underToc); }, { passive: true });

  // ---------- Hand-drawn marks (rough-notation), decoration only ----------

  function drawMarks() {
    if (!window.RoughNotation) return;
    var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    $$('[data-mark]').forEach(function (el) {
      RoughNotation.annotate(el, { type: el.dataset.mark, color: '#a8321f', padding: [2, 8], animate: !still }).show();
    });
  }

  // ---------- Layout passes ----------

  function layout() {
    if (toc) toc.open = innerWidth > 78 * 16;
    reserveHeights();
    checkCode();
    snapToRules();
    alignToRules();
    checkDoodles();
    scribble();
  }
  // After the island scripts (deferred, so they run before DOMContentLoaded) have registered their figures.
  document.addEventListener('DOMContentLoaded', function () { document.fonts.ready.then(layout); });
  addEventListener('resize', function () { $$('.code.over').forEach(function (c) { setWide(c, false); }); layout(); });
  $$('img').forEach(function (img) { if (!img.complete) img.addEventListener('load', layout); });
  addEventListener('load', function () { layout(); drawMarks(); });

  // The page corners (previous and next post) appear only when the reader reaches the end of the page.
  var atEnd = function () {
    var end = scrollY + innerHeight >= document.documentElement.scrollHeight - innerHeight * 0.6;
    document.body.classList.toggle('at-end', end);
  };
  addEventListener('scroll', function () { requestAnimationFrame(atEnd); }, { passive: true });
  atEnd();
})();

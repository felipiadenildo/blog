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
  function copyText(text, message) {
    if (!navigator.clipboard) return;
    navigator.clipboard.writeText(text).then(function () { say(message); });
  }

  $$('.copy').forEach(function (b) {
    b.addEventListener('click', function () { copyText(b.dataset.copy, 'Copied'); });
  });

  // The # of a heading and the label of a figure, table or listing copy a link to that spot, to cite it or point
  // at it in a comment. The link still jumps there as usual.
  $$('h2 .anchor, .fig-label').forEach(function (a) {
    a.addEventListener('click', function () { copyText(location.origin + location.pathname + a.hash, 'Link copied'); });
  });
  $$('[data-copy-link]').forEach(function (b) {
    b.addEventListener('click', function () { copyText(b.dataset.copyLink, 'Link copied'); });
  });
  $$('[data-share]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (navigator.share) navigator.share({ title: b.dataset.title, url: b.dataset.url }).catch(function () {});
      else copyText(b.dataset.url, 'Link copied');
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
    $$('li[data-path], .entry[data-path]').forEach(function (el) {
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

  // Cards opened from a button (parts of a subject, cite this post): under the button, or above it when there is
  // no room below. They float over the page, so nothing moves.
  $$('.parts-btn, .cite-btn').forEach(function (btn) {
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

  // What reaches the browser in each mode. The SSR source is the app's real HTML; the others show what the same
  // page would send.
  var modesFig = $('[data-island="render-modes"]');
  if (modesFig) {
    var modes = {
      csr: { src: '&lt;body&gt;\n  &lt;div id="root"&gt;&lt;/div&gt;\n  &lt;script src="/app.js"&gt;&lt;/script&gt;\n&lt;/body&gt;\n\n(no tasks: JavaScript fetches and draws them later)',
        build: null, server: [0, 8], client: [8, 62], first: 70,
        out: 'CSR: the server sends an almost empty page. The tasks appear only after the browser downloads the JavaScript, fetches the data and draws the list.' },
      ssr: { src: $('.src', modesFig).innerHTML, build: null, server: [0, 32], client: [33, 30], first: 33,
        out: $('output', modesFig).textContent },
      ssg: { src: '&lt;main&gt;\n  &lt;h1&gt;Tasks&lt;/h1&gt;\n  &lt;ul&gt;\n    <mark>&lt;li&gt;&lt;strong&gt;(the tasks as they were at build time)</mark>\n    ...\n\n(the same file for everyone until the next build)',
        build: [0, 30], server: [0, 5], client: [6, 30], first: 6,
        out: 'SSG: the HTML was made at build time. It arrives fastest, but a task added later would not appear until the next build, which is why the list cannot be static.' }
    };
    var currentMode = 'ssr';
    var seg = function (name, v) {
      var el = $('[data-seg="' + name + '"]', modesFig);
      el.hidden = !v;
      if (v) { el.style.left = v[0] + '%'; el.style.width = v[1] + '%'; }
    };
    var showMode = function (key) {
      var m = modes[key];
      $('.src', modesFig).innerHTML = m.src;
      seg('build', m.build); seg('server', m.server); seg('client', m.client);
      $('.first', modesFig).style.left = m.first + '%';
      $('output', modesFig).textContent = m.out;
      $$('[data-mode]', modesFig).forEach(function (x) { x.setAttribute('aria-pressed', String(x.dataset.mode === key)); });
    };
    $$('[data-mode]', modesFig).forEach(function (b) {
      b.addEventListener('click', function () { currentMode = b.dataset.mode; showMode(currentMode); });
    });
    figures.push({ box: modesFig, states: ['csr', 'ssr', 'ssg'], show: showMode, save: function () { return currentMode; } });
  }

  // Hydration demo: clicks before "Hydrate" have no handler to run.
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
      markSteps(demo, done, done.indexOf(false));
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
    figures.push({ box: demo, show: showDemo, save: function () { return h; },
      states: [{ clicks: 0, phase: 0 }, { clicks: 12, phase: 0 }, { phase: 1 }, { phase: 2 }, { phase: 3 }, { phase: 3, deleted: true }] });
    go();
  }

  // What one delete costs: step 1 sets the pages on screen, step 2 deletes a task and fills the request log. The
  // pages can be changed afterwards to compare. The HTML holds the state after a delete with 3 pages.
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
      markSteps(cost, [st.deleted, st.deleted], st.deleted ? 0 : 1);
    };
    $$('[data-pages]', cost).forEach(function (b) {
      b.addEventListener('click', function () { c.pages = Number(b.dataset.pages); drawCost(c); });
    });
    $('[data-action="delete"]', cost).addEventListener('click', function () { c.deleted = true; drawCost(c); });
    $('[data-action="reset"]', cost).addEventListener('click', function () { c.deleted = false; drawCost(c); });
    var costStates = [];
    [1, 2, 3, 4].forEach(function (n) { costStates.push({ pages: n, deleted: false }, { pages: n, deleted: true }); });
    figures.push({ box: cost, states: costStates, show: drawCost, save: function () { return { pages: c.pages, deleted: c.deleted }; } });
    c.deleted = false;
    drawCost(c);
  }

  // Guess cards: a sticker covers each answer; the count says how many were checked.
  var guess = $('[data-island="guess"]');
  if (guess) {
    var stickers = $$('.sticker', guess);
    var drawGuess = function () {
      var n = $$('.reveal.peeled', guess).length;
      $('output', guess).textContent = n === 0 ? 'None checked yet.'
        : n < stickers.length ? n + ' of ' + stickers.length + ' checked.'
        : 'All checked. The build output below (Listing 2) confirms each one.';
      $('[data-action="restick"]', guess).disabled = n === 0;
      markSteps(guess, [n === stickers.length], n === stickers.length ? -1 : 0);
    };
    stickers.forEach(function (st) { st.addEventListener('click', drawGuess); });
    $('[data-action="restick"]', guess).addEventListener('click', function () {
      $$('.reveal', guess).forEach(function (r) { r.classList.remove('peeled'); });
      drawGuess();
    });
    drawGuess();
  }

  // The ghost task: the same task deleted in two tabs. Step 2 deletes it in tab A; step 3 tries again in tab B,
  // where the server answers NOT_FOUND. Whether tab B refetches depends on step 1, which can be changed at the end
  // to compare.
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
      markSteps(ghost, [st.step >= 1, st.step >= 1, st.step >= 2], st.step === 2 ? 0 : st.step + 1);
    };
    $$('[data-go]', ghost).forEach(function (b) {
      b.addEventListener('click', function () { g.step = Number(b.dataset.go); drawGhost(g); });
    });
    $$('[data-refetch]', ghost).forEach(function (b) {
      b.addEventListener('click', function () { g.refetch = b.dataset.refetch; drawGhost(g); });
    });
    var ghostStates = [];
    [0, 1, 2].forEach(function (step) { ['success', 'settled'].forEach(function (r) { ghostStates.push({ step: step, refetch: r }); }); });
    figures.push({ box: ghost, states: ghostStates, show: drawGhost, save: function () { return { step: g.step, refetch: g.refetch }; } });
    drawGhost(g);
  }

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
  document.fonts.ready.then(layout);
  addEventListener('resize', function () { $$('.code.over').forEach(function (c) { setWide(c, false); }); layout(); });
  $$('img').forEach(function (img) { if (!img.complete) img.addEventListener('load', layout); });
  addEventListener('load', function () { layout(); drawMarks(); });
})();

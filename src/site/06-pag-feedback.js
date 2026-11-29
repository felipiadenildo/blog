// pag-feedback: progress and usefulness are answered by circling a word, and can be changed. Both are kept in this browser.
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

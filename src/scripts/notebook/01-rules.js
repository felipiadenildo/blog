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

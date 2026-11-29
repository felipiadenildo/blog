// pag-cards: cards opened from a button (parts of a subject, cite this post, a step's prompt): under the button, or above it when there is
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

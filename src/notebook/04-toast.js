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

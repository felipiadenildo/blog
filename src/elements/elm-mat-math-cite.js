// elm-mat-math-cite: "copy LaTeX" under a formula puts its source on the clipboard (data-tex, written at build time).
  $$('.math-copy').forEach(function (b) {
    b.addEventListener('click', function () {
      navigator.clipboard.writeText(b.parentNode.dataset.tex).then(function () {
        b.textContent = 'copied'; setTimeout(function () { b.textContent = 'copy LaTeX'; }, 1500);
      });
    });
  });

// pag-comments: comments: giscus loads only when the reader gets near the comments.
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

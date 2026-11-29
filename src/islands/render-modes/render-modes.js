// What reaches the browser in each mode. The SSR source is the app's real HTML; the others show what the same
// page would send.
// Loaded only on pages with data-island="render-modes"; the helpers come from notebook.js.
  var N = window.Notebook, $ = N.$, $$ = N.$$;
  var modesFig = $('[data-island="render-modes"]');
  if (modesFig) {
    var modes = {
      csr: {
        src: '&lt;body&gt;\n  &lt;div id="root"&gt;&lt;/div&gt;\n  &lt;script src="/app.js"&gt;&lt;/script&gt;\n&lt;/body&gt;\n\n(no tasks: JavaScript fetches and draws them later)',
        build: null, server: [0, 8], client: [8, 62], first: 70,
        out: 'CSR: the server sends an almost empty page. The tasks appear only after the browser downloads the JavaScript, fetches the data and draws the list.'
      },
      ssr: {
        src: $('.src', modesFig).innerHTML, build: null, server: [0, 32], client: [33, 30], first: 33,
        out: $('output', modesFig).textContent
      },
      ssg: {
        src: '&lt;main&gt;\n  &lt;h1&gt;Tasks&lt;/h1&gt;\n  &lt;ul&gt;\n    <mark>&lt;li&gt;&lt;strong&gt;(the tasks as they were at build time)</mark>\n    ...\n\n(the same file for everyone until the next build)',
        build: [0, 30], server: [0, 5], client: [6, 30], first: 6,
        out: 'SSG: the HTML was made at build time. It arrives fastest, but a task added later would not appear until the next build, which is why the list cannot be static.'
      }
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
    N.figures.push({ box: modesFig, states: ['csr', 'ssr', 'ssg'], show: showMode, save: function () { return currentMode; } });
  }

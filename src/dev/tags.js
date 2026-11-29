// Only while editing (lib/dev.js): a tag at the top right of each figure, table and listing with its code; a click
// opens its files, each a link that opens in VS Code. The bar at the bottom left hides the tags and links to the map.
(function () {
  var data = JSON.parse(document.getElementById('dev-map').textContent);
  var layer = document.createElement('div'), tags = [];
  layer.className = 'dev-tags';
  Object.keys(data.figures).forEach(function (id) {
    var el = document.getElementById(id);
    if (!el) return;
    var tag = document.createElement('details');
    tag.className = 'dev-tag';
    tag.innerHTML = '<summary>' + id + '</summary><ul>' + data.figures[id].map(function (f) {
      return '<li><a href="' + f.href + '">' + f.name + '</a></li>';
    }).join('') + '</ul>';
    layer.appendChild(tag);
    tags.push([el, tag]);
  });
  var bar = document.createElement('div');
  bar.className = 'dev-bar';
  bar.innerHTML = '<button type="button">hide tags</button> <a href="' + data.map + '">map of the codes</a>';
  bar.querySelector('button').addEventListener('click', function () {
    layer.hidden = !layer.hidden;
    this.textContent = layer.hidden ? 'show tags' : 'hide tags';
  });
  document.body.appendChild(layer);
  document.body.appendChild(bar);
  // The tags sit over the page, outside its flow: they never move the text or the figures.
  var place = function () {
    var o = layer.getBoundingClientRect();
    tags.forEach(function (t) {
      var r = t[0].getBoundingClientRect();
      t[1].style.top = (r.top - o.top) + 'px';
      t[1].style.left = (r.right - o.left) + 'px';
    });
  };
  place();
  addEventListener('load', place);
  addEventListener('resize', place);
  new ResizeObserver(place).observe(document.body);
})();

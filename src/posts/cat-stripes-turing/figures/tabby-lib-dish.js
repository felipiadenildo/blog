// tabby-lib-dish: shared by the figures of ../index.md.
// The Gray-Scott model, used by tabby-lab-dish, tabby-ani-stages and tabby-lab-cat.
  // Karl Sims' form: Da = 1, Db = 0.5, a 3 x 3 Laplacian, dt = 1. ax and ay stretch the spreading of v along x or y,
  // which lines stripes up. Inside a shape (mask), a neighbour outside counts as the cell itself: nothing flows out.
  function Dish(w, h, mask) {
    this.w = w; this.h = h; this.mask = mask;
    this.A = new Float32Array(w * h); this.B = new Float32Array(w * h);
    this.A2 = new Float32Array(w * h); this.B2 = new Float32Array(w * h);
    this.f = 0.03; this.k = 0.062; this.ax = 1; this.ay = 1;
    this.clear();
  }
  Dish.prototype.clear = function () { this.A.fill(1); this.B.fill(0); this.A2.fill(1); this.B2.fill(0); };
  Dish.prototype.seed = function (count, size, rnd) { for (var s = 0; s < count; s++) this.paint(rnd() * this.w, rnd() * this.h, size); };
  Dish.prototype.paint = function (cx, cy, size) {
    for (var y = -size; y <= size; y++) for (var x = -size; x <= size; x++) {
      var px = Math.round(cx + x), py = Math.round(cy + y);
      if (px < 1 || py < 1 || px >= this.w - 1 || py >= this.h - 1) continue;
      var i = py * this.w + px; if (this.mask && !this.mask[i]) continue;
      this.A[i] = 0.5; this.B[i] = 0.5;
    }
  };
  Dish.prototype.step = function (n) {
    var w = this.w, h = this.h, f = this.f, k = this.k, M = this.mask;
    var ex = 0.2 * this.ax, ey = 0.2 * this.ay, ec = 0.05 * Math.min(this.ax, this.ay), sum = 2 * ex + 2 * ey + 4 * ec;
    for (var t = 0; t < n; t++) {
      var A = this.A, B = this.B, A2 = this.A2, B2 = this.B2, i;
      var a = function (j) { return !M || M[j] ? A[j] : A[i]; }, b = function (j) { return !M || M[j] ? B[j] : B[i]; };
      for (var y = 1; y < h - 1; y++) for (var x = 1; x < w - 1; x++) {
        i = y * w + x;
        if (M && !M[i]) continue;
        var la = 0.2 * (a(i - 1) + a(i + 1) + a(i - w) + a(i + w)) + 0.05 * (a(i - w - 1) + a(i - w + 1) + a(i + w - 1) + a(i + w + 1)) - A[i];
        var lb = (ex * (b(i - 1) + b(i + 1)) + ey * (b(i - w) + b(i + w)) + ec * (b(i - w - 1) + b(i - w + 1) + b(i + w - 1) + b(i + w + 1))) / sum - B[i];
        var abb = A[i] * B[i] * B[i];
        A2[i] = A[i] + la - abb + f * (1 - A[i]);
        B2[i] = B[i] + 0.5 * lb + abb - (k + f) * B[i];
      }
      this.A = A2; this.B = B2; this.A2 = A; this.B2 = B;
    }
  };

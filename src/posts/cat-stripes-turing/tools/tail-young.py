"""Young's (1984) activator-inhibitor automaton on a tapering cylinder (an unrolled tail).

x runs along the tail; around the tail the circumference c(x) shrinks from C0 at the base to C1 at the tip.
Each column has c(x) cells that wrap around. A neighbour in another column is found by its angle, so the
neighbourhood is the same physical distance everywhere. Renders the tail as seen from one side.

Usage, from the repository root:
python3 src/posts/cat-stripes-turing/tools/tail-young.py src/posts/cat-stripes-turing/images/tail-young.png 0.33
"""
import sys, math
import numpy as np
from PIL import Image, ImageDraw

R1, R2, W = 2.3, 6.01, float(sys.argv[2]) if len(sys.argv) > 2 else 0.4
L, C0, C1 = 150, 64, 5
out = sys.argv[1]

circ = [round(C0 + (C1 - C0) * (x / (L - 1)) ** 0.8) for x in range(L)]
rng = np.random.default_rng(4)
cells = [(rng.random(c) < 0.5).astype(np.int8) for c in circ]

R = math.ceil(R2)
def step(cells):
    new = []
    for x in range(L):
        c = circ[x]; s = np.zeros(c)
        for dx in range(-R, R + 1):
            X = x + dx
            if X < 0 or X >= L: continue
            cX = circ[X]; col = cells[X]
            # positions around the tail measured in cells of column x
            for dy in range(-R, R + 1):
                d = math.hypot(dx, dy)
                v = 1.0 if d <= R1 else (-W if d <= R2 else 0.0)
                if not v: continue
                j = np.arange(c)
                J = np.round((j + dy) * cX / c).astype(int) % cX
                s += v * col[J]
        n = cells[x].copy(); n[s > 0] = 1; n[s < 0] = 0
        new.append(n)
    return new

for t in range(14):
    cells = step(cells)

# Side view: the front half of the cylinder, squashed by the cosine of the angle.
S = 6; Hpx = int(C0 / math.pi * S) + 8
img = Image.new('RGBA', (L * S + 8, Hpx), (0, 0, 0, 0)); d = ImageDraw.Draw(img)
dark, light, edge = (43, 33, 24, 255), (201, 164, 108, 255), (42, 36, 32, 255)
mid = Hpx / 2
for x in range(L):
    c = circ[x]; rad = c / math.pi * S / 2 * 2 / 2  # radius in px
    rad = c / (2 * math.pi) * S * 2
    for j in range(c):
        a0, a1 = 2 * math.pi * j / c, 2 * math.pi * (j + 1) / c
        if math.cos((a0 + a1) / 2) < 0: continue  # back side
        y0, y1 = mid - rad * math.sin(a0), mid - rad * math.sin(a1)
        top, bot = sorted((y0, y1))
        d.rectangle([4 + x * S, top, 4 + x * S + S, bot + 0.6], fill=dark if cells[x][j] else light)
# outline
upper = [(4 + x * S + S / 2, mid - circ[x] / (2 * math.pi) * S * 2 - 1) for x in range(L)]
lower = [(4 + x * S + S / 2, mid + circ[x] / (2 * math.pi) * S * 2 + 1) for x in range(L)]
d.line(upper, fill=edge, width=3); d.line(lower, fill=edge, width=3)
d.line([upper[-1], lower[-1]], fill=edge, width=3)
img.save(out)
# Where the pattern turns into rings: the first column that is all one colour.
print('uniform columns from x =', next((x for x in range(L) if cells[x].min() == cells[x].max()), None), 'of', L)
print('ring columns dark:', sum(1 for x in range(L) if cells[x].min() == 1))

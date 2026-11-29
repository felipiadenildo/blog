"""The hand-drawn diagrams of "How a cat gets its stripes" that are computed: the time line, ink against reaction,
the size rule, the growing fish and activate near, inhibit far. Writes src/posts/cat-stripes-turing/sketches/<name>.svg,
one element per line; the post shows them with {% sketch "<name>" %}. The two animated ones (ink, activate) are moved
by src/scripts/islands/turing/05-sketches.js; the SVG holds the still shown before the script runs.

Usage, from the repository root: python3 tools/cat-stripes-turing/sketches.py
"""
import math, random, os
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "src", "posts", "cat-stripes-turing", "sketches")
PEN, RED, FAINT, INK = "var(--pen)", "var(--accent)", "var(--ink-faint)", "var(--ink)"

def poly(pts, color, w=2.4, dash=None):
    d = f' stroke-dasharray="{dash}"' if dash else ''
    return f'<polyline points="{" ".join(f"{x:.1f},{y:.1f}" for x, y in pts)}" fill="none" stroke="{color}" stroke-width="{w}"{d}/>'

def svg(name, w, h, title, desc, body):
    return (f'<svg class="sketch" viewBox="0 0 {w} {h}" role="img" aria-labelledby="{name}-t {name}-d" width="100%">'
            f'<title id="{name}-t">{title}</title><desc id="{name}-d">{desc}</desc>{body}</svg>')

# 1. Timeline, top to bottom: ideas and models in blue, patterns studied in living animals in red. Each line links to
# its section.
from urllib.parse import quote
def slug(t): return quote(t.strip().lower().replace(' ', '-'), safe="'-")
SEC = {"guess": slug("A mathematician's guess 1952"), "rule": slug("Activate near, inhibit far 1972"), "computer": slug("Trying it on a computer 1984 to 1993"),
       "pred": slug("Predictions on animals 1981 to 1988"), "living": slug("Caught in living things 1995 to 2017"), "genes": slug("The cat's genes 2012 to 2025"),
       "rest": slug("Not Turing: the rest of the coat")}
def timeline():
    items = [(1952, "Turing's guess: two substances that react and spread", 0, "guess"), (1972, "Gierer and Meinhardt: activate near, inhibit far", 0, "rule"),
             (1981, "Murray: one mechanism for many coats", 0, "pred"), (1984, "Young: the rule on a grid of cells", 0, "computer"), (1993, "Pearson: a zoo of patterns on the computer", 0, "computer"),
             (1995, "angelfish stripes that keep their spacing", 1, "living"), (2006, "mouse hair follicles: WNT and DKK", 1, "living"), (2009, "zebrafish: the players are cells", 1, "living"),
             (2012, "cat: Taqpep, mackerel or blotched", 2, "genes"), (2014, "mouse fingers: Bmp, Sox9, Wnt", 1, "living"), (2017, "lizard scales: a living grid", 1, "living"),
             (2021, "cat: Dkk4 and the pre-pattern", 2, "genes"), (2025, "cat: the orange gene (not Turing)", 2, "rest")]
    W, step, top = 760, 30, 20
    H = top + step * (len(items) - 1) + 24
    b = [f'<line x1="118" y1="{top}" x2="118" y2="{top + step*(len(items)-1)}" stroke="{INK}" stroke-width="1.6"/>']
    for i, (yr, lab, kind, sec) in enumerate(items):
        y = top + i * step; col = PEN
        b.append(f'<text x="100" y="{y+5}" text-anchor="end" class="code">{yr}</text><circle cx="118" cy="{y}" r="4.5" fill="{col}"/>')
        b.append(f'<a href="#{SEC[sec]}"><text x="136" y="{y+7}" style="fill:{col}">{lab}</text></a>')
    return svg("tl", W, H, "From Turing's guess to the cat's genes, 1952 to 2025",
               "A time line from top to bottom. Ideas and models: Turing 1952, Gierer and Meinhardt 1972, Murray 1981, Young 1984, Pearson 1993. Then patterns tested in living animals: angelfish 1995, mouse hair follicles 2006, zebrafish 2009, the cat gene Taqpep 2012, mouse fingers 2014, lizard scales 2017, the cat gene Dkk4 2021, and the orange gene of cats 2025, which is not a Turing mechanism. Each line links to its section.",
               "".join(b))

# 2. Ink alone versus two substances that react.
def ink():
    W, H = 760, 200
    b = []
    def panel(x0, curves, label):
        b.append(f'<line x1="{x0}" y1="150" x2="{x0+340}" y2="150" stroke="{FAINT}" stroke-width="1"/>')
        for pts, col, w in curves: b.append(poly(pts, col, w))
        b.append(f'<text x="{x0+170}" y="184" text-anchor="middle">{label}</text>')
    xs = [i * 3.4 for i in range(101)]
    left = []
    for k, (s, col, w) in enumerate([(8, FAINT, 1.6), (22, "var(--ink-soft)", 1.8), (60, PEN, 2.6)]):
        a = 100 * 8 / s
        left.append(([(20 + x, 150 - 8 - a * math.exp(-((x - 170) / s) ** 2 / 2) * 0.9) for x in xs], col, w))
    panel(20, left, "ink alone: the bump fades")
    b[-2] = b[-2].replace("<polyline", '<polyline data-curve="ink"')
    random.seed(3)
    noise = [random.uniform(-3, 3) for _ in xs]
    right = [([(400 + x, 138 + n) for x, n in zip(xs, noise)], FAINT, 1.6),
             ([(400 + x, 138 - 18 * (0.5 + 0.5 * math.cos(2 * math.pi * (x - 30) / 68)) ** 3 + n * 0.5) for x, n in zip(xs, noise)], "var(--ink-soft)", 1.8),
             ([(400 + x, 140 - 90 * (0.5 + 0.5 * math.cos(2 * math.pi * (x - 30) / 68)) ** 4) for x in xs], PEN, 2.6)]
    panel(400, right, "two that react and spread: bumps grow")
    b[-2] = b[-2].replace("<polyline", '<polyline data-curve="turing"')
    b.append(f'<g class="trail-label"><text x="742" y="40" text-anchor="end" class="hand">later</text><text x="742" y="128" text-anchor="end" class="hand">start</text>')
    b.append(f'<text x="360" y="32" text-anchor="end" class="hand">start</text><text x="360" y="130" text-anchor="end" class="hand">later</text></g>')
    return svg("ink", W, H, "Spreading alone against spreading with a reaction",
               "Two panels, each with three curves from faint (start) to dark (later). Left: a single tall bump of ink flattens into a low, even line. Right: an almost flat, slightly noisy line grows into a row of tall, evenly spaced bumps.",
               "".join(b))

# 3. Body size: too small, middle, too large.
def size():
    W, H = 760, 210
    b = []
    random.seed(7)
    def body(cx, cy, rx, ry, spots, label):
        b.append(f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" fill="var(--paper-raised)" stroke="{INK}" stroke-width="1.8"/>')
        for (sx, sy, r) in spots: b.append(f'<circle cx="{sx:.1f}" cy="{sy:.1f}" r="{r:.1f}" fill="{PEN}" opacity=".85"/>')
        b.append(f'<text x="{cx}" y="196" text-anchor="middle">{label}</text>')
    body(90, 130, 32, 20, [], "mouse-sized: no marks")
    spots = []
    for gx in range(-4, 5):
        for gy in range(-2, 3):
            x, y = 330 + gx * 22 + (gy % 2) * 11, 120 + gy * 19
            if ((x - 330) / 105) ** 2 + ((y - 120) / 52) ** 2 < 0.8: spots.append((x + random.uniform(-3, 3), y + random.uniform(-3, 3), 6.5))
    body(330, 120, 110, 56, spots, "leopard-sized: spots")
    body(620, 108, 128, 72, [], "elephant-sized: even again")
    return svg("size", W, H, "The same chemistry on bodies of three sizes",
               "Three oval bodies of growing size. The smallest has no marks, the middle one is covered in evenly spaced spots, the largest is plain again.",
               "".join(b))

# 4. A cat's stripes stretch; an angelfish's keep their spacing.
def fish():
    W, H = 760, 250
    b = []
    def stripes(x0, y0, w, h, n, col):
        b.append(f'<rect x="{x0}" y="{y0}" width="{w}" height="{h}" rx="10" fill="var(--paper-raised)" stroke="{INK}" stroke-width="1.6"/>')
        for i in range(n):
            x = x0 + (i + 0.5) * w / n
            b.append(f'<line x1="{x:.1f}" y1="{y0+6}" x2="{x:.1f}" y2="{y0+h-6}" stroke="{col}" stroke-width="{min(9, w/n*0.35):.1f}" stroke-linecap="round"/>')
    stripes(130, 20, 110, 60, 4, PEN); stripes(330, 14, 220, 72, 4, PEN)
    stripes(130, 140, 110, 60, 4, RED); stripes(330, 134, 220, 72, 8, RED)
    for y in (50, 170): b.append(f'<path d="M252 {y} H318 M308 {y-6} L318 {y} L308 {y+6}" stroke="{INK}"/>')
    b.append(f'<text x="10" y="56">a mammal</text><text x="10" y="176">an angelfish</text>')
    b.append(f'<text x="570" y="42" class="hand">same 4 stripes,</text><text x="570" y="66" class="hand">farther apart</text>')
    b.append(f'<text x="570" y="162" class="hand">new stripes,</text><text x="570" y="186" class="hand">same spacing</text>')
    b.append(f'<text x="185" y="236" text-anchor="middle">young</text><text x="440" y="236" text-anchor="middle">grown</text>')
    return svg("fish", W, H, "As the animal grows: a mammal's stripes stretch, an angelfish's are redrawn",
               "Two rows. Top, a mammal's skin: a short strip with four stripes becomes a long strip with the same four stripes, farther apart. Bottom, an angelfish: a short strip with four stripes becomes a long strip with eight, at the same spacing as before.",
               "".join(b))

def activate():
    W, H, base = 760, 172, 156
    g = lambda x, c, w: math.exp(-((x - c) / w) ** 2 / 2)
    xs = range(0, W + 1, 4)
    act = " ".join(f"{x},{base - (6 + 112*g(x,380,16) + 98*g(x,140,16) + 98*g(x,620,16)):.1f}" for x in xs)
    inh = " ".join(f"{x},{base - (14 + 30*(g(x,380,90) + g(x,140,90) + g(x,620,90))):.1f}" for x in xs)
    b = [f'<line x1="0" y1="{base}" x2="{W}" y2="{base}" stroke="{FAINT}" stroke-width="1"/>',
         f'<polyline data-curve="inh" points="{inh}" fill="none" stroke="var(--accent)" stroke-width="2" stroke-dasharray="6 4"/>',
         f'<polyline data-curve="act" points="{act}" fill="none" stroke="var(--pen)" stroke-width="2.6"/>',
         f'<g data-part="reach"><path d="M380 26 H620 M380 20 V32 M620 20 V32" stroke="{INK}" stroke-width="1.3" fill="none"/><text x="500" y="18" text-anchor="middle" class="hand">reach of the inhibitor</text></g>',
         f'<g><line x1="560" y1="56" x2="590" y2="56" stroke="var(--pen)" stroke-width="2.6"/><text x="598" y="62" style="fill:var(--pen)">activator</text>'
         f'<line x1="560" y1="80" x2="590" y2="80" stroke="var(--accent)" stroke-width="2" stroke-dasharray="6 4"/><text x="598" y="86" style="fill:var(--accent)">inhibitor</text></g>']
    return svg("act", W, H, "Activate near, inhibit far, on one line of tissue",
               "An animation on one line of tissue. A small bump of activator (solid line) appears and grows tall and narrow, while the inhibitor it makes (dashed line) spreads into a low, wide hump. Next to the bump the inhibitor holds the activator down; just beyond its reach, new bumps of activator grow, so the bumps end up evenly spaced.",
               "".join(b))

for n, f in [("timeline", timeline), ("ink", ink), ("size", size), ("fish", fish), ("activate", activate)]:
    open(os.path.join(OUT, f"{n}.svg"), "w").write(f().replace("><", ">\n<") + "\n")

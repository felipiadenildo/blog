// Build-time passes over the HTML of each post: numbered figures, tables and listings with anchors, filled-in cross
// references, and the doodles of sections that repeat across posts. The rules are in the post manual (/blog/style/).


// Doodles for headings that appear in many posts. Matched on the heading's id.
const SECTION_DOODLES = [
  [/^try-it$/, "task-list-clipboard-clock"],
  [/^go-deeper$/, "book-library-shelf-1"],
  [/^when-/, "business-cash-scale-balance"],
];

// The same position, tilt and size every time a page is built, but a different one in each post and section.
function hash(text) {
  let h = 2166136261;
  for (const c of text) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return h >>> 0;
}
export function doodleStyle(seed, yRange = [-0.2, 0.6]) {
  const h = hash(seed);
  const pick = (shift, min, max) => min + (((h >>> shift) & 255) / 255) * (max - min);
  const x = pick(0, 1, 9).toFixed(1);
  const y = pick(8, yRange[0], yRange[1]).toFixed(1);
  const rot = Math.round(pick(16, -18, 18));
  const size = pick(24, 3, 4.6).toFixed(1);
  return { x: `${x}rem`, y: `${y}rem`, rot: `${rot}deg`, size: `${size}rem` };
}
export function doodleHtml(prefix, name, { x, y, rot, size }) {
  return `<span class="doodle" style="--src: url(${prefix}assets/doodles/${name}.svg); --x: ${x}; --y: ${y}; --rot: ${rot}; --size: ${size}" aria-hidden="true"></span>`;
}

export function numberFigures(html, pageUrl, prefix, i18n) {
  if (!html.includes('class="post-body"')) return html;
  // The label words follow the page language (<html lang>), from src/_data/i18n.js.
  const lang = (html.match(/<html lang="([^"]+)"/) || [])[1];
  const NAMES = (i18n[lang] || i18n.en).labels;
  const counts = { figure: 0, table: 0, listing: 0 };
  const labels = {};

  // <figure> is a Figure, <figure data-kind="table"> a Table. The label goes at the start of the caption.
  html = html.replace(/<figure\b([^>]*)>([\s\S]*?)<\/figure>/g, (match, attrs, inner) => {
    const kind = /data-kind="table"/.test(attrs) ? "table" : "figure";
    const n = ++counts[kind];
    let id = (attrs.match(/\bid="([^"]+)"/) || [])[1];
    if (!id) {
      id = `${kind}-${n}`;
      attrs += ` id="${id}"`;
    }
    labels[id] = `${NAMES[kind]} ${n}`;
    if (!inner.includes("<figcaption>")) throw new Error(`${pageUrl}: ${labels[id]} (#${id}) has no caption`);
    inner = inner.replace("<figcaption>", `<figcaption><a class="fig-label" href="#${id}">${labels[id]}.</a> `);
    return `<figure${attrs}>${inner}</figure>`;
  });

  // Code and terminal blocks are Listings; the label goes in the block's header.
  html = html.replace(/<div class="code( terminal)?"(?: id="([^"]+)")?>(<div class="code-head"><span class="code-title">)/g, (m, terminal, id, head) => {
    const n = ++counts.listing;
    id = id || `listing-${n}`;
    labels[id] = `${NAMES.listing} ${n}`;
    return `<div class="code${terminal || ""}" id="${id}">${head}<a class="fig-label" href="#${id}">${labels[id]}</a>`;
  });

  // {% ref "id" %} leaves an empty link; it gets the label of what it points to.
  html = html.replace(/<a class="xref" href="#([^"]+)"><\/a>/g, (m, id) => {
    if (!labels[id]) throw new Error(`${pageUrl}: reference to #${id}, which is not a numbered element`);
    return `<a class="xref" href="#${id}">${labels[id]}</a>`;
  });

  // Doodles of the recurring sections
  html = html.replace(/<h2 id="([^"]+)"([^>]*)>/g, (m, id, rest) => {
    const found = SECTION_DOODLES.find(([pattern]) => pattern.test(id));
    if (!found) return m;
    // Left of the heading, at its height. In a zero-height anchor before the heading, not inside it: headings are
    // moved with translate to sit on the rules, and Chrome then failed to repaint a masked doodle inside them.
    const style = { ...doodleStyle(pageUrl + id, [0.5, 0.9]), x: "0rem", size: "3.4rem" };
    const doodle = doodleHtml(prefix, found[1], style);
    return `<div class="doodle-anchor left" aria-hidden="true">${doodle}</div><h2 id="${id}"${rest}>`;
  });

  return html;
}

// Reading time: words outside code and SVG, at 200 words a minute, a slow pace on purpose for technical text.
export function readingMinutes(html) {
  const text = String(html)
    .replace(/<pre[\s\S]*?<\/pre>/g, " ")
    .replace(/<svg[\s\S]*?<\/svg>/g, " ")
    .replace(/<[^>]+>/g, " ");
  const words = text.split(/\s+/).filter((w) => /\w/.test(w)).length;
  return Math.max(1, Math.round(words / 200));
}

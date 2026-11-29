// Numbered citations and the reference list.

export default function (eleventyConfig) {
  // Numbered citations, academic style. {% cite "key" %} or {% cite "a, b" %} gives [1] or [1, 2], numbered by first
  // use; each number opens a card with the reference. {% bibliography %} at the end lists them in that order. The
  // references live in the post's front matter (`references`).
  const cited = new Map();
  const refText = (r) => `${r.text}${r.doi ? ` <a href="https://doi.org/${r.doi}">doi:${r.doi}</a>` : ""}${r.url ? ` <a href="${r.url}">link</a>` : ""}`;
  eleventyConfig.addShortcode("cite", function (keys) {
    const refs = this.ctx.references || [];
    if (!cited.has(this.page.url)) cited.set(this.page.url, []);
    const order = cited.get(this.page.url);
    const out = keys.split(",").map((k) => k.trim()).map((key) => {
      const ref = refs.find((r) => r.key === key);
      if (!ref) throw new Error(`cite: no reference "${key}" in ${this.page.inputPath}`);
      if (!order.includes(key)) order.push(key);
      const n = order.indexOf(key) + 1;
      order.uses = (order.uses || 0) + 1;
      const id = `c-${key}-${order.uses}`;
      const links = [ref.doi && `<a href="https://doi.org/${ref.doi}">doi:${ref.doi}</a>`, ref.url && `<a href="${ref.url}">link</a>`, `<a href="#ref-${key}">in the list</a>`].filter(Boolean).join(" · ");
      return `<button class="ref-btn" type="button" popovertarget="${id}">${n}</button><span id="${id}" class="card cite-card ref-card" popover>` +
        `<span class="ref-head"><b>[${n}]</b><button class="close" type="button" popovertarget="${id}" popovertargetaction="hide">close</button></span>` +
        `<span class="ref-text">${ref.text}</span><span class="ref-links">${links}</span></span>`;
    });
    return `<span class="cite">[${out.join(", ")}]</span>`;
  });
  eleventyConfig.addShortcode("bibliography", function () {
    const refs = this.ctx.references || [];
    const order = cited.get(this.page.url) || [];
    cited.delete(this.page.url); // a page may be rendered again; numbering starts over
    const missing = refs.filter((r) => !order.includes(r.key)).map((r) => r.key);
    if (missing.length) throw new Error(`bibliography: never cited in ${this.page.inputPath}: ${missing.join(", ")}`);
    const items = order.map((key) => {
      const r = refs.find((x) => x.key === key);
      return `<li id="ref-${key}">${refText(r)}${r.note ? `<span class="ref-note">${r.note}</span>` : ""}</li>`;
    });
    return `<ol class="refs">${items.join("")}</ol>`;
  });
}

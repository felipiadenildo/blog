// Formulas: {% math %} for a display formula, {% m %} inline.
import temml from "temml";

export default function (eleventyConfig) {
  // Formulas: LaTeX turned into MathML at build time, so the page needs no script to show them. \class{name}{...}
  // marks a term, so a figure can colour it like its control.
  // A display formula keeps its LaTeX for the copy button, without the \class marks and the live values under the
  // symbols, which only exist for the page.
  const plainTex = (tex) => tex.replace(/\\class\{[^}]*\}/g, "").replace(/\\underset\{(?:[^{}]|\{[^{}]*\})*\}/g, "").trim();
  const attr = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  eleventyConfig.addPairedShortcode("math", (tex) =>
    `<div class="math" data-tex="${attr(plainTex(tex))}"><button type="button" class="math-copy js-only">copy LaTeX</button>` +
    `${temml.renderToString(tex.trim(), { displayMode: true, trust: true })}</div>`);
  eleventyConfig.addShortcode("m", (tex) => temml.renderToString(tex, { trust: true }));
}

// {% sketch "tabby-fig-timeline" %}: a hand-drawn diagram kept as its own file, src/posts/<post>/figures/<name>.svg.
// The SVG is written one element per line to be easy to edit; it is put back on one line, since a blank line would
// end the HTML block in Markdown.
import { readFileSync } from "node:fs";
import { dirname } from "node:path";

export default function (eleventyConfig) {
  eleventyConfig.addShortcode("sketch", function (name) {
    const file = `${dirname(this.page.inputPath)}/figures/${name}.svg`;
    const svg = readFileSync(file, "utf8").trim().replace(/\n\s*/g, "");
    return `<div class="sketch-box">${svg}</div>`;
  });
}

// Passes over each built page: figure numbers, and the scripts of the islands it uses.
import i18n from "../src/_data/i18n.js";
import { PATH_PREFIX } from "./site.js";
import { numberFigures } from "./figures.js";
import { islandExists } from "./bundles.js";

export default function (eleventyConfig) {
  eleventyConfig.addTransform("figures", function (content) {
    if (!(this.page.outputPath || "").endsWith(".html")) return content;
    const html = numberFigures(content, this.page.url, PATH_PREFIX, i18n);
    // Each interactive figure's script, only on the pages that use it (src/scripts/islands/<name>, joined by lib/bundles.js).
    const islands = [...new Set([...html.matchAll(/data-island="([a-z-]+)"/g)].map((m) => m[1]))];
    for (const name of islands) {
      if (!islandExists(name)) throw new Error(`No script for data-island="${name}" in src/scripts/islands/`);
    }
    const tags = islands.map((name) => `<script src="${PATH_PREFIX}assets/js/islands/${name}.js" defer></script>`).join("\n");
    return tags ? html.replace("</body>", tags + "\n</body>") : html;
  });
}

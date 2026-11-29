// Passes over each built page: figure numbers, and the scripts and styles of the islands it uses.
import i18n from "../src/_data/i18n.js";
import { PATH_PREFIX } from "./site.js";
import { numberFigures } from "./figures.js";
import { islandExists, islandHasStyles } from "./bundles.js";

export default function (eleventyConfig) {
  eleventyConfig.addTransform("figures", function (content) {
    if (!(this.page.outputPath || "").endsWith(".html")) return content;
    let html = numberFigures(content, this.page.url, PATH_PREFIX, i18n);
    // Each interactive figure's script and styles, only on the pages that use it (src/islands/<name>/).
    const islands = [...new Set([...html.matchAll(/data-island="([a-z-]+)"/g)].map((m) => m[1]))];
    for (const name of islands) {
      if (!islandExists(name)) throw new Error(`No folder src/islands/${name}/ for data-island="${name}"`);
    }
    const links = islands.filter(islandHasStyles).map((name) => `<link rel="stylesheet" href="${PATH_PREFIX}assets/css/islands/${name}.css">`).join("\n");
    const scripts = islands.map((name) => `<script src="${PATH_PREFIX}assets/js/islands/${name}.js" defer></script>`).join("\n");
    if (links) html = html.replace("</head>", links + "\n</head>");
    return scripts ? html.replace("</body>", scripts + "\n</body>") : html;
  });
}

// The site's CSS and scripts are kept as small files and joined at build time, in the order of their names:
// - src/styles/site/ then src/styles/elements/ into assets/css/blog.css, loaded on every page;
// - src/notebook/ into assets/js/notebook.js, loaded on every page;
// - each figure folder src/islands/<name>/ into assets/js/islands/<name>.js and, when it has styles,
//   assets/css/islands/<name>.css, both added only to the pages that use the island (lib/transforms.js).
// The scripts of a folder share one scope: the build wraps them in a single (function () { ... })();.
import { readdirSync, readFileSync, existsSync } from "node:fs";

const ISLANDS = "src/islands";
const files = (dir, ext) => readdirSync(dir).filter((f) => f.endsWith(ext)).sort().map((f) => `${dir}/${f}`);
const join = (paths) => paths.map((p) => readFileSync(p, "utf8")).join("\n");
const wrap = (code) => `(function () {\n${code}})();\n`;

export function bundles() {
  const list = [
    { out: "/assets/css/blog.css", text: () => join([...files("src/styles/site", ".css"), ...files("src/styles/elements", ".css")]) },
    { out: "/assets/js/notebook.js", text: () => wrap(join(files("src/notebook", ".js"))) },
  ];
  for (const name of readdirSync(ISLANDS)) {
    const dir = `${ISLANDS}/${name}`;
    list.push({ out: `/assets/js/islands/${name}.js`, text: () => wrap(join(files(dir, ".js"))) });
    if (islandHasStyles(name)) list.push({ out: `/assets/css/islands/${name}.css`, text: () => join(files(dir, ".css")) });
  }
  return list;
}

export const islandExists = (name) => existsSync(`${ISLANDS}/${name}`);
export const islandHasStyles = (name) => files(`${ISLANDS}/${name}`, ".css").length > 0;

export default function (eleventyConfig) {
  eleventyConfig.addWatchTarget("src/styles/");
  eleventyConfig.addWatchTarget("src/notebook/");
  eleventyConfig.addWatchTarget("src/islands/");
}

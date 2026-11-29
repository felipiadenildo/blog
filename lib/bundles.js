// The site's CSS and scripts are kept as small files and joined at build time, in the order of their names:
// src/styles/*.css into assets/css/blog.css, src/scripts/notebook/*.js into assets/js/notebook.js, and each island in
// src/scripts/islands/ (one file, or a folder of files) into assets/js/islands/<name>.js. The files of a folder share
// one scope: the build wraps them in a single (function () { ... })();.
import { readdirSync, readFileSync, existsSync, statSync } from "node:fs";

const ISLANDS = "src/scripts/islands";
const join = (dir, ext) =>
  readdirSync(dir).filter((f) => f.endsWith(ext)).sort().map((f) => readFileSync(`${dir}/${f}`, "utf8")).join("\n");
const wrap = (code) => `(function () {\n${code}})();\n`;

export function bundles() {
  const list = [
    { out: "/assets/css/blog.css", text: () => join("src/styles", ".css") },
    { out: "/assets/js/notebook.js", text: () => wrap(join("src/scripts/notebook", ".js")) },
  ];
  for (const entry of readdirSync(ISLANDS)) {
    const path = `${ISLANDS}/${entry}`;
    const name = entry.replace(/\.js$/, "");
    list.push({
      out: `/assets/js/islands/${name}.js`,
      text: statSync(path).isDirectory() ? () => wrap(join(path, ".js")) : () => readFileSync(path, "utf8"),
    });
  }
  return list;
}

export const islandExists = (name) => existsSync(`${ISLANDS}/${name}.js`) || existsSync(`${ISLANDS}/${name}`);

export default function (eleventyConfig) {
  eleventyConfig.addWatchTarget("src/styles/");
  eleventyConfig.addWatchTarget("src/scripts/");
}

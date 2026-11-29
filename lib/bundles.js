// The site's CSS and scripts are small files, joined at build time:
// - src/site/ (pag, in the order of the numbers) and src/elements/ (elm, by type in the order of ELEMENT_TYPES, then
//   by name) into assets/css/blog.css and assets/js/blog.js, on every page;
// - each post's src/posts/<slug>/figures/ into assets/css/posts/<code>.css and assets/js/posts/<code>.js, its lib
//   files first, added by lib/transforms.js to the pages that have a data-fig="<code>-...".
// The CSS goes in three cascade layers, pag < elm < post. A later layer wins whatever its selectors: a figure's own
// styles beat an element's, and an element's beat the page's. So src/site/ holds only the frame (grid, contents, top
// bar, site footer, lists of posts); anything that shows a post's content, from the post-it to the end matter, is
// an element. Within a type the files load by name, so elm-txt-body (the plain text) comes before the
// text pieces that adjust it. The scripts of a bundle share one scope: the build wraps them in a single
// (function () { ... })();.
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { POSTS, SITE, ELEMENTS, ELEMENT_TYPES, postCodes, checkFiles, typeOf } from "./codes.js";

const list = (dir, ext) => (existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith(ext)).sort() : []);
const join = (dir, names) => names.map((f) => readFileSync(`${dir}/${f}`, "utf8")).join("\n");
const wrap = (code) => `(function () {\n${code}})();\n`;
const layer = (name, css) => `@layer ${name} {\n${css}}\n`;
const byType = (names) => [...names].sort((a, b) => ELEMENT_TYPES.indexOf(typeOf(a)) - ELEMENT_TYPES.indexOf(typeOf(b)) || (a < b ? -1 : 1));
const libFirst = (names) => [...names.filter((f) => typeOf(f) === "lib"), ...names.filter((f) => typeOf(f) !== "lib")];

// What each post code has: { tabby: { dir, css: true, js: true } }
export function postBundles() {
  const out = {};
  for (const [code, slug] of Object.entries(postCodes())) {
    const dir = `${POSTS}/${slug}/figures`;
    out[code] = { dir, css: list(dir, ".css").length > 0, js: list(dir, ".js").length > 0 };
  }
  return out;
}

export function bundles() {
  checkFiles();
  const items = [
    {
      out: "/assets/css/blog.css",
      text: () => "@layer pag, elm, post;\n" + layer("pag", join(SITE, list(SITE, ".css"))) + layer("elm", join(ELEMENTS, byType(list(ELEMENTS, ".css")))),
    },
    { out: "/assets/js/blog.js", text: () => wrap(join(SITE, list(SITE, ".js")) + "\n" + join(ELEMENTS, byType(list(ELEMENTS, ".js")))) },
  ];
  for (const [code, { dir, css, js }] of Object.entries(postBundles())) {
    if (css) items.push({ out: `/assets/css/posts/${code}.css`, text: () => layer("post", join(dir, libFirst(list(dir, ".css")))) });
    if (js) items.push({ out: `/assets/js/posts/${code}.js`, text: () => wrap(join(dir, libFirst(list(dir, ".js")))) });
  }
  return items;
}

export default function (eleventyConfig) {
  eleventyConfig.addWatchTarget("src/site/");
  eleventyConfig.addWatchTarget("src/elements/");
}

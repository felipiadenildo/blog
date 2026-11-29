// Eleventy setup. Each concern lives in lib/: Markdown, collections, filters, shortcodes, build passes and the joined
// CSS and scripts. Where to change what: docs/post-blueprint.md, "Where to edit".
import { readdirSync, existsSync } from "node:fs";
import { HtmlBasePlugin } from "@11ty/eleventy";
import { PATH_PREFIX } from "./lib/site.js";
import { SERVE } from "./lib/dev.js";
import markdown from "./lib/markdown.js";
import data from "./lib/data.js";
import collections from "./lib/collections.js";
import transforms from "./lib/transforms.js";
import filters from "./lib/filters.js";
import bundles from "./lib/bundles.js";
import text from "./lib/shortcodes/text.js";
import math from "./lib/shortcodes/math.js";
import cite from "./lib/shortcodes/cite.js";
import doodle from "./lib/shortcodes/doodle.js";
import code from "./lib/shortcodes/code.js";
import sketch from "./lib/shortcodes/sketch.js";

export default function (eleventyConfig) {
  eleventyConfig.addPlugin(HtmlBasePlugin);

  // The pages the sharing images are rendered from are built only by "npm run og", never published.
  if (!process.env.OG) {
    eleventyConfig.ignores.add("src/og.njk");
    eleventyConfig.ignores.add("src/og-default.njk");
  }

  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  // Each post's images are served beside it, at /blog/<slug>/images/. Its tools/ (scripts that make its images and
  // sketches) and src/dev/ (only while editing, lib/dev.js) are never published.
  for (const slug of readdirSync("src/posts")) {
    if (existsSync(`src/posts/${slug}/images`)) eleventyConfig.addPassthroughCopy({ [`src/posts/${slug}/images`]: `${slug}/images` });
  }
  eleventyConfig.ignores.add("src/posts/*/tools/**");
  if (!SERVE) eleventyConfig.ignores.add("src/dev/**");
  eleventyConfig.addPassthroughCopy({ "node_modules/rough-notation/lib/rough-notation.iife.js": "assets/vendor/rough-notation.iife.js" });

  for (const part of [markdown, data, collections, transforms, filters, bundles, text, math, cite, doodle, code, sketch]) part(eleventyConfig);

  return {
    pathPrefix: PATH_PREFIX,
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    templateFormats: ["md", "njk", "html", "11ty.js"],
  };
}

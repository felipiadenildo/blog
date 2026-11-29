// Markdown: raw HTML allowed, a # anchor on every h2.
import markdownIt from "markdown-it";
import markdownItAnchor from "markdown-it-anchor";

export default function (eleventyConfig) {
  eleventyConfig.setLibrary(
    "md",
    markdownIt({ html: true, linkify: false, typographer: false }).use(markdownItAnchor, {
      level: [2],
      permalink: markdownItAnchor.permalink.linkInsideHeader({
        symbol: "#",
        placement: "before",
        class: "anchor",
        ariaHidden: true,
      }),
    }),
  );
}

// Passes over each built page: figure numbers, the name checks, the styles and scripts of the posts whose figures it
// shows and, only while editing, the tags that name each figure's files (lib/dev.js).
import i18n from "../src/_data/i18n.js";
import { PATH_PREFIX } from "./site.js";
import { numberFigures } from "./figures.js";
import { postCodes, checkPage } from "./codes.js";
import { postBundles } from "./bundles.js";
import { SERVE, devTags } from "./dev.js";

export default function (eleventyConfig) {
  eleventyConfig.addTransform("figures", function (content) {
    if (!(this.page.outputPath || "").endsWith(".html")) return content;
    let html = numberFigures(content, this.page.url, PATH_PREFIX, i18n);
    const codes = postCodes();
    const slug = (this.page.inputPath.match(/\/posts\/([^/]+)\/index\.md$/) || [])[1];
    const code = Object.keys(codes).find((c) => codes[c] === slug);
    if (code) checkPage(html, this.page.url, code, codes);

    // The figures of a post, on any page that shows one of them: data-fig="tabby-lab-dish" loads the tabby bundle.
    const used = [...new Set([...html.matchAll(/data-fig="([a-z]+)-/g)].map((m) => m[1]))].filter((c) => codes[c]);
    const have = postBundles();
    const links = used.filter((c) => have[c].css).map((c) => `<link rel="stylesheet" href="${PATH_PREFIX}assets/css/posts/${c}.css">`).join("\n");
    const scripts = used.filter((c) => have[c].js).map((c) => `<script src="${PATH_PREFIX}assets/js/posts/${c}.js" defer></script>`).join("\n");
    if (links) html = html.replace("</head>", links + "\n</head>");
    if (scripts) html = html.replace("</body>", scripts + "\n</body>");
    if (SERVE && code) html = devTags(html, slug);
    return html;
  });
}

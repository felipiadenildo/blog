import { existsSync } from "node:fs";
import i18n from "./src/_data/i18n.js";
import { HtmlBasePlugin } from "@11ty/eleventy";
import markdownIt from "markdown-it";
import markdownItAnchor from "markdown-it-anchor";
import Prism from "prismjs";
import loadLanguages from "prismjs/components/index.js";
import { dateToRfc822 } from "@11ty/eleventy-plugin-rss";
import temml from "temml";
import { numberFigures, readingMinutes, doodleHtml, doodleStyle } from "./lib/figures.js";

loadLanguages(["typescript", "jsx", "tsx", "json", "bash", "python", "latex", "markdown"]);

// The blog is served from felipiadenildo.github.io/blog/. HtmlBasePlugin adds the prefix to URLs in HTML attributes;
// inline styles are not rewritten, so the doodle shortcodes add it themselves.
const PATH_PREFIX = "/blog/";

const escapeHtml = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Paired shortcodes return a single line of HTML: markdown-it ends an HTML block at the first blank line, so a
// blank line inside a code block would break it. Each code line is its own block-level span instead.
function codeLines(source) {
  return source.replace(/^\n+|\s+$/g, "").split("\n");
}

// A code line with its indentation as --ind, so a wrapped line can hang under its own first character.
function lineSpan(classes, html, raw) {
  const indent = raw.match(/^ */)[0].length;
  return `<span class="${classes}"${indent ? ` style="--ind: ${indent}ch"` : ""}>${html || " "}</span>`;
}

function parseLines(spec) {
  const lines = new Set();
  for (const part of String(spec || "").split(",").filter(Boolean)) {
    const [from, to] = part.split("-").map(Number);
    for (let n = from; n <= (to || from); n++) lines.add(n);
  }
  return lines;
}

const codeTools = (extra = "") =>
  `<span class="code-tools">${extra}<button class="expand" type="button" hidden aria-expanded="false">expand</button></span>`;

export default function (eleventyConfig) {
  eleventyConfig.addPlugin(HtmlBasePlugin);

  // The pages the sharing images are rendered from are built only by "npm run og", never published.
  if (!process.env.OG) {
    eleventyConfig.ignores.add("src/og.njk");
    eleventyConfig.ignores.add("src/og-default.njk");
  }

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

  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy({ "node_modules/rough-notation/lib/rough-notation.iife.js": "assets/vendor/rough-notation.iife.js" });

  eleventyConfig.addCollection("post", (api) => {
    const models = Object.keys(i18n.en.models);
    for (const p of api.getFilteredByGlob("src/posts/*/index.md")) {
      if (!p.data.reference && !models.includes(p.data.model)) throw new Error(`${p.inputPath}: model must be one of ${models.join(", ")}`);
    }
    return api.getFilteredByGlob("src/posts/*/index.md").filter((p) => !p.data.unlisted && (p.data.lang || "en") === "en").sort((a, b) => b.date - a.date);
  });

  eleventyConfig.addTransform("figures", function (content) {
    if (!(this.page.outputPath || "").endsWith(".html")) return content;
    const html = numberFigures(content, this.page.url, PATH_PREFIX, i18n);
    // Each interactive figure's script, only on the pages that use it (src/assets/js/islands/<name>.js).
    const islands = [...new Set([...html.matchAll(/data-island="([a-z-]+)"/g)].map((m) => m[1]))];
    for (const name of islands) {
      if (!existsSync(`src/assets/js/islands/${name}.js`)) throw new Error(`No script for data-island="${name}"`);
    }
    const tags = islands.map((name) => `<script src="${PATH_PREFIX}assets/js/islands/${name}.js" defer></script>`).join("\n");
    return tags ? html.replace("</body>", tags + "\n</body>") : html;
  });

  // Dates and text
  eleventyConfig.addFilter("readableDate", (date, lang) =>
    new Date(date).toLocaleDateString(i18n[lang || "en"].locale, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }),
  );
  eleventyConfig.addFilter("isoDate", (date) => new Date(date).toISOString().slice(0, 10));
  eleventyConfig.addFilter("rfc822", dateToRfc822);
  eleventyConfig.addFilter("readingMinutes", readingMinutes);
  // Small counts in words, so "two parts" does not read as the first item of the numbered list under it.
  eleventyConfig.addFilter("numberWord", (n) => ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"][n] ?? String(n));
  eleventyConfig.addFilter("json", (value) => JSON.stringify(value).replace(/</g, "\\u003c"));

  // Contents: the h2 headings of the rendered post. The label is the part before a colon, to keep it short.
  eleventyConfig.addFilter("toc", (html) => {
    const items = [];
    for (const match of String(html).matchAll(/<h2 id="([^"]+)"[^>]*>([\s\S]*?)<\/h2>/g)) {
      const text = match[2].replace(/<a[^>]*class="anchor"[^>]*>.*?<\/a>/, "").replace(/<[^>]+>/g, "").trim();
      items.push({ id: match[1], label: text.split(":")[0] });
    }
    return items;
  });

  eleventyConfig.addFilter("postsInTopic", (posts, topic) => posts.filter((p) => (p.data.topics || []).includes(topic)));
  eleventyConfig.addFilter("postsInSeries", (posts, series) => posts.filter((p) => p.data.series === series));
  eleventyConfig.addFilter("partsOf", (posts, subject) =>
    posts.filter((p) => p.data.subject === subject).sort((a, b) => a.data.part - b.data.part),
  );
  // Named "slug" because Eleventy's own "slugify" filter takes precedence over one with the same name.
  eleventyConfig.addFilter("slug", (text) => String(text).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""));
  // Pages for the sitemap: not the style pages, not the sharing-image pages, not the feed.
  // Post models (docs in the colophon): the meta line names every model but the deep dive.
  eleventyConfig.addFilter("modelName", (model, lang) => {
    const name = i18n[lang || "en"].models[model];
    if (!name) throw new Error(`Unknown post model "${model}"`);
    return name;
  });

  // Items of a list whose field equals a value (Nunjucks' selectattr only tests truthiness).
  eleventyConfig.addFilter("where", (list, field, value) => (list || []).filter((x) => x[field] === value));
  // The items before and after this one in a list: the previous and next post, by date, for the page corners.
  eleventyConfig.addFilter("neighbors", (parts, url) => {
    const i = parts.findIndex((p) => p.url === url);
    return { prev: parts[i - 1], next: parts[i + 1] };
  });

  eleventyConfig.addFilter("indexable", (pages) =>
    pages.filter((p) => !p.data.noindex && !p.data.unlisted && p.url && p.url.endsWith("/") && !p.url.startsWith("/og/")),
  );

  // {% term "t-bundle", "bundle" %}: a word with a card the reader can open (the card is a termcard).
  eleventyConfig.addShortcode(
    "term",
    (id, label) => `<button class="term" type="button" popovertarget="${id}">${label}</button>`,
  );
  eleventyConfig.addPairedShortcode(
    "termcard",
    (content, id, title, linkUrl, linkText) =>
      `<div id="${id}" class="card" popover><button class="close" type="button" popovertarget="${id}" popovertargetaction="hide">close</button><b>${title}</b>${content.trim().replace(/\n/g, " ")}${linkUrl ? ` <a href="${linkUrl}">${linkText}</a>` : ""}</div>`,
  );

  // {% mnote %}...{% endmnote %}: a margin note beside the paragraph that follows it.
  eleventyConfig.addPairedShortcode(
    "mnote",
    (content) => `<p class="mnote to-margin" role="note">${content.trim().replace(/\n/g, " ")}</p>`,
  );

  // {% ref "fig-hydration-steps" %}: "Figure 2", linked. The number is filled in after the page is rendered.
  eleventyConfig.addShortcode("ref", (id) => `<a class="xref" href="#${id}"></a>`);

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

  // Numbered citations, academic style. {% cite "key" %} or {% cite "a, b" %} gives [1] or [1, 2], numbered by first
  // use; each number opens a card with the reference. {% bibliography %} at the end lists them in that order. The
  // references live in the post's front matter (`references`).
  const cited = new Map();
  const refText = (r) => `${r.text}${r.doi ? ` <a href="https://doi.org/${r.doi}">doi:${r.doi}</a>` : ""}${r.url ? ` <a href="${r.url}">link</a>` : ""}`;
  eleventyConfig.addShortcode("cite", function (keys) {
    const refs = this.ctx.references || [];
    if (!cited.has(this.page.url)) cited.set(this.page.url, []);
    const order = cited.get(this.page.url);
    const out = keys.split(",").map((k) => k.trim()).map((key) => {
      const ref = refs.find((r) => r.key === key);
      if (!ref) throw new Error(`cite: no reference "${key}" in ${this.page.inputPath}`);
      if (!order.includes(key)) order.push(key);
      const n = order.indexOf(key) + 1;
      order.uses = (order.uses || 0) + 1;
      const id = `c-${key}-${order.uses}`;
      const links = [ref.doi && `<a href="https://doi.org/${ref.doi}">doi:${ref.doi}</a>`, ref.url && `<a href="${ref.url}">link</a>`, `<a href="#ref-${key}">in the list</a>`].filter(Boolean).join(" · ");
      return `<button class="ref-btn" type="button" popovertarget="${id}">${n}</button><span id="${id}" class="card cite-card ref-card" popover>` +
        `<span class="ref-head"><b>[${n}]</b><button class="close" type="button" popovertarget="${id}" popovertargetaction="hide">close</button></span>` +
        `<span class="ref-text">${ref.text}</span><span class="ref-links">${links}</span></span>`;
    });
    return `<span class="cite">[${out.join(", ")}]</span>`;
  });
  eleventyConfig.addShortcode("bibliography", function () {
    const refs = this.ctx.references || [];
    const order = cited.get(this.page.url) || [];
    cited.delete(this.page.url); // a page may be rendered again; numbering starts over
    const missing = refs.filter((r) => !order.includes(r.key)).map((r) => r.key);
    if (missing.length) throw new Error(`bibliography: never cited in ${this.page.inputPath}: ${missing.join(", ")}`);
    const items = order.map((key) => {
      const r = refs.find((x) => x.key === key);
      return `<li id="ref-${key}">${refText(r)}${r.note ? `<span class="ref-note">${r.note}</span>` : ""}</li>`;
    });
    return `<ol class="refs">${items.join("")}</ol>`;
  });

  // {% doodle "server-2", "8rem", ".5rem", "5deg", "3.6rem" %}: a hand-drawn icon in the margin, beside the block it
  // is placed in: offset from the margin's left edge, offset from the block's top, tilt, size. Without the four
  // values, they come from the page and the name: the same on every build, different in each post.
  eleventyConfig.addShortcode("doodle", function (name, x, y, rot, size) {
    const style = x ? { x, y, rot, size } : doodleStyle((this.page?.url || "") + name);
    return doodleHtml(PATH_PREFIX, name, style);
  });

  // {% code "tsx", "src/app/page.tsx", "4", "server component", "side note", "id" %}...{% endcode %}: highlighted at
  // build time, lines highlighted, the file linked to the post's repository. Numbered as a Listing.
  eleventyConfig.addPairedShortcode("code", function (content, lang, file, highlight, label, note, id) {
    const marked = parseLines(highlight);
    const grammar = Prism.languages[lang];
    const body = codeLines(content)
      .map((line, i) => {
        if (lang === "diff") {
          const kind = line.startsWith("+") ? " add" : line.startsWith("-") ? " del" : "";
          return lineSpan(`l${kind}`, escapeHtml(line), line);
        }
        const html = grammar ? Prism.highlight(line, grammar, lang) : escapeHtml(line);
        return lineSpan(`l${marked.has(i + 1) ? " hl" : ""}`, html, line);
      })
      .join("");
    const repo = this.ctx?.repo;
    const fileHtml = file && repo ? ` · <a href="${repo}/blob/main/${file}">${file}</a>` : file ? ` · ${file}` : "";
    const noteHtml = note ? `<p class="side-note" role="note">← ${note}</p>` : "";
    const labelHtml = label ? `<span class="code-label">${label}</span>` : "";
    return `<div class="code"${id ? ` id="${id}"` : ""}><div class="code-head"><span class="code-title">${fileHtml}</span>${codeTools(labelHtml)}</div><pre><code class="language-${lang}">${body}</code></pre>${noteHtml}</div>`;
  });

  // {% terminal "label", "id" %}$ npm run build\noutput...{% endterminal %}: lines starting with "$ " are commands;
  // the copy button copies only those. Numbered as a Listing.
  eleventyConfig.addPairedShortcode("terminal", (content, label = "terminal", id) => {
    const lines = codeLines(content);
    const commands = lines.filter((l) => l.startsWith("$ ")).map((l) => l.slice(2));
    // Commands are highlighted as shell, output as JSON (what curl prints here); plain text passes through unchanged.
    const body = lines
      .map((l) =>
        l.startsWith("$ ")
          ? lineSpan("l cmd", Prism.highlight(l.slice(2), Prism.languages.bash, "bash"), l.slice(2))
          : lineSpan("l out", Prism.highlight(l, Prism.languages.json, "json"), l),
      )
      .join("");
    const copy = commands.length
      ? `<button class="copy" type="button" data-copy="${escapeHtml(commands.join("\n"))}">copy</button>`
      : "";
    return `<div class="code terminal"${id ? ` id="${id}"` : ""}><div class="code-head"><span class="code-title"> · ${label}</span>${codeTools(copy)}</div><pre><code>${body}</code></pre></div>`;
  });

  return {
    pathPrefix: PATH_PREFIX,
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    templateFormats: ["md", "njk", "html"],
  };
}

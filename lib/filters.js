// Filters for the templates: dates, words, the contents list, lists of posts.
import i18n from "../src/_data/i18n.js";
import { dateToRfc822 } from "@11ty/eleventy-plugin-rss";
import { readingMinutes } from "./figures.js";

export default function (eleventyConfig) {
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
      const text = match[2].replace(/<a[^>]*class="anchor"[^>]*>.*?<\/a>/, "").replace(/\s*<span class="when">.*?<\/span>/, "").replace(/<[^>]+>/g, "").trim();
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
}

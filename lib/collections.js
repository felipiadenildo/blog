// The posts: every post has a known model; unlisted posts and translations stay out of the lists.
import i18n from "../src/_data/i18n.js";

export default function (eleventyConfig) {
  eleventyConfig.addCollection("post", (api) => {
    const models = Object.keys(i18n.en.models);
    for (const p of api.getFilteredByGlob("src/posts/*/index.md")) {
      if (!p.data.reference && !models.includes(p.data.model)) throw new Error(`${p.inputPath}: model must be one of ${models.join(", ")}`);
    }
    return api.getFilteredByGlob("src/posts/*/index.md").filter((p) => !p.data.unlisted && (p.data.lang || "en") === "en").sort((a, b) => b.date - a.date);
  });
}

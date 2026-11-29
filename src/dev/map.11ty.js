// The map of the codes: every post's figures, tables and listings with their files, then the elements and the page.
// Only while editing: the published build skips src/dev/ (eleventy.config.js).
import { mapPage } from "../../lib/dev.js";

export const data = {
  permalink: "/dev/map/",
  layout: "page.njk",
  title: "Map of the codes",
  eleventyExcludeFromCollections: true,
};

export function render() {
  return mapPage();
}

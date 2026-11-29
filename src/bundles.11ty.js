// Writes the joined CSS and scripts (lib/bundles.js).
import { bundles } from "../lib/bundles.js";

export const data = {
  pagination: { data: "list", size: 1, alias: "bundle" },
  list: bundles(),
  permalink: (data) => data.bundle.out,
  eleventyExcludeFromCollections: true,
};

export function render({ bundle }) {
  return bundle.text();
}

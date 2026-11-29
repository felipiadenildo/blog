// Hand-drawn icons in the margin.
import { PATH_PREFIX } from "../site.js";
import { doodleHtml, doodleStyle } from "../figures.js";

export default function (eleventyConfig) {
  // {% doodle "server-2", "8rem", ".5rem", "5deg", "3.6rem" %}: a hand-drawn icon in the margin, beside the block it
  // is placed in: offset from the margin's left edge, offset from the block's top, tilt, size. Without the four
  // values, they come from the page and the name: the same on every build, different in each post.
  eleventyConfig.addShortcode("doodle", function (name, x, y, rot, size) {
    const style = x ? { x, y, rot, size } : doodleStyle((this.page?.url || "") + name);
    return doodleHtml(PATH_PREFIX, name, style);
  });
}

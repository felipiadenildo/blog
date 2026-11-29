// YAML data files, so a post's references can live beside it in index.11tydata.yaml instead of in its front matter.
import yaml from "js-yaml";

export default function (eleventyConfig) {
  eleventyConfig.addDataExtension("yaml", (contents) => yaml.load(contents));
}

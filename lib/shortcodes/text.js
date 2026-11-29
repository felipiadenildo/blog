// Shortcodes in the text: terms and their cards, margin notes, figure references.

export default function (eleventyConfig) {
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
}

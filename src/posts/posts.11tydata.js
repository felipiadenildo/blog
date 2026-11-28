// Every post: the post layout, in the "post" collection by folder, and served at /blog/<slug>/ (D7).
export default {
  layout: "post.njk",
  eleventyComputed: {
    permalink: (data) => `/${data.page.fileSlug}/`,
  },
};

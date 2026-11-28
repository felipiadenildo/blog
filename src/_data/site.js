// Site settings. The services below stay off while their values are empty; the README says where each value
// comes from.
export default {
  title: "Felipi's Notebook",
  subtitle: "Take-home cases, class notes and side projects, explained as I learn them",
  author: "Felipi",
  authorName: "Felipi Sousa",
  url: "https://felipiadenildo.github.io/blog/",
  home: "https://felipiadenildo.github.io/",
  source: "https://github.com/felipiadenildo/blog",
  language: "en",

  // True on the local dev server (npm start): the end of each post then shows the parts that need a service, even
  // before it is configured, so they can be checked. The published build never sets it.
  preview: process.env.ELEVENTY_RUN_MODE === "serve",

  // GoatCounter: anonymous page counts, no cookies. The code is the part before .goatcounter.com.
  goatcounter: "felipiadenildo",

  // giscus: comments and reactions stored in the GitHub Discussions of the blog repository.
  // Values from https://giscus.app after Discussions and the giscus app are enabled.
  giscus: {
    repo: "felipiadenildo/blog",
    repoId: "R_kgDOV--Fzw",
    category: "Comments",
    categoryId: "DIC_kwDOV--Fz84DMJ_2",
  },
};

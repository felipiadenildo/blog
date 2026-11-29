# Felipi's Notebook

The source of the blog at [felipiadenildo.github.io/blog](https://felipiadenildo.github.io/blog/): take-home cases,
class notes and side projects, explained as study material.

## Run it

```bash
npm install
npm start        # http://localhost:8080/blog/
npm run build    # writes the site to _site/
npm run og       # renders the sharing images to src/assets/og/ (needs Google Chrome)
```

Node.js 20 or later. A push to `main` builds and publishes the site with GitHub Pages (`.github/workflows/deploy.yml`).

## Where things are

Small files, one concern each. The build joins the CSS and the scripts back into the few files a page loads
(`lib/bundles.js`).

```
eleventy.config.js          wires the modules in lib/ (40 lines)
lib/                        the build
  site.js                   the /blog/ path prefix
  markdown.js               Markdown settings, heading anchors
  collections.js            the list of posts, model check
  filters.js                dates, contents list, lists of posts
  transforms.js             figure numbers; the scripts and styles of the islands a page uses
  figures.js                numbering of figures, tables, listings; {% ref %}; section doodles
  bundles.js                joins styles and scripts into the files the pages load
  data.js                   YAML data files
  shortcodes/               one file per family: text (term, mnote, ref), math, cite, doodle, code, sketch
src/
  posts/<slug>/             one folder per post, served at /blog/<slug>/
    index.md                the text, its figures and captions
    index.11tydata.yaml     its references and image credits, when it cites any
    sketches/<name>.svg     its hand-drawn diagrams, shown with {% sketch "<name>" %}
  posts/posts.11tydata.js   settings every post shares (layout, address)
  styles/site/              the page around the posts: base, top bar, layout, end matter, list pages
  styles/elements/          one file per kind of element any post can use: text, figures, code, tables,
                            math and citations, sketches, interactive frame, guess cards, simulation
  notebook/NN-<part>.js     ruled-line alignment and shared helpers, every page
  islands/<name>/           the figures of a post: NN-<figure>.js and NN-<figure>.css side by side,
                            added only to the pages that use them
  _includes/                page layouts: base, page, post
  _data/                    site settings, words of the layout (i18n), end matter, topics, series
  colophon/                 how the notebook is made (/blog/colophon/)
  assets/                   static files only: img/<slug>/, fonts, doodles, sharing images, downloads
  index.njk, topic.njk, series.njk, feed.njk, sitemap.njk   the lists and feeds
  bundles.11ty.js           writes the joined CSS and scripts
tools/
  og.mjs                    renders the sharing images (npm run og)
  <slug>/                   scripts that draw one post's images or sketches, run by hand
```

## Services

Both are off until configured in `src/_data/site.js`:

- `goatcounter`: the GoatCounter code. Counts visits without cookies and records the "Was this useful?" answers.
- `giscus.repoId` and `giscus.categoryId`: from [giscus.app](https://giscus.app). Comments are GitHub Discussions in
  this repository, category "Comments" (Announcement type).

## Credits

- Doodles: [Streamline Freehand](https://github.com/webalys-hq/streamline-vectors), CC BY 4.0.
- Hand-drawn marks: [rough-notation](https://github.com/rough-stuff/rough-notation), MIT.
- Fonts: Newsreader, Caveat, IBM Plex Sans and IBM Plex Mono (SIL Open Font License), served from `src/assets/fonts/`
  with files from Fontsource.

## License

The code is under the MIT license (`LICENSE`). The text and images of the posts are not: all rights reserved.

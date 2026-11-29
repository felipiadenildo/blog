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

Small files, one concern each, found by name. Every post has a code of five letters (`code:` in its front matter),
and everything of the post starts with it: `<code>-<type>-<name>`, as the id of a figure in the page, the `data-fig`
of its box and the names of its files. Shared code has a scope of three letters: `elm` for the elements any post can
use, `pag` for the page around the posts. Search a code with its hyphen (`tabby-`) to find every place it is used.

| Code | Post |
|---|---|
| `tabby` | cat-stripes-turing |
| `trpcb` | trpc-backend |
| `rendr` | where-each-page-renders |
| `mbamp` | mba-course-map |
| `cvbot` | cv-with-ai |
| `blupr` | blueprint |

Types: `fig` still figure, `ani` animated sketch, `lab` interactive figure, `tab` table, `lst` code listing, `lib`
shared by a post's figures. Elements: `txt` text, `fig` figures, `cod` code, `tab` tables, `mat` formulas and
citations, `lab` interactive frame. The build stops when a name breaks the rules (`lib/codes.js`).

```
eleventy.config.js          wires the modules in lib/
lib/                        the build
  codes.js                  the rules for the names, checked on every build
  bundles.js                joins styles and scripts into the files the pages load, in three cascade layers
  transforms.js             figure numbers, name checks, the figure bundles a page uses
  dev.js                    only while editing: the tags on the figures and the map of the codes
  figures.js                numbering of figures, tables, listings; {% ref %}; section doodles
  site.js, markdown.js, collections.js, filters.js, data.js
  shortcodes/               one file per family: text (term, mnote, ref), math, cite, doodle, code, sketch
src/
  posts/<slug>/             one folder per post, served at /blog/<slug>/
    index.md                the text, its figures and captions (code: in the front matter)
    index.11tydata.yaml     its references and image credits, when it cites any
    figures/                its figures' own files: <code>-<type>-<name>.js, .css and .svg side by side
    images/                 its photos and images, served at /blog/<slug>/images/
    tools/                  scripts that make its images or sketches, run by hand, never published
  posts/posts.11tydata.js   settings every post shares (layout, address)
  elements/                 elm-<type>-<name>.css and .js: the kinds of element any post can use
  site/                     NN-pag-<name>.css and .js: the page around the posts, in the order of the numbers
  dev/                      only while editing: the map page and the tags (lib/dev.js)
  _includes/                page layouts: base, page, post
  _data/                    site settings, words of the layout (i18n), end matter, topics, series
  colophon/                 how the notebook is made (/blog/colophon/)
  assets/                   static files shared by the site: fonts, doodles, sharing images, downloads
  index.njk, topic.njk, series.njk, feed.njk, sitemap.njk   the lists and feeds
  bundles.11ty.js           writes the joined CSS and scripts
tools/og.mjs                renders the sharing images (npm run og)
```

The CSS goes in three cascade layers, `pag` < `elm` < `post`: a later layer wins whatever its selectors, so a
figure's own styles beat an element's, and an element's beat the page's. `src/site/` holds only the frame (grid, contents, top
bar, site footer, lists of posts); anything that shows a post's content, from the post-it to the end matter, is an
element. A figure's CSS file is one block,
`@scope ([data-fig="<code>"]) { ... }`, so it reaches nothing outside that figure.

While editing (`npm start`), every figure, table and listing of a post has a tag at its top right with its code. A
click lists its files, and each opens in VS Code. The bar at the bottom left hides the tags and links to
`/blog/dev/map/`, the list of every code with its files. The published build has neither.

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

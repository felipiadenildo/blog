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

Small files, one concern each. The build joins the CSS and the scripts back into one file per page need.

- `src/posts/<slug>/`: one folder per post, served at `/blog/<slug>/`.
  - `index.md`: the text and its figures.
  - `index.11tydata.yaml`: the references, when the post cites any.
  - `sketches/<name>.svg`: its hand-drawn diagrams, shown with `{% sketch "<name>" %}`.
- `src/assets/img/<slug>/`: the post's images. `src/assets/`: only static files (images, fonts, doodles, downloads).
- `src/styles/NN-<element>.css`: the notebook look, one file per kind of element (layout, text, figures, code,
  interactive, simulations...). Joined in name order into `assets/css/blog.css`.
- `src/scripts/notebook/NN-<part>.js`: the ruled-line alignment and the shared helpers, joined into
  `assets/js/notebook.js`. Every page works without JavaScript.
- `src/scripts/islands/`: the script of each interactive figure, one file or a folder of files, added by the build
  only to the pages that use it.
- `src/_includes/`: the page layouts. `src/colophon/`: how the notebook is made (`/blog/colophon/`).
- `lib/`: the build. `shortcodes/` (one file per shortcode family), `filters.js`, `collections.js`, `transforms.js`,
  `figures.js` (figure numbers, `{% ref %}`, section doodles), `bundles.js` (joins CSS and scripts), `markdown.js`.
- `tools/`: scripts run by hand. `tools/<slug>/` holds the ones that draw a post's images or sketches.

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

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

- `src/posts/<slug>/index.md`: one folder per post, served at `/blog/<slug>/`.
- `src/_includes/`: the page layouts.
- `src/assets/css/blog.css` and `src/assets/js/notebook.js`: the notebook look and the interactive figures. Every
  page works without JavaScript; the script aligns text to the ruled lines and runs the figures.
- `eleventy.config.js`: the shortcodes used in posts (term cards, margin notes, doodles, code excerpts, terminal).
- `lib/figures.js`: numbers figures, tables and listings, fills `{% ref %}` links, adds section doodles.

## Services

Both are off until configured in `src/_data/site.js`:

- `goatcounter`: the GoatCounter code. Counts visits without cookies and records the "Was this useful?" answers.
- `giscus.repoId` and `giscus.categoryId`: from [giscus.app](https://giscus.app). Comments are GitHub Discussions in
  this repository, category "Comments" (Announcement type).

## Credits

- Doodles: [Streamline Freehand](https://github.com/webalys-hq/streamline-vectors), CC BY 4.0.
- Hand-drawn marks: [rough-notation](https://github.com/rough-stuff/rough-notation), MIT.
- Fonts: Newsreader, Caveat, IBM Plex Sans and IBM Plex Mono, from Google Fonts (SIL Open Font License).

## License

The code is under the MIT license (`LICENSE`). The text and images of the posts are not: all rights reserved.

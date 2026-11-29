// Only while editing (npm start, Eleventy's serve mode): a tag on each figure, table and listing of a post with its code
// and the files that make it, each opening in VS Code, and a page that lists them all (/blog/dev/map/). The published
// build has neither. The files are found from the names: the code itself, the data-fig of its box, its sketch, its
// images, the tools that write them, the post's lib files that name it (or name no figure), and the elements its
// markup uses.
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { POSTS, SITE, ELEMENTS, postCodes, baseName } from "./codes.js";

export const SERVE = process.env.ELEVENTY_RUN_MODE === "serve";

const ls = (dir) => (existsSync(dir) ? readdirSync(dir).sort() : []);
const MARKERS = [
  [/<figcaption|<img/, "elm-fig-figures.css"],
  [/\{% sketch|class="sketch/, "elm-fig-sketch.css"],
  [/\btaped\b|fig-foot|fig-steps|anim-steps|class="legend/, "elm-lab-frame.css"],
  [/data-kind="table"|<table/, "elm-tab-tables.css"],
  [/class="(sim|pad)\b|presets|readout/, "elm-lab-simulation.css"],
  [/\{% (math|m|cite) /, "elm-mat-math-cite.css"],
  [/class="chat|bubble|\{% (code|terminal)\b/, "elm-cod-code.css"],
];
const strip = (s) => s.replace(/\{%[\s\S]*?%\}/g, "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();

// Every numbered item of a post, in page order: { label, id, caption, files: ["src/...", "src/...:line"] }
export function figureSources(slug) {
  const codes = postCodes();
  const md = readFileSync(`${POSTS}/${slug}/index.md`, "utf8");
  const tools = ls(`${POSTS}/${slug}/tools`).map((f) => `${POSTS}/${slug}/tools/${f}`);
  const lineOf = (i) => md.slice(0, i).split("\n").length;
  const counts = { Figure: 0, Table: 0, Listing: 0 };
  const items = [];
  const re = /<figure\b([^>]*)>([\s\S]*?)<\/figure>|\{%-?\s*(code|terminal)\b([^%]*)%\}/g;
  for (const m of md.matchAll(re)) {
    const files = [`${POSTS}/${slug}/index.md:${lineOf(m.index)}`];
    if (m[3]) {
      const id = (m[4].match(/"([a-z]+-lst-[a-z0-9-]+)"/) || [])[1] || `listing-${counts.Listing + 1}`;
      const args = [...m[4].matchAll(/"([^"]*)"/g)].map((a) => a[1]);
      items.push({ label: `Listing ${++counts.Listing}`, id, caption: args[1] || args[0] || m[3], files: [...files, `${ELEMENTS}/elm-cod-code.css`] });
      continue;
    }
    const [, attrs, inner] = m;
    const id = (attrs.match(/\bid="([^"]+)"/) || [])[1];
    const kind = /data-kind="table"/.test(attrs) ? "Table" : "Figure";
    const boxes = [...inner.matchAll(/data-fig="([a-z]+-[a-z]+-[a-z0-9-]+)"/g)].map((b) => b[1]);
    const sketches = [...inner.matchAll(/\{% sketch "([^"]+)" %\}/g)].map((s) => s[1]);
    const images = [...inner.matchAll(/\/([a-z-]+)\/images\/([^")\s?]+)/g)].map((i) => `${POSTS}/${i[1]}/images/${i[2]}`);
    for (const name of new Set([id, ...boxes, ...sketches])) {
      const scope = name.split("-")[0];
      const dir = scope === "elm" ? ELEMENTS : codes[scope] ? `${POSTS}/${codes[scope]}/figures` : null;
      for (const f of ls(dir)) if (baseName(f) === name) files.push(`${dir}/${f}`);
      // A lib file belongs to the figures it names, or to all of them when it names none.
      if (scope !== "elm" && codes[scope] && boxes.includes(name)) {
        for (const f of ls(dir).filter((f) => f.split("-")[1] === "lib")) {
          const text = readFileSync(`${dir}/${f}`, "utf8");
          if (text.includes(name) || !new RegExp(`${scope}-(fig|ani|lab|tab)-`).test(text)) files.push(`${dir}/${f}`);
        }
      }
    }
    files.push(...images.filter(existsSync));
    // A tool belongs to the figure when it names a file the figure shows (tabby-fig-timeline, tail-young.png).
    const made = [...sketches, ...images.map((i) => i.split("/").pop())];
    for (const t of tools) if (made.some((n) => readFileSync(t, "utf8").includes(n))) files.push(t);
    for (const [pattern, file] of MARKERS) if (pattern.test(inner) && !files.includes(`${ELEMENTS}/${file}`)) files.push(`${ELEMENTS}/${file}`);
    const caption = strip((inner.match(/<figcaption>([\s\S]*?)<\/figcaption>/) || [])[1] || "");
    items.push({ label: `${kind} ${++counts[kind]}`, id, caption, files: [...new Set(files)] });
  }
  return items;
}

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const vscode = (file) => {
  const [path, line] = file.split(":");
  return `vscode://file${resolve(path)}${line ? ":" + line : ""}`;
};

export function devTags(html, slug) {
  const figures = {};
  for (const item of figureSources(slug)) figures[item.id] = item.files.map((f) => ({ name: f.replace(/^src\//, ""), href: vscode(f) }));
  const json = JSON.stringify({ map: "/blog/dev/map/", figures }).replace(/</g, "\\u003c");
  const parts = `<script type="application/json" id="dev-map">${json}</script>\n<style>${read("../src/dev/tags.css")}</style>\n<script>${read("../src/dev/tags.js")}</script>\n`;
  return html.replace("</body>", parts + "</body>");
}

const link = (file) => `<a href="${vscode(file)}"><code>${file.replace(/^src\//, "")}</code></a>`;
const firstLine = (path) => readFileSync(path, "utf8").split("\n")[0].replace(/^(\/\/|\/\*)\s*/, "").replace(/\s*\*\/$/, "");

export function mapPage() {
  const codes = postCodes();
  let out = `<p>Only while editing. Every figure, table and listing of each post, with its code and the files that make it; a file opens in VS Code. Search a code with its hyphen (<code>tabby-</code>) to find every place it is used. The rules for the names are in <code>lib/codes.js</code>.</p>\n`;
  for (const [code, slug] of Object.entries(codes).sort((a, b) => (a[1] < b[1] ? -1 : 1))) {
    out += `<h2>${code} · <a href="/${slug}/">${slug}</a></h2>\n<table><thead><tr><th>Label</th><th>Code</th><th>Caption</th><th>Files</th></tr></thead><tbody>\n`;
    for (const it of figureSources(slug)) {
      const caption = it.caption.length > 90 ? it.caption.slice(0, 88) + "…" : it.caption;
      out += `<tr><td>${it.label}</td><td><a href="/${slug}/#${it.id}"><code>${it.id}</code></a></td><td>${caption}</td><td>${it.files.map(link).join("<br>")}</td></tr>\n`;
    }
    out += `</tbody></table>\n`;
  }
  for (const [title, dir] of [["elm · the elements any post can use", ELEMENTS], ["pag · the page around the posts", SITE]]) {
    out += `<h2>${title}</h2>\n<table><thead><tr><th>File</th><th>What it is</th></tr></thead><tbody>\n`;
    for (const f of ls(dir)) out += `<tr><td>${link(`${dir}/${f}`)}</td><td>${firstLine(`${dir}/${f}`).replace(/^[a-z]+-[a-z0-9-]+: /, "")}</td></tr>\n`;
    out += `</tbody></table>\n`;
  }
  return out;
}

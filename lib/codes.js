// Names. Every post has a code of five letters (code: in its front matter), and everything of the post starts with it:
// <code>-<type>-<name>, as the id of a figure, the data-fig of its box and the names of its files in figures/
// (tabby-lab-young.js). Shared code has a scope of three letters: elm for the elements any post can use, pag for the
// page around the posts. Search with the hyphen (tabby-) to find every place a code is used.
// The build stops when a name breaks these rules.
import { readdirSync, readFileSync, existsSync } from "node:fs";

export const POSTS = "src/posts";
export const SITE = "src/site";
export const ELEMENTS = "src/elements";
const SHARED = ["elm", "pag"];
// fig still figure, ani animated sketch, lab interactive figure, tab table, lst code listing, lib shared by a post's figures
export const POST_TYPES = ["fig", "ani", "lab", "tab", "lst", "lib"];
// The elements load in this order of their types, then by name: text first, the frame of interactive figures last.
export const ELEMENT_TYPES = ["txt", "fig", "cod", "tab", "mat", "lab"];

const fail = (file, why) => {
  throw new Error(`${file}: ${why}`);
};

// { tabby: "cat-stripes-turing", ... }
export function postCodes() {
  const codes = {};
  for (const slug of readdirSync(POSTS)) {
    const file = `${POSTS}/${slug}/index.md`;
    if (!existsSync(file)) continue;
    const front = readFileSync(file, "utf8").split(/^---$/m)[1] || "";
    const code = (front.match(/^code:\s*(\S+)\s*$/m) || [])[1];
    if (!code) fail(file, "no code: in the front matter (five letters, see lib/codes.js)");
    if (!/^[a-z]{5}$/.test(code)) fail(file, `code "${code}" is not five lowercase letters`);
    if (codes[code]) fail(file, `code "${code}" is already the code of ${codes[code]}`);
    if (SHARED.some((s) => code.startsWith(s))) fail(file, `code "${code}" starts like a shared scope (${SHARED.join(", ")})`);
    codes[code] = slug;
  }
  return codes;
}

export const typeOf = (file) => file.replace(/^\d\d-/, "").split("-")[1];
export const baseName = (file) => file.replace(/\.[a-z]+$/, "");

function checkHeader(path, name, also) {
  const first = readFileSync(path, "utf8").split("\n")[0];
  if (!first.startsWith(`// ${name}: `) && !first.startsWith(`/* ${name}: `)) fail(path, `the first line must be a comment that starts "${name}: "`);
  if (also && !first.includes(also)) fail(path, `the first line must point to ${also}`);
}

// A post's figure styles are one @scope block on the figure's box, so they reach nothing else on the page.
function checkScope(path, name, code, lib) {
  const css = readFileSync(path, "utf8").replace(/\/\*[\s\S]*?\*\//g, "").trim();
  const m = css.match(/^@scope \(([^)]*)\) \{/);
  let depth = 0;
  const closesEarly = [...css].some((c, i) => (depth += c === "{" ? 1 : c === "}" ? -1 : 0) === 0 && c === "}" && i < css.length - 1);
  if (!m || closesEarly || !css.endsWith("}")) fail(path, `all its rules go in one block: @scope ([data-fig="${name}"]) { ... }`);
  const roots = m[1].split(",").map((s) => s.trim());
  const ok = lib ? roots.every((r) => r.startsWith(`[data-fig="${code}-`)) : roots.length === 1 && roots[0] === `[data-fig="${name}"]`;
  if (!ok) fail(path, lib ? `its @scope roots must be figures of this post ([data-fig="${code}-..."])` : `its @scope root must be [data-fig="${name}"]`);
}

export function checkFiles() {
  for (const [code, slug] of Object.entries(postCodes())) {
    const dir = `${POSTS}/${slug}/figures`;
    if (!existsSync(dir)) continue;
    for (const file of readdirSync(dir)) {
      const path = `${dir}/${file}`;
      const m = file.match(/^([a-z]+)-([a-z]+)-[a-z0-9-]+\.(js|css|svg)$/);
      if (!m || m[1] !== code || !POST_TYPES.includes(m[2])) fail(path, `the name must be ${code}-<type>-<name>.js, .css or .svg, with a type of ${POST_TYPES.join(", ")}`);
      if (m[3] === "svg") continue;
      checkHeader(path, baseName(file), "../index.md");
      if (m[3] === "css") checkScope(path, baseName(file), code, m[2] === "lib");
    }
  }
  for (const file of readdirSync(ELEMENTS)) {
    const m = file.match(/^elm-([a-z]+)-[a-z0-9-]+\.(js|css)$/);
    if (!m || !ELEMENT_TYPES.includes(m[1])) fail(`${ELEMENTS}/${file}`, `the name must be elm-<type>-<name>.css or .js, with a type of ${ELEMENT_TYPES.join(", ")}`);
    checkHeader(`${ELEMENTS}/${file}`, baseName(file));
  }
  for (const file of readdirSync(SITE)) {
    const m = file.match(/^\d\d-(pag-[a-z0-9-]+)\.(js|css)$/);
    if (!m) fail(`${SITE}/${file}`, "the name must be NN-pag-<name>.css or .js; the number is the load order");
    checkHeader(`${SITE}/${file}`, m[1]);
  }
}

// On a built post page: every figure, table and listing id carries the post's code and a known type, and every
// data-fig names a post code or elm.
export function checkPage(html, url, code, codes) {
  for (const [, id] of html.matchAll(/<figure\b[^>]*\bid="([^"]+)"/g)) {
    if (!new RegExp(`^${code}-(fig|ani|lab|tab)-[a-z0-9-]+$`).test(id)) fail(url, `figure id "${id}" must be ${code}-<fig|ani|lab|tab>-<name>`);
  }
  for (const [, id] of html.matchAll(/<div class="code(?: terminal)?" id="([^"]+)"/g)) {
    if (!/^listing-\d+$/.test(id) && !new RegExp(`^${code}-lst-[a-z0-9-]+$`).test(id)) fail(url, `listing id "${id}" must be ${code}-lst-<name>`);
  }
  for (const [, scope] of html.matchAll(/data-fig="([a-z]+)-/g)) {
    if (scope !== "elm" && !codes[scope]) fail(url, `data-fig starts with "${scope}-", which is no post code and not elm`);
  }
}

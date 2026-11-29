// Code blocks and terminals, highlighted at build time.
import Prism from "prismjs";
import loadLanguages from "prismjs/components/index.js";

loadLanguages(["typescript", "jsx", "tsx", "json", "bash", "python", "latex", "markdown"]);

const escapeHtml = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Paired shortcodes return a single line of HTML: markdown-it ends an HTML block at the first blank line, so a
// blank line inside a code block would break it. Each code line is its own block-level span instead.
function codeLines(source) {
  return source.replace(/^\n+|\s+$/g, "").split("\n");
}

// A code line with its indentation as --ind, so a wrapped line can hang under its own first character.
function lineSpan(classes, html, raw) {
  const indent = raw.match(/^ */)[0].length;
  return `<span class="${classes}"${indent ? ` style="--ind: ${indent}ch"` : ""}>${html || " "}</span>`;
}

function parseLines(spec) {
  const lines = new Set();
  for (const part of String(spec || "").split(",").filter(Boolean)) {
    const [from, to] = part.split("-").map(Number);
    for (let n = from; n <= (to || from); n++) lines.add(n);
  }
  return lines;
}

const codeTools = (extra = "") =>
  `<span class="code-tools">${extra}<button class="expand" type="button" hidden aria-expanded="false">expand</button></span>`;

export default function (eleventyConfig) {
  // {% code "tsx", "src/app/page.tsx", "4", "server component", "side note", "id" %}...{% endcode %}: highlighted at
  // build time, lines highlighted, the file linked to the post's repository. Numbered as a Listing.
  eleventyConfig.addPairedShortcode("code", function (content, lang, file, highlight, label, note, id) {
    const marked = parseLines(highlight);
    const grammar = Prism.languages[lang];
    const body = codeLines(content)
      .map((line, i) => {
        if (lang === "diff") {
          const kind = line.startsWith("+") ? " add" : line.startsWith("-") ? " del" : "";
          return lineSpan(`l${kind}`, escapeHtml(line), line);
        }
        const html = grammar ? Prism.highlight(line, grammar, lang) : escapeHtml(line);
        return lineSpan(`l${marked.has(i + 1) ? " hl" : ""}`, html, line);
      })
      .join("");
    const repo = this.ctx?.repo;
    const fileHtml = file && repo ? ` · <a href="${repo}/blob/main/${file}">${file}</a>` : file ? ` · ${file}` : "";
    const noteHtml = note ? `<p class="side-note" role="note">← ${note}</p>` : "";
    const labelHtml = label ? `<span class="code-label">${label}</span>` : "";
    return `<div class="code"${id ? ` id="${id}"` : ""}><div class="code-head"><span class="code-title">${fileHtml}</span>${codeTools(labelHtml)}</div><pre><code class="language-${lang}">${body}</code></pre>${noteHtml}</div>`;
  });

  // {% terminal "label", "id" %}$ npm run build\noutput...{% endterminal %}: lines starting with "$ " are commands;
  // the copy button copies only those. Numbered as a Listing.
  eleventyConfig.addPairedShortcode("terminal", (content, label = "terminal", id) => {
    const lines = codeLines(content);
    const commands = lines.filter((l) => l.startsWith("$ ")).map((l) => l.slice(2));
    // Commands are highlighted as shell, output as JSON (what curl prints here); plain text passes through unchanged.
    const body = lines
      .map((l) =>
        l.startsWith("$ ")
          ? lineSpan("l cmd", Prism.highlight(l.slice(2), Prism.languages.bash, "bash"), l.slice(2))
          : lineSpan("l out", Prism.highlight(l, Prism.languages.json, "json"), l),
      )
      .join("");
    const copy = commands.length
      ? `<button class="copy" type="button" data-copy="${escapeHtml(commands.join("\n"))}">copy</button>`
      : "";
    return `<div class="code terminal"${id ? ` id="${id}"` : ""}><div class="code-head"><span class="code-title"> · ${label}</span>${codeTools(copy)}</div><pre><code>${body}</code></pre></div>`;
  });
}

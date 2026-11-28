---
layout: post.njk
reference: true
title: Component gallery
dek: Every building block of a post, working, with the shortcode or HTML that makes it.
noindex: true
date: 2026-11-28
permalink: /colophon/components/
topics: []
endDemo: true
learn:
  - which element fits which kind of content
  - how each one is written in a post
prereqs:
  - text: the design reference
    url: /colophon/design/
---

Every piece a post is built from, working, with the markup that makes it. The examples come from the first two posts, and the rules behind each piece are in the [design reference](/colophon/design/). The end of this page shows the real end-of-post lines, so they can be tried here.

## Margin column

{% mnote %}A margin note: an aside, never needed to follow the text.{% endmnote %}

A margin note sits beside the paragraph it belongs to and starts with an arrow. It is written as `{% raw %}{% mnote %}...{% endmnote %}{% endraw %}` just before that paragraph. On narrow screens it joins the text column with a red line on its left.

A term card explains a side term the post does not teach, such as {% term "g-cdn", "CDN" %}. The term never looks like a link; the card opens beside it on click. Written as `{% raw %}{% term "g-cdn", "CDN" %}{% endraw %}` plus a `{% raw %}{% termcard %}{% endraw %}` with the same id.

{% termcard "g-cdn", "CDN", "https://developer.mozilla.org/docs/Glossary/CDN", "MDN: CDN" %}Content delivery network: servers spread around the world that keep copies of files and answer from the one closest to the reader.{% endtermcard %}

<p class="has-doodle">{% doodle "server-2", "6rem", "0", "5deg", "3.6rem" %}A doodle is anchored to the block it illustrates. Small scribbles also appear at random outside the text column and the margin notes; recurring sections get theirs on the left of the heading. Written as <code>{% raw %}{% doodle "server-2" %}{% endraw %}</code> inside a block with <code>class="has-doodle"</code>; without position values they are derived from the page, so they vary between posts but not between visits. The script hides a doodle that would touch a note, a card, the post-it or the window edge.</p>

## Recurring sections

Some headings appear in most posts. The build gives them a doodle by their id, so they look alike everywhere:

<figure id="tab-recurring" data-kind="table">
<div class="table-wrap" role="region" aria-label="Doodles of recurring sections" tabindex="0"><table>
<thead><tr><th>Section</th><th>Heading id</th><th>Doodle</th></tr></thead>
<tbody>
<tr><td>Try it</td><td><code>try-it</code></td><td>clipboard with a clock</td></tr>
<tr><td>When ... fits</td><td><code>when-...</code></td><td>scale</td></tr>
<tr><td>Go deeper</td><td><code>go-deeper</code></td><td>bookshelf</td></tr>
<tr><td>Parts box</td><td>(layout)</td><td>spiral notebook</td></tr>
<tr><td>Comments</td><td>(layout)</td><td>speech bubbles</td></tr>
</tbody>
</table></div>
<figcaption>Recurring sections and their doodles. The mapping lives in <code>lib/figures.js</code>.</figcaption>
</figure>

## Numbered elements

Figures, tables and listings are numbered per post at build time, each with its own sequence. The label at the start of a caption, or in a code header, is a link to that element: clicking it copies the link, to cite it or point at it in a comment. In the text, `{% raw %}{% ref "fig-id" %}{% endraw %}` becomes the label, as here: {% ref "fig-strip" %}, {% ref "tab-recurring" %}, {% ref "code-sample" %}. A reference to an id that does not exist stops the build.

- A figure: `<figure id="fig-...">` with a `<figcaption>`.
- A table: `<figure id="tab-..." data-kind="table">` around the table, caption below.
- A listing: any `{% raw %}{% code %}{% endraw %}` or `{% raw %}{% terminal %}{% endraw %}` block; the id is the last argument.

Ids describe the content (`fig-hydration-steps`), not the number, so links survive when a figure is added before them.

## Code and terminal

Code excerpts are real code from the post's repository, highlighted at build time, with the file linked and lines marked. When a block scrolls sideways, an "expand" button appears: on wide screens the block grows over the contents and margin columns, laid over the text below, and wraps what is still too long, each wrapped line hanging under its own indentation. On narrower screens it only wraps.

{% code "tsx", "src/app/task-list.tsx", "2", "label", "A side note in the margin, beside the code.", "code-sample" %}
function formatDate(iso: string) {
  return `${iso.slice(0, 16).replace("T", " ")} UTC`;
}
const veryLongLineToShowTheExpandButton = { first: "a value", second: "another value", third: "and one more value", fourth: "still going" };
{% endcode %}

{% terminal "terminal, shortened" %}
$ npm run build
Route (app)
┌ ƒ /
└ ○ /tasks/new
{% endterminal %}

## Figures

Every figure asks a question in its box, has a numbered caption under it, and works without JavaScript.

<figure id="fig-strip">
<ol class="strip" aria-label="A process in steps">
<li><b>First step</b>A strip of panels shows a process where the state changes.</li>
<li><b>Second step</b><span class="bar" aria-hidden="true"></span>Each panel is one state.</li>
<li><b>Third step</b><span class="mini ghost">Item <i>Button</i></span>Small mock pieces show the state.</li>
<li><b>Fourth step</b><span class="mini">Item <i class="wired">Button</i></span>Four panels at most.</li>
</ol>
<figcaption>A strip of panels. The caption says what to notice.</figcaption>
</figure>

<figure id="fig-controls">
<div class="taped lab">
<p class="question">The question the figure answers</p>
<ol class="fig-steps numbered">
<li data-n="I" class="done"><span>A setting: choose one option.</span><div class="ctrl-options" role="group" aria-label="Demo setting"><button type="button" aria-pressed="false">one</button><button type="button" aria-pressed="true">two</button></div></li>
<li data-n="II" class="current"><span>An action, enabled when its turn comes.</span><button type="button">Do it</button></li>
<li data-n="III"><span>A step with nothing to click: the reader acts on the stage.</span></li>
</ol>
<div class="stage two">
<div class="pane"><div class="pane-name">a named pane</div><div class="pane-body">what changes</div></div>
<div class="pane"><div class="pane-name">another pane</div><div class="pane-body">side by side when comparing</div></div>
</div>
<div class="fig-foot"><output>One sentence on what happened, and what to try next.</output><button type="button" class="restart">start over</button></div>
</div>
<figcaption>The anatomy of every interactive figure: question, steps (what to do), stage with named panes (what happens), one sentence at the bottom (what it means) and "start over" for sequences. Steps get red Roman numerals only when there are three or more. The box keeps the height of its tallest state.</figcaption>
</figure>

<figure id="fig-guess">
<div class="taped">
<p class="question">Guess cards: which mode is this page?</p>
<div class="cards">
<div class="reveal"><p class="route">/ (the list)</p><div class="answer" tabindex="-1"><span class="stamp">SSR</span><p>It reads the query string.</p></div><button class="sticker" type="button" aria-label="Reveal the answer">guess first,<br>then peel</button></div>
<div class="reveal"><p class="route">/tasks/new</p><div class="answer" tabindex="-1"><span class="stamp">SSG</span><p>Nothing in it depends on the request.</p></div><button class="sticker" type="button" aria-label="Reveal the answer">guess first,<br>then peel</button></div>
<div class="reveal"><p class="route">/tasks/[id]/edit</p><div class="answer" tabindex="-1"><span class="stamp">SSR</span><p>The id is unknown at build time.</p></div><button class="sticker" type="button" aria-label="Reveal the answer">guess first,<br>then peel</button></div>
</div>
</div>
<figcaption>Taped card with stickers. Peeling moves nothing on the page.</figcaption>
</figure>

<figure id="fig-sketch">
<div class="sketch-box"><svg class="sketch" viewBox="0 0 760 170" role="img" aria-labelledby="sk-t" width="100%">
<title id="sk-t">A hand-drawn diagram: words in Caveat, code in mono, notes in red</title>
<path d="M22 30 C120 27 210 31 300 29 C302 80 299 120 301 150 C200 152 100 149 20 151 C21 110 19 70 22 30 Z" stroke="var(--server)"/>
<text x="40" y="62">server</text><text class="code" x="40" y="100">appRouter</text>
<path d="M460 30 C560 28 650 31 740 30 C742 80 739 120 741 150 C650 152 560 149 458 151 C459 110 457 70 460 30 Z" stroke="var(--client)"/>
<text x="478" y="62">browser</text><text class="code" x="478" y="100">useTRPC()</text>
<path d="M308 90 C360 86 400 94 450 89 M436 80 L451 89 L436 99" stroke="var(--ink-soft)"/>
<text class="hand" x="322" y="74">a note on the arrow</text>
</svg></div>
<figcaption>Diagram text follows the text rule: words in Caveat, code identifiers in IBM Plex Mono, notes in red.</figcaption>
</figure>

## End of a post

After the last section, written in pen on the rules (this page shows the real ones below):

- **Where am I? read it / tried it / can explain it**: the reader circles one; kept only in the reader's browser, changeable. The index and the parts lists show a check mark next to marked posts.
- **Was this useful? yes / not really**: circled the same way, changeable, remembered after a reload. Each answer is counted by GoatCounter, without cookies. The reply appears in the margin, so nothing below moves. Shown only when the site has a GoatCounter code (and on the local dev server).
- **Pass it on**: share (only where the system has a share sheet, as on phones), copy link, and cite, which opens an index card with the citation as text and as BibTeX.

Then the parts box and the comments: giscus, loaded only when the reader scrolls near it, themed with the blog colors (`assets/css/giscus.css`). On the local dev server, a dashed box stands in for it until the ids are set.

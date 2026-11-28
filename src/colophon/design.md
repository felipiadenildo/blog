---
layout: post.njk
reference: true
title: Design reference
dek: The notebook look in rules and values, with the reason behind each one.
description: "The design of Felipi's Notebook: colors with measured contrast, fonts, the ruled page, the layout, numbered figures, interactive figures and doodles."
date: 2026-11-28
permalink: /colophon/design/
learn:
  - the colors, fonts and grid the posts use
  - how text stays on the ruled lines
  - the rules each kind of element follows
prereqs:
  - text: How this notebook is made
    url: /colophon/
---

The blog looks like a ruled school notebook: paper with blue rules and a red margin line, handwritten titles and notes, sticky notes, tape on figures, pencil doodles around the text. The look gives the posts a personality and fits their purpose, which is study. The body text is a calm serif, so a long post stays easy to read. Every value on this page is the one the posts use; the [component gallery](/colophon/components/) shows each piece working.

## Color

The blog has a light theme only, for now: the page imitates a real paper notebook, and a dark notebook would lose that. A dark theme may come later, if it can keep the paper feel.

Contrast is measured with the WCAG formula, text against the paper (code against the code background). Text a reader needs reaches 4.5:1. `ink-faint` does not, so it is used only for decoration, such as the numbers in the contents and the `$` of a terminal.

<div class="swatches" role="list">
<div class="swatch" role="listitem"><span style="background:#fbf8f0"></span><div>paper #fbf8f0<br>the page</div></div>
<div class="swatch" role="listitem"><span style="background:#fffdf8"></span><div>paper-raised #fffdf8<br>cards, figures</div></div>
<div class="swatch" role="listitem"><span style="background:#211e17"></span><div>ink #211e17<br>15.7:1, body text</div></div>
<div class="swatch" role="listitem"><span style="background:#5c5749"></span><div>ink-soft #5c5749<br>6.8:1, secondary</div></div>
<div class="swatch" role="listitem"><span style="background:#8f8873"></span><div>ink-faint #8f8873<br>3.3:1, decoration</div></div>
<div class="swatch" role="listitem"><span style="background:#1e3a6b"></span><div>pen #1e3a6b<br>10.6:1, titles</div></div>
<div class="swatch" role="listitem"><span style="background:#a8321f"></span><div>accent #a8321f<br>6.3:1, links, notes</div></div>
<div class="swatch" role="listitem"><span style="background:#d6e0eb"></span><div>rule #d6e0eb<br>ruled lines</div></div>
<div class="swatch" role="listitem"><span style="background:#e8b4ab"></span><div>margin-line #e8b4ab<br>red margin</div></div>
<div class="swatch" role="listitem"><span style="background:#ddd3bd"></span><div>line #ddd3bd<br>borders</div></div>
</div>

The paper objects have colors of their own:

<div class="swatches" role="list">
<div class="swatch" role="listitem"><span style="background:#fff3a8"></span><div>sticky #fff3a8<br>post-it, ink 12.8:1</div></div>
<div class="swatch" role="listitem"><span style="background:#d9c193"></span><div>kraft #d9c193<br>stickers</div></div>
<div class="swatch" role="listitem"><span style="background:rgba(210,200,170,.65)"></span><div>tape<br>on figures</div></div>
<div class="swatch" role="listitem"><span style="background:#e3ecf7"></span><div>pencil-bg #e3ecf7<br>terms with a card</div></div>
<div class="swatch" role="listitem"><span style="background:#7d8796"></span><div>pencil #7d8796<br>doodles</div></div>
<div class="swatch" role="listitem"><span style="background:#f6e58d"></span><div>mark #f6e58d<br>highlighter</div></div>
</div>

Two colors carry meaning, and only where it matters where code runs: `server` blue (#2f6db3, 5.0:1) and `client` orange (#a85a12, 4.8:1). They match the app screenshots. Code is highlighted with six token colors on #f9f5ec, all between 5.8:1 and 7.4:1: keyword #8b2a62, string #2f6a2f, function #1d5a94, type #5b3f9c, number #9a4400, comment #655f4e.

## Type

Four families, one per role, never mixed inside a paragraph ({% ref "tab-type" %}). All four are open fonts under the SIL Open Font License, served by the blog itself (files from Fontsource), so reading a post sends no request to a font service.

<figure id="tab-type" data-kind="table">
<div class="table-wrap" role="region" aria-label="Fonts and their roles" tabindex="0"><table>
<thead><tr><th>Font</th><th>Role</th><th>Sample</th></tr></thead>
<tbody>
<tr><td>Newsreader</td><td>body text, definition terms, lists, figure output</td><td style="font-family:Newsreader,Georgia,serif;font-size:1.05rem">Rendering turns data into HTML.</td></tr>
<tr><td>Caveat</td><td>title, headings, margin notes, captions, words in diagrams</td><td style="font-family:Caveat,cursive;font-size:1.35rem">Three places to build</td></tr>
<tr><td>IBM Plex Sans</td><td>interface: contents, tables, controls, post-it</td><td style="font-family:'IBM Plex Sans',sans-serif">Pages on screen</td></tr>
<tr><td>IBM Plex Mono</td><td>code, terminal, meta line, buttons, identifiers in diagrams</td><td style="font-family:'IBM Plex Mono',monospace;font-size:.85rem">tasks.list()</td></tr>
</tbody>
</table></div>
<figcaption>The four fonts and what each one is for.</figcaption>
</figure>

Diagrams follow the same split: words in Caveat, code identifiers in mono, notes on arrows in red Caveat.

## The ruled page

The page has a rule every 28 pixels, and body text sits on the rules, as handwriting does in a notebook.

1. Body text, lists, definitions, headings and margin notes use a line height of 28px; the title takes two rules per line, and margins are whole lines. A heading has two empty lines above it.
2. Blocks of unknown height (a figure with its caption, code, a table) are rounded up to whole lines, so the text after them lands on a rule again. The rounding goes after the caption, never between the box and its caption.
3. The script measures where the body text's baseline falls and moves the rules to sit just under it. Text in the other fonts (headings, notes, the meta line, the footer) is nudged by a few pixels so its baseline lands on a rule too.
4. Some text is off the rules on purpose: captions (they belong to their figure), the sticky contents (they move while the page scrolls) and text inside boxes.

{% mnote %}Without JavaScript the text drifts a few pixels after the first figure. Nothing else changes.{% endmnote %}

The alignment is done by a script because CSS alone cannot do it yet. The classic baseline grid aligns line boxes, not baselines, and breaks when fonts differ ([A List Apart](https://alistapart.com/article/settingtypeontheweb), [Zell Liew](https://zellwk.com/blog/web-typography-broken/)). The `text-box-trim` property, which trims the space above and below text, became Baseline in August 2026 ([web.dev](https://web.dev/blog/web-platform-08-2026)), so the script may become CSS later.

## Layout

A post has three columns: contents (12rem), text (38rem) and margin (15rem). Under 78rem the contents become a closed list under the header; under 62rem the margin items join the text column and the doodles are hidden; under 44rem figures stack their panes in one column.

- **The margin holds only asides**: margin notes, the "Before you read" post-it, term cards and doodles. Figures, code, tables and demos stay in the text column, because they are part of the text.
- **Code is as wide as the text.** Long lines scroll inside the block, and an "expand" button shows them in full (see Code below).
- **No horizontal rules.** The page is already ruled, so space separates the sections. Boxes with their own background are fine.

## Numbered elements

Figures, tables and listings are numbered per post, each in its own sequence (Figure 1, Table 1, Listing 1). Posts are study material, and a number can be cited, linked and mentioned in a comment, which "the figure below" cannot.

- A figure is any image, diagram, demo or strip of panels; a table is a table with a caption; a listing is any code or terminal block. Margin notes, term cards, the post-it and stickers are comments and get no number.
- The text refers to them by number, and the reference is a link. The label at the start of each caption is also a link: clicking it copies the address of that element.
- Every caption sits below its element, outside the box, for all three kinds. One rule is easier to read than the academic mix of table titles above and figure captions below.
- The question written inside a figure's box is its title. In a code block the header is the caption: "Listing 2 · file · label".
- A simulation says so in its caption, and the caption says what the figure shows without JavaScript.

## Margin notes and term cards

<dl>
<dt>Before you read</dt>
<dd>A post-it beside the title with "You will learn" (two to four items) and "It helps to know" (one to three linked prerequisites).</dd>
<dt>Margin note</dt>
<dd>An aside in red handwriting beside its paragraph, starting with an arrow. Never a definition, and never needed to follow the text.</dd>
<dt>Term card</dt>
<dd>A side term the post does not teach. The term has a pencil-blue background, a dashed underline and a small "?", so it never looks like a link. Clicking it opens a card beside it (under it on phones). Click and not hover, so it works on touch screens. About five per post at most.</dd>
</dl>

## Interactive figures

A figure is interactive only when the concept has behavior: something that changes with time, state or a setting. Each one answers one question, written in the figure, and has one or two settings at most; a figure that needs three settings is teaching two things and is split. {% ref "tab-anatomy" %} gives the parts every interactive figure has, top to bottom.

<figure id="tab-anatomy" data-kind="table">
<div class="table-wrap" role="region" aria-label="Parts of an interactive figure" tabindex="0"><table>
<thead><tr><th>Part</th><th>What it holds</th></tr></thead>
<tbody>
<tr><td>Question</td><td>What the figure answers, in handwriting.</td></tr>
<tr><td>Steps</td><td>What to do, one imperative sentence each, with its control on the right. Three steps or more are a sequence: red Roman numerals (I, II, III), the next step in bold, a tick when done, and each action disabled until its turn. One or two steps are plain rows with no numbers.</td></tr>
<tr><td>Stage</td><td>What happens, in named panes, side by side when the figure compares two things.</td></tr>
<tr><td>Foot</td><td>One sentence on what happened and what to try next, always at the bottom of the box, and "start over" at its bottom right when there is something to undo.</td></tr>
</tbody>
</table></div>
<figcaption>The parts of every interactive figure.</figcaption>
</figure>

- **One height for every state.** The box takes the height of its tallest state, so a click never pushes the page below it and the foot sentence never jumps.
- **Plain words first.** Controls use words a newcomer understands ("pages on screen", "when the list refetches"), with the code name in brackets only when it is the point.
- **A setting stays live.** After the last step, changing a setting shows the other result at once, and the foot sentence says what to change.
- **Guess cards** hide each answer under a kraft sticker that peels off without moving anything.
- **Timelines** may be illustrative when the caption says so.

## Code

Code excerpts are the project's real code, highlighted at build time, with the file name linked to the repository and the lines that matter marked. Terminal output is from a real run, shortened only where the label says so, with no local paths or personal data.

- "copy" copies the code; in a terminal it copies only the commands.
- "expand" appears only on blocks that scroll. On wide screens the block grows over the contents and margin columns and is laid over the text below, so the page does not move; Escape, a click outside or "collapse" closes it. Lines that are still too long wrap, and each wrapped line hangs two characters under its own indentation, so it never reads as a new line. On narrower screens it only wraps, in place.

## Doodles

The doodles are hand-drawn icons from [Streamline Freehand](https://github.com/webalys-hq/streamline-vectors) (CC BY 4.0), in pencil grey.

- **Sections that repeat across posts get the same doodle**, just left of the heading and always the same size: a clipboard for "Try it", a scale for "When ... fits", a bookshelf for "Go deeper", speech bubbles for the comments. The parts box has a notebook.
- **Other doodles** sit beside the block they illustrate, one per section at most.
- **Scribbles**, smaller and fainter, fill the free space on both sides of the text, as in a used notebook. The contents list passes over them, and whatever it covers fades while it is there.
- **The same on every visit.** Which doodle, where, how big and how tilted come from the page address, so posts differ from each other but a post never changes between visits.
- **Never covering anything.** A doodle that would touch a note, a card, the post-it, another doodle or the window edge is hidden. Doodles are hidden on narrow screens and in print, and screen readers skip them.

## The end of a post

The end is written in pen on the rules, not built from interface buttons: three handwritten lines, one empty line between them.

<dl>
<dt>Where am I?</dt>
<dd>"read it", "tried it" or "can explain it". The reader circles one, with a hand-drawn red ring, and can change it. The choice is saved in the browser, and lists of posts show a tick next to marked ones. Three levels say more than a lone checkbox, and the last one matches what the blog aims for.</dd>
<dt>Was this useful?</dt>
<dd>"yes" or "not really", circled the same way. Each answer is an anonymous GoatCounter event. The reply appears in the margin, so nothing below moves; "not really" asks what was missing.</dd>
<dt>Pass it on</dt>
<dd>"share" (only where the system has a share sheet), "copy link" and "cite", which opens an index card with the citation as text and as BibTeX.</dd>
</dl>

Social network buttons (third-party trackers), star ratings (a weak signal) and an email newsletter (RSS covers it) are left out.

## Search and sharing

Every page has a title, a description, a canonical address and sharing tags. Posts add structured data (`BlogPosting`), a publication date, one tag per topic and their own sharing image, 1200 by 630 pixels, drawn on the ruled paper. The feed has a summary of each post, and the sitemap lists the posts, the index, the topics, the series and these reference pages.

## Accessibility

- Text colors reach 4.5:1, and focus is always visible.
- Figures, code and text work without JavaScript, and interactive figures use buttons with pressed states.
- Animations (stickers, rings, tilts) are turned off when the system asks for reduced motion.
- Tables scroll inside their own region on small screens instead of widening the page.
- Print drops the rules, the doodles and the end of the post.

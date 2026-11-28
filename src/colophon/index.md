---
layout: post.njk
reference: true
title: How this notebook is made
dek: What the blog is for, how to read a post, and what it is built with.
description: "How Felipi's Notebook works: the principles behind each post, a guide to its figures, notes and cards, and the tools it is built with."
date: 2026-11-28
permalink: /colophon/
learn:
  - what each post is trying to do
  - how to use the figures, notes and cards
  - what runs in your browser, and what does not
---

Felipi's Notebook turns take-home cases, class notes and side projects into study material. Each post teaches one subject, using a real project as the worked example: the code shown is the project's code, and the terminal output comes from a real run. This page explains how the posts are put together. The [design reference](/colophon/design/) goes into the details, and the [component gallery](/colophon/components/) shows each piece working.

## What a post tries to do

<dl>
<dt>Teach, not name</dt>
<dd>Every concept a post uses is explained the first time it appears. Acronyms are spelled out, processes are given as steps, and a rule comes with when it applies and why. The only exceptions are the prerequisites listed at the top, which link to a source, and side terms, which get a card.</dd>
<dt>Checked or left out</dt>
<dd>A claim that the sources disagree on is dropped. Code excerpts are copied from the repository, and shortened output says so in its label.</dd>
<dt>More than prose</dt>
<dd>Each main section has something to look at or try: a table, a diagram, a code excerpt, a terminal run or an interactive figure. Long runs of plain text are the exception.</dd>
<dt>Readable without JavaScript</dt>
<dd>The text, the code and every figure are in the HTML. Interactive figures start in a useful state, and their caption says what that state shows. Feed readers, reader modes and archives get the whole post.</dd>
<dt>Nothing moves under the reader</dt>
<dd>Clicking a figure, opening a card or expanding code never pushes the text below it. Each figure keeps the height of its tallest state.</dd>
<dt>Private by default</dt>
<dd>No cookies and no ad trackers. What is counted, and where, is listed below.</dd>
</dl>

## How to read a post

The pieces below appear in most posts. {% ref "tab-reading" %} says what each one is for.

<figure id="tab-reading" data-kind="table">
<div class="table-wrap" role="region" aria-label="The pieces of a post" tabindex="0"><table>
<thead><tr><th>Piece</th><th>Where</th><th>What to do with it</th></tr></thead>
<tbody>
<tr><td>Contents</td><td>left column</td><td>Jump to a section. The current one is highlighted.</td></tr>
<tr><td>Before you read</td><td>yellow note by the title</td><td>Check what the post teaches and what it assumes you know.</td></tr>
<tr><td>Term with a <b>?</b></td><td>in the text</td><td>Click it for a short definition of a side term and a link to learn more.</td></tr>
<tr><td>Margin note</td><td>right column, in red</td><td>An aside. You can skip it and still follow the post.</td></tr>
<tr><td>Figure, Table, Listing</td><td>in the text, numbered</td><td>The text refers to them by number. Click the label to copy a link to it.</td></tr>
<tr><td>Interactive figure</td><td>taped card</td><td>Follow the steps in order (I, II, III when there are three or more). The sentence at the bottom says what happened. "start over" resets it.</td></tr>
<tr><td>Guess cards</td><td>taped card with stickers</td><td>Guess first, then peel the sticker to check.</td></tr>
<tr><td>Code and terminal</td><td>boxed listings</td><td>"copy" copies the code (only the commands, in a terminal). "expand" shows long lines in full.</td></tr>
<tr><td>End of the post</td><td>handwritten lines</td><td>Circle how far you got, say if it was useful, share it or cite it.</td></tr>
</tbody>
</table></div>
<figcaption>The pieces of a post and how to use them.</figcaption>
</figure>

Posts come in six kinds, named in the line under the title: a **deep dive** teaches one subject with a project as the example; a **note** is one idea in a few minutes; a **guide** walks through a task step by step; an **explorable** is built around a simulation; a **hub** maps a series; **field notes** start from a story in the field.

Posts that belong together form a series, and a subject in several posts is labeled "part 1 of 2" under the title. Clicking the part number lists the other parts.

## What runs in your browser

<dl>
<dt>The page itself</dt>
<dd>Plain HTML and CSS, a small script for the cards and the ruled-line alignment, and one script per interactive figure, loaded only on the pages that have it. No framework runs in the browser.</dd>
<dt>Your progress</dt>
<dd>"Where am I?" and "Was this useful?" are saved in your browser's local storage, so they are still there when you come back. They never leave your device, except as described next.</dd>
<dt>Page counts</dt>
<dd>{% term "t-goatcounter", "GoatCounter" %} counts page views without cookies. Answering "Was this useful?" sends one anonymous event (yes or not really, and the page).</dd>
<dt>Comments</dt>
<dd>{% term "t-giscus", "giscus" %} shows the post's GitHub Discussion. It loads only when you scroll near the end of a post, and posting needs a GitHub account.</dd>
<dt>Fonts</dt>
<dd>Served by the blog itself, with no request to a font service.</dd>
</dl>

{% termcard "t-goatcounter", "GoatCounter", "https://www.goatcounter.com/", "goatcounter.com" %}An open source web analytics service. It counts visits per page and where they came from, without cookies or personal data.{% endtermcard %}

{% termcard "t-giscus", "giscus", "https://giscus.app/", "giscus.app" %}A comments widget that stores each page's comments in a GitHub Discussion of the blog's repository.{% endtermcard %}

## What it is built with

<figure id="tab-stack" data-kind="table">
<div class="table-wrap" role="region" aria-label="Tools behind the blog" tabindex="0"><table>
<thead><tr><th>Part</th><th>Tool</th><th>Why</th></tr></thead>
<tbody>
<tr><td>Site generator</td><td>Eleventy 3</td><td>Posts are Markdown, the layout exists once, and the output is plain HTML.</td></tr>
<tr><td>Code highlighting</td><td>Prism, at build time</td><td>No highlighting script in the browser; the colors are the blog's own.</td></tr>
<tr><td>Hand-drawn marks</td><td>rough-notation</td><td>The circles and underlines that mark one key point per post.</td></tr>
<tr><td>Doodles</td><td>Streamline Freehand</td><td>Drawings made by hand, under CC BY 4.0.</td></tr>
<tr><td>Hosting</td><td>GitHub Pages</td><td>A GitHub Actions workflow builds and publishes on every push.</td></tr>
<tr><td>Comments, counts</td><td>giscus, GoatCounter</td><td>No cookies; moderation happens in the repository.</td></tr>
</tbody>
</table></div>
<figcaption>The tools behind the blog. The source is <a href="https://github.com/felipiadenildo/blog">on GitHub</a>.</figcaption>
</figure>

The posts are written by Felipi from his projects and their notes; Claude helped with research and review. The code of the blog is under the MIT license; the text and images are all rights reserved.

## Go deeper

- [Design reference](/colophon/design/): the identity, the ruled page, the layout and the rules behind each piece.
- [Component gallery](/colophon/components/): every piece of a post, working, with the markup that makes it.
- [Source code](https://github.com/felipiadenildo/blog): the Eleventy project.

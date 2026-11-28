---
title: "Post blueprint: every standard piece, in order"
short: Post blueprint
dek: "The skeleton every post follows. Copy blocks from here; the rules are in docs/post-blueprint.md."
description: "Reference page with every standard element of a post on this blog, in order."
date: 2026-11-28
model: deep-dive
topics: [web]
series: Case notes
subject: Blueprint
part: 1
unlisted: true
log:
  - { date: 2026-11-28, text: "A hub keeps a dated log of changes in its front matter." }
doodles: true
learn:
  - what the layout makes from the front matter (kicker, meta line, post-it, contents, end matter, footer)
  - the order of the body (opening, sections, Try it, Go deeper)
  - every element a section may use
prereqs:
  - text: the post manual (docs/post-manual.md)
  - text: the post blueprint (docs/post-blueprint.md)
---

<p class="has-doodle">{% doodle "notes-book" %}<b>Opening.</b> One or two paragraphs, no heading and no summary box: the problem and the example in plain words. Everything above this paragraph (kicker, title, dek, meta line, post-it, contents) comes from the front matter. A side term opens a {% term "t-card", "term card" %} on click.</p>

{% termcard "t-card", "term card", "https://developer.mozilla.org/docs/Web/API/Popover_API", "MDN: Popover API" %}A side term the post does not teach, explained in one or two sentences, with a link. About five per post.{% endtermcard %}

## A section with a definition list

{% mnote %}A margin note is an aside in red, beside its paragraph. Never a definition, never needed to follow the text.{% endmnote %}

Each section answers one question and teaches with one element beyond prose.

<dl>
<dt>Term one</dt>
<dd class="has-doodle">{% doodle "creativity-idea-bulb" %}A definition can carry one doodle in the margin.</dd>
<dt>Term two</dt>
<dd>A second definition.</dd>
</dl>

## A section with a table and a figure

The text refers to elements by number: {% ref "tab-sample" %}, {% ref "fig-sample" %}, {% ref "code-sample" %}.

<figure id="tab-sample" data-kind="table">
<div class="table-wrap">
<table>
<thead><tr><th>Option</th><th>When</th><th>Cost</th></tr></thead>
<tbody>
<tr><td>A</td><td>most cases</td><td>low</td></tr>
<tr><td>B</td><td>a special case</td><td>high</td></tr>
</tbody>
</table>
</div>
<figcaption>Caption below, outside the box, for every kind.</figcaption>
</figure>

<figure id="fig-sample">
<div class="taped"><img src="/assets/img/cv-with-ai/shinji-cv-top.png" alt="Sample image: the top of a CV" width="1241" height="685" loading="lazy"></div>
<figcaption>An image or diagram sits on taped paper.</figcaption>
</figure>

## A section with code and a terminal

{% code "ts", "src/example.ts", "2", "excerpt", "The side note explains the highlighted line.", "code-sample" %}
export function add(a: number, b: number) {
  return a + b;
}
{% endcode %}

{% terminal "a real run, shortened", "code-run" %}$ npm run build
ok{% endterminal %}

## A section with a chat

A conversation with an AI: the AI on the left, the reader on the right. Numbered as a figure, caption below ({% ref "chat-sample" %}).

<figure id="chat-sample">
<div class="chat"><div class="chat-bar">new chat · step 1</div><div class="chat-log">
<p class="you">A question to the AI.</p>
<p class="ai">The answer. Say in the caption whether the exchange is real or illustrative, and mark cuts with [...].</p>
</div><div class="chat-box">Message</div></div>
<figcaption>Chat figure. Illustrative.</figcaption>
</figure>

<p class="has-doodle"><span class="doodle sticker-doodle" style="--src: url(/blog/assets/img/cv-with-ai/sdat.svg); --x: 1.2rem; --y: -.2rem; --rot: 8deg; --size: 4rem" aria-hidden="true"></span>A sticker can take a doodle slot: an original colour drawing, same position rules, one or two per post.</p>

## A section with prompt cards and an image slot

A list item can open a card with a long text to copy, such as a prompt.

<dl>
<dt>Step one<button class="prompt-btn" type="button" popovertarget="prompt-sample">prompt</button></dt>
<dd>What the step does.</dd>
</dl>

<div id="prompt-sample" class="card prompt-card" popover>
<button class="close" type="button" popovertarget="prompt-sample" popovertargetaction="hide">close</button>
<b>Step one prompt</b>
<pre class="prompt-text">The text to copy. Write newlines as &amp;#10; so the HTML block has no blank line.</pre>
<button type="button" class="copy" data-copy="The text to copy.">copy the prompt</button>
</div>

An image slot reserves the place of an image or GIF still to come ({% ref "fig-slot" %}). None may remain when the post is published.

<figure id="fig-slot">
<div class="slot">[image slot: what goes here]</div>
<figcaption>[caption and source]</figcaption>
</figure>

## A section with an interactive figure

Guess cards are the simplest interactive figure ({% ref "fig-guess" %}).

<figure id="fig-guess">
<div class="taped lab" data-island="guess" data-done="All checked. This sentence comes from data-done.">
<p class="question">One question per figure?</p>
<ol class="fig-steps js-only">
<li><span>Decide, then peel the sticker to check.</span></li>
</ol>
<div class="stage"><div class="cards">
<div class="reveal"><p class="route">Two settings</p><div class="answer" tabindex="-1"><span class="stamp">ok</span><p>One or two settings at most.</p></div><button class="sticker" type="button" aria-label="Reveal the first answer">guess first,<br>then peel</button></div>
<div class="reveal"><p class="route">Three settings</p><div class="answer" tabindex="-1"><span class="stamp">split</span><p>Three settings teach two things: split the figure.</p></div><button class="sticker" type="button" aria-label="Reveal the second answer">guess first,<br>then peel</button></div>
</div>
</div>
<div class="fig-foot js-only"><output>None checked yet.</output><button type="button" class="restart" data-action="restick">start over</button></div>
</div>
<figcaption>Guess cards. Without JavaScript the answers are shown from the start.</figcaption>
</figure>

## When each option fits

A recurring "When ..." section compares options; its scale doodle comes with the heading. Usually a table.

## Try it

When the reader can run something: numbered steps, each checking one claim of the post. The clipboard doodle comes with the heading.

1. First command or action.
2. What to look at.

## Words used in this series

Hubs only: a glossary as a definition list.

<dl>
<dt>Term</dt>
<dd>Its meaning in one or two sentences.</dd>
</dl>

## Go deeper

**Docs**

- [A link](https://developer.mozilla.org): one line on why it is worth reading.

**Background**

- [Another link](https://www.nngroup.com): only material someone read or watched.

## Appendix example

Optional, after Go deeper: reference the reader looks up, usually a table. A post-it prerequisite can link here with `url: "#appendix-example"`.

## Official pages

Hubs only, after Go deeper's place: the official sources of the subject, one line each.

- [Official page](https://example.com): what it holds.

## Log

<ol class="log" id="log" reversed>
{%- for e in log %}
<li><time datetime="{{ e.date | isoDate }}">{{ e.date | readableDate }}</time> {{ e.text }}</li>
{%- endfor %}
</ol>

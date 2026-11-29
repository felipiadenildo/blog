---
title: "Building a task manager in Next.js to see where each page renders"
code: rendr
short: Where each page renders
dek: "Client-side, server-side and static rendering, explained and checked in a real app."
description: "What CSR, SSR and SSG do step by step, what hydration is, and how to check which mode each page of a Next.js 15 app uses."
date: 2026-11-27
model: deep-dive
topics: [web, react]
series: Case notes
subject: Next.js task manager
part: 1
repo: https://github.com/felipiadenildo/nextjs-trpc-task-manager
doodles: true
ogDoodle: programming-language-browser-html
learn:
  - what CSR, SSR and SSG do, step by step
  - what hydration is
  - how to check which mode a page uses
  - why a client component also renders on the server
prereqs:
  - text: what a React component is
    url: https://react.dev/learn/your-first-component
  - text: how an HTTP request works
    url: https://developer.mozilla.org/docs/Web/HTTP/Overview
---

By the time a browser shows a page, the page is HTML. What changes from one site to another is where and when that HTML is produced: in the browser, on the server for each request, or once when the site is built. Each option has a name and a cost. This post explains the three, shows how to check which one a page uses, and applies them to a small task manager built with Next.js 15, whose [source code is on GitHub](https://github.com/felipiadenildo/nextjs-trpc-task-manager).

## Three places to build the HTML

Rendering is the work of turning components and data into HTML. The three modes do the same work in different places and at different times.

<dl>
<dt>Client-side rendering (CSR)</dt>
<dd class="has-doodle">{% doodle "programming-language-browser-html", "1.5rem", ".3rem", "-7deg", "3.8rem" %}The server sends a nearly empty HTML file and a JavaScript {% term "t-bundle", "bundle" %}. The browser downloads the bundle, runs it, fetches the data and only then builds the page. Until all of that finishes, there is nothing useful on screen. A React app with no server framework works this way.</dd>
<dt>Server-side rendering (SSR)</dt>
<dd class="has-doodle">{% doodle "server-2", "8.5rem", ".6rem", "5deg", "3.6rem" %}For every request, the server runs the components, fetches the data and sends complete HTML. The browser can show it as soon as it arrives. The JavaScript still has to load before buttons respond, which is the hydration step explained in the next section.</dd>
<dt>Static site generation (SSG)</dt>
<dd>The HTML is produced once, when the site is built (in Next.js, by <code>next build</code>), and the same file is sent to everyone, often from a {% term "t-cdn", "CDN" %}. It is the fastest to deliver, but its content only changes when the site is built again.</dd>
</dl>

{% termcard "t-bundle", "bundle", "https://developer.mozilla.org/docs/Glossary/Bundler", "MDN: bundler" %}One or more JavaScript files made by joining the app's code and its libraries, so the browser downloads a few files instead of hundreds.{% endtermcard %}
{% termcard "t-cdn", "CDN", "https://developer.mozilla.org/docs/Glossary/CDN", "MDN: CDN" %}Content delivery network: servers spread around the world that keep copies of files and answer from the one closest to the reader.{% endtermcard %}

{% ref "rendr-tab-modes" %} puts the three side by side.

<figure id="rendr-tab-modes" data-kind="table">
<div class="table-wrap" role="region" aria-label="The three rendering modes at a glance" tabindex="0"><table>
<thead><tr><th>Mode</th><th>Where the HTML is made</th><th>When</th><th>First view</th></tr></thead>
<tbody>
<tr><td>CSR</td><td>in the browser</td><td>after the JavaScript loads</td><td>empty, then the content</td></tr>
<tr><td>SSR</td><td>on the server</td><td>on every request</td><td>the content</td></tr>
<tr><td>SSG</td><td>on the build machine</td><td>once, at build time</td><td>the content, as it was at build time</td></tr>
</tbody>
</table></div>
<figcaption>The three rendering modes at a glance.</figcaption>
</figure>

## Hydration: making server HTML interactive

HTML that comes from the server can be read but not used. A delete button in it is only the picture of a button: clicking it does nothing until JavaScript attaches a click handler. Attaching handlers to HTML that is already on the page is called hydration. It runs after every SSR or SSG page arrives, in the four steps of {% ref "rendr-fig-hydration-steps" %}.

<figure id="rendr-fig-hydration-steps">
<ol class="strip" aria-label="The four steps of hydration">
<li><b>The HTML arrives</b><span class="mini">Buy milk <i>Delete</i></span>The browser shows it at once. The button is visible but has no handler.</li>
<li><b>The JavaScript loads</b><span class="bar" aria-hidden="true"></span>The browser downloads the code of the interactive components.</li>
<li><b>React renders again</b><span class="mini ghost">Buy milk <i>Delete</i></span>In memory, then it checks that the result matches the HTML on the page.</li>
<li><b>Handlers attached</b><span class="mini">Buy milk <i class="wired">Delete</i></span>React wires the existing elements. Now the click runs code.</li>
</ol>
<figcaption>The page looks the same in all four panels; only the last one responds to a click.</figcaption>
</figure>

Until step 2 finishes, a click has nothing to run. The button in {% ref "rendr-lab-hydration-demo" %} is plain HTML. Click it, then hydrate it and click again.

<figure id="rendr-lab-hydration-demo">
<div class="taped lab demo" data-fig="rendr-lab-hydration-demo">
<p class="question">Click before and after hydration</p>
<ol class="fig-steps numbered js-only">
<li data-n="I"><span>Click <b>Delete</b> on the task below.</span></li>
<li data-n="II"><span>Load the JavaScript and attach the click handlers.</span><button type="button" data-action="hydrate">Hydrate</button></li>
<li data-n="III"><span>Click <b>Delete</b> again.</span></li>
</ol>
<div class="stage"><div class="pane"><div class="pane-name">the page</div><div class="pane-body"><div class="mini"><span>Read the Next.js docs on caching</span><button type="button">Delete</button></div></div></div></div>
<div class="fig-foot"><output class="status" aria-live="polite">Plain HTML: the button has no click handler yet.</output><button type="button" class="restart js-only" data-action="reset">start over</button></div>
</div>
<figcaption>A simulation of step 4: "Hydrate" attaches the click handler, as React does. Without JavaScript the button never responds.</figcaption>
</figure>

{% mnote %}View the source of the list: the empty <code>&lt;!-- --&gt;</code> comments mark where each piece of text starts, so step 3 can match it.{% endmnote %}

Step 3 is where hydration can fail. If the HTML from the server differs from what React renders in the browser, React reports a hydration mismatch. A common cause is formatting a date with the reader's time zone or language, which the server does not know. The task manager avoids it by cutting the date out of the ISO string, which is the same text on both sides ({% ref "rendr-lst-format-date" %}):

{% code "tsx", "src/app/task-list.tsx", "5", "excerpt, comment rewrapped", "", "rendr-lst-format-date" %}
// Slicing the ISO string gives the same text on the server and in
// the browser. Intl or toLocaleString can differ between the two
// (time zone, month names), and React would report a hydration mismatch.
function formatDate(iso: string) {
  return `${iso.slice(0, 16).replace("T", " ")} UTC`;
}
{% endcode %}

## What reaches the browser

"View page source" (<kbd>Ctrl</kbd>+<kbd>U</kbd>) shows the HTML exactly as the server sent it, before any JavaScript runs. It is the quickest way to tell the modes apart: with SSR or SSG the content is in the source; with CSR the source has an empty container. {% ref "rendr-lab-render-modes" %} shows the task list as each mode would send it.

<figure id="rendr-lab-render-modes">
<div class="taped lab" data-fig="rendr-lab-render-modes">
<p class="question">What reaches the browser in each mode?</p>
<ol class="fig-steps js-only">
<li><span>Choose where the HTML is made.</span><div class="ctrl-options" role="group" aria-label="Rendering mode"><button type="button" data-mode="csr" aria-pressed="false">CSR</button><button type="button" data-mode="ssr" aria-pressed="true">SSR</button><button type="button" data-mode="ssg" aria-pressed="false">SSG</button></div></li>
</ol>
<div class="stage">
<div class="pane"><div class="pane-name">the HTML the browser receives</div><pre class="src">&lt;main&gt;
  &lt;h1&gt;Tasks&lt;/h1&gt;
  &lt;ul&gt;
    <mark>&lt;li&gt;&lt;strong&gt;Reload the page and check the render time</mark>
    <mark>&lt;li&gt;&lt;strong&gt;Try to save a task with an empty title</mark>
    ...</pre></div>
<div class="pane"><div class="pane-name">when the tasks become visible</div><div class="pane-body"><div class="timeline" aria-hidden="true"><span>build</span><div class="track"><div class="seg server" data-seg="build" hidden></div></div><span>server</span><div class="track"><div class="seg server" data-seg="server" style="left:0;width:32%"></div><div class="first" style="left:33%"></div></div><span>browser</span><div class="track"><div class="seg client" data-seg="client" style="left:33%;width:30%"></div></div></div></div></div>
</div>
<div class="fig-foot"><output>SSR: the server fetched the tasks and wrote them into the HTML for this request. The browser shows them at once, then hydrates.</output></div>
</div>
<figcaption>The SSR version is the app's real HTML, trimmed. The CSR and SSG versions show what the same page would send. Timings are illustrative.</figcaption>
</figure>

## When each mode fits

Two questions decide most cases: does the page change per request or per user, and how fast must the first view be? The trade-offs in {% ref "rendr-tab-tradeoffs" %} follow the [web.dev guide to rendering](https://web.dev/articles/rendering-on-the-web).

{% mnote %}This blog is the SSG case: one file for everyone, rebuilt when a post is added.{% endmnote %}

<figure id="rendr-tab-tradeoffs" data-kind="table">
<div class="table-wrap" role="region" aria-label="Trade-offs of each rendering mode" tabindex="0"><table>
<thead><tr><th>Mode</th><th>Good for</th><th>Costs</th><th>Example</th></tr></thead>
<tbody>
<tr><td>CSR</td><td>very interactive pages behind a login</td><td>slow first view on weak phones; search engines see little</td><td>a dashboard</td></tr>
<tr><td>SSR</td><td>content that changes per request and must show at once</td><td>server work on every visit</td><td>a product page with live stock</td></tr>
<tr><td>SSG</td><td>pages that are the same for everyone</td><td>stale until the next build; no per-user content</td><td>documentation, a blog</td></tr>
</tbody>
</table></div>
<figcaption>When each mode fits, and what it costs.</figcaption>
</figure>

## How Next.js chooses the mode

In the Next.js App Router a route is static by default: `next build` renders it once. It becomes dynamic, rendered on each request, when it needs something only the request has: the {% term "t-query", "query string" %} (`searchParams`), cookies or headers, or a dynamic segment such as `[id]` whose values are unknown at build time. A route can also ask for it with `export const dynamic = "force-dynamic"`.

{% termcard "t-query", "query string" %}The part of a URL after <code>?</code>, such as <code>?saved=created</code>. The server reads it on each request, so a page that depends on it cannot be built in advance.{% endtermcard %}

The build prints the result: `○` for static routes and `ƒ` for dynamic ones. Before looking at it ({% ref "rendr-lst-build" %}), guess the mode of each page of the task manager in {% ref "rendr-lab-guess" %}.

<figure id="rendr-lab-guess">
<div class="taped lab" data-fig="elm-lab-guess">
<p class="question">Which mode is this page?</p>
<ol class="fig-steps js-only">
<li><span>Guess each page's mode, SSR or SSG, then peel its sticker to check.</span></li>
</ol>
<div class="stage"><div class="cards">
<div class="reveal"><p class="route">/ (the list)</p><div class="answer" tabindex="-1"><span class="stamp">SSR</span><p>It reads the query string and must show current tasks. Build symbol: ƒ.</p></div><button class="sticker" type="button" aria-label="Reveal the mode of the list page">guess first,<br>then peel</button></div>
<div class="reveal"><p class="route">/tasks/new</p><div class="answer" tabindex="-1"><span class="stamp">SSG</span><p>Nothing in the empty form depends on the request. Build symbol: ○.</p></div><button class="sticker" type="button" aria-label="Reveal the mode of the new task page">guess first,<br>then peel</button></div>
<div class="reveal"><p class="route">/tasks/[id]/edit</p><div class="answer" tabindex="-1"><span class="stamp">SSR</span><p>It needs the task with that id, unknown at build time. Build symbol: ƒ.</p></div><button class="sticker" type="button" aria-label="Reveal the mode of the edit page">guess first,<br>then peel</button></div>
</div>
</div>
<div class="fig-foot js-only"><output>None checked yet.</output><button type="button" class="restart" data-action="restick">start over</button></div>
</div>
<figcaption>Guess cards. Without JavaScript the answers are shown from the start.</figcaption>
</figure>

<div class="code terminal" id="rendr-lst-build"><div class="code-head"><span class="code-title"> · terminal, output trimmed</span><span class="code-tools"><button class="copy" type="button" data-copy="npm run build">copy</button><button class="expand" type="button" hidden aria-expanded="false">expand</button></span></div><pre><code><span class="l cmd"><span class="token function">npm</span> run build</span><span class="l out">Route (app)</span><span class="l out">┌ <span class="sym-dyn">ƒ</span> <span class="token string">/</span></span><span class="l out">├ <span class="sym-dyn">ƒ</span> <span class="token string">/api/trpc/[trpc]</span></span><span class="l out">├ <span class="sym-dyn">ƒ</span> <span class="token string">/tasks/[id]/edit</span></span><span class="l out">└ <span data-mark="circle"><span class="sym-static">○</span> <span class="token string">/tasks/new</span></span></span><span class="l out"><span class="sym-static">○</span>  (Static)   prerendered as static content</span><span class="l out"><span class="sym-dyn">ƒ</span>  (Dynamic)  server-rendered on demand</span></code></pre><p class="side-note" role="note">← <code>/tasks/new</code> became static without any setting: nothing in it reads the request.</p></div>

## Server components and client components

Rendering modes describe a whole page. Inside a page, Next.js also splits components by where their code runs.

<dl>
<dt><span class="server-word">Server component</span> (the default)</dt>
<dd>Runs only on the server. It can read data directly (a database, a file, the tRPC router) and its code is never sent to the browser. It cannot use state or event handlers.</dd>
<dt><span class="client-word">Client component</span> (starts with <a href="https://react.dev/reference/rsc/use-client"><code>'use client'</code></a>)</dt>
<dd>Its code is sent to the browser, so it can use state, effects and click handlers. It is still rendered to HTML on the server first, then hydrated.</dd>
</dl>

<p class="has-doodle">{% doodle "creativity-idea-bulb", "3rem", "-.2rem", "12deg", "3.4rem" %}The last point is a common confusion: a client component is not client-side rendering. In the task manager the list is a client component, and its first page of tasks is already in the HTML. The app outlines server components in blue and client components in orange ({% ref "rendr-fig-component-colors" %}).</p>

<figure id="rendr-fig-component-colors">
<div class="taped"><img src="/where-each-page-renders/images/list.png" alt="The task list page: the page heading and note inside a blue box, the list with its edit links and delete buttons inside an orange box" width="700" height="560"></div>
<figcaption>Blue: server component. Orange: client component, which is also in the first HTML.</figcaption>
</figure>

{% code "tsx", "src/app/page.tsx", "5", "server component, excerpt", "The highlighted line calls the router as a function, with no HTTP request. Part 2 explains how.", "rendr-lst-page" %}
export const dynamic = "force-dynamic";

export default async function Home({ searchParams }) {
  const { saved } = await searchParams;
  const firstPage = await createCaller({}).tasks.list({ limit: 10 });
  return <TaskList firstPage={firstPage} saved={saved} />;
}
{% endcode %}

<figure id="rendr-fig-two-kinds">
<div class="sketch-box"><svg class="sketch" viewBox="0 0 760 200" role="img" aria-labelledby="sk-t sk-d" width="100%">
<title id="sk-t">One page, two kinds of components</title>
<desc id="sk-d">The server renders the page component and the task list into HTML. The browser receives that HTML, then hydrates only the task list, which keeps running there.</desc>
<path d="M22 32 C120 28 200 31 262 30 C265 70 263 120 264 168 C180 171 90 169 20 170 C19 120 21 70 22 32 Z" stroke="var(--server)"/>
<text x="40" y="62">server</text><text class="code" x="40" y="100">page.tsx</text><text class="code" x="40" y="128">task-list.tsx</text>
<path d="M492 30 C580 29 660 32 740 31 C742 80 739 130 741 170 C650 168 570 171 490 169 C491 120 490 70 492 30 Z" stroke="var(--client)"/>
<text x="510" y="62">browser</text><text class="code" x="510" y="114">task-list.tsx</text>
<path d="M272 100 C340 96 400 104 480 99 M466 90 L481 99 L466 109" stroke="var(--ink-soft)"/>
<text x="322" y="88">HTML + JS</text>
<text class="hand" x="300" y="150">only the list hydrates</text>
</svg></div>
<figcaption>The list renders twice: into HTML on the server, then again in the browser to hydrate.</figcaption>
</figure>

## Try it

Each step checks one claim from this post. The app needs Node.js 20 or later.

<ol>
<li>Clone the <a href="https://github.com/felipiadenildo/nextjs-trpc-task-manager">repository</a>, then run <code>npm install</code> and <code>npm run dev</code>.</li>
<li>Open the list and view the page source: the task titles are in the HTML (SSR).</li>
<li>Turn JavaScript off in the browser's developer tools and reload: the list still appears, but delete does nothing, because nothing was hydrated.</li>
<li>Run <code>npm run build && npm start</code>, then <code>curl -I</code> on <code>/</code> and on <code>/tasks/new</code>: only the static page answers with <code>x-nextjs-cache: HIT</code>.</li>
</ol>

{% terminal %}
$ git clone https://github.com/felipiadenildo/nextjs-trpc-task-manager
$ cd nextjs-trpc-task-manager
$ npm install
$ npm run dev
{% endterminal %}

## Go deeper

### Docs

- [web.dev, Rendering on the Web](https://web.dev/articles/rendering-on-the-web): the definitions and trade-offs.
- [Next.js 15, Server and Client Components](https://nextjs.org/docs/15/app/getting-started/server-and-client-components): the version the app uses.
- [react.dev, 'use client'](https://react.dev/reference/rsc/use-client): what the directive marks.

### Articles

- [Josh Comeau, Making Sense of React Server Components](https://www.joshwcomeau.com/react/server-components/): long and interactive, with network timelines.
- [Dan Abramov, What Does "use client" Do?](https://overreacted.io/what-does-use-client-do/): the boundary between server and client code.

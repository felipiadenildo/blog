---
title: "Building a task manager in Next.js with a typed backend in tRPC"
code: trpcb
short: A typed backend with tRPC
dek: "How one TypeScript router becomes the API, what each call sends over the network, and where validation has to run."
description: "REST, GraphQL and RPC compared on one delete, then tRPC in a Next.js 15 app: the router as contract, what a delete costs, validation on the server."
date: 2026-11-27T12:00:00Z
model: deep-dive
topics: [web, typescript]
series: Case notes
subject: Next.js task manager
part: 2
repo: https://github.com/felipiadenildo/nextjs-trpc-task-manager
ogDoodle: server-2
learn:
  - what RPC is, next to REST and GraphQL
  - how a tRPC router becomes typed API calls
  - what a delete really sends, and why it costs more than one request
  - why validation must run on the server
prereqs:
  - text: part 1, where each page renders
    url: /where-each-page-renders/
  - text: TypeScript types and generics
    url: https://www.typescriptlang.org/docs/handbook/2/everyday-types.html
  - text: HTTP methods and status codes
    url: https://developer.mozilla.org/docs/Web/HTTP/Methods
---

[Part 1](/where-each-page-renders/) showed where the task manager's pages are rendered. This part covers the other half of the app: the backend that stores the tasks and the way the pages talk to it. The backend is written with tRPC, a library that turns a set of TypeScript functions into an API.

## Three ways to call a server

The browser and the server are separate programs, often on separate machines. To delete a task, the browser has to send a message the server understands, and the two sides must agree on its format. There are three common styles for that agreement.

<dl>
<dt>REST</dt>
<dd>The API is a set of resources, each with a URL, and the HTTP method says what to do with it: <code>GET /tasks/42</code> reads a task, <code>DELETE /tasks/42</code> removes it. The contract is the list of URLs and methods, usually written down in a separate document such as an {% term "t-openapi", "OpenAPI" %} file.</dd>
<dt>GraphQL</dt>
<dd>The API is one URL that accepts queries in a language of its own. The server publishes a schema of types, and the client asks for exactly the fields it wants. It is common when many different clients (web, mobile, partners) need different slices of the same data.</dd>
<dt>RPC (remote procedure call)</dt>
<dd>The API is a set of functions, and calling one sends its name and arguments to the server. The idea is that a call to another machine reads like a call to a local function. tRPC is RPC for TypeScript: the functions are written in TypeScript, and their types are the contract, with no separate schema file. gRPC, another RPC framework, works the other way: by default the contract is a schema file in Protocol Buffers, and the client and server code is generated from it in many languages.</dd>
</dl>

{% termcard "t-openapi", "OpenAPI", "https://www.openapis.org/what-is-openapi", "openapis.org" %}A standard format (YAML or JSON) for describing a REST API: its URLs, methods, inputs and responses. Tools read it to make documentation and client code.{% endtermcard %}

{% ref "trpcb-tab-one-delete" %} shows the same delete in each style.

<figure id="trpcb-tab-one-delete" data-kind="table">
<div class="table-wrap" role="region" aria-label="One delete in REST, GraphQL and tRPC" tabindex="0"><table>
<thead><tr><th>Style</th><th>Request</th><th>Contract lives in</th></tr></thead>
<tbody>
<tr><td>REST</td><td><code>DELETE /tasks/42</code></td><td>URLs and methods, documented apart</td></tr>
<tr><td>GraphQL</td><td><code>POST /graphql</code> with <code>mutation { deleteTask(id: 42) { id } }</code></td><td>the GraphQL schema</td></tr>
<tr><td>tRPC</td><td><code>POST /api/trpc/tasks.delete</code> with <code>{"id":42}</code></td><td>the TypeScript type of the router</td></tr>
</tbody>
</table></div>
<figcaption>One delete in three styles. The REST and GraphQL requests are illustrations; the tRPC one is what the app sends without batching.</figcaption>
</figure>

In the browser, the tRPC call is written as a function call, `deleteTask.mutate({ id: 42 })`, and the editor knows that `id` must be a number before anything is sent.

## The router is the contract

A tRPC backend is a router: an object whose entries are procedures. A procedure is a query (it reads) or a mutation (it changes something), with an input it accepts and a function that runs on the server. The task manager has five, grouped under `tasks` ({% ref "trpcb-lst-router" %}):

{% code "ts", "src/server/router.ts", "23,25", "excerpt", "The type of this object, not the object itself, is what the browser imports.", "trpcb-lst-router" %}
export const appRouter = t.router({
  tasks: t.router({
    // useInfiniteQuery fills in the cursor (and adds a "direction" field, which z.object drops).
    list: t.procedure
      .input(z.object({ cursor: z.number().int().nullish(), limit: z.number().int().min(1).max(50).default(10) }))
      .query(({ input }) => listTasks(input)),

    byId: t.procedure.input(taskId).query(({ input }) => getTask(input.id) ?? notFound(input.id)),

    create: t.procedure.input(taskInput).mutation(({ input }) => createTask(input)),

    update: t.procedure
      .input(taskInput.extend(taskId.shape))
      .mutation(({ input: { id, ...fields } }) => updateTask(id, fields) ?? notFound(id)),

    delete: t.procedure.input(taskId).mutation(({ input }) => {
      if (!deleteTask(input.id)) notFound(input.id);
      return { id: input.id };
    }),
  }),
});

export type AppRouter = typeof appRouter;

export const createCaller = t.createCallerFactory(appRouter);
{% endcode %}

Each input is a {% term "t-zod", "Zod" %} schema. It plays two roles. At build time, TypeScript reads the schema's type, so a caller that passes `{ id: "42" }` gets a red underline in the editor. At run time, the server checks every request against the schema, because types are erased when TypeScript is compiled and a request can come from anywhere, not only from the app.

{% termcard "t-zod", "Zod", "https://v3.zod.dev/", "Zod docs (v3)" %}A library for describing the shape of data (<code>z.object({ id: z.number() })</code>) that checks values at run time and gives TypeScript the matching type.{% endtermcard %}

On the browser side, the app gives the router's type to tRPC's client. The `import type` line matters: only the type crosses, so none of the server's code ends up in the browser's JavaScript ({% ref "trpcb-lst-providers" %}). {% ref "trpcb-fig-contract" %} draws the two copies of the router's shape.

{% code "tsx", "src/app/providers.tsx", "1,5", "excerpt", "", "trpcb-lst-providers" %}
import type { AppRouter } from "@/server/router";

// useTRPC() gives client components a typed proxy of the router: trpc.tasks.list.queryOptions(...) and so on.
// Only the AppRouter type crosses over, so no server code ends up in the browser bundle.
export const { TRPCProvider, useTRPC } = createTRPCContext<AppRouter>();
{% endcode %}

<figure id="trpcb-fig-contract">
<div class="sketch-box"><svg class="sketch" viewBox="0 0 760 210" role="img" aria-labelledby="c-t c-d" width="100%">
<title id="c-t">One router, two copies of its shape</title>
<desc id="c-d">The router's code stays on the server. Its type goes to the browser at build time and is erased afterwards. At run time, requests travel over HTTP and Zod checks each one on the server.</desc>
<path d="M22 30 C120 27 210 31 300 29 C302 80 299 140 301 182 C200 184 100 181 20 183 C21 130 19 80 22 30 Z" stroke="var(--server)"/>
<text x="40" y="60">server</text><text class="code" x="40" y="98">appRouter</text><text x="40" y="128">+ Zod checks</text>
<path d="M460 30 C560 28 650 31 740 30 C742 80 739 140 741 182 C650 184 560 181 458 183 C459 130 457 80 460 30 Z" stroke="var(--client)"/>
<text x="478" y="60">browser</text><text class="code" x="478" y="98">useTRPC()</text><text x="478" y="128">typed calls</text>
<path d="M308 78 C360 74 400 82 450 77 M436 68 L451 77 L436 87" stroke="var(--ink-soft)" stroke-dasharray="6 5"/>
<text class="hand" x="318" y="62">type, at build time</text>
<path d="M450 140 C400 144 360 136 308 141 M322 131 L307 141 L322 150" stroke="var(--ink-soft)"/>
<text class="hand" x="318" y="172">JSON, at run time</text>
</svg></div>
<figcaption>The dashed arrow exists only in the editor and the build. The solid one is a real HTTP request.</figcaption>
</figure>

## Two ways to call the router

The router is reached by two paths, and the task manager uses both.

<dl>
<dt><span class="server-word">From a server component, as a function</span></dt>
<dd>The list page calls <code>createCaller({}).tasks.list(...)</code> while it renders on the server (the code is in part 1). There is no HTTP request: the procedure runs in the same process, like any function call.</dd>
<dt><span class="client-word">From the browser, over HTTP</span></dt>
<dd>Client components call the same procedures through tRPC's client, which sends HTTP requests to <code>/api/trpc</code>. A Next.js {% term "t-route-handler", "route handler" %} receives them and passes each one to the router ({% ref "trpcb-lst-route" %}).</dd>
</dl>

{% termcard "t-route-handler", "route handler", "https://nextjs.org/docs/15/app/getting-started/route-handlers-and-middleware", "Next.js docs" %}A file named <code>route.ts</code> in the App Router that answers HTTP requests with a function per method (GET, POST...) instead of rendering a page.{% endtermcard %}

{% code "ts", "src/app/api/trpc/[trpc]/route.ts", "", "the whole file", "", "trpcb-lst-route" %}
import { fetchRequestHandler } from "@trpc/server/adapters/fetch";
import { appRouter } from "@/server/router";

// Every tRPC call from the browser lands here: queries as GET, mutations as POST.
// The [trpc] segment holds the procedure path, for example tasks.list.
function handler(req: Request) {
  return fetchRequestHandler({ endpoint: "/api/trpc", req, router: appRouter, createContext: () => ({}) });
}

export { handler as GET, handler as POST };
{% endcode %}

The two paths do not return quite the same data. Over HTTP, the result travels as JSON, and JSON has no date type. A `Date` returned by a procedure arrives in the browser as a string, while `createCaller` returns the real `Date`. The same field would have two types depending on who called. The app avoids this by storing `createdAt` as an ISO string from the start ({% ref "trpcb-lst-store" %}):

{% code "ts", "src/server/store.ts", "7", "excerpt", "", "trpcb-lst-store" %}
export type Task = {
  id: number;
  title: string;
  description?: string;
  // An ISO 8601 string rather than a Date: the page calls the router directly and the browser calls it over HTTP,
  // and a Date only survives the first path. A string looks the same on both.
  createdAt: string;
};
{% endcode %}

{% mnote %}The other fix is a {% term "t-transformer", "transformer" %} such as superjson, which encodes dates so they survive JSON.{% endmnote %}

{% termcard "t-transformer", "transformer", "https://trpc.io/docs/server/data-transformers", "tRPC: data transformers" %}A setting on both ends of tRPC that encodes values JSON cannot hold (Date, Map, Set) before sending and decodes them on arrival. superjson is the usual choice.{% endtermcard %}

### Batching: several calls, one request

The browser side sends calls through `httpBatchLink`. Calls made at the same moment are grouped into a single HTTP request, and the response is an array with one entry per call. Each entry succeeds or fails on its own. When both happen in the same batch, the HTTP status is `207 Multi-Status`. {% ref "trpcb-lst-batch" %} is a real request to the running app, asking for task 30 (exists) and task 999 (does not).

{% terminal "terminal, response shortened", "trpcb-lst-batch" %}
$ curl -s "localhost:3000/api/trpc/tasks.byId,tasks.byId?batch=1&input=..."
[
  {"result":{"data":{"id":30,"title":"Reload the page and check the render time", ...}}},
  {"error":{"message":"Task 999 was not found. It may have been deleted.",
            "code":-32004,"data":{"code":"NOT_FOUND","httpStatus":404,"path":"tasks.byId"}}}
]
HTTP 207
{% endterminal %}

## What one delete costs

The app has a request log under the list: every tRPC call the browser makes, with its time and result. In that log, deleting one task sends one `tasks.delete`, then one `tasks.list` for every page of tasks already on screen. The list loads 10 tasks at a time as you scroll (infinite scroll), so after scrolling twice there are three pages. {% ref "trpcb-lab-delete-cost" %} shows the log for one to four pages.

<figure id="trpcb-lab-delete-cost">
<div class="taped lab" data-fig="trpcb-lab-delete-cost">
<p class="question">How many requests does one delete send?</p>
<ol class="fig-steps js-only">
<li><span>Choose how many pages are on screen (10 tasks each, loaded as you scroll).</span><div class="ctrl-options" role="group" aria-label="Pages on screen"><button type="button" data-pages="1" aria-pressed="false">1</button><button type="button" data-pages="2" aria-pressed="false">2</button><button type="button" data-pages="3" aria-pressed="true">3</button><button type="button" data-pages="4" aria-pressed="false">4</button></div></li>
<li><span>Delete one task.</span><button type="button" data-action="delete">Delete a task</button></li>
</ol>
<div class="stage cost-grid">
<div class="pane"><div class="pane-name">the screen</div><div class="pages pane-body"><span>page 1 · tasks 1 to 10</span><span>page 2 · tasks 11 to 20</span><span>page 3 · tasks 21 to 30</span><span hidden>page 4 · tasks 31 to 40</span></div></div>
<div class="pane"><div class="pane-name">request log, newest first</div><table class="log-table"><thead><tr><th>Procedure</th><th>Type</th><th>Result</th></tr></thead>
<tbody><tr><td>tasks.list</td><td>query</td><td class="ok">ok, page 3</td></tr><tr><td>tasks.list</td><td>query</td><td class="ok">ok, page 2</td></tr><tr><td>tasks.list</td><td>query</td><td class="ok">ok, page 1</td></tr><tr><td>tasks.delete</td><td>mutation</td><td class="ok">ok</td></tr></tbody></table></div>
</div>
<div class="fig-foot"><output>4 requests: the delete, then 3 tasks.list, one per page on screen, one after another.</output><button type="button" class="restart js-only" data-action="reset">start over</button></div>
</div>
<figcaption>A simulation of the request log after one delete, newest first. Without JavaScript it shows three pages.</figcaption>
</figure>

The reason is in the delete's settings ({% ref "trpcb-lst-delete" %}). After the server answers, the list is marked as out of date (`invalidateQueries`), and TanStack Query, the library that keeps the fetched data, fetches it again. For an infinite list that means every loaded page, one after another, each with the cursor it was first fetched with.

{% code "tsx", "src/app/task-list.tsx", "6", "excerpt", "onSettled runs after success and after failure. The first version used onSuccess.", "trpcb-lst-delete" %}
const deleteTask = useMutation(
  trpc.tasks.delete.mutationOptions({
    onSuccess: () => setMessage({ text: "Task deleted.", kind: "success" }),
    onError: (error) => setMessage({ text: error.message, kind: "error" }),
    // Refetch after a failure too: a NOT_FOUND means the list on screen is out of date.
    onSettled: () => queryClient.invalidateQueries(trpc.tasks.list.pathFilter()),
  }),
);
{% endcode %}

The first version refetched the list only `onSuccess`, and that left a bug: a task deleted in another tab stayed on screen. {% ref "trpcb-lab-ghost" %} replays it with both settings.

<figure id="trpcb-lab-ghost">
<div class="taped lab" data-fig="trpcb-lab-ghost">
<p class="question">Why does the deleted task stay on screen?</p>
<ol class="fig-steps numbered js-only">
<li data-n="I"><span>Choose when the list refetches after a delete.</span><div class="ctrl-options" role="group" aria-label="When the list refetches"><button type="button" data-refetch="success" aria-pressed="true">only on success</button><button type="button" data-refetch="settled" aria-pressed="false">always (onSettled)</button></div></li>
<li data-n="II"><span>In tab A, delete "Buy milk".</span><button type="button" data-go="1">Delete in tab A</button></li>
<li data-n="III"><span>In tab B, opened earlier, delete it again.</span><button type="button" data-go="2">Delete in tab B</button></li>
</ol>
<div class="stage two">
<div class="pane" data-tab="a"><div class="pane-name">tab A</div><ul><li class="target gone">Buy milk</li><li>Read the tRPC docs</li></ul><p class="note">tasks.delete: ok, list refetched</p></div>
<div class="pane" data-tab="b"><div class="pane-name">tab B</div><ul><li class="target ghost">Buy milk</li><li>Read the tRPC docs</li></ul><p class="note">tasks.delete: NOT_FOUND, list not refetched</p></div>
</div>
<div class="fig-foot"><output>Tab B tried to delete it: the server answers NOT_FOUND, and with onSuccess nothing refetches. The task stays on screen in tab B.</output><button type="button" class="restart js-only" data-go="0">start over</button></div>
</div>
<figcaption>A simulation of the bug with two tabs. Without JavaScript it shows the end state with the first version (only on success).</figcaption>
</figure>

{% ref "trpcb-fig-real-log" %} is the real log of the fixed version: the second delete fails, and the list is still refetched.

<figure id="trpcb-fig-real-log">
<div class="taped"><img src="/trpc-backend/images/request-log.png" alt="The app's request log with four rows, newest first: tasks.list ok, tasks.delete NOT_FOUND, tasks.list ok, tasks.delete ok. Above it, the error message: Task 27 was not found. It may have been deleted." width="700" height="490"></div>
<figcaption>Two deletes of task 27 in the real app, with one page on screen. The second fails with NOT_FOUND, and the list is still refetched.</figcaption>
</figure>

{% mnote %}Times in <code>next dev</code> mislead: the first API call took 4.4 s because the route was compiled on demand, and later ones 300 to 500 ms.{% endmnote %}

For a list of a few pages this is fine. With many pages, the options are to remove the deleted task from the cached pages by hand, or to keep only the first page after a change. Both are more code; the app keeps the simple version and the log makes the cost visible.

## Validation runs on the server

The form checks that the title is not empty, and so does the server. Only the server's check protects the data: anyone can send a request without the form, with `curl` for example. So the rules live in the router, as Zod schemas ({% ref "trpcb-lst-task-input" %}), and the form reuses the message the server returns.

{% code "ts", "src/server/router.ts", "4,6", "excerpt, the description rule left out", "", "trpcb-lst-task-input" %}
// The same rules run in the form, but only this check counts: anyone can call the API without the form.
const taskInput = z.object({
  title: z
    .string({ required_error: "Title is required." })
    .trim()
    .min(1, "Title is required.")
    .max(120, "Keep the title under 120 characters."),
});
{% endcode %}

The message is set twice because a title can be missing in two ways. `min(1)` covers a title that is empty or only spaces (`trim` runs first). A request with no `title` field at all fails earlier, at `z.string()`, and without `required_error` Zod answers with its default message, "Required". Two different requests, one rule.

Sent without a title, the server answers as in {% ref "trpcb-lst-no-title" %}.

{% terminal "terminal, stack trace cut", "trpcb-lst-no-title" %}
$ curl -s -X POST localhost:3000/api/trpc/tasks.create -H 'content-type: application/json' -d '{}'
{"error":{
  "message":"Title is required.",
  "code":-32600,
  "data":{"code":"BAD_REQUEST","httpStatus":400,"path":"tasks.create",
          "fieldErrors":{"title":["Title is required."]},
          "stack":"TRPCError: [ ... 37 lines: the Zod issues, then 26 file paths on the server ... ]"}}}
{% endterminal %}

Three things in that response are worth a closer look.

<ul>
<li>The message is readable because of the router's <code>errorFormatter</code>. By default the message of a failed Zod check is Zod's whole list of problems as a JSON string. The formatter takes the first problem's text and adds <code>fieldErrors</code>, the messages per field, which the form shows under each input.</li>
<li>The error code appears twice. <code>-32600</code> is a number in the style of {% term "t-jsonrpc", "JSON-RPC" %}; <code>data.code</code> (<code>BAD_REQUEST</code>) and <code>httpStatus</code> are the ones to use. A missing task gives <code>-32004</code> and <code>NOT_FOUND</code>.</li>
<li>The stack trace is there in development only: tRPC adds <code>data.stack</code> outside production, with file paths on the server. It is a reminder to check what an API sends before it goes live.</li>
</ul>

{% termcard "t-jsonrpc", "JSON-RPC", "https://www.jsonrpc.org/specification", "the specification" %}A small, older standard for RPC over JSON. Its error objects have a numeric code (-32600 means "invalid request"); tRPC's error shape follows it.{% endtermcard %}

## When tRPC fits

tRPC removes the work of keeping a schema, a client and a server in agreement, but only when the client and the server are both TypeScript and change together. {% ref "trpcb-tab-when" %} compares the three styles.

<figure id="trpcb-tab-when" data-kind="table">
<div class="table-wrap" role="region" aria-label="When to use tRPC, REST or GraphQL" tabindex="0"><table>
<thead><tr><th>Style</th><th>Fits when</th><th>Costs</th></tr></thead>
<tbody>
<tr><td>tRPC</td><td>one team owns a TypeScript front end and back end, often in one repository</td><td>other languages get no types; the URLs are not designed for outside users</td></tr>
<tr><td>REST</td><td>the API is public, or used by clients in many languages</td><td>the contract is kept by hand or generated from an OpenAPI file</td></tr>
<tr><td>GraphQL</td><td>many clients need different fields of the same data</td><td>a schema, a server library and caching rules of its own</td></tr>
</tbody>
</table></div>
<figcaption>When each style fits. A judgment from the trade-offs above, not a measurement.</figcaption>
</figure>

The task manager is the first case: one Next.js app, one developer, the client and the router in the same folder. A change to a procedure's input shows up as a type error in every component that calls it, before the app runs.

## Try it

With the app running (`npm run dev`, see part 1), each command checks one claim from this post. The request log under the list shows the browser's calls.

<ol>
<li>Scroll until three pages are loaded, delete a task and count the rows in the request log.</li>
<li>Open the same task's edit page in two tabs, delete it from the list in one, then save in the other: the error comes from the server.</li>
<li>Send the requests in {% ref "trpcb-lst-try" %} and compare the status codes: 400, 404 and, for the mixed batch, 207.</li>
</ol>

{% terminal "terminal", "trpcb-lst-try" %}
$ curl -s -X POST localhost:3000/api/trpc/tasks.create -H 'content-type: application/json' -d '{"title":"  "}'
$ curl -s -X POST localhost:3000/api/trpc/tasks.delete -H 'content-type: application/json' -d '{"id":999}'
$ curl -s -o /dev/null -w '%{http_code}\n' 'localhost:3000/api/trpc/tasks.byId,tasks.byId?batch=1&input=%7B%220%22%3A%7B%22id%22%3A1%7D%2C%221%22%3A%7B%22id%22%3A999%7D%7D'
{% endterminal %}

## Go deeper

### Docs

- [tRPC, Concepts](https://trpc.io/docs/concepts): procedures, routers and why there is no schema file.
- [tRPC, Server-side calls](https://trpc.io/docs/server/server-side-calls): `createCaller`, the path without HTTP.
- [tRPC, HTTP Batch Link](https://trpc.io/docs/client/links/httpBatchLink): how calls are grouped.
- [tRPC, Error formatting](https://trpc.io/docs/server/error-formatting): the `errorFormatter` used here.
- [TanStack Query, Infinite queries](https://tanstack.com/query/latest/docs/framework/react/guides/infinite-queries): pages, cursors and refetching.

### Background

- [MDN, REST](https://developer.mozilla.org/docs/Glossary/REST) and [graphql.org, Learn](https://graphql.org/learn/): the two other styles from the first section.
- [Wikipedia, Remote procedure call](https://en.wikipedia.org/wiki/Remote_procedure_call): the idea behind RPC and its history.
- [gRPC, Introduction](https://grpc.io/docs/what-is-grpc/introduction/): RPC with a schema file, to compare with tRPC.
- [MDN, 207 Multi-Status](https://developer.mozilla.org/docs/Web/HTTP/Status/207): the status of a mixed batch.

// Saves the sharing image of each post (and the default one) as src/assets/og/<slug>.png, by opening the pages in
// _site/og/ with headless Chrome. Run after a build: npm run og. The PNGs are committed, so CI needs no browser.
import { createServer } from "node:http";
import { readFile, readdir } from "node:fs/promises";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { extname, join, resolve } from "node:path";

const site = resolve("_site");
const types = { ".html": "text/html", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png", ".js": "text/javascript" };
const chrome = process.env.CHROME || "google-chrome";

// _site is served under /blog/, as on GitHub Pages.
const server = createServer(async (req, res) => {
  let path = decodeURIComponent(new URL(req.url, "http://x").pathname).replace(/^\/blog/, "");
  if (path.endsWith("/")) path += "index.html";
  try {
    const body = await readFile(join(site, path));
    res.writeHead(200, { "content-type": types[extname(path)] || "application/octet-stream" }).end(body);
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((ok) => server.listen(0, "127.0.0.1", ok));
const { port } = server.address();

for (const slug of await readdir(join(site, "og"))) {
  const out = resolve("src/assets/og", `${slug}.png`);
  // Async: a synchronous call would block this process, and with it the server Chrome is loading the page from.
  await promisify(execFile)(chrome, ["--headless=new", "--disable-gpu", "--no-sandbox", "--hide-scrollbars", "--window-size=1200,630",
    "--virtual-time-budget=4000", `--screenshot=${out}`, `http://127.0.0.1:${port}/blog/og/${slug}/`]);
  console.log("saved", out);
}
server.close();

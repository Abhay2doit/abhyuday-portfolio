import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { gzipSync } from "node:zlib";
import { pagePaths } from "../dist-ssr/entry-server.js";

const base = "/abhyuday-portfolio";
const origin = `https://abhay2doit.github.io${base}/`;
const sitemap = await readFile("dist/sitemap.xml", "utf8");
for (const route of pagePaths) {
  const html = await readFile(path.join("dist", route, "index.html"), "utf8");
  const canonical = new URL(route.slice(1), origin).href;
  assert(html.includes(`<link rel="canonical" href="${canonical}"`), `Wrong canonical: ${route}`);
  assert(html.includes(`<meta property="og:url" content="${canonical}"`), `Wrong social URL: ${route}`);
  assert(!html.includes("<!--app-html-->"), `Unrendered page: ${route}`);
  assert(/<h1[ >]/.test(html), `Missing main heading: ${route}`);
  assert(!html.includes('name="robots" content="noindex"'), `Accidental noindex: ${route}`);
  assert(!html.includes("https://abhyuday.dev") && !html.includes("lovable.dev"), `Stale metadata: ${route}`);
  const match = html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s);
  assert(match, `Missing structured data: ${route}`);
  const schema = JSON.parse(match[1]);
  assert(schema["@graph"].some((item) => item["@type"] === "Person" && item.name === "Abhyuday Bhadauriya"));
  assert(sitemap.includes(`<loc>${canonical}</loc>`), `Page absent from sitemap: ${route}`);
  for (const [, href] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (!href.startsWith(base + "/")) continue;
    const local = href.slice(base.length).split(/[?#]/)[0];
    const target = path.join("dist", local);
    const info = await stat(target).catch(() => null);
    assert(info, `Broken internal link on ${route}: ${href}`);
    if (info.isDirectory()) await stat(path.join(target, "index.html"));
  }
}
const home = await readFile("dist/index.html", "utf8");
const projectCount = pagePaths.filter((route) => route.startsWith("/projects/")).length;
assert(home.includes(`aria-label="Show focus: ${String(projectCount).padStart(2, "0")}"`), "Particle count must match the current project list");
for (const text of ["Enterpret", "Observe.AI", "Experience", "Claude", "Aug 2019", "Jul 2019", "Sep 2017", "github.com/Abhay2doit"]) assert(home.includes(text), `Missing public profile content: ${text}`);
assert(!home.includes("data-reveal-pending"), "Static content must be visible before JavaScript runs");
const notFound = await readFile("dist/404.html", "utf8");
assert(notFound.includes('name="robots" content="noindex"'));
assert(!notFound.includes('id="experience"'));
assert((await stat("dist/social-card.png")).size > 1000);
const manifest = JSON.parse(await readFile("dist/.vite/manifest.json", "utf8"));
const entryFiles = (key, found = new Set()) => {
  const entry = manifest[key];
  if (found.has(entry.file)) return found;
  found.add(entry.file);
  for (const dependency of entry.imports ?? []) entryFiles(dependency, found);
  return found;
};
const mainFiles = entryFiles("index.html");
const sceneFiles = entryFiles("ribbon-scene.html");
assert(!mainFiles.has(manifest["ribbon-scene.html"].file), "3D scene must remain a separate entry");
assert(!home.includes("<iframe"), "Initial HTML must use the static artwork without loading an iframe");
for (const label of ["Forward-Deployed Engineer", "Context", "Focus", "Structure", "Validate", "Connect"]) {
  assert(home.includes(label), `Missing static particle-story content: ${label}`);
}
assert((await readFile("dist/ribbon-scene.html", "utf8")).includes('name="robots" content="noindex, nofollow"'));
const gzipBytes = async (files) => (await Promise.all([...files].map(async (file) => gzipSync(await readFile(path.join("dist", file))).length))).reduce((sum, size) => sum + size, 0);
const mainBytes = await gzipBytes(mainFiles), sceneBytes = await gzipBytes(sceneFiles);
assert(mainBytes < 115 * 1024, "Homepage entry grew beyond its initial-JavaScript budget");
assert(sceneBytes < 145 * 1024, "Deferred artwork grew beyond its JavaScript budget");
console.log(`JavaScript gzip: homepage ${(mainBytes / 1024).toFixed(1)} KiB; deferred artwork ${(sceneBytes / 1024).toFixed(1)} KiB.`);
console.log(`Validated ${pagePaths.length} static pages: profile text, links, canonical URLs, JSON-LD, sitemap, and 404 handling.`);

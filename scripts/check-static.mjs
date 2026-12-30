import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { gzipSync } from "node:zlib";
import { runInNewContext } from "node:vm";
import { pagePaths, retiredProjectSlugs } from "../dist-ssr/entry-server.js";

const base = "/abhyuday-portfolio";
const origin = `https://abhay2doit.github.io${base}/`;
const sitemap = await readFile("dist/sitemap.xml", "utf8");
const crawlerIndex = await readFile("dist/llms.txt", "utf8");
for (const route of pagePaths) {
  const html = await readFile(path.join("dist", route, "index.html"), "utf8");
  const canonical = new URL(route.slice(1), origin).href;
  assert(html.includes(`<link rel="canonical" href="${canonical}"`), `Wrong canonical: ${route}`);
  assert(html.includes(`<meta property="og:url" content="${canonical}"`), `Wrong social URL: ${route}`);
  assert(crawlerIndex.includes(canonical), `Page absent from llms.txt: ${route}`);
  assert.equal((html.match(/id="production-analytics"/g) ?? []).length, 1, `Expected one analytics initializer: ${route}`);
  assert(!html.includes("<!--app-html-->"), `Unrendered page: ${route}`);
  assert(/<h1[ >]/.test(html), `Missing main heading: ${route}`);
  assert(!html.includes('name="robots" content="noindex"'), `Accidental noindex: ${route}`);
  assert(!html.includes("https://abhyuday.dev") && !html.includes("lovable.dev"), `Stale metadata: ${route}`);
  const match = html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s);
  assert(match, `Missing structured data: ${route}`);
  const schema = JSON.parse(match[1]);
  const person = schema["@graph"].find(item => item["@type"] === "Person");
  assert.equal(person?.name, "Abhyuday Bhadauriya");
  assert.equal(person.jobTitle, "Customer Engineer, APAC");
  assert.equal(person.worksFor.name, "Cresta");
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
const aboutStart = home.indexOf('<section id="customer-first"');
const workStart = home.indexOf('<section id="projects"');
assert(aboutStart >= 0 && aboutStart < workStart, "About me must appear before Selected work");
for (const slug of retiredProjectSlugs) {
  const route = `/projects/${slug}/`;
  assert(!pagePaths.includes(route), `Retired project is still published: ${slug}`);
  for (const [label, content] of [["homepage", home], ["sitemap", sitemap], ["llms.txt", crawlerIndex]]) {
    assert(!content.includes(route), `Retired project remains in ${label}: ${slug}`);
  }
  assert(!(await stat(path.join("dist", route, "index.html")).catch(() => null)), `Stale project HTML remains: ${slug}`);
}
const analytics = home.match(/<script id="production-analytics">([\s\S]*?)<\/script>/)?.[1];
assert(analytics, "Missing production analytics initializer");
for (const hostname of ["abhay2doit.github.io", "localhost", "127.0.0.1", "preview.lovable.app", "abhay2doit.github.io.example.com"]) {
  const scripts = [];
  const window = { location: { hostname } };
  runInNewContext(analytics, { window, document: {
    createElement: () => ({}), head: { appendChild: (script) => scripts.push(script) },
  } });
  if (hostname === "abhay2doit.github.io") {
    assert.equal(scripts.length, 1, "Production must load exactly one Google tag");
    assert.equal(scripts[0].src, "https://www.googletagmanager.com/gtag/js?id=G-9BDH63LLVD");
    assert.equal(scripts[0].async, true);
    assert.deepEqual(Array.from(window.dataLayer, (args) => Array.from(args)).filter(([command]) => command === "config"), [["config", "G-9BDH63LLVD"]]);
  } else {
    assert.equal(scripts.length, 0, `Preview must not load analytics: ${hostname}`);
    assert.equal(window.dataLayer, undefined, `Preview must not queue analytics: ${hostname}`);
  }
}
const reading = await readFile("dist/ai-corner/reading/index.html", "utf8");
assert(reading.includes("The components of agent memory"), "Reading note missing from initial HTML");
assert(reading.includes("https://www.anthropic.com/research/components-of-agent-memory"), "Missing reading source");
assert(home.includes(`${base}/ai-corner/reading/`), "Reading notes must be discoverable from the homepage");

const projectRoutes = pagePaths.filter((route) => route.startsWith("/projects/"));
assert.equal((home.match(/class="demo-art"/g) ?? []).length, projectRoutes.length, "Each case study needs a workflow preview");
for (const label of ["Step Functions", "Zendesk", "Salesforce", "Snowflake", "Clean data", "Workspace", "SFTP", "S3", "Webhook", "S3 replication", "Nango", "Custom MCP"]) {
  assert(home.includes(label), `Missing workflow detail: ${label}`);
}
assert(home.includes(`<sup>${String(projectRoutes.length).padStart(2, "0")}</sup>`), "Selected work count must match the current project list");
for (const route of projectRoutes) {
  assert(home.includes(`href="${base}${route}"`), `Missing homepage case study link for ${route}`);
}
for (const text of ["Enterpret", "Observe.AI", "Experience", "Aug 2019", "Jul 2019", "Sep 2017", "github.com/Abhay2doit"]) assert(home.includes(text), `Missing public profile content: ${text}`);
const approach = home.match(/<section id="approach"[^>]*>([\s\S]*?)<\/section>/)?.[1];
assert(approach, "Missing Approach section");
assert.doesNotMatch(approach, /bio-tools|\/icons\/|\bn8n\b|MySQL|MongoDB/i, "Keep the tool strip out of Approach");
const quoteSource = "https://allaboutstevejobs.com/videos/keynotes/wwdc_1997_closing_chat";
assert(approach.includes(`<blockquote cite="${quoteSource}">`), "Missing source for the customer experience quote");
assert(approach.includes(`href="${quoteSource}"`), "Missing WWDC transcript link");
for (const text of ["start with the customer experience", "Steve Jobs", "WWDC 1997"]) {
  assert(approach.includes(text), `Missing quote or attribution in Approach: ${text}`);
}
const workflows = await readFile("dist/ai-corner/workflows/index.html", "utf8");
for (const page of [home, workflows, crawlerIndex]) {
  assert.doesNotMatch(page, /claude|openai|gemini|ollama|hugging[ -]?face/i, "Keep AI references provider-neutral");
}
assert(!home.includes("data-reveal-pending"), "Static content must be visible before JavaScript runs");
const hero = home.match(/<section class="studio-hero"[^>]*>([\s\S]*?)<\/section>/)?.[1];
assert(hero?.includes("<canvas"), "Missing robot canvas");
assert(!/<button\b|role="button"|tabindex=/i.test(hero), "The robot animates automatically without manual controls");
for (const text of ["Cresta", "Customer Engineer, APAC", "Dec 2026 — Present", "Mar 2026 — Dec 2026"]) {
  assert(home.includes(text), `Missing career update: ${text}`);
}
const rootPolicy = await readFile("hosting/hostname-root/robots.txt", "utf8");
assert(rootPolicy.includes(`Sitemap: ${origin}sitemap.xml`), "Root policy must advertise the production sitemap");
for (const agent of ["OAI-SearchBot", "Claude-SearchBot", "Claude-User"]) assert(rootPolicy.includes(`User-agent: ${agent}\nAllow: /`));
assert(!rootPolicy.includes("Disallow: /"), "Unexpected root crawl restriction");
const notFound = await readFile("dist/404.html", "utf8");
assert(notFound.includes('name="robots" content="noindex"'));
assert(!notFound.includes('id="experience"'));
assert((await stat("dist/social-card.png")).size > 1000);
assert(!(await readFile("dist/ribbon-scene.html", "utf8")).includes("G-9BDH63LLVD"), "Decorative iframe must not send page views");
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
const studioKey = "src/artwork/studio.ts";
assert(manifest[studioKey]?.isDynamicEntry, "The robot should load on demand");
const studioFiles = entryFiles(studioKey);
assert(![...studioFiles].some((file) => mainFiles.has(file)), "Avoid loading Three.js in the homepage entry");
assert((await stat("dist/artwork/ab-01.webp")).size > 1000, "Missing static robot render");
assert(!mainFiles.has(manifest["ribbon-scene.html"].file), "3D scene must remain a separate entry");
assert(!home.includes("<iframe"), "Initial HTML must use the static artwork without loading an iframe");
for (const label of ["Forward-Deployed Engineer (FDE)", "Applied AI", "View work", "/artwork/ab-01.webp", "Selected work", "About me", "Approach"]) {
  assert(home.includes(label), `Missing static portfolio content: ${label}`);
}
assert((await readFile("dist/ribbon-scene.html", "utf8")).includes('name="robots" content="noindex, nofollow"'));
const gzipBytes = async (files) => (await Promise.all([...files].map(async (file) => gzipSync(await readFile(path.join("dist", file))).length))).reduce((sum, size) => sum + size, 0);
const mainBytes = await gzipBytes(mainFiles), sceneBytes = await gzipBytes(sceneFiles), studioBytes = await gzipBytes(studioFiles);
assert(mainBytes < 115 * 1024, "Homepage entry grew beyond its initial-JavaScript budget");
assert(sceneBytes < 145 * 1024, "Ribbon grew beyond its JavaScript budget");
assert(studioBytes < 145 * 1024, "Robot grew beyond its deferred JavaScript budget");
console.log(`JavaScript gzip: homepage ${(mainBytes / 1024).toFixed(1)} KiB; robot ${(studioBytes / 1024).toFixed(1)} KiB; legacy ribbon ${(sceneBytes / 1024).toFixed(1)} KiB.`);
console.log(`Validated ${pagePaths.length} static pages: profile text, links, canonical URLs, JSON-LD, sitemap, and 404 handling.`);

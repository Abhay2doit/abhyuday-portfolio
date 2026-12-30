# Abhyuday Bhadauriya’s portfolio

React, TypeScript, Vite, and Tailwind. Published at
[GitHub Pages](https://abhay2doit.github.io/abhyuday-portfolio/).

## Development

```sh
npm ci
npm run dev
```

## Build and validate

```sh
npx tsc --noEmit -p tsconfig.app.json
npm run test:artwork
npm run build
npm run check:static
npm run preview
```

The build creates a browser bundle and a temporary React server-rendering bundle.
`scripts/prerender.mjs` uses the same components and content data to write complete
HTML for the homepage, four architecture case studies, and four AI Corner views. React
hydrates that content in the browser. The published site remains fully static;
GitHub Pages does not need a Node server.

Each page has its own title, description, self-referencing canonical URL, social
metadata, and JSON-LD. The homepage identifies the same person as the LinkedIn
and GitHub profile links. The build also writes a sitemap and a separate noindex
404 page. Real pages have physical HTML files, so direct visits do not depend on
an error-page fallback.

`npm run check:static` checks the built pages for readable profile content,
working internal links, per-page canonical URLs, identity schema, sitemap
coverage, and error-page behavior. The GitHub Actions workflow runs these checks
before publishing changes to `main`.

## Content

- `src/data/profile.ts`: identity, public profile links, and site URL.
- `src/data/projects.ts`: shared case-study summaries and detail content.
- `src/data/reading.ts`: confirmed papers/articles, source details, reading
  takeaways, and clearly labeled proposed experiments.
- `src/lib/discovery.ts`: generates the optional crawler link index from the
  same project data and published routes used by the site.
- `src/components/ExperienceSection.tsx`: work history. The February–April 2024 Observe.AI role overlap is intentional.
- `src/components/CustomerFirstSection.tsx` and `src/components/ApproachSection.tsx`:
  engineering outcomes, self-serve integrations and the sourced Steve Jobs quote.
- `src/lib/seo.ts`: page metadata, published paths, and structured data.
- `public/social-card.png`: original portfolio social preview. Its optional
  macOS drawing helper is `scripts/create-social-image.swift`.

Keep content factual. Case studies currently describe qualitative outcomes;
no unsupported metrics or customer claims should be added.

## Visual theme and motion

The homepage pairs a locally hosted variable Inter font with a real-time
Three.js model. The monogram on the robot matches the navigation mark.
Scrolling through the introduction separates the components in stages.
Scrolling back up reverses the movement. The neon lime robot floats and
blinks automatically. It has no controls and leaves pointer gestures to the
browser. Reduced motion skips the pinned sequence and keeps the model still.
The renderer stops when the canvas is offscreen or the document is hidden.

- `src/components/StudioHero.tsx` loads the renderer after hydration. It keeps a
  static render at `public/artwork/ab-01.webp` visible if WebGL 2 is unavailable.
- `src/artwork/robot.ts` builds the geometry and components.
- `src/artwork/studio-lights.ts` provides the surface and display shaders.
- `src/artwork/studio.ts` controls rendering, automatic motion and scroll progress.
- `src/components/ProjectsSection.tsx` coordinates the four local workflow
  demos drawn in `WorkflowDemos.tsx`, `ConnectorDemo.tsx` and `EnterpriseDemo.tsx`. Each demo
  plays once when it enters view, unless reduced motion is enabled. Use
  the playback controls or select a stage to inspect the example. The
  illustrations use no customer data or live service connections.

The static check enforces gzip budgets of 115 KiB for the homepage and
145 KiB each for the deferred robot and the separate legacy ribbon demo.
Offscreen content reveals progressively while pre-rendered text and links
remain visible without JavaScript.

## Crawlers and discovery

All public content is served in the initial HTML. The build generates `llms.txt`
from shared content and route data, so new case studies and Reading notes stay
in sync. This optional index does not guarantee discovery or citations.

Standard robots.txt policy is read from the **hostname root**. This project is
hosted under `/abhyuday-portfolio/`, so its `public/robots.txt` is published below
that path and does not control origin-wide crawling. The hostname-root file is
currently absent, which does not itself disallow crawling. To explicitly manage
origin-wide bot rules, publish a root robots.txt through the GitHub user site or
a correctly configured custom-domain site. Do not point canonicals to a custom
domain until it actually serves the portfolio. Ready-to-review root files and
publishing instructions are in `hosting/hostname-root/`; deploying the portfolio
alone does not publish them at the hostname root.

### Indexing verification

Use the URL-prefix property `https://abhay2doit.github.io/abhyuday-portfolio/`
in Google Search Console and Bing Webmaster Tools. Submit
`https://abhay2doit.github.io/abhyuday-portfolio/sitemap.xml`. Inspect the homepage
and representative project URLs. A successful HTTP request or sitemap submission
does not prove indexing; report each dashboard's actual crawl/index status.
The Reading notes route is included in the next reviewed site release.

### Analytics

Keep measurement ID `G-9BDH63LLVD`. The tag now initializes only on the production
hostname, excluding localhost and third-party previews from future page-view
reports. Existing test traffic remains in historical data. The static checks
verify the production configuration and excluded preview hosts. Keep this tag
available for the existing Google Analytics ownership-verification method.
The public `google-site-verification` meta tag provides an additional ownership
method for the same owner after this change is deployed and verified in Search
Console. It is an intended public verification value, not an API credential.

## Deployment

The **Deploy portfolio** workflow builds and checks pull requests targeting
`main`. Pushes to `main` publish `dist` through GitHub Pages. Pages must use
**GitHub Actions** as the publishing source, and the `github-pages` environment
must allow `main`. The build never publishes `dist-ssr`.

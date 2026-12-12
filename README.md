# jackcaspers.github.io

Personal website and blog of John Caspers, built with **React**, **TypeScript** and **Vite**, and hosted on GitHub Pages.

See [`PLAN.md`](PLAN.md) for goals, design decisions and the roadmap, and [`TODO.md`](TODO.md) for what to work on next.

## Running locally

Node isn't needed on the machine: `scripts/node.sh` runs any Node/npm command inside a Docker container (`node:26-slim`) and publishes ports on `127.0.0.1` only.

```bash
./scripts/node.sh npm install                         # first time / after dependency changes
./scripts/node.sh npm run dev -- --host 0.0.0.0       # dev server  → http://localhost:5173
./scripts/node.sh npm run build                       # production build → dist/
./scripts/node.sh npm run preview -- --host 0.0.0.0   # serve dist/ → http://localhost:4173
./scripts/node.sh npm run lint                        # oxlint
./scripts/node.sh npm test                            # unit tests in tests/ (Node's built-in runner)
./scripts/screenshots.sh [routes…]                    # screenshots of dist/ → screenshots/ (see below)
```

(`--host 0.0.0.0` makes the server listen inside the container; Docker still only exposes it on localhost.)

## Screenshots

`scripts/screenshots.sh` checks pages by eye without a desktop browser. It runs the official Playwright image (pinned) in Docker with no network, serves `dist/` with `vite preview` inside the container, and saves full-page PNGs in light and dark mode at phone (390 px, 2x) and desktop (1280 px) widths:

```bash
./scripts/node.sh npm run build
./scripts/screenshots.sh                    # every static page
./scripts/screenshots.sh /about /blog/slug  # chosen routes
```

Files are named `<route>.<phone|desktop>.<light|dark>.png` in the git-ignored `screenshots/`. The run fails if a page has a JavaScript error, a failed request or a non-200 response, so it doubles as a smoke test. Fonts come from the Linux image, so text looks slightly different from a Mac or phone.

When upgrading Playwright, change the image tag in the script and `playwright-core` in `package.json` together (a test checks they match).

## Project layout

```
src/
  main.tsx, router.tsx     app entry and routes
  entry-server.tsx         renders routes to HTML at build time (prerender)
  components/              Layout (header/footer), ProjectCard, PostList, Tags, Icons
  pages/                   Home, About, Experience, Projects, Blog, Post, NotFound
  data/                    site.ts (name, links), experience.ts, projects.ts
  content/posts/           blog posts in Markdown
  lib/posts.ts             loads and parses posts
  lib/frontMatter.ts       front matter parser and post file names (shared with vite.config.ts)
  lib/seo.ts               sitemap.xml / robots.txt builders
  lib/feed.ts              RSS feed builder (/feed.xml)
  lib/postNav.ts           tag counts, tag filtering, older/newer posts
  lib/highlight.ts         syntax highlighting for code blocks (pick languages here)
  lib/screenshots.ts       routes, sizes and file names for scripts/screenshots.mjs
  lib/hydrate.ts           whether the browser can hydrate the prerendered HTML
  components/PageMeta.tsx  per-page title, description, canonical and Open Graph tags
  styles/global.css        all styles (light + dark via prefers-color-scheme)
public/                    favicon, og-image.png, static files copied as-is
scripts/                   node.sh (npm in Docker), og-image.py (social card), prerender.mjs, screenshots.sh/.mjs
tests/                     unit tests (*.test.ts)
```

## Writing a blog post

Add a Markdown file to `src/content/posts/` named `YYYY-MM-DD-slug.md`:

```markdown
---
title: My post title
summary: One-sentence summary shown in the post list.
tags: [go, kafka]
aiAssisted: true
draft: true
---

Post body in Markdown (GitHub-flavored: tables, task lists, code blocks).
```

Fenced code blocks are highlighted when they name a language (` ```go `). Only the languages registered in `src/lib/highlight.ts` are bundled (bash, css, diff, dockerfile, go, javascript, json, python, sql, typescript, xml/html, yaml); add a grammar there if a post needs another.

The URL is `/blog/slug`. Posts with `draft: true` appear only in the dev server (marked "draft") and are left out of production builds. Remove the line to publish.

`aiAssisted: true` renders the AI-assistance note (`site.aiAssistedNote` in `src/data/site.ts`) below the post. Don't write the note into the post itself; a test checks that every post sets the flag and doesn't repeat the note.

## Editing content

- Name, headline, site URL, default description and social links: `src/data/site.ts`
- Each page's description: the `<PageMeta>` at the top of the page component
- Link-preview image: edit and run `python3 scripts/og-image.py` (needs Pillow), then commit `public/og-image.png`
- Jobs, education and skills: `src/data/experience.ts`
- Resume PDF: export the Google Doc "John Caspers Resume (public)" as PDF over `public/john-caspers-resume.pdf` (no email or phone; a test checks for mailto/tel links)
- Projects (and which ones are featured on the home page): `src/data/projects.ts`

## SEO

`npm run build` does three things:

1. `vite build`: the client app into `dist/`, plus `sitemap.xml` (every page and published post), `robots.txt` and the RSS feed `feed.xml`. The dev server serves those three files too.
2. `vite build --ssr src/entry-server.tsx`: a server build of the same routes into `dist-ssr/` (temporary).
3. `node scripts/prerender.mjs`: renders every route to static HTML (`index.html`, `about.html`, `blog.html`, `blog/<slug>.html`, …) and the not-found page to `404.html`, with each page's title, description, canonical link and Open Graph tags in `<head>`. Then deletes `dist-ssr/`.

So crawlers and link previews see real pages, and GitHub Pages answers `/about` with 200. In the browser, the app hydrates that HTML (reusing it instead of re-rendering) and handles navigation from there. Each page's `#root` records the route it was rendered for (`data-prerendered`); when the URL doesn't match (`404.html` served for an unknown URL, or a query string such as `/blog?tag=go`) the app renders from scratch instead (`src/lib/hydrate.ts`). The footer year is fixed at build time so both renders agree. Each page's tags come from its `<PageMeta>`; the site address comes from `site.url`. A page without `<PageMeta>` fails the build.

## CI and deployment

`.github/workflows/ci.yml` runs `npm ci`, `npm run lint`, `npm test` and `npm run build` on every pull request and every push to `main`.

A second job builds the site inside the same Playwright image as `scripts/screenshots.sh` and runs the screenshot script, so a page with a JavaScript error, failed request or non-200 response fails CI. The screenshots are kept as a workflow artifact for 7 days.

On a push to `main` it also publishes `dist/` to GitHub Pages with `actions/deploy-pages`. The deploy job only runs while the repo is public (Pages can't serve a private repo on the free plan); until then it's skipped. To go live: make the repo public and set **Settings → Pages → Source** to **GitHub Actions**, then push to `main` or run the workflow by hand. Every route is prerendered, and `404.html` is the not-found page.

Actions are pinned to commit SHAs; Dependabot keeps them up to date.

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
```

(`--host 0.0.0.0` makes the server listen inside the container; Docker still only exposes it on localhost.)

## Project layout

```
src/
  main.tsx, router.tsx     app entry and routes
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
  components/PageMeta.tsx  per-page title, description, canonical and Open Graph tags
  styles/global.css        all styles (light + dark via prefers-color-scheme)
public/                    favicon, og-image.png, static files copied as-is
scripts/                   node.sh (npm in Docker), og-image.py (social card)
tests/                     unit tests (*.test.ts)
```

## Writing a blog post

Add a Markdown file to `src/content/posts/` named `YYYY-MM-DD-slug.md`:

```markdown
---
title: My post title
summary: One-sentence summary shown in the post list.
tags: [go, kafka]
draft: true
---

Post body in Markdown (GitHub-flavored: tables, task lists, code blocks).
```

Fenced code blocks are highlighted when they name a language (` ```go `). Only the languages registered in `src/lib/highlight.ts` are bundled (bash, css, diff, dockerfile, go, javascript, json, python, sql, typescript, xml/html, yaml); add a grammar there if a post needs another.

The URL is `/blog/slug`. Posts with `draft: true` appear only in the dev server (marked "draft") and are left out of production builds. Remove the line to publish.

## Editing content

- Name, headline, site URL, default description and social links: `src/data/site.ts`
- Each page's description: the `<PageMeta>` at the top of the page component
- Link-preview image: edit and run `python3 scripts/og-image.py` (needs Pillow), then commit `public/og-image.png`
- Jobs, education and skills: `src/data/experience.ts`
- Projects (and which ones are featured on the home page): `src/data/projects.ts`

## SEO

The build writes `sitemap.xml` (every page plus published posts), `robots.txt` and the RSS feed `feed.xml` (published posts) into `dist/`, and the dev server serves the same files. It also fills `%SITE_URL%` in `index.html`. All of these take the address from `site.url`. Crawlers that don't run JavaScript (most link-preview bots) only see the defaults in `index.html`; prerendering each route would fix that (see `TODO.md`).

## Deployment

Not set up yet. The plan is a GitHub Actions workflow that runs `npm run build` and publishes `dist/` to GitHub Pages. `vite.config.ts` copies `index.html` to `404.html` so deep links like `/blog/slug` work on Pages.

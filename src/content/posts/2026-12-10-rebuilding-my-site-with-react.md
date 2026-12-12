---
title: Rebuilding my personal site with React
summary: Why I replaced a three-year-old "Hello World" page with a small React app that prerenders to static HTML, and the choices behind it.
tags: [react, typescript, vite, meta]
---

For a long time, my personal site was a single HTML file that said "Hello World". This post covers how I rebuilt it and why I made the choices I did.

## Goals

I wanted something a hiring manager could skim in about a minute:

- **Who I am**: a senior software engineer working on Go services, event pipelines, geospatial systems and agentic AI.
- **Proof of work**: projects with links to the code.
- **Writing**: a small blog, because explaining a problem is a good way to show how I think.

And a few constraints: fast on a phone, readable in light and dark mode, free to host, and no server to maintain.

## The stack

- **React + TypeScript**, scaffolded with **Vite**. I could have used a static site generator, but I like working in React, and the site is small enough that the framework never gets in the way.
- **React Router** for the pages.
- **Markdown posts** in the repo, loaded at build time with `import.meta.glob`. Writing a post is just adding a file:

```ts
const files = import.meta.glob('../content/posts/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})
```

- **Plain CSS** with custom properties for light and dark mode. No UI framework.
- **GitHub Pages** for hosting, deployed by GitHub Actions.

## Static HTML first, React second

A plain single-page app has a problem on GitHub Pages: every URL except `/` is a 404 that happens to load the app, and search engines and link previews see an empty page.

So the build prerenders every route. After the normal Vite build, a second server-side build renders each page (`/about`, `/blog/<slug>` and so on) to its own HTML file, with its own title, description, canonical link and Open Graph tags. Deep links get a real 200 response, and sharing a post shows its title and summary.

In the browser, React then **hydrates** that HTML instead of rendering it again: it attaches to the markup that's already there, so the page doesn't flash or shift. That needed a little care. The server and the browser have to produce identical markup, so anything that can differ between them, like the copyright year in the footer, is fixed at build time. Post pages load their Markdown renderer lazily, so the browser fetches that chunk before hydrating.

The build also writes the small files a site is expected to have: `sitemap.xml`, `robots.txt`, an RSS feed and an `llms.txt` summary, all from the same data as the pages.

## Checks on every change

Every pull request runs a GitHub Actions workflow:

- **Lint, unit tests and the full build**, including the prerender.
- **A page smoke test**: a headless browser loads every page in light and dark mode, at phone and desktop widths, and fails on any JavaScript error or failed request. It saves screenshots, which makes visual changes easy to review.

Nothing merges unless both pass, and the deploy job runs only from `main`. A Lighthouse audit scores 100 for performance, accessibility, best practices and SEO on every page.

## Built with an agent

Much of this site was built by a coding agent working overnight from a written to-do list, one pull request per item, with those CI checks as the gate. I set the direction, answer its questions and review what it ships. The setup is at the end of [Turning an old desktop into a Linux dev workstation](/blog/setting-up-a-linux-dev-workstation).

## What's next

More projects, more posts, and eventually a custom domain.

*This post was drafted with AI assistance and reviewed and edited by me.*

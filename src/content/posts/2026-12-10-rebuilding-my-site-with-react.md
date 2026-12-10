---
title: Rebuilding my personal site with React
summary: Why I replaced a three-year-old "Hello World" page with a small React app, and the choices behind it.
tags: [react, typescript, vite, meta]
draft: true
---

For a long time, my personal site was a single HTML file that said "Hello World". This post covers how I rebuilt it and why I made the choices I did.

## Goals

I wanted something a hiring manager could skim in about a minute:

- **Who I am**: a senior software engineer working on Go services, event pipelines, geospatial systems and agentic AI.
- **Proof of work**: projects with links to the code.
- **Writing**: a small blog, because explaining a problem is a good way to show how I think.

## The stack

- **React + TypeScript**, scaffolded with **Vite**. Fast to build, fast to load, and no server needed.
- **React Router** for the pages, with a `404.html` fallback so deep links work on GitHub Pages.
- **Markdown posts** in the repo, loaded at build time with `import.meta.glob`. Writing a post is just adding a file:

```ts
const files = import.meta.glob('../content/posts/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})
```

- **Plain CSS** with custom properties for light and dark mode. No UI framework.

## What's next

More projects, more posts, and eventually a custom domain.

# jackcaspers.github.io: Personal Website Plan

_Drafted 2026-12-10. Working document; update it as decisions are made._

## Goal

A clean, fast personal site that someone reviewing my application (a recruiter, hiring manager or interviewer) can skim in about 60 seconds. It should leave them with:

1. **Who I am:** a Senior Software Engineer (Go, Kafka, geospatial, agentic AI) based in Edina, MN (Twin Cities).
2. **Proof of work:** projects with code links, plus writing that shows how I think.
3. **How to reach me:** GitHub and LinkedIn.

The site also gives my public GitHub steady, genuine activity: every change and every blog post is a commit.

## Where things stand

- Repo: `jackcaspers/jackcaspers.github.io`, 3 commits from 2023-01-31.
- Contents: `README.md` plus an `index.html` that only says `"Hello World"`.
- Update 2026-12-10: the repo was made **private** while the site is being built. On a free GitHub plan, Pages doesn't serve private repos, so the old page is offline until the repo is public again.

## Tech choice: React (updated 2026-12-10)

The site is a **React + TypeScript** single-page app built with **Vite**. (The first draft of this plan chose Jekyll; switched to React by preference.)

- **Routing:** React Router. `vite.config.ts` copies `index.html` to `404.html` at build time, so deep links (`/blog/slug`) work on GitHub Pages.
- **Blog:** Markdown files in `src/content/posts/`, loaded at build time with `import.meta.glob` and rendered with `react-markdown` + `remark-gfm`. Front matter supports `title`, `summary`, `tags` and `draft`; drafts appear only in the dev server.
- **Styling:** one plain CSS file with custom properties (light/dark through `prefers-color-scheme`). No UI framework.
- **Local dev:** Node isn't installed on the desktop. `scripts/node.sh` runs npm inside Docker (`node:26-slim`) with ports bound to `127.0.0.1` only.
- **Deploy:** a GitHub Actions workflow (build → `actions/deploy-pages`). This needs the `gh` login to have the `workflow` scope (`gh auth refresh -h github.com -s workflow`), and the repo must be public (or the account on GitHub Pro).
- **Prerendering (PR #9):** the build renders every route to static HTML (`about.html`, `blog/<slug>.html`, …) with its own title, description, canonical and Open Graph tags, so search engines and link previews see real pages and GitHub Pages answers deep links with 200. The browser then hydrates that HTML (PR #21) and takes over navigation.

## Site structure

```
/                 Home: name, one-line pitch, short intro, featured projects, latest posts
/about/           Longer bio, what I work on, tech stack, interests
/experience/      Resume-style timeline + downloadable PDF
/projects/        Project cards (problem → what I built → stack → links)
/blog/            Post list, newest first, with tags
/blog/<slug>/     Individual posts
/feed.xml         RSS feed (generated at build time, Phase 2)
/llms.txt         Markdown summary of the site for AI tools (generated at build time)
*                 Friendly not-found page
```

### Repo layout

```
src/main.tsx, src/router.tsx   app entry and routes
src/components/                Layout, ProjectCard, PostList, Tags, Icons
src/pages/                     Home, About, Experience, Projects, Blog, Post, NotFound
src/data/                      site.ts, experience.ts, projects.ts (content lives here)
src/content/posts/             YYYY-MM-DD-slug.md blog posts
src/lib/posts.ts               post loading + front matter parsing
src/styles/global.css          all styles
public/                        favicon, resume PDF, og-image.png (social card)
scripts/node.sh                run npm inside Docker
scripts/og-image.py            regenerates public/og-image.png
tests/                         unit tests (node --test, no extra dependencies)
```

## Design

- Minimal and typographic: one column, readable width (~70ch), system font stack.
- Light and dark mode through `prefers-color-scheme`.
- Mobile-first and responsive. React for structure, but no UI component library or CSS framework.
- Accessibility: semantic HTML, alt text, good contrast, keyboard-navigable.
- Targets: Lighthouse 95+ in every category, page weight under 200 KB gzipped (currently ~111 KB for most pages; post pages load a further ~72 KB).

## Content

Drawn from my current resume (Drive: "John Caspers Resume Template").

- **Headline:** Senior Software Engineer at Shipt (Target). I build Go services, Kafka pipelines, geospatial systems and agentic AI.
- **Experience:** Shipt (2022–present), Scientific Financial Systems, LuminFire, Dotcom-Monitor; MS in Software Engineering and BS in Computer Science, University of Minnesota.
- **Skills:** Go, Python, Kafka, Postgres, Elasticsearch, Redis, Docker, Kubernetes, GCP, React.

### Privacy and confidentiality rules

- **Don't publish my phone number or street-level location.** "Edina, MN" (as on the resume) is enough.
- **No email address** on the site; contact is through GitHub and LinkedIn.
- **The resume PDF on the site** is a public version without the phone number or email address.
- **Work projects:** describe them only at the level the resume already does. No internal names, architecture details, metrics beyond the resume, or code. Check anything questionable against Shipt/Target's public-disclosure policy.

## Roadmap

### Phase 0: Setup ✅ (PR #2)
- [x] Vite + React + TypeScript scaffold, React Router, oxlint
- [x] Docker-based dev/build script (`scripts/node.sh`)
- [x] Layout, design system (CSS tokens, light/dark), all page shells
- [x] Markdown blog pipeline with drafts
- [x] Rewrite `README.md`

### Phase 1: MVP launch
- [x] Home page: name, headline, short intro, links (GitHub, LinkedIn) (draft copy, PR #2)
- [x] About page (draft copy, PR #2)
- [x] Experience page (PR #2)
- [x] Review and approve all page copy (approved 2026-12-11)
- [x] Public resume PDF (no phone/email) linked from Experience (PR #17)
- [x] Projects page (PR #2; Kafka card removed 2026-12-11, PR #15)
- [x] SEO and social: per-page meta, Open Graph image, `sitemap.xml`, `robots.txt` (favicon done) (PR #4)
- [x] 404 page (PR #2)
- [x] GitHub Actions CI and deploy workflow (PR #14)
- [x] Check on a phone and in dark mode; run Lighthouse (all 100, PR #20)
- [x] Make the repo public, set Pages source to **GitHub Actions** → live (2026-12-12)
- [ ] Add the site URL to my GitHub profile, LinkedIn and resume

### Phase 2: Blog
- [x] Markdown posts, blog index with dates, post page with reading time and tags (PR #2)
- [x] Drafts (`draft: true`) shown only in dev (PR #2)
- [x] Tag filtering, prev/next links (PR #6)
- [x] RSS feed generated at build time, linked in the footer (PR #5)
- [x] Code syntax highlighting (lowlight / highlight.js grammars), styled for light and dark (PR #8)
- [x] Finish and publish the first post (PR #24)
- [x] **First 3 post ideas** (short, 500–1,000 words):
  1. "Rebuilding my personal site with React": meta, easy, ships with the launch (published, PR #24)
  2. Setting up a Linux dev workstation (Kubuntu, Tailscale, backups): real problems I solved (published, PR #24)
  3. The NVIDIA black-screen-after-sleep bug, pulled out of post 2 (drafted PR #24, published PR #25)
- [ ] Later ideas: a general Go or Kafka topic (e.g. designing a multi-stage pipeline), interview-prep learnings, agentic AI patterns (general, not employer-specific), small Go tips

### Phase 3: Projects showcase
- [x] `src/data/projects.ts` drives the project cards (title, summary, stack, repo, demo); add screenshots later
- ~~Review old private repos~~ (dropped 2026-12-11: those repos were deleted)
- ~~Build a new Go/geospatial showcase project~~ (dropped 2026-12-11)
- [ ] Each project gets a README with a screenshot, how to run it, and what I learned

### Phase 4: Polish (optional)
- [ ] Custom domain (e.g. `johncaspers.dev`), with HTTPS enforced in Pages settings
- [x] Privacy-friendly analytics (e.g. GoatCounter), or none (decided 2026-12-12: none for now)
- [x] Profile README (`jackcaspers/jackcaspers`) linking to the site and latest posts (source: `docs/profile-README.md`, PR #29)
- [x] Prerender each route to static HTML at build time for better SEO and link previews (PR #9)
- [x] `/llms.txt` (Markdown site summary for AI tools) generated at build time (PR #23)

### Ongoing habits
- Small, frequent commits with clear messages; no batch dumps
- About 1 blog post a month; each post is its own commit or PR
- Review content every quarter (resume, projects, links)

## Decisions (2026-12-10)

1. **Name:** "John Caspers" everywhere on the site.
2. **Contact:** GitHub and LinkedIn links only. No email address, phone number or contact form.
3. **Custom domain:** later (Phase 4).
4. **Headshot:** none for now. The Open Graph image is a simple text card with my name and title.
5. **Look and feel:** left to judgement; see below.

### Visual direction

- **Feel:** quiet, editorial, engineer-made. Typography and whitespace do the work, with no decorative graphics.
- **Layout:** single centered column (max ~680px). The header has my name on the left and nav on the right (About · Experience · Projects · Blog). The footer has GitHub, LinkedIn and RSS.
- **Type:** system UI sans-serif for text; a monospace stack for code, dates and small labels (tags, tech stacks), as a subtle "developer" accent.
- **Color:** near-black text on off-white, reversed in dark mode, with **one** accent color (a muted teal/blue) for links and hover states.
- **Home page:** large name, a one-line headline, two or three sentences of intro, then "Featured projects" (2–3 cards) and "Recent writing" (latest 3 posts).
- **Project cards:** plain bordered boxes with title, one-sentence summary, tech-stack tags in monospace, and Code / Demo links.
- **Motion:** none beyond link hover underlines. Respects `prefers-reduced-motion`.

# jackcaspers.github.io: Personal Website Plan

_Drafted 2026-12-10. Working document; update it as decisions are made._

## Goal

A clean, fast personal site that someone reviewing my application (a recruiter, hiring manager or interviewer) can skim in about 60 seconds. It should leave them with:

1. **Who I am:** a Senior Software Engineer (Go, Kafka, geospatial, agentic AI) based in the Twin Cities.
2. **Proof of work:** projects with code links, plus writing that shows how I think.
3. **How to reach me:** GitHub and LinkedIn.

The site also gives my public GitHub steady, genuine activity: every change and every blog post is a commit.

## Where things stand

- Repo: `jackcaspers/jackcaspers.github.io`, 3 commits from 2023-01-31.
- Contents: `README.md` plus an `index.html` that only says `"Hello World"`.
- GitHub Pages is **already on**. It publishes from `main` / root using the classic build, which runs Jekyll automatically. Live at https://jackcaspers.github.io/.

## Tech choice: Jekyll (GitHub Pages native)

| Option | Pros | Cons |
|---|---|---|
| **Jekyll** ✅ | GitHub Pages builds it on push, so no CI setup. Blog support is built in (`_posts/`, RSS, tags). Markdown posts. | Ruby, which isn't installed locally (preview with Docker instead). |
| Hugo | Very fast; written in Go | Needs a GitHub Actions workflow. My `gh` login lacks the `workflow` scope (fix with `gh auth refresh -s workflow`). |
| Astro / Next.js | Modern, component-based | Needs Node (not installed) plus an Actions workflow. Overkill for now. |

**Decision:** Jekyll with a small **custom** layout instead of an off-the-shelf theme. It stays lightweight, looks like mine rather than a theme, and shows I can write HTML and CSS. Plugins are limited to ones GitHub Pages supports: `jekyll-feed`, `jekyll-seo-tag`, `jekyll-sitemap`.

**Local preview:** run Jekyll in a Docker container, bound to `127.0.0.1:4000` only, so nothing needs installing on the desktop.

## Site structure

```
/                 Home: name, one-line pitch, short intro, featured projects, latest posts
/about/           Longer bio, what I work on, tech stack, interests
/experience/      Resume-style timeline + downloadable PDF
/projects/        Project cards (problem → what I built → stack → links)
/blog/            Post list, newest first, with tags
/blog/<slug>/     Individual posts
/feed.xml         RSS feed (jekyll-feed)
404.html          Friendly not-found page
```

### Repo layout (Jekyll)

```
_config.yml        site title, author, URLs, plugins
_layouts/          default.html, home.html, page.html, post.html
_includes/         head.html, nav.html, footer.html, project-card.html
_posts/            YYYY-MM-DD-title.md  (blog posts)
_data/projects.yml project list (one place to edit)
assets/css/        main.scss
assets/img/        headshot, project screenshots, social preview image
assets/resume.pdf
about.md, experience.md, projects.md, blog/index.html, 404.html
Gemfile            github-pages gem (matches the production build)
```

## Design

- Minimal and typographic: one column, readable width (~70ch), system font stack.
- Light and dark mode through `prefers-color-scheme`.
- Mobile-first and responsive. No JavaScript frameworks; little or no JS at all.
- Accessibility: semantic HTML, alt text, good contrast, keyboard-navigable.
- Targets: Lighthouse 95+ in every category, page weight under 200 KB.

## Content

Drawn from my current resume (Drive: "John Caspers Resume Template").

- **Headline:** Senior Software Engineer at Shipt (Target). I build Go services, Kafka pipelines, geospatial systems and agentic AI.
- **Experience:** Shipt (2022–present), Scientific Financial Systems, LuminFire, Dotcom-Monitor; MS in Software Engineering and BS in Computer Science, University of Minnesota.
- **Skills:** Go, Python, Kafka, Postgres, Elasticsearch, Redis, Docker, Kubernetes, GCP, React.

### Privacy and confidentiality rules

- **Don't publish my phone number or street-level location.** "Minneapolis / Twin Cities, MN" is enough.
- **No email address** on the site; contact is through GitHub and LinkedIn.
- **The resume PDF on the site** is a public version without the phone number or email address.
- **Work projects:** describe them only at the level the resume already does. No internal names, architecture details, metrics beyond the resume, or code. Check anything questionable against Shipt/Target's public-disclosure policy.

## Roadmap

### Phase 0: Setup
- [ ] Work on a branch (`site-v1`); keep `main` as the live site until v1 is ready
- [ ] Jekyll scaffold: `_config.yml`, `Gemfile`, layouts, includes, base CSS
- [ ] Docker-based local preview script (`./serve.sh`)
- [ ] `.gitignore` (`_site/`, `.jekyll-cache/`, `Gemfile.lock` as needed)
- [ ] Rewrite `README.md` to describe the site and how to run it locally

### Phase 1: MVP launch
- [ ] Home page: name, headline, short intro, links (GitHub, LinkedIn)
- [ ] About page
- [ ] Experience page plus the public resume PDF
- [ ] Projects page, starting with 1–3 entries (even small ones; see Phase 3)
- [ ] SEO and social: `jekyll-seo-tag`, Open Graph image, favicon, `sitemap.xml`
- [ ] 404 page
- [ ] Check on a phone and in dark mode; run Lighthouse
- [ ] Merge to `main` → live
- [ ] Add the site URL to my GitHub profile, LinkedIn and resume

### Phase 2: Blog
- [ ] `_posts/` setup, blog index with dates and reading time, tag pages or filtering
- [ ] Post layout: title, date, tags, prev/next links
- [ ] RSS feed (`jekyll-feed`), linked in the footer
- [ ] Code syntax highlighting (Rouge, built in) styled for light and dark
- [ ] Post template / checklist (`_drafts/` for work in progress)
- [ ] **First 3 post ideas** (short, 500–1,000 words):
  1. "Rebuilding my personal site with Jekyll and GitHub Pages": meta, easy, ships with the launch
  2. Setting up a Linux dev workstation (Kubuntu, Tailscale, backups, NVIDIA sleep fix): real problems I solved
  3. A Go or Kafka topic from experience, e.g. designing a multi-stage pipeline (keep it general)
- [ ] Later ideas: interview-prep learnings, agentic AI patterns (general, not employer-specific), small Go tips

### Phase 3: Projects showcase
- [ ] `_data/projects.yml` drives the project cards (title, summary, stack, repo, demo, screenshot)
- [ ] Review private repos (`horse-show-scheduler`, `portfolio-site`, `test-map-explorer-vibe`). Scan for secrets, polish, write READMEs, make the best ones public.
- [ ] Build 1–2 new showcase projects that match my resume (e.g. a small Go service with a geospatial angle)
- [ ] Each project gets a README with a screenshot, how to run it, and what I learned

### Phase 4: Polish (optional)
- [ ] Custom domain (e.g. `johncaspers.dev`), with HTTPS enforced in Pages settings
- [ ] Privacy-friendly analytics (e.g. GoatCounter), or none
- [ ] Profile README (`jackcaspers/jackcaspers`) linking to the site and latest posts
- [ ] Optional: move to a GitHub Actions build (Hugo, or Jekyll with any plugins), which requires the `workflow` token scope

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

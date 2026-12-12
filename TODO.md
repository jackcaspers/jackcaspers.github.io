# To-do

The running list of what to work on next. [`PLAN.md`](PLAN.md) explains the goals and the reasoning behind each phase; this file is the working order.

## How to use this list

- **Start at the top of "Next up".** Take the first item that isn't waiting on someone.
- **When an item is done:** move it to "Done" with the date and PR number, and tick it in the `PLAN.md` roadmap if it's there.
- **New ideas** go in "Backlog". Promote them to "Next up" when they become the most useful thing to do.
- **Reorder freely.** Keep "Next up" short (about 5 items) so the next step is always obvious.
- 🙋 marks an item that needs you (a decision, a login or something only you can do).

## Next up

Nothing unblocked right now: launch (below) is waiting on Jack, and the Backlog items are decisions for him.

## Then: launch (Phase 1)

- 🙋 Make the repo public and set the Pages source to **GitHub Actions** → site goes live. The CI workflow's deploy job is ready and runs on the next push to `main` once the repo is public.
- 🙋 Add the site URL to the GitHub profile, LinkedIn and resume.

## Backlog

### Blog (Phase 2)

### Projects (Phase 3)
- Add Shared Table as a project card once it's far enough along to show.
- Screenshots on project cards.

### Content
- Update the public resume PDF whenever the Drive resume changes: export "John Caspers Resume (public)" over `public/john-caspers-resume.pdf` (tests check it has no mailto/tel links).

### Polish (Phase 4)
- Custom domain (e.g. `johncaspers.dev`) with HTTPS enforced.
- Privacy-friendly analytics (GoatCounter) or none.
- Profile README (`jackcaspers/jackcaspers`) linking to the site and latest posts.

## Recurring

- About one blog post a month.
- Quarterly content review: resume, projects, links.

## Done

- 2026-12-10: Personal website plan and roadmap (PR #1).
- 2026-12-10: Vite + React + TypeScript scaffold, layout, all pages, Markdown blog with drafts, Docker-based dev script (PR #2).
- 2026-12-11: SEO and social: per-page title, description, canonical and Open Graph text; Open Graph image; build-time `sitemap.xml` and `robots.txt`; first unit tests (`npm test`) (PR #4).
- 2026-12-11: RSS feed (`/feed.xml`) built from published posts, linked in the footer and `<head>`; dev server serves the generated files too (PR #5).
- 2026-12-11: Blog tag filtering (`/blog?tag=go`), linked post tags, and older/newer links on posts (PR #6).
- 2026-12-11: Lazy-load the post page so the Markdown renderer isn't in the main bundle: 156 → 108.5 KB gzipped (PR #7).
- 2026-12-11: Syntax highlighting for fenced code blocks (lowlight + 12 highlight.js grammars, site-palette colours for light and dark) (PR #8).
- 2026-12-11: Prerender every route to static HTML with per-page head tags; `404.html` is now the real not-found page (PR #9).
- 2026-12-11: Dependabot config: weekly grouped update PRs for npm and GitHub Actions (PR #11).
- 2026-12-11: CI workflow: lint, tests and build on every PR and push to `main`; Pages deploy job from `main`, skipped while the repo is private (PR #14).
- 2026-12-11: Page copy approved by Jack as is.
- 2026-12-11: Removed the Kafka project card (repo no longer exists) and dropped the plans for the deleted old repos and the geospatial showcase project (PR #15).
- 2026-12-11: Screenshot tooling: `scripts/screenshots.sh` (Playwright image in Docker, no network) saves light/dark, phone/desktop PNGs and fails on page errors (PR #16).
- 2026-12-11: Public resume PDF (no email or phone) at `/john-caspers-resume.pdf`, linked from Experience (PR #17).
- 2026-12-11: Draft of blog post 2, "Turning an old desktop into a Linux dev workstation" (`draft: true`) (PR #18).
- 2026-12-11: Page smoke test in CI: every page loads in light/dark at phone/desktop widths with no JS errors or failed requests; screenshots kept as a 7-day artifact (PR #19).
- 2026-12-11: Lighthouse audit (Performance, Accessibility, Best Practices, SEO all 100 on every page at phone and desktop widths) after fixing two accessibility issues: underlined links in running text, and h2 project-card titles on Projects (PR #20).
- 2026-12-11: Hydrate prerendered pages instead of re-rendering them (lazy post route loaded first, build-time footer year; falls back to a full render on 404.html or with a query string) (PR #21).
- 2026-12-11: Home city is now "Edina, MN" everywhere, matching the resume (PR #22).
- 2026-12-11: `/llms.txt` generated at build time (pages, published posts, projects, contact links) for Lighthouse's "Agentic browsing" check; ARD manifest skipped by decision (PR #23).
- 2026-12-11: Published post 1 (refreshed: prerendering, hydration, CI) and post 2 (sleep bug cut to a summary), both with an AI-assistance note; drafted post 3, the sleep-bug story; test that published posts only link to published posts (PR #24).
- 2026-12-11: Published post 3, "A black screen after sleep: chasing an NVIDIA resume hang", and linked it from post 2's sleep-bug summary (PR #25).
- 2026-12-11: AI-assistance note now comes from an `aiAssisted: true` front-matter flag (wording in `site.aiAssistedNote`), used on all three posts; test checks every post sets it (PR #26).

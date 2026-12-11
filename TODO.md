# To-do

The running list of what to work on next. [`PLAN.md`](PLAN.md) explains the goals and the reasoning behind each phase; this file is the working order.

## How to use this list

- **Start at the top of "Next up".** Take the first item that isn't waiting on someone.
- **When an item is done:** move it to "Done" with the date and PR number, and tick it in the `PLAN.md` roadmap if it's there.
- **New ideas** go in "Backlog". Promote them to "Next up" when they become the most useful thing to do.
- **Reorder freely.** Keep "Next up" short (about 5 items) so the next step is always obvious.
- 🙋 marks an item that needs you (a decision, a login or something only you can do).

## Next up

1. 🙋 **Fix the Kafka project link.** `src/data/projects.ts` links to `github.com/jackcaspers/kafka-5709`, but no repo with that name exists on this account (checked 2026-12-10). Find where it lives (another account?) and either update the link, bring the repo over, or drop the card.
2. 🙋 **Review and approve all page copy** (Home, About, Experience, Projects) and the draft first post.
3. 🙋 **Public resume PDF** (no phone number or email) in `public/`, linked from Experience. Needs a public version exported from the Drive resume.
4. **Screenshot tooling for visual checks.** Nightly sessions have no working browser, so nothing has been checked by eye. Add a script that runs a headless browser in Docker (e.g. the official Playwright image, pinned) against `npm run preview` and saves light- and dark-mode screenshots of chosen routes at phone (390 px) and desktop (1280 px) widths. From then on, every PR that changes how a page looks gets screenshots in a `screenshots` branch, linked from the PR and the questions issue (requested by Jack 2026-12-11).
5. **Hydrate prerendered pages** (`hydrateRoot`) instead of re-rendering over them, for a faster first interaction. Needs the lazy post route loaded before hydrating, and the footer year to match the build (or be rendered client-side only).

## Then: launch (Phase 1)

- Check on a phone and in dark mode; run Lighthouse (target 95+ in every category).
- 🙋 Make the repo public and set the Pages source to **GitHub Actions** → site goes live. The CI workflow's deploy job is ready and runs on the next push to `main` once the repo is public.
- 🙋 Add the site URL to the GitHub profile, LinkedIn and resume.

## Backlog

### Blog (Phase 2)
- Publish the first post, "Rebuilding my personal site with React" (draft written).
- Post 2: setting up a Linux dev workstation (Kubuntu, Tailscale, backups, NVIDIA sleep fix).
- Post 3: a general Go or Kafka topic, e.g. designing a multi-stage pipeline.

### Projects (Phase 3)
- 🙋 Find the older repos named in `PLAN.md` (`horse-show-scheduler`, `portfolio-site`, `test-map-explorer-vibe`); like `kafka-5709`, they aren't on this account. Then scan for secrets, polish, write READMEs and make the best ones public.
- Build 1–2 new showcase projects that match the resume (e.g. a small Go service with a geospatial angle).
- Add Shared Table as a project card once it's far enough along to show.
- Screenshots on project cards.

### Polish (Phase 4)
- Custom domain (e.g. `johncaspers.dev`) with HTTPS enforced.
- Privacy-friendly analytics (GoatCounter) or none.
- Profile README (`jackcaspers/jackcaspers`) linking to the site and latest posts.

### Housekeeping
- Delete the merged `plan/site-roadmap` branch on GitHub.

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

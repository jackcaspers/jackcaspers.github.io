export const site = {
  name: 'John Caspers',
  role: 'Senior Software Engineer',
  location: 'Edina, MN',
  headline: 'I build Go services, event pipelines, geospatial systems and agentic AI.',
  // Canonical address used in sitemap.xml, robots.txt, canonical links and
  // Open Graph tags. Change it here (only) when a custom domain is added.
  url: 'https://jackcaspers.github.io',
  description:
    'John Caspers is a senior software engineer in Edina, MN, building Go services, Kafka pipelines, geospatial systems and agentic AI.',
  // Public resume (no email or phone), exported from the Google Doc
  // "John Caspers Resume (public)". Replace the file in public/ to update it.
  resumePdf: '/john-caspers-resume.pdf',
  // Shown below every post with `aiAssisted: true` in its front matter.
  aiAssistedNote: 'This post was drafted with AI assistance and reviewed and edited by me.',
  links: {
    github: 'https://github.com/jackcaspers',
    linkedin: 'https://www.linkedin.com/in/john-a-caspers/',
  },
} as const

/** Sets the document title for a page, e.g. "About · John Caspers". */
export function pageTitle(page?: string): string {
  return page ? `${page} · ${site.name}` : `${site.name} · ${site.role}`
}

export const site = {
  name: 'John Caspers',
  role: 'Senior Software Engineer',
  location: 'Minneapolis, MN',
  headline: 'I build Go services, event pipelines, geospatial systems and agentic AI.',
  links: {
    github: 'https://github.com/jackcaspers',
    linkedin: 'https://www.linkedin.com/in/john-a-caspers/',
  },
} as const

/** Sets the document title for a page, e.g. "About · John Caspers". */
export function pageTitle(page?: string): string {
  return page ? `${page} · ${site.name}` : `${site.name} · ${site.role}`
}

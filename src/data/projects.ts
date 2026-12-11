export type Project = {
  name: string
  summary: string
  tags: string[]
  repo?: string
  demo?: string
  featured?: boolean
}

export const projects: Project[] = [
  {
    name: 'jackcaspers.github.io',
    summary:
      'This website: a React and TypeScript single-page app built with Vite, with a Markdown-powered blog, hosted on GitHub Pages.',
    tags: ['React', 'TypeScript', 'Vite'],
    repo: 'https://github.com/jackcaspers/jackcaspers.github.io',
    demo: 'https://jackcaspers.github.io/',
    featured: true,
  },
]

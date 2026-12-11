import type { Project } from '../data/projects'
import { ArrowIcon } from './Icons'
import { Tags } from './Tags'

type Props = {
  project: Project
  /** h2 where the cards sit right under the page's h1, h3 under a section's h2. */
  headingLevel?: 2 | 3
}

export function ProjectCard({ project, headingLevel = 3 }: Props) {
  const Heading = headingLevel === 2 ? 'h2' : 'h3'
  return (
    <article className="card">
      <Heading className="card-title">{project.name}</Heading>
      <p>{project.summary}</p>
      <Tags tags={project.tags} />
      <p className="card-links">
        {project.repo && (
          <a href={project.repo} target="_blank" rel="noopener">
            Code <ArrowIcon />
          </a>
        )}
        {project.demo && (
          <a href={project.demo} target="_blank" rel="noopener">
            Live <ArrowIcon />
          </a>
        )}
      </p>
    </article>
  )
}

import type { Project } from '../data/projects'
import { ArrowIcon } from './Icons'
import { Tags } from './Tags'

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="card">
      <h3 className="card-title">{project.name}</h3>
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

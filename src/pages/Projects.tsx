import { ProjectCard } from '../components/ProjectCard'
import { projects } from '../data/projects'
import { pageTitle } from '../data/site'

export function Projects() {
  return (
    <>
      <title>{pageTitle('Projects')}</title>
      <h1>Projects</h1>
      <p className="lede">Things I’ve built outside of work, with links to the code.</p>
      <div className="card-grid">
        {projects.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </>
  )
}

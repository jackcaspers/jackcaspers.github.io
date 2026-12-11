import { PageMeta } from '../components/PageMeta'
import { ProjectCard } from '../components/ProjectCard'
import { projects } from '../data/projects'

export function Projects() {
  return (
    <>
      <PageMeta
        title="Projects"
        description="Projects John Caspers has built outside of work, with links to the code."
        path="/projects"
      />
      <h1>Projects</h1>
      <p className="lede">Things I’ve built outside of work, with links to the code.</p>
      <div className="card-grid">
        {projects.map((project) => (
          <ProjectCard key={project.name} project={project} headingLevel={2} />
        ))}
      </div>
    </>
  )
}

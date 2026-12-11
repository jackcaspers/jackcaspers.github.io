import { Link } from 'react-router'
import { SocialLinks } from '../components/Layout'
import { PageMeta } from '../components/PageMeta'
import { PostList } from '../components/PostList'
import { ProjectCard } from '../components/ProjectCard'
import { projects } from '../data/projects'
import { site } from '../data/site'
import { posts } from '../lib/posts'

export function Home() {
  const featured = projects.filter((p) => p.featured).slice(0, 3)
  const recent = posts.slice(0, 3)

  return (
    <>
      <PageMeta description={site.description} path="/" />

      <section className="hero">
        <p className="eyebrow mono">
          {site.role} · {site.location}
        </p>
        <h1>{site.name}</h1>
        <p className="lede">{site.headline}</p>
        <p>
          I’m a senior software engineer at Shipt, a Target subsidiary, working on last-mile
          delivery: Go microservices, high-throughput Kafka pipelines, geospatial tooling and
          multi-agent AI systems. Before that I built data-heavy React and Python apps in fintech,
          and shipped web and mobile apps for 30+ agency clients.
        </p>
        <SocialLinks />
      </section>

      <section aria-labelledby="featured-projects">
        <div className="section-head">
          <h2 id="featured-projects">Featured projects</h2>
          <Link to="/projects" className="mono">
            All projects →
          </Link>
        </div>
        <div className="card-grid">
          {featured.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </section>

      <section aria-labelledby="recent-writing">
        <div className="section-head">
          <h2 id="recent-writing">Recent writing</h2>
          <Link to="/blog" className="mono">
            All posts →
          </Link>
        </div>
        <PostList posts={recent} />
      </section>
    </>
  )
}

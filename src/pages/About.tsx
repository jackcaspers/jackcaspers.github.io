import { Link } from 'react-router'
import { PageMeta } from '../components/PageMeta'
import { skills } from '../data/experience'

export function About() {
  return (
    <article className="prose">
      <PageMeta
        title="About"
        description="About John Caspers, a software engineer in Edina, MN, who builds Go services, event pipelines, geospatial tools and multi-agent AI."
        path="/about"
      />
      <h1>About</h1>
      <p>
        I’m a software engineer in Edina, Minnesota, with about seven years of experience building
        backend systems and web applications. Today I’m a senior engineer at Shipt, where I work on
        the systems behind Target’s last-mile delivery: Go services, event pipelines, geospatial
        analysis and, more recently, multi-agent AI.
      </p>
      <p>
        I like problems where data, maps and real-world logistics meet, and I care about the
        unglamorous parts that keep systems healthy: tests, monitoring, clear code review and
        sensible CI. I also enjoy mentoring and helping teams raise their engineering standards.
      </p>
      <p>
        I studied at the University of Minnesota, where I earned a B.S. in Computer Science and an
        M.S. in Software Engineering. See <Link to="/experience">Experience</Link> for the details.
      </p>

      <h2>Things I work with</h2>
      <dl className="skills">
        {skills.map(({ group, items }) => (
          <div key={group}>
            <dt className="mono">{group}</dt>
            <dd>{items.join(' · ')}</dd>
          </div>
        ))}
      </dl>
    </article>
  )
}

import { PageMeta } from '../components/PageMeta'
import { education, jobs } from '../data/experience'
import { site } from '../data/site'

export function Experience() {
  return (
    <>
      <PageMeta
        title="Experience"
        description="John Caspers’s experience: senior software engineer at Shipt (a Target subsidiary), earlier roles in fintech and agency web development, and a B.S. and M.S. from the University of Minnesota."
        path="/experience"
      />
      <h1>Experience</h1>
      <p className="lede">
        Also as a one-page{' '}
        <a href={site.resumePdf} type="application/pdf">
          resume (PDF)
        </a>
        .
      </p>

      <ol className="timeline">
        {jobs.map((job) => (
          <li key={job.company} className="job">
            <h2 className="job-company">
              {job.company}
              {job.note && <span className="muted"> ({job.note})</span>}
            </h2>
            <p className="mono muted small">{job.location}</p>
            {job.roles.map((role) => (
              <section key={role.title} className="role">
                <div className="role-head">
                  <h3>{role.title}</h3>
                  <p className="mono muted small">
                    {role.start} – {role.end}
                  </p>
                </div>
                <ul>
                  {role.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </section>
            ))}
          </li>
        ))}
      </ol>

      <h2>Education</h2>
      <ul className="plain-list">
        {education.map((e) => (
          <li key={e.degree}>
            <strong>{e.degree}</strong>
            <span className="muted">, {e.school}</span>
          </li>
        ))}
      </ul>
    </>
  )
}

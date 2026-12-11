import { Link } from 'react-router'
import { PageMeta } from '../components/PageMeta'

export function NotFound() {
  return (
    <section className="not-found">
      <PageMeta title="Page not found" description="That page doesn’t exist, or it has moved." />
      <meta name="robots" content="noindex" />
      <p className="eyebrow mono">404</p>
      <h1>Page not found</h1>
      <p className="lede">That page doesn’t exist, or it has moved.</p>
      <p>
        <Link to="/">← Back home</Link>
      </p>
    </section>
  )
}

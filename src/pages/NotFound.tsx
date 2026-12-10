import { Link } from 'react-router'
import { pageTitle } from '../data/site'

export function NotFound() {
  return (
    <section className="not-found">
      <title>{pageTitle('Page not found')}</title>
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

import { Link, NavLink, Outlet, ScrollRestoration } from 'react-router'
import { site } from '../data/site'
import { FEED_PATH } from '../lib/feed'
import { GitHubIcon, LinkedInIcon, RssIcon } from './Icons'

const YEAR = new Date().getFullYear()

const nav = [
  { to: '/about', label: 'About' },
  { to: '/experience', label: 'Experience' },
  { to: '/projects', label: 'Projects' },
  { to: '/blog', label: 'Blog' },
]

export function Layout() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header container">
        <Link to="/" className="site-name">
          {site.name}
        </Link>
        <nav aria-label="Main">
          <ul className="nav-list">
            {nav.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to}>{item.label}</NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main id="main" className="container">
        <Outlet />
      </main>

      <footer className="site-footer container">
        <p className="mono muted">
          © {YEAR} {site.name}
        </p>
        <SocialLinks rss />
      </footer>
      <ScrollRestoration />
    </>
  )
}

/** GitHub and LinkedIn links, plus the RSS feed when `rss` is set (footer only). */
export function SocialLinks({ rss = false }: { rss?: boolean }) {
  return (
    <ul className="social">
      <li>
        <a href={site.links.github} rel="me noopener" target="_blank">
          <GitHubIcon /> GitHub
        </a>
      </li>
      <li>
        <a href={site.links.linkedin} rel="me noopener" target="_blank">
          <LinkedInIcon /> LinkedIn
        </a>
      </li>
      {rss && (
        <li>
          <a href={FEED_PATH} type="application/rss+xml">
            <RssIcon /> RSS
          </a>
        </li>
      )}
    </ul>
  )
}

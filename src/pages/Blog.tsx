import { Link, useSearchParams } from 'react-router'
import { PageMeta } from '../components/PageMeta'
import { PostList } from '../components/PostList'
import { filterByTag, tagCounts, tagUrl } from '../lib/postNav'
import { posts } from '../lib/posts'

export function Blog() {
  const [params] = useSearchParams()
  const tag = params.get('tag')
  const tags = tagCounts(posts)
  const shown = filterByTag(posts, tag)

  return (
    <>
      <PageMeta
        title={tag ? `Posts tagged “${tag}”` : 'Blog'}
        description="John Caspers writes about software engineering, Go, data pipelines and what he’s learning."
        path="/blog"
      />
      <h1>Blog</h1>
      <p className="lede">Notes on software engineering, Go, data pipelines and whatever I’m learning.</p>

      {tags.length > 1 && (
        <nav aria-label="Filter posts by tag" className="tag-filter">
          <ul className="tags">
            <li>
              <Link to={tagUrl()} className="tag tag-link" aria-current={tag ? undefined : 'page'}>
                all
              </Link>
            </li>
            {tags.map(({ tag: t, count }) => (
              <li key={t}>
                <Link to={tagUrl(t)} className="tag tag-link" aria-current={t === tag ? 'page' : undefined}>
                  {t} <span className="muted">{count}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {tag && (
        <p className="muted" role="status">
          {shown.length === 1 ? '1 post' : `${shown.length} posts`} tagged “{tag}”.{' '}
          <Link to={tagUrl()}>Show all posts</Link>
        </p>
      )}

      <PostList posts={shown} empty={tag ? 'No posts with that tag.' : undefined} />
    </>
  )
}

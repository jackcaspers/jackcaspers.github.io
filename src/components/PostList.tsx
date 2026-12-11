import { Link } from 'react-router'
import { formatDate, type Post } from '../lib/posts'

type Props = {
  posts: Post[]
  /** Shown when there are no posts. */
  empty?: string
}

export function PostList({ posts, empty = 'No posts yet. The first one is on its way.' }: Props) {
  if (posts.length === 0) {
    return <p className="muted">{empty}</p>
  }
  return (
    <ul className="post-list">
      {posts.map((post) => (
        <li key={post.slug}>
          <time className="mono muted" dateTime={post.date}>
            {formatDate(post.date)}
          </time>
          <div>
            <Link to={`/blog/${post.slug}`} className="post-link">
              {post.title}
              {post.draft && <span className="draft-badge">draft</span>}
            </Link>
            {post.summary && <p className="muted">{post.summary}</p>}
          </div>
        </li>
      ))}
    </ul>
  )
}

import Markdown, { type Options } from 'react-markdown'
import { Link, useParams } from 'react-router'
import remarkGfm from 'remark-gfm'
import { PageMeta } from '../components/PageMeta'
import { Tags } from '../components/Tags'
import { site } from '../data/site'
import { rehypeHighlightCode } from '../lib/highlight'
import { adjacentPosts } from '../lib/postNav'
import { formatDate, getPost, posts } from '../lib/posts'
import { NotFound } from './NotFound'

// Highlight fenced code blocks that name a language (```go).
const REHYPE_PLUGINS: Options['rehypePlugins'] = [rehypeHighlightCode]

export function Post() {
  const { slug = '' } = useParams()
  const post = getPost(slug)
  if (!post) return <NotFound />
  const { newer, older } = adjacentPosts(posts, post.slug)

  return (
    <article className="prose">
      <PageMeta
        title={post.title}
        description={post.summary || site.description}
        path={`/blog/${post.slug}`}
      />
      <header className="post-header">
        <p className="mono muted small">
          <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readingMinutes} min read
          {post.draft && <span className="draft-badge">draft</span>}
        </p>
        <h1>{post.title}</h1>
        <Tags tags={post.tags} linked />
      </header>
      <Markdown remarkPlugins={[remarkGfm]} rehypePlugins={REHYPE_PLUGINS}>
        {post.body}
      </Markdown>
      {post.aiAssisted && (
        <p className="ai-note">
          <em>{site.aiAssistedNote}</em>
        </p>
      )}
      {(newer || older) && (
        <nav aria-label="More posts" className="post-nav">
          {older && (
            <Link to={`/blog/${older.slug}`} rel="prev" className="post-nav-older">
              <span className="mono muted small">← Older</span>
              {older.title}
            </Link>
          )}
          {newer && (
            <Link to={`/blog/${newer.slug}`} rel="next" className="post-nav-newer">
              <span className="mono muted small">Newer →</span>
              {newer.title}
            </Link>
          )}
        </nav>
      )}
      <p className="back-link">
        <Link to="/blog" className="mono">
          ← All posts
        </Link>
      </p>
    </article>
  )
}

import Markdown from 'react-markdown'
import { Link, useParams } from 'react-router'
import remarkGfm from 'remark-gfm'
import { PageMeta } from '../components/PageMeta'
import { Tags } from '../components/Tags'
import { site } from '../data/site'
import { formatDate, getPost } from '../lib/posts'
import { NotFound } from './NotFound'

export function Post() {
  const { slug = '' } = useParams()
  const post = getPost(slug)
  if (!post) return <NotFound />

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
        <Tags tags={post.tags} />
      </header>
      <Markdown remarkPlugins={[remarkGfm]}>{post.body}</Markdown>
      <p className="back-link">
        <Link to="/blog" className="mono">
          ← All posts
        </Link>
      </p>
    </article>
  )
}

import { PageMeta } from '../components/PageMeta'
import { PostList } from '../components/PostList'
import { posts } from '../lib/posts'

export function Blog() {
  return (
    <>
      <PageMeta
        title="Blog"
        description="John Caspers writes about software engineering, Go, data pipelines and what he’s learning."
        path="/blog"
      />
      <h1>Blog</h1>
      <p className="lede">Notes on software engineering, Go, data pipelines and whatever I’m learning.</p>
      <PostList posts={posts} />
    </>
  )
}

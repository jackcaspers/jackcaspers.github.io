import { PostList } from '../components/PostList'
import { pageTitle } from '../data/site'
import { posts } from '../lib/posts'

export function Blog() {
  return (
    <>
      <title>{pageTitle('Blog')}</title>
      <h1>Blog</h1>
      <p className="lede">Notes on software engineering, Go, data pipelines and whatever I’m learning.</p>
      <PostList posts={posts} />
    </>
  )
}

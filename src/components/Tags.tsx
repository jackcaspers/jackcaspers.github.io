import { Link } from 'react-router'
import { tagUrl } from '../lib/postNav'

type Props = {
  tags: string[]
  /** Link each tag to the blog index filtered by that tag (posts only, not project stacks). */
  linked?: boolean
}

export function Tags({ tags, linked = false }: Props) {
  if (tags.length === 0) return null
  return (
    <ul className="tags" aria-label="Tags">
      {tags.map((tag) =>
        linked ? (
          <li key={tag}>
            <Link to={tagUrl(tag)} className="tag tag-link">
              {tag}
            </Link>
          </li>
        ) : (
          <li key={tag} className="tag">
            {tag}
          </li>
        ),
      )}
    </ul>
  )
}

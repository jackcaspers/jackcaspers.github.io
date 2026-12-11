import { createContext } from 'react'
import type { HeadMeta } from '../lib/prerender'

/** Set only while prerendering: receives the page's head tags (src/entry-server.tsx). */
export const MetaContext = createContext<((meta: HeadMeta) => void) | null>(null)

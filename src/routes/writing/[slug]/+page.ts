import { error } from '@sveltejs/kit'
import type { PostMeta } from '#lib/utils/posts'
import type { PageLoad } from './$types'

// Static import cannot work here: the module path is user-selected at request
// Time (one .md file per slug). Vite's glob-based dynamic import is the
// Documented mdsvex pattern; the template literal is constrained to
// ../../../posts/*.md at build time.
export const load: PageLoad = async ({ params }) => {
  try {
    const md = await import(`../../../posts/${params.slug}.md`)
    const meta: PostMeta = md.metadata
    if (meta.published) {
      return {
        content: md.default,
        meta
      }
    }
  } catch {
    // Missing or invalid post files fall through to the 404 below.
  }
  return error(404, 'post not found')
}

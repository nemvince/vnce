import { error } from '@sveltejs/kit'
import type { PageLoad } from './$types'
import type { PostMeta } from '#lib/utils/posts'

// Static import cannot work here: the module path is user-selected at request
// Time (one .md file per slug). Vite's glob-based dynamic import is the
// Documented mdsvex pattern; the template literal is constrained to
// ../../../posts/*.md at build time.
export const load: PageLoad = async ({ params }) => {
  try {
    const md = await import(`../../../posts/${params.slug}.md`)
    const post = {
      content: md.default,
      meta: md.metadata as PostMeta
    }
    if (post.meta.published) {
      return post
    }
  } catch {}
  error(404, 'post not found')
}

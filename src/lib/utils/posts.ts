export interface PostMeta {
  title: string
  date: string
  description?: string
  published: boolean
  slug: string
}

export const getPosts = (): PostMeta[] => {
  const files = import.meta.glob('/src/posts/*.md', { eager: true })
  const posts: PostMeta[] = []

  for (const [path, file] of Object.entries(files)) {
    const slug = path.split('/').pop()?.replace('.md', '')
    if (file && typeof file === 'object' && 'metadata' in file && slug) {
      const meta = file.metadata as Omit<PostMeta, 'slug'>
      if (meta.published) {
        posts.push({ ...meta, slug })
      }
    }
  }

  return posts.sort((left, right) => new Date(right.date).getTime() - new Date(left.date).getTime())
}

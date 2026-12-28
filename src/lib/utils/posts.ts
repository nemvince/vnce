const isPostMeta = (value: unknown): value is Omit<PostMeta, 'slug'> =>
  typeof value === 'object' &&
  value !== null &&
  'title' in value &&
  typeof value.title === 'string' &&
  'date' in value &&
  typeof value.date === 'string' &&
  'published' in value &&
  typeof value.published === 'boolean' &&
  (!('description' in value) || typeof value.description === 'string')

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
    if (
      file &&
      typeof file === 'object' &&
      'metadata' in file &&
      slug &&
      isPostMeta(file.metadata)
    ) {
      if (file.metadata.published) {
        posts.push({ ...file.metadata, slug })
      }
    }
  }

  return posts.sort((left, right) => new Date(right.date).getTime() - new Date(left.date).getTime())
}

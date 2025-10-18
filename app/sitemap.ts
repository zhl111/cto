import { MetadataRoute } from 'next'
import { SITE } from '@/lib/site'
import { getAllPosts } from '@/lib/posts'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getAllPosts()
  const postEntries = posts.map((p) => ({
    url: `${SITE.url}/blog/${p.slug}`,
    lastModified: new Date(p.frontmatter.date)
  }))
  return [
    {
      url: SITE.url,
      lastModified: new Date()
    },
    {
      url: `${SITE.url}/blog`,
      lastModified: new Date()
    },
    ...postEntries
  ]
}

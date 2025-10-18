import Link from 'next/link'
import { getAllPosts } from '@/lib/posts'

export default async function HomePage() {
  const posts = await getAllPosts()
  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold">最新文章</h1>
      <ul className="space-y-6">
        {posts.map(p => (
          <li key={p.slug}>
            <article>
              <h2 className="text-xl font-semibold">
                <Link href={`/blog/${p.slug}`} className="hover:underline">{p.frontmatter.title}</Link>
              </h2>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{new Date(p.frontmatter.date).toLocaleDateString('zh-CN')} · {p.readingTime.text}</p>
              <p className="mt-2 text-gray-700 dark:text-gray-300">{p.frontmatter.description}</p>
            </article>
          </li>
        ))}
      </ul>
    </div>
  )
}

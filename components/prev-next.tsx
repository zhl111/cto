import Link from 'next/link'
import type { Post } from '@/lib/posts'

export default function PrevNext({ prev, next }: { prev: Post | null, next: Post | null }) {
  if (!prev && !next) return null
  return (
    <div className="mt-12 grid grid-cols-1 gap-4 border-t pt-6 sm:grid-cols-2">
      {prev ? (
        <Link href={`/blog/${prev.slug}`} className="group block rounded border p-4 hover:bg-gray-50 dark:hover:bg-gray-900">
          <div className="text-xs text-gray-500">上一篇</div>
          <div className="mt-1 font-medium group-hover:underline">{prev.frontmatter.title}</div>
        </Link>
      ) : <div />}
      {next ? (
        <Link href={`/blog/${next.slug}`} className="group block rounded border p-4 hover:bg-gray-50 dark:hover:bg-gray-900">
          <div className="text-xs text-gray-500">下一篇</div>
          <div className="mt-1 font-medium group-hover:underline">{next.frontmatter.title}</div>
        </Link>
      ) : <div />}
    </div>
  )
}

import React from 'react'
import type { Heading } from '@/lib/posts'
import clsx from 'clsx'

export function TableOfContents({ headings }: { headings: Heading[] }) {
  if (!headings.length) return null
  const items = headings.filter(h => h.depth <= 3)
  return (
    <nav aria-label="目录" className="text-sm">
      <div className="mb-2 font-medium text-gray-700 dark:text-gray-300">目录</div>
      <ul className="space-y-1 border-l pl-3">
        {items.map((h) => (
          <li key={h.id} className={clsx({ 'pl-2': h.depth === 3 })}>
            <a href={`#${h.id}`} className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white">
              {h.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

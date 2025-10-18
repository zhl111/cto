"use client"

import { usePathname } from 'next/navigation'
import { SITE } from '@/lib/site'

export default function ShareButtons({ title }: { title: string }) {
  const pathname = usePathname()
  const url = `${SITE.url}${pathname}`
  const text = encodeURIComponent(title)
  const share = [
    { name: 'Twitter', href: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${text}` },
    { name: 'LinkedIn', href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}` },
    { name: 'Facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}` },
    { name: '复制链接', href: url }
  ]

  const onClick = (e: React.MouseEvent, s: typeof share[number]) => {
    if (s.name === '复制链接') {
      e.preventDefault()
      navigator.clipboard.writeText(url)
    }
  }

  return (
    <div className="flex flex-wrap gap-2">
      {share.map((s) => (
        <a
          key={s.name}
          onClick={(e) => onClick(e, s)}
          href={s.href}
          target={s.name === '复制链接' ? undefined : '_blank'}
          rel="noreferrer"
          className="rounded border px-3 py-1 text-sm hover:bg-gray-100 dark:hover:bg-gray-800"
        >
          {s.name}
        </a>
      ))}
    </div>
  )
}

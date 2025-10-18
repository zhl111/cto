import Link from 'next/link'
import { SITE } from '@/lib/site'

export default function Footer() {
  return (
    <footer className="mt-16 border-t py-10">
      <div className="mx-auto max-w-3xl px-4 text-sm text-gray-500 dark:text-gray-400">
        <p>© {new Date().getFullYear()} {SITE.name}. 保留所有权利。</p>
        <p className="mt-2">构建于 Next.js + MDX</p>
        <p className="mt-2">订阅 <Link href="/rss.xml" className="underline">RSS</Link></p>
      </div>
    </footer>
  )
}

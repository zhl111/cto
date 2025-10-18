import Link from 'next/link'
import { ThemeToggle } from './theme-toggle'

export default function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-white/80 backdrop-blur dark:bg-black/50">
      <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4">
        <Link href="/" className="font-semibold">ctolab</Link>
        <nav className="flex items-center gap-4">
          <Link href="/blog" className="text-sm text-gray-600 hover:text-black dark:text-gray-300 dark:hover:text-white">博客</Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  )
}

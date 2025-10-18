"use client"

import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'

export function ThemeToggle() {
  const { theme, setTheme, systemTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  if (!mounted) return null
  const current = theme === 'system' ? systemTheme : theme
  return (
    <button
      aria-label="切换主题"
      className="rounded border px-2 py-1 text-sm hover:bg-gray-100 dark:hover:bg-gray-800"
      onClick={() => setTheme(current === 'dark' ? 'light' : 'dark')}
    >
      {current === 'dark' ? '☀️' : '🌙'}
    </button>
  )
}

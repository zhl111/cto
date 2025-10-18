import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { SITE } from '@/lib/site'
import { ThemeProvider } from '@/components/theme-provider'
import Header from '@/components/header'
import Footer from '@/components/footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.name,
    template: `%s · ${SITE.name}`
  },
  description: SITE.description,
  applicationName: SITE.name,
  alternates: {
    types: {
      'application/rss+xml': '/rss.xml'
    }
  },
  openGraph: {
    siteName: SITE.name,
    type: 'website',
    locale: SITE.locale,
    url: SITE.url,
    title: SITE.name,
    description: SITE.description
  },
  twitter: {
    card: 'summary_large_image',
    site: SITE.twitter,
    creator: SITE.twitter
  }
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body className={`${inter.className} bg-white text-gray-900 antialiased dark:bg-black dark:text-gray-100`}>
        <ThemeProvider>
          <Header />
          <main className="mx-auto max-w-3xl px-4 py-10">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}

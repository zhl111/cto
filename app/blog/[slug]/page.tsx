import { getAllSlugs, getPostBySlug, getPrevNext } from '@/lib/posts'
import MDXRenderer from '@/components/mdx-renderer'
import { TableOfContents } from '@/components/toc'
import ShareButtons from '@/components/share'
import PrevNext from '@/components/prev-next'
import type { Metadata } from 'next'
import { SITE } from '@/lib/site'

export async function generateStaticParams() {
  const slugs = await getAllSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = await getPostBySlug(params.slug)
  const url = `${SITE.url}/blog/${post.slug}`
  const images = post.frontmatter.cover
    ? [{ url: post.frontmatter.cover }]
    : [{ url: `/api/og?title=${encodeURIComponent(post.frontmatter.title)}` }]

  return {
    title: post.frontmatter.title,
    description: post.frontmatter.description,
    alternates: {
      canonical: post.frontmatter.canonicalUrl ?? url
    },
    openGraph: {
      type: 'article',
      title: post.frontmatter.title,
      description: post.frontmatter.description,
      url,
      images,
      publishedTime: new Date(post.frontmatter.date).toISOString(),
      authors: [SITE.author.name]
    },
    twitter: {
      card: 'summary_large_image',
      title: post.frontmatter.title,
      description: post.frontmatter.description,
      images
    }
  }
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = await getPostBySlug(params.slug)
  const { prev, next } = await getPrevNext(params.slug)
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.frontmatter.title,
    description: post.frontmatter.description,
    datePublished: new Date(post.frontmatter.date).toISOString(),
    dateModified: new Date(post.frontmatter.date).toISOString(),
    image: post.frontmatter.cover ? [post.frontmatter.cover] : undefined,
    author: [{ '@type': 'Person', name: SITE.author.name, url: SITE.author.url }],
    mainEntityOfPage: `${SITE.url}/blog/${post.slug}`
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_280px]">
      <article>
        <header className="mb-6">
          <h1 className="mb-2 text-3xl font-bold leading-tight">{post.frontmatter.title}</h1>
          <div className="text-sm text-gray-600 dark:text-gray-400">
            <time dateTime={post.frontmatter.date}>{new Date(post.frontmatter.date).toLocaleDateString('zh-CN')}</time>
            <span className="mx-2">·</span>
            <span>{post.readingTime.text}</span>
          </div>
        </header>
        <div className="mb-6 lg:hidden">
          <details className="rounded border p-4">
            <summary className="cursor-pointer select-none text-sm">展开目录</summary>
            <div className="mt-2"><TableOfContents headings={post.headings} /></div>
          </details>
        </div>
        <MDXRenderer source={post.content} />
        <div className="mt-10">
          <ShareButtons title={post.frontmatter.title} />
        </div>
        <PrevNext prev={prev} next={next} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </article>
      <aside className="hidden lg:block">
        <div className="sticky top-24">
          <TableOfContents headings={post.headings} />
        </div>
      </aside>
    </div>
  )
}

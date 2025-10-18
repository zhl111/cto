import { MDXRemote } from 'next-mdx-remote/rsc'
import remarkGfm from 'remark-gfm'
import remarkFootnotes from 'remark-footnotes'
import rehypeSlug from 'rehype-slug'
import rehypeAutolinkHeadings from 'rehype-autolink-headings'
import rehypePrism from 'rehype-prism-plus'
import React from 'react'

const components = {
  // You can map custom components here
}

export default function MDXRenderer({ source }: { source: string }) {
  return (
    <div className="prose prose-slate max-w-none dark:prose-invert">
      {/* @ts-expect-error async mdx rsc */}
      <MDXRemote
        source={source}
        options={{
          mdxOptions: {
            remarkPlugins: [
              [remarkGfm, { singleTilde: false }],
              [remarkFootnotes, { inlineNotes: true }]
            ],
            rehypePlugins: [
              rehypeSlug,
              [rehypeAutolinkHeadings, { behavior: 'append' }],
              [rehypePrism, { showLineNumbers: true }]
            ]
          }
        }}
        components={components as any}
      />
    </div>
  )
}

import { NextResponse } from 'next/server'
import { SITE } from '@/lib/site'
import { getAllPosts } from '@/lib/posts'

export const revalidate = 3600

export async function GET() {
  const posts = await getAllPosts()
  const items = posts
    .map((p) => {
      return `
      <item>
        <title><![CDATA[${p.frontmatter.title}]]></title>
        <link>${SITE.url}/blog/${p.slug}</link>
        <guid>${SITE.url}/blog/${p.slug}</guid>
        <pubDate>${new Date(p.frontmatter.date).toUTCString()}</pubDate>
        <description><![CDATA[${p.frontmatter.description}]]></description>
      </item>`
    })
    .join('\n')

  const xml = `<?xml version="1.0" encoding="UTF-8" ?>
  <rss version="2.0">
    <channel>
      <title><![CDATA[${SITE.name}]]></title>
      <link>${SITE.url}</link>
      <description><![CDATA[${SITE.description}]]></description>
      ${items}
    </channel>
  </rss>`

  return new NextResponse(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8'
    }
  })
}

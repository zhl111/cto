import fs from 'node:fs/promises'
import path from 'node:path'
import matter from 'gray-matter'
import readingTime from 'reading-time'
import { unified } from 'unified'
import remarkParse from 'remark-parse'
import remarkMdx from 'remark-mdx'
import { visit } from 'unist-util-visit'
import GithubSlugger from 'github-slugger'

export type Frontmatter = {
  title: string
  description: string
  tags?: string[]
  date: string
  cover?: string
  readingTime?: string
  canonicalUrl?: string
}

export type Heading = {
  depth: number
  text: string
  id: string
}

export type Post = {
  slug: string
  frontmatter: Frontmatter
  content: string
  headings: Heading[]
  readingTime: {
    text: string
    minutes: number
    time: number
    words: number
  }
}

const CONTENT_DIR = path.join(process.cwd(), 'content', 'posts')

export async function getAllSlugs() {
  const files = await fs.readdir(CONTENT_DIR)
  return files.filter(f => f.endsWith('.mdx')).map(f => f.replace(/\.mdx$/, ''))
}

export function slugToPath(slug: string) {
  return path.join(CONTENT_DIR, `${slug}.mdx`)
}

async function extractHeadings(markdown: string): Promise<Heading[]> {
  const tree = unified().use(remarkParse).use(remarkMdx).parse(markdown)
  const headings: Heading[] = []
  const slugger = new GithubSlugger()
  visit(tree, 'heading', (node: any) => {
    const depth = node.depth
    let text = ''
    node.children.forEach((c: any) => {
      if (c.type === 'text') text += c.value
      if (c.type === 'inlineCode') text += c.value
    })
    const id = slugger.slug(text)
    headings.push({ depth, text, id })
  })
  return headings
}

export async function getPostBySlug(slug: string): Promise<Post> {
  const filePath = slugToPath(slug)
  const raw = await fs.readFile(filePath, 'utf-8')
  const { content, data } = matter(raw)
  const rt = readingTime(content)
  const headings = await extractHeadings(content)
  return {
    slug,
    frontmatter: {
      ...(data as Frontmatter),
      readingTime: rt.text
    },
    content,
    headings,
    readingTime: rt
  }
}

export async function getAllPosts(): Promise<Post[]> {
  const slugs = await getAllSlugs()
  const posts = await Promise.all(slugs.map(getPostBySlug))
  return posts.sort((a, b) => +new Date(b.frontmatter.date) - +new Date(a.frontmatter.date))
}

export async function getPrevNext(slug: string) {
  const posts = await getAllPosts()
  const i = posts.findIndex(p => p.slug === slug)
  return {
    prev: i > 0 ? posts[i - 1] : null,
    next: i >= 0 && i < posts.length - 1 ? posts[i + 1] : null
  }
}

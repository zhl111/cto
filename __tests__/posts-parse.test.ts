import { getPostBySlug } from '@/lib/posts'
import fs from 'node:fs'
import path from 'node:path'

describe('posts parser', () => {
  it('parses frontmatter and headings', async () => {
    const slug = 'model-collapse'
    const p = await getPostBySlug(slug)
    expect(p.frontmatter.title).toMatch('模型坍缩')
    expect(p.headings.find(h => h.depth === 1)).toBeTruthy()
    expect(p.readingTime.words).toBeGreaterThan(100)
  })
})

import { unified } from 'unified'
import remarkParse from 'remark-parse'
import remarkMdx from 'remark-mdx'
import remarkGfm from 'remark-gfm'
import remarkFootnotes from 'remark-footnotes'
import remarkRehype from 'remark-rehype'
import rehypeSlug from 'rehype-slug'
import rehypeAutolinkHeadings from 'rehype-autolink-headings'
import rehypeStringify from 'rehype-stringify'

const mdx = `
---
Title: Test
---

# 一级标题

正文带有脚注[^1]。

## 二级

代码：

\`\`\`ts
const x: number = 1
\`\`\`

[^1]: 脚注内容
`

describe('MDX pipeline', () => {
  it('renders headings with ids and footnotes', async () => {
    const file = await unified()
      .use(remarkParse)
      .use(remarkMdx)
      .use(remarkGfm)
      .use(remarkFootnotes, { inlineNotes: true })
      .use(remarkRehype)
      .use(rehypeSlug)
      .use(rehypeAutolinkHeadings)
      .use(rehypeStringify)
      .process(mdx)

    const html = String(file)
    expect(html).toContain('<h1')
    expect(html).toContain('id="一级标题"')
    expect(html).toContain('footnote')
  })
})

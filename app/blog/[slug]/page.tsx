import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getBlogBySlug } from '@/lib/posts'
import { remark } from 'remark'
import html from 'remark-html'

interface BlogPageProps {
  params: {
    slug: string
  }
}

export default async function BlogDetailPage({ params }: BlogPageProps) {
  const blog = getBlogBySlug(params.slug)

  if (!blog) {
    notFound()
  }

  // 将Markdown转换为HTML
  const processedContent = await remark()
    .use(html)
    .process(blog.content)
  const contentHtml = processedContent.toString()

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-4xl mx-auto">
        {/* 返回链接 */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-primary hover:text-primary-dark mb-8 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          返回博客
        </Link>

        {/* 文章头部 */}
        <header className="mb-12">
          <div className="flex items-center gap-4 mb-4 text-sm text-gray-500">
            <span>{blog.date}</span>
            <span>·</span>
            <span>{blog.readTime}</span>
            <span>·</span>
            <span className="text-primary font-medium">{blog.category}</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-serif mb-6">{blog.title}</h1>
          <p className="text-xl text-gray-600 leading-relaxed">{blog.summary}</p>
          <div className="flex gap-2 mt-6">
            {blog.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs px-3 py-1 bg-gray-100 text-gray-600 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        </header>

        {/* 封面图 */}
        <div className="mb-12 rounded-lg overflow-hidden bg-gradient-to-br from-sky/20 via-lavender/20 to-peach/20 aspect-video flex items-center justify-center">
          <span className="text-secondary font-semibold text-lg">{blog.category} - 封面图</span>
        </div>

        {/* 文章内容 */}
        <article className="prose max-w-none">
          <div dangerouslySetInnerHTML={{ __html: contentHtml }} />
        </article>

        {/* 底部导航 */}
        <div className="mt-16 pt-8 border-t border-gray-200 flex justify-between">
          <Link href="/blog" className="text-primary hover:text-primary-dark transition-colors">
            ← 返回博客
          </Link>
          <Link href="/contact" className="text-primary hover:text-primary-dark transition-colors">
            联系我 →
          </Link>
        </div>
      </div>
    </div>
  )
}

// 生成静态路径
export async function generateStaticParams() {
  const { getAllBlogs } = require('@/lib/posts')
  const blogs = getAllBlogs()

  return blogs.map((blog: any) => ({
    slug: blog.slug,
  }))
}

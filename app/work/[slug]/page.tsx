import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getWorkBySlug } from '@/lib/posts'
import { remark } from 'remark'
import html from 'remark-html'

interface WorkPageProps {
  params: {
    slug: string
  }
}

export default async function WorkDetailPage({ params }: WorkPageProps) {
  const work = getWorkBySlug(params.slug)

  if (!work) {
    notFound()
  }

  // 将Markdown转换为HTML
  const processedContent = await remark()
    .use(html)
    .process(work.content)
  const contentHtml = processedContent.toString()

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-4xl mx-auto">
        {/* 返回链接 */}
        <Link
          href="/work"
          className="inline-flex items-center gap-2 text-primary hover:text-primary-dark mb-8 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          返回作品集
        </Link>

        {/* 文章头部 */}
        <header className="mb-12">
          <div className="flex items-center gap-4 mb-4">
            <span className="px-4 py-1 bg-primary/10 text-primary text-sm rounded-full">
              {work.category}
            </span>
            <span className="text-gray-500 text-sm">{work.date}</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-serif mb-6">{work.title}</h1>
          <p className="text-xl text-gray-600 leading-relaxed">{work.summary}</p>
        </header>

        {/* 封面图 */}
        <div className="mb-12 rounded-lg overflow-hidden bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20 aspect-video flex items-center justify-center">
          <span className="text-primary font-semibold text-lg">{work.category} - 封面图</span>
        </div>

        {/* 文章内容 */}
        <article className="prose max-w-none">
          <div dangerouslySetInnerHTML={{ __html: contentHtml }} />
        </article>

        {/* 底部导航 */}
        <div className="mt-16 pt-8 border-t border-gray-200 flex justify-between">
          <Link href="/work" className="text-primary hover:text-primary-dark transition-colors">
            ← 返回作品集
          </Link>
          <Link href="/contact" className="text-primary hover:text-primary-dark transition-colors">
            联系我讨论合作 →
          </Link>
        </div>
      </div>
    </div>
  )
}

// 生成静态路径
export async function generateStaticParams() {
  const { getAllWorks } = require('@/lib/posts')
  const works = getAllWorks()

  return works.map((work: any) => ({
    slug: work.slug,
  }))
}

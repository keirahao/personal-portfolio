'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { getAllWorks, getAllBlogs } from '@/lib/posts'
import { WorkPost, BlogPost } from '@/lib/posts'

export default function Home() {
  const [works, setWorks] = useState<WorkPost[]>([])
  const [blogs, setBlogs] = useState<BlogPost[]>([])

  useEffect(() => {
    // 客户端获取数据
    fetch('/api/works')
      .then(res => res.json())
      .then(data => setWorks(data))
      .catch(err => console.error('Failed to fetch works:', err))

    fetch('/api/blogs')
      .then(res => res.json())
      .then(data => setBlogs(data))
      .catch(err => console.error('Failed to fetch blogs:', err))
  }, [])

  return (
    <div className="min-h-screen">
      {/* Hero Section - 更丰富多彩的视觉设计 */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 via-white to-secondary/5">
        {/* 装饰性背景元素 */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-coral/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-sky/10 rounded-full blur-3xl animate-pulse animation-delay-200"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-lavender/10 rounded-full blur-3xl animate-pulse animation-delay-300"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-6xl md:text-8xl font-serif mb-6 animate-fade-in-up">
            你的名字
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-2xl mx-auto animate-fade-in-up animation-delay-100">
            市场营销人 · 用叙事驱动品牌增长
          </p>
          <p className="text-lg text-gray-500 mb-12 max-w-xl mx-auto animate-fade-in-up animation-delay-200">
            将复杂转化为清晰，将想法转化为影响
          </p>
          <div className="flex gap-4 justify-center animate-fade-in-up animation-delay-300">
            <Link href="/work" className="btn-primary">
              查看作品
            </Link>
            <Link href="/contact" className="btn-secondary">
              联系我
            </Link>
          </div>
        </div>

        {/* 滚动提示 */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-gray-400" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
            <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </div>
      </section>

      {/* 精选作品 Section */}
      <section className="py-20 px-4 max-w-7xl mx-auto">
        <div className="mb-12">
          <h2 className="text-4xl font-serif mb-4">精选作品</h2>
          <p className="text-gray-600">探索我的营销案例和创意项目</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {works.slice(0, 3).map((work, index) => (
            <Link key={work.slug} href={`/work/${work.slug}`}>
              <div className="card group cursor-pointer">
                <div className="card-image bg-gradient-to-br from-primary/20 to-secondary/20">
                  <span className="text-primary font-semibold">{work.category}</span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-serif mb-2 group-hover:text-primary transition-colors">
                    {work.title}
                  </h3>
                  <p className="text-gray-600 text-sm">{work.summary}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/work" className="btn-secondary">
            查看全部作品
          </Link>
        </div>
      </section>

      {/* 最新思考 Section */}
      <section className="py-20 px-4 max-w-4xl mx-auto">
        <div className="mb-12">
          <h2 className="text-4xl font-serif mb-4">最新思考</h2>
          <p className="text-gray-600">关于营销、品牌和创意的洞察</p>
        </div>

        <div className="space-y-8">
          {blogs.slice(0, 3).map((blog) => (
            <Link key={blog.slug} href={`/blog/${blog.slug}`}>
              <article className="group border-b border-gray-200 pb-8 hover:pl-4 transition-all duration-300">
                <div className="flex items-center gap-4 mb-2 text-sm text-gray-500">
                  <span>{blog.date}</span>
                  <span>·</span>
                  <span>{blog.readTime}</span>
                  <span>·</span>
                  <span className="text-primary">{blog.category}</span>
                </div>
                <h3 className="text-2xl font-serif mb-2 group-hover:text-primary transition-colors">
                  {blog.title}
                </h3>
                <p className="text-gray-600">{blog.summary}</p>
              </article>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/blog" className="btn-secondary">
            查看全部文章
          </Link>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-primary to-secondary text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-serif mb-6">让我们一起创造影响力</h2>
          <p className="text-xl mb-8 opacity-90">
            无论你是想讨论合作机会、分享想法，还是只是打个招呼
          </p>
          <Link href="/contact" className="inline-block px-8 py-3 bg-white text-primary font-semibold uppercase tracking-wider text-sm hover:bg-gray-100 transition-colors">
            取得联系
          </Link>
        </div>
      </section>
    </div>
  )
}

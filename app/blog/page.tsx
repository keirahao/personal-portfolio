'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { BlogPost } from '@/lib/posts'

export default function BlogPage() {
  const [blogs, setBlogs] = useState<BlogPost[]>([])
  const [activeCategory, setActiveCategory] = useState('all')

  useEffect(() => {
    fetch('/api/blogs')
      .then(res => res.json())
      .then(data => setBlogs(data))
      .catch(err => console.error('Failed to fetch blogs:', err))
  }, [])

  const categories = ['all', ...Array.from(new Set(blogs.map(blog => blog.category)))]

  const filteredBlogs = activeCategory === 'all'
    ? blogs
    : blogs.filter(blog => blog.category === activeCategory)

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-4xl mx-auto">
        {/* 页面标题 */}
        <div className="mb-12">
          <h1 className="text-5xl font-serif mb-4">思考与洞察</h1>
          <p className="text-gray-600 text-lg">关于营销、品牌和创意的思考</p>
        </div>

        {/* 分类筛选 */}
        <div className="flex flex-wrap gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 text-sm uppercase tracking-wider transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {category === 'all' ? '全部' : category}
            </button>
          ))}
        </div>

        {/* 博客列表 */}
        <div className="space-y-8">
          {filteredBlogs.map((blog, index) => (
            <Link key={blog.slug} href={`/blog/${blog.slug}`}>
              <article
                className="group border-b border-gray-200 pb-8 hover:pl-4 transition-all duration-300 animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* 元信息 */}
                <div className="flex items-center gap-4 mb-2 text-sm text-gray-500">
                  <span>{blog.date}</span>
                  <span>·</span>
                  <span>{blog.readTime}</span>
                  <span>·</span>
                  <span className="text-primary font-medium">{blog.category}</span>
                </div>

                {/* 标题 */}
                <h2 className="text-2xl md:text-3xl font-serif mb-2 group-hover:text-primary transition-colors duration-300">
                  {blog.title}
                </h2>

                {/* 摘要 */}
                <p className="text-gray-600 leading-relaxed">
                  {blog.summary}
                </p>

                {/* 标签 */}
                <div className="flex gap-2 mt-4">
                  {blog.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-3 py-1 bg-gray-100 text-gray-600 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            </Link>
          ))}
        </div>

        {/* 空状态 */}
        {filteredBlogs.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">该分类下暂无文章</p>
          </div>
        )}
      </div>
    </div>
  )
}

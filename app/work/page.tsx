'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { WorkPost } from '@/lib/posts'

export default function WorkPage() {
  const [works, setWorks] = useState<WorkPost[]>([])
  const [activeCategory, setActiveCategory] = useState('all')

  useEffect(() => {
    fetch('/api/works')
      .then(res => res.json())
      .then(data => setWorks(data))
      .catch(err => console.error('Failed to fetch works:', err))
  }, [])

  const categories = ['all', ...Array.from(new Set(works.map(work => work.category)))]

  const filteredWorks = activeCategory === 'all'
    ? works
    : works.filter(work => work.category === activeCategory)

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* 页面标题 */}
        <div className="mb-12">
          <h1 className="text-5xl font-serif mb-4">作品集</h1>
          <p className="text-gray-600 text-lg">探索我的营销案例和创意项目</p>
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

        {/* 作品网格 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredWorks.map((work, index) => (
            <Link key={work.slug} href={`/work/${work.slug}`}>
              <div
                className="card group cursor-pointer animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* 封面图 - 使用渐变色作为占位 */}
                <div className="card-image bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20">
                  <div className="text-center p-8">
                    <span className="inline-block px-4 py-2 bg-white/80 rounded-full text-primary font-semibold text-sm">
                      {work.category}
                    </span>
                  </div>
                </div>

                {/* 内容 */}
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs text-gray-500">{work.date}</span>
                  </div>
                  <h3 className="text-xl font-serif mb-2 group-hover:text-primary transition-colors duration-300">
                    {work.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {work.summary}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* 空状态 */}
        {filteredWorks.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">该分类下暂无作品</p>
          </div>
        )}
      </div>
    </div>
  )
}

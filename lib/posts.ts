import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

// 内容目录路径
const contentDirectory = path.join(process.cwd(), 'content')

export type WorkPost = {
  slug: string
  title: string
  date: string
  category: string
  summary: string
  coverImage: string
  content: string
}

export type BlogPost = {
  slug: string
  title: string
  date: string
  author: string
  category: string
  tags: string[]
  summary: string
  coverImage: string
  readTime: string
  content: string
}

// 获取所有作品
export function getAllWorks(): WorkPost[] {
  const worksDirectory = path.join(contentDirectory, 'work')
  const fileNames = fs.readdirSync(worksDirectory)

  const allWorks = fileNames.map((fileName) => {
    const slug = fileName.replace(/\.md$/, '')
    const fullPath = path.join(worksDirectory, fileName)
    const fileContents = fs.readFileSync(fullPath, 'utf8')
    const { data, content } = matter(fileContents)

    return {
      slug,
      title: data.title || '',
      date: data.date || '',
      category: data.category || '',
      summary: data.summary || '',
      coverImage: data.coverImage || '',
      content,
    }
  })

  // 按日期排序
  return allWorks.sort((a, b) => (a.date > b.date ? -1 : 1))
}

// 获取所有博客文章
export function getAllBlogs(): BlogPost[] {
  const blogsDirectory = path.join(contentDirectory, 'blog')
  const fileNames = fs.readdirSync(blogsDirectory)

  const allBlogs = fileNames.map((fileName) => {
    const slug = fileName.replace(/\.md$/, '')
    const fullPath = path.join(blogsDirectory, fileName)
    const fileContents = fs.readFileSync(fullPath, 'utf8')
    const { data, content } = matter(fileContents)

    return {
      slug,
      title: data.title || '',
      date: data.date || '',
      author: data.author || '',
      category: data.category || '',
      tags: data.tags || [],
      summary: data.summary || '',
      coverImage: data.coverImage || '',
      readTime: data.readTime || '',
      content,
    }
  })

  // 按日期排序
  return allBlogs.sort((a, b) => (a.date > b.date ? -1 : 1))
}

// 根据分类获取作品
export function getWorksByCategory(category: string): WorkPost[] {
  const allWorks = getAllWorks()
  if (category === 'all') return allWorks
  return allWorks.filter((work) => work.category === category)
}

// 获取单个作品
export function getWorkBySlug(slug: string): WorkPost | undefined {
  const allWorks = getAllWorks()
  return allWorks.find((work) => work.slug === slug)
}

// 获取单个博客文章
export function getBlogBySlug(slug: string): BlogPost | undefined {
  const allBlogs = getAllBlogs()
  return allBlogs.find((blog) => blog.slug === slug)
}

// 获取所有分类
export function getAllCategories(type: 'work' | 'blog'): string[] {
  if (type === 'work') {
    const allWorks = getAllWorks()
    const categories = allWorks.map((work) => work.category)
    return ['all', ...Array.from(new Set(categories))]
  } else {
    const allBlogs = getAllBlogs()
    const categories = allBlogs.map((blog) => blog.category)
    return ['all', ...Array.from(new Set(categories))]
  }
}

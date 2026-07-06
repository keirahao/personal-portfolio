import { NextResponse } from 'next/server'
import { getAllBlogs } from '@/lib/posts'

export async function GET() {
  const blogs = getAllBlogs()
  return NextResponse.json(blogs)
}

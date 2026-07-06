import { NextResponse } from 'next/server'
import { getAllWorks } from '@/lib/posts'

export async function GET() {
  const works = getAllWorks()
  return NextResponse.json(works)
}

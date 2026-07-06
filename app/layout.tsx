import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: '个人作品集 | 市场营销人',
  description: '市场营销人的个人作品集，展示品牌策略、内容营销和创意作品',
}

import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body className={inter.className}>
        <Navbar />
        <main className="pt-16"> {/* 为固定导航留出空间 */}
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}

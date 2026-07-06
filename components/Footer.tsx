import Link from 'next/link'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* 左侧：品牌信息 */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-4">你的名字</h3>
            <p className="text-gray-600 text-sm mb-4">
              市场营销人 · 用叙事驱动品牌增长
            </p>
            <p className="text-gray-500 text-sm">
              将复杂转化为清晰，将想法转化为影响
            </p>
          </div>

          {/* 中间：快速链接 */}
          <div>
            <h4 className="font-semibold mb-4">快速链接</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-gray-600 hover:text-primary text-sm transition-colors">
                  关于我
                </Link>
              </li>
              <li>
                <Link href="/work" className="text-gray-600 hover:text-primary text-sm transition-colors">
                  作品集
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-gray-600 hover:text-primary text-sm transition-colors">
                  思考与洞察
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-600 hover:text-primary text-sm transition-colors">
                  联系我
                </Link>
              </li>
            </ul>
          </div>

          {/* 右侧：社交媒体 */}
          <div>
            <h4 className="font-semibold mb-4">社交媒体</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-primary text-sm transition-colors"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-primary text-sm transition-colors"
                >
                  Twitter / X
                </a>
              </li>
              <li>
                <a
                  href="https://xiaohongshu.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-primary text-sm transition-colors"
                >
                  小红书
                </a>
              </li>
              <li>
                <a
                  href="mailto:your@email.com"
                  className="text-gray-600 hover:text-primary text-sm transition-colors"
                >
                  Email
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* 底部版权 */}
        <div className="mt-8 pt-8 border-t border-gray-200 text-center">
          <p className="text-gray-500 text-sm">
            © {currentYear} 你的名字. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

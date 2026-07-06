export default function AboutPage() {
  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* 左侧：文本内容 */}
          <div>
            <h1 className="text-5xl font-serif mb-8">关于我</h1>

            <div className="space-y-6 text-gray-700 leading-relaxed">
              <p className="text-lg">
                我是一名市场营销人，专注于通过叙事驱动品牌增长。我相信好的营销不只是推广产品，而是讲述一个让人产生共鸣的故事。
              </p>

              <p>
                在过去的时间里，我帮助品牌建立视觉识别、制定内容策略、并通过数据驱动的方式优化营销效果。我热爱将复杂的想法转化为简单、有力的视觉语言。
              </p>

              <p>
                我的方法论是<strong className="text-primary">"以人为本"</strong>——所有的营销策略都应该从理解用户开始，以创造价值结束。
              </p>
            </div>

            {/* 技能标签 */}
            <div className="mt-12">
              <h2 className="text-2xl font-serif mb-6">核心能力</h2>
              <div className="flex flex-wrap gap-3">
                {[
                  '品牌策略',
                  '内容营销',
                  '社交媒体',
                  '数据 analytics',
                  '视觉设计',
                  '用户研究',
                  '增长黑客',
                  'SEO/SEM',
                ].map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-primary/10 text-primary rounded-lg text-sm font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* 时间线 */}
            <div className="mt-12">
              <h2 className="text-2xl font-serif mb-6">职业历程</h2>
              <div className="timeline">
                <div className="timeline-item">
                  <div className="text-sm text-gray-500 mb-1">2024 - 至今</div>
                  <div className="font-medium">高级市场营销经理 · 某科技公司</div>
                </div>
                <div className="timeline-item">
                  <div className="text-sm text-gray-500 mb-1">2022 - 2024</div>
                  <div className="font-medium">市场营销专员 · 某品牌咨询公司</div>
                </div>
                <div className="timeline-item">
                  <div className="text-sm text-gray-500 mb-1">2020 - 2022</div>
                  <div className="font-medium">市场营销实习生 · 某广告公司</div>
                </div>
              </div>
            </div>
          </div>

          {/* 右侧：视觉元素 */}
          <div className="lg:sticky lg:top-24">
            {/* 个人照片/插画区域 */}
            <div className="bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 rounded-2xl aspect-square flex items-center justify-center mb-8">
              <div className="text-center p-8">
                <div className="w-32 h-32 bg-white rounded-full mx-auto mb-6 flex items-center justify-center">
                  <span className="text-6xl">👤</span>
                </div>
                <p className="text-gray-600">在这里放置你的照片</p>
                <p className="text-sm text-gray-400 mt-2">建议尺寸：800x800px</p>
              </div>
            </div>

            {/* 联系方式 */}
            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="font-serif text-xl mb-4">联系方式</h3>
              <div className="space-y-3">
                <a
                  href="mailto:your@email.com"
                  className="flex items-center gap-3 text-gray-600 hover:text-primary transition-colors"
                >
                  <span>📧</span>
                  <span>your@email.com</span>
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-gray-600 hover:text-primary transition-colors"
                >
                  <span>💼</span>
                  <span>LinkedIn</span>
                </a>
                <a
                  href="https://xiaohongshu.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-gray-600 hover:text-primary transition-colors"
                >
                  <span>📱</span>
                  <span>小红书</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

# 个人作品集网站

一个支持Markdown内容管理的现代化个人作品网站，采用Next.js 14 + TypeScript + Tailwind CSS构建。

## ✨ 特性

- ✅ **Markdown内容管理** - 通过编写Markdown文件管理所有内容
- ✅ **丰富多彩的视觉设计** - 采用渐变色和多样化配色方案
- ✅ **响应式设计** - 完美适配桌面和移动设备
- ✅ **分类筛选** - 作品和博客支持按分类筛选
- ✅ **SEO优化** - 自动生成元数据，优化搜索引擎收录
- ✅ **类型安全** - 使用TypeScript确保代码质量

## 🚀 快速开始

### 1. 安装依赖

```bash
cd personal-portfolio
npm install
```

### 2. 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:3000 查看网站。

### 3. 构建生产版本

```bash
npm run build
npm start
```

## 📝 内容管理指南

### 添加新作品

1. 在 `content/work/` 目录下创建新的Markdown文件，例如 `my-new-project.md`

2. 文件格式如下：

```markdown
---
title: "项目标题"
date: "2026-07-06"
category: "品牌策略"  # 分类：品牌策略、内容营销、社交媒体等
summary: "项目简介，将显示在作品列表中"
coverImage: "/images/work/your-cover.jpg"  # 封面图路径（可选）
tags: ["标签1", "标签2"]
---

# 挑战

描述项目面临的挑战...

# 策略

描述解决方案...

# 执行

描述执行过程...

# 结果

描述项目成果...
```

### 添加新博客文章

1. 在 `content/blog/` 目录下创建新的Markdown文件，例如 `my-new-post.md`

2. 文件格式如下：

```markdown
---
title: "文章标题"
date: "2026-07-06"
author: "你的名字"
category: "品牌策略"  # 分类
tags: ["标签1", "标签2", "标签3"]
summary: "文章摘要，将显示在博客列表中"
coverImage: "/images/blog/your-cover.jpg"  # 封面图路径（可选）
readTime: "8分钟"  # 预估阅读时间
---

文章内容...

支持Markdown格式，包括：

## 标题

- 列表
- 列表

**粗体** 和 *斜体*

[链接](https://example.com)

![图片](/images/blog/image.jpg)
```

### 更新关于页面

直接编辑 `app/about/page.tsx` 文件，修改文本内容。

### 更新联系信息

1. 编辑 `app/contact/page.tsx` 更新联系方式
2. 编辑 `components/Footer.tsx` 更新页脚社交媒体链接

## 🎨 自定义设计

### 修改配色方案

编辑 `tailwind.config.js` 文件中的颜色配置：

```javascript
colors: {
  primary: { ... },  // 主色调
  accent: '...',     // 强调色
  secondary: '...',  // 次要色
  coral: '...',      // 珊瑚色
  sage: '...',       // 鼠尾草绿
  sky: '...',        // 天空蓝
  lavender: '...',   // 薰衣草紫
  peach: '...',      // 蜜桃色
}
```

### 修改字体

编辑 `tailwind.config.js` 文件中的字体配置：

```javascript
fontFamily: {
  serif: ['Georgia', 'Noto Serif SC', 'serif'],
  sans: ['-apple-system', 'Helvetica Neue', 'Noto Sans SC', 'sans-serif'],
}
```

## 📁 项目结构

```
personal-portfolio/
├── app/                      # Next.js App Router 页面
│   ├── api/                  # API 路由
│   ├── about/                # 关于页面
│   ├── blog/                 # 博客列表和详情页
│   ├── contact/              # 联系页面
│   ├── work/                 # 作品列表和详情页
│   ├── layout.tsx            # 根布局
│   ├── page.tsx              # 首页
│   └── globals.css           # 全局样式
├── components/               # React 组件
│   ├── Navbar.tsx            # 导航栏
│   └── Footer.tsx            # 页脚
├── content/                  # Markdown 内容文件
│   ├── work/                 # 作品内容
│   ├── blog/                 # 博客内容
│   └── about/                # 关于内容
├── lib/                      # 工具函数
│   └── posts.ts              # 内容管理函数
├── public/                   # 静态资源
│   └── images/               # 图片文件
├── tailwind.config.js        # Tailwind 配置
├── tsconfig.json             # TypeScript 配置
└── package.json              # 项目依赖
```

## 🌐 部署

### Vercel 部署（推荐）

1. 将代码推送到 GitHub
2. 在 Vercel 导入项目
3. 自动部署，每次push都会触发重新部署

### 其他部署方式

```bash
npm run build
```

将 `.next` 文件夹部署到任何支持Node.js的服务器。

## 📝 内容更新工作流程

1. **本地编辑** - 在 `content/` 目录下添加/修改Markdown文件
2. **本地预览** - 运行 `npm run dev` 查看效果
3. **提交更改** - 提交到Git仓库
4. **自动部署** - 如果使用Vercel，会自动重新部署

## 🔧 常见问题

### Q: 如何添加封面图片？

A: 将图片放到 `public/images/work/` 或 `public/images/blog/` 目录，然后在Markdown的frontmatter中指定路径：

```yaml
coverImage: "/images/work/your-image.jpg"
```

### Q: 如何创建新的分类？

A: 只需在Markdown文件的 `category` 字段中使用新分类名称，系统会自动识别。

### Q: 如何自定义页面布局？

A: 直接编辑对应的 `page.tsx` 文件，修改JSX结构。

## 📧 联系支持

如有问题，请通过以下方式联系：
- 邮箱：your@email.com
- GitHub Issues：提交问题到项目仓库

---

**祝你的个人品牌之旅顺利！** 🎉

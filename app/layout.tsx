import type { Metadata } from 'next'
import './globals.css'

const SITE_URL = 'https://meek-torrone-bbdcae.netlify.app'
const SITE_NAME = 'PixelPals 豆豆实验室'
const SITE_DESC =
  'PixelPals 豆豆实验室 — 免费在线照片转拼豆图纸工具，支持 Artkal / Perler 色号自动匹配，一键生成可打印像素图纸和物料清单(BOM)。拼豆爱好者必备神器！'
const KEYWORDS = [
  '拼豆图纸', '拼豆', '像素画', '照片转拼豆', '拼豆色号',
  'Artkal', 'Perler', '拼豆工具', '拼豆生成器', 'pixel art',
  'bead pattern', 'perler beads', 'artkal beads', '豆豆实验室',
  'PixelPals', '拼豆教程', '手工DIY', '像素图纸',
  '拼豆物料清单', '免费拼豆工具'
]

export const metadata: Metadata = {
  themeColor: '#7c3aed',
  viewport: {
    width: 'device-width',
    initialScale: 1,
  },
  // 基础
  title: {
    default: 'PixelPals 豆豆实验室 · 免费照片转拼豆图纸工具',
    template: '%s | PixelPals 豆豆实验室',
  },
  description: SITE_DESC,
  keywords: KEYWORDS,
  authors: [{ name: 'PixelPals 豆豆实验室' }],
  creator: 'PixelPals',
  publisher: 'PixelPals',
  metadataBase: new URL(SITE_URL),

  // 图标（由 icon.tsx / apple-icon.tsx 自动生成）

  // Open Graph（微信 / 微博 / Facebook 等分享）
  // OG 图片由 opengraph-image.tsx 自动生成
  openGraph: {
    type: 'website',
    locale: 'zh_CN',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: 'PixelPals 豆豆实验室 · 免费照片转拼豆图纸工具',
    description: SITE_DESC,
  },

  // Twitter Card
  twitter: {
    card: 'summary_large_image',
    title: 'PixelPals 豆豆实验室 · 免费照片转拼豆图纸工具',
    description: SITE_DESC,
    creator: '@pixelpals',
  },

  // 搜索引擎
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  // 规范链接
  alternates: {
    canonical: SITE_URL,
  },

  // 其他
  category: '工具',
  classification: '拼豆工具 / 像素画生成器',
}

// JSON-LD 结构化数据
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'PixelPals 豆豆实验室',
  url: SITE_URL,
  description: SITE_DESC,
  applicationCategory: 'DesignApplication',
  operatingSystem: 'Web',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'CNY',
  },
  featureList: [
    '照片转拼豆图纸',
    'Artkal 72色色号匹配',
    'Perler 48色色号匹配',
    '多种抖动算法（Floyd-Steinberg / Atkinson / Stucki）',
    '物料清单(BOM)自动生成',
    '导出可打印图纸',
    '在线调色换色',
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <head>
        {/* JSON-LD 结构化数据 */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        {/* 扫描线叠加层 */}
        <div className="scanline-overlay" />
        {children}

        {/* 服务端渲染的 SEO 内容（Google 爬虫可直接读取） */}
        <footer className="sr-only" role="contentinfo">
          <h2>PixelPals 豆豆实验室 — 免费在线照片转拼豆图纸工具</h2>
          <p>
            PixelPals 是一款免费的在线拼豆图纸生成工具，可以将任意照片自动转换为拼豆图纸。
            支持 Artkal（72色）和 Perler（48色）两大品牌色号自动匹配，提供 Floyd-Steinberg、
            Atkinson、Stucki 多种抖动算法，让像素画效果更精细。工具自动生成物料清单（BOM），
            方便你一键统计所需豆豆数量和色号，导出高清可打印图纸。
          </p>
          <h3>功能特点</h3>
          <ul>
            <li>上传照片自动转换拼豆像素图纸，支持 JPG、PNG、WebP 格式</li>
            <li>支持 Artkal 72色 / Perler 48色 色号匹配</li>
            <li>多种抖动算法：直接映射、Floyd-Steinberg、Atkinson、Stucki</li>
            <li>K-Means 智能颜色量化，自由调节颜色数量（8-64色）</li>
            <li>自动生成物料清单（BOM），统计每种色号用量</li>
            <li>在线调色换色，实时预览效果</li>
            <li>导出高清 PNG 图纸，包含色号标注和坐标编号</li>
            <li>支持 32×32、64×64、128×128 多种网格尺寸</li>
          </ul>
          <h3>使用场景</h3>
          <p>
            拼豆爱好者、手工 DIY 玩家、像素画创作者、亲子手工活动、创意礼物制作。
            无需下载安装，打开浏览器即可使用，完全免费。
          </p>
          <h3>关键词</h3>
          <p>
            拼豆图纸生成器、照片转拼豆、拼豆色号匹配、Artkal色号、Perler色号、
            像素画工具、拼豆物料清单、免费拼豆工具、在线拼豆生成、bead pattern generator
          </p>
        </footer>
      </body>
    </html>
  )
}

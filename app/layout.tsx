import type { Metadata } from 'next'
import './globals.css'

const SITE_URL = 'https://pixelpals.app'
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

  // 图标
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🎮</text></svg>",
    apple: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🎮</text></svg>",
  },

  // Open Graph（微信 / 微博 / Facebook 等分享）
  openGraph: {
    type: 'website',
    locale: 'zh_CN',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: 'PixelPals 豆豆实验室 · 免费照片转拼豆图纸工具',
    description: SITE_DESC,
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: 'PixelPals 豆豆实验室 — 照片转拼豆图纸',
      },
    ],
  },

  // Twitter Card
  twitter: {
    card: 'summary_large_image',
    title: 'PixelPals 豆豆实验室 · 免费照片转拼豆图纸工具',
    description: SITE_DESC,
    images: [`${SITE_URL}/og-image.png`],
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
      </body>
    </html>
  )
}

import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'PixelPals 豆豆实验室',
  description: '照片转拼豆图纸 · 8-bit 像素风工具',
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🎮</text></svg>",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body>
        {/* 扫描线叠加层 */}
        <div className="scanline-overlay" />
        {children}
      </body>
    </html>
  )
}

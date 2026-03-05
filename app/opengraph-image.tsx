import { ImageResponse } from 'next/server'

export const runtime = 'edge'
export const alt = 'PixelPals 豆豆实验室 — 免费照片转拼豆图纸工具'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #1a0533 0%, #2d1b4e 30%, #1e1145 60%, #0f0a1f 100%)',
          position: 'relative',
        }}
      >
        {/* 装饰像素格子背景 */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            display: 'flex',
            flexWrap: 'wrap',
            opacity: 0.06,
          }}
        >
          {Array.from({ length: 120 }).map((_, i) => (
            <div
              key={i}
              style={{
                width: 60,
                height: 60,
                backgroundColor: i % 3 === 0 ? '#a855f7' : i % 3 === 1 ? '#ec4899' : '#06b6d4',
                border: '1px solid rgba(255,255,255,0.05)',
              }}
            />
          ))}
        </div>

        {/* 主内容 */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 20,
            position: 'relative',
          }}
        >
          {/* Logo 区域 */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div
              style={{
                width: 64,
                height: 64,
                backgroundColor: '#a855f7',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 36,
              }}
            >
              🎮
            </div>
            <div
              style={{
                fontSize: 56,
                fontWeight: 'bold',
                background: 'linear-gradient(90deg, #a855f7, #ec4899, #06b6d4)',
                backgroundClip: 'text',
                color: 'transparent',
                letterSpacing: 4,
              }}
            >
              PixelPals
            </div>
            <div
              style={{
                width: 64,
                height: 64,
                backgroundColor: '#ec4899',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 36,
              }}
            >
              🫧
            </div>
          </div>

          {/* 副标题 */}
          <div
            style={{
              fontSize: 28,
              color: '#c4b5fd',
              letterSpacing: 8,
            }}
          >
            豆豆实验室
          </div>

          {/* 描述 */}
          <div
            style={{
              fontSize: 22,
              color: '#a78bfa',
              marginTop: 12,
              opacity: 0.8,
            }}
          >
            免费在线照片转拼豆图纸工具
          </div>

          {/* 特性标签 */}
          <div style={{ display: 'flex', gap: 12, marginTop: 16 }}>
            {['Artkal 72色', 'Perler 48色', '多种抖动算法', '一键导出图纸'].map(
              (tag) => (
                <div
                  key={tag}
                  style={{
                    padding: '8px 16px',
                    border: '2px solid rgba(168, 85, 247, 0.4)',
                    color: '#d8b4fe',
                    fontSize: 16,
                    backgroundColor: 'rgba(168, 85, 247, 0.1)',
                  }}
                >
                  {tag}
                </div>
              )
            )}
          </div>
        </div>

        {/* 底部像素装饰条 */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: 8,
            display: 'flex',
          }}
        >
          {Array.from({ length: 30 }).map((_, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                backgroundColor:
                  i % 4 === 0
                    ? '#a855f7'
                    : i % 4 === 1
                    ? '#ec4899'
                    : i % 4 === 2
                    ? '#06b6d4'
                    : '#8b5cf6',
              }}
            />
          ))}
        </div>
      </div>
    ),
    { ...size }
  )
}

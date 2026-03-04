'use client'

import { useRef, useEffect, useState, useCallback } from 'react'
import { BeadColor, rgbToHex } from '@/lib/colors'

interface PixelCanvasProps {
  mappedColors: BeadColor[][]
  cellSize?: number
  showGrid?: boolean
  showLabel?: boolean
  onCellClick?: (x: number, y: number, color: BeadColor) => void
}

interface TooltipState {
  visible: boolean
  x: number
  y: number
  color: BeadColor | null
  cellX: number
  cellY: number
}

export default function PixelCanvas({
  mappedColors,
  cellSize = 12,
  showGrid = true,
  showLabel = false,
  onCellClick,
}: PixelCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [tooltip, setTooltip] = useState<TooltipState>({
    visible: false, x: 0, y: 0, color: null, cellX: 0, cellY: 0
  })
  const [selectedCell, setSelectedCell] = useState<{ x: number; y: number } | null>(null)

  const height = mappedColors.length
  const width = mappedColors[0]?.length ?? 0

  const draw = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas || !width || !height) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width = width * cellSize
    canvas.height = height * cellSize

    // 绘制像素块（默认不显示色号，编辑模式才显示）
    if (showLabel) {
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
    }
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const color = mappedColors[y][x]
        ctx.fillStyle = `rgb(${color.rgb[0]},${color.rgb[1]},${color.rgb[2]})`
        ctx.fillRect(x * cellSize, y * cellSize, cellSize, cellSize)

        // 编辑模式下在格子内显示色号
        if (showLabel && cellSize >= 14) {
          const luminance = 0.299 * color.rgb[0] + 0.587 * color.rgb[1] + 0.114 * color.rgb[2]
          ctx.fillStyle = luminance > 140 ? 'rgba(0,0,0,0.75)' : 'rgba(255,255,255,0.85)'
          const fontSize = Math.max(5, Math.floor(cellSize * 0.38))
          ctx.font = `bold ${fontSize}px monospace`
          ctx.fillText(
            color.id,
            x * cellSize + cellSize / 2,
            y * cellSize + cellSize / 2
          )
        }
      }
    }

    // 绘制网格线
    if (showGrid && cellSize >= 4) {
      ctx.strokeStyle = 'rgba(0,0,0,0.25)'
      ctx.lineWidth = 0.5
      for (let x = 0; x <= width; x++) {
        ctx.beginPath()
        ctx.moveTo(x * cellSize, 0)
        ctx.lineTo(x * cellSize, height * cellSize)
        ctx.stroke()
      }
      for (let y = 0; y <= height; y++) {
        ctx.beginPath()
        ctx.moveTo(0, y * cellSize)
        ctx.lineTo(width * cellSize, y * cellSize)
        ctx.stroke()
      }
    }

    // 绘制选中高亮
    if (selectedCell) {
      const { x, y } = selectedCell
      ctx.strokeStyle = '#ffffff'
      ctx.lineWidth = 2
      ctx.strokeRect(x * cellSize + 1, y * cellSize + 1, cellSize - 2, cellSize - 2)
    }
  }, [mappedColors, cellSize, showGrid, width, height, selectedCell])

  useEffect(() => {
    draw()
  }, [draw])

  const getCellFromEvent = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return null
    const rect = canvas.getBoundingClientRect()
    const scaleX = canvas.width / rect.width
    const scaleY = canvas.height / rect.height
    const cx = Math.floor(((e.clientX - rect.left) * scaleX) / cellSize)
    const cy = Math.floor(((e.clientY - rect.top) * scaleY) / cellSize)
    if (cx >= 0 && cx < width && cy >= 0 && cy < height) {
      return { x: cx, y: cy }
    }
    return null
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const cell = getCellFromEvent(e)
    if (cell) {
      const color = mappedColors[cell.y][cell.x]
      setTooltip({
        visible: true,
        x: e.clientX,
        y: e.clientY,
        color,
        cellX: cell.x,
        cellY: cell.y,
      })
    } else {
      setTooltip(t => ({ ...t, visible: false }))
    }
  }

  const handleMouseLeave = () => {
    setTooltip(t => ({ ...t, visible: false }))
  }

  const handleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const cell = getCellFromEvent(e)
    if (cell) {
      setSelectedCell(cell)
      const color = mappedColors[cell.y][cell.x]
      onCellClick?.(cell.x, cell.y, color)
    }
  }

  if (!width || !height) return null

  return (
    <div ref={containerRef} className="relative inline-block">
      <canvas
        ref={canvasRef}
        className="block cursor-crosshair"
        style={{
          imageRendering: 'pixelated',
          maxWidth: '100%',
          maxHeight: '60vh',
          width: `${width * cellSize}px`,
          height: `${height * cellSize}px`,
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
      />

      {/* 悬浮 Tooltip */}
      {tooltip.visible && tooltip.color && (
        <div
          className="fixed z-50 pointer-events-none"
          style={{ left: tooltip.x + 12, top: tooltip.y - 40 }}
        >
          <div className="glass-card px-3 py-2 text-xs font-mono border border-purple-500/40">
            <div className="flex items-center gap-2 mb-1">
              <div
                className="w-4 h-4 border border-white/30"
                style={{ backgroundColor: `rgb(${tooltip.color.rgb.join(',')})` }}
              />
              <span className="text-purple-300 font-pixel text-[9px]">{tooltip.color.id}</span>
            </div>
            <div className="text-gray-300">{tooltip.color.nameZh}</div>
            <div className="text-gray-500 text-[10px]">{rgbToHex(tooltip.color.rgb)}</div>
            <div className="text-gray-600 text-[9px]">({tooltip.cellX}, {tooltip.cellY})</div>
          </div>
        </div>
      )}
    </div>
  )
}

// 导出用的高清画布（带标注）
export function renderExportCanvas(
  mappedColors: BeadColor[][],
  bom: Map<string, { color: BeadColor; count: number }>,
  title = 'PixelPals',
  date = new Date().toLocaleDateString('zh-CN')
): HTMLCanvasElement {
  const height = mappedColors.length
  const width = mappedColors[0]?.length ?? 0
  const cellSize = 16
  const padding = 40
  const bomHeight = Math.ceil(bom.size / 4) * 28 + 80
  const headerHeight = 80

  const canvas = document.createElement('canvas')
  canvas.width = Math.max(width * cellSize + padding * 2, 600)
  canvas.height = height * cellSize + padding * 2 + headerHeight + bomHeight

  const ctx = canvas.getContext('2d')!

  // 背景
  const bgGrad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height)
  bgGrad.addColorStop(0, '#0a0a1a')
  bgGrad.addColorStop(0.5, '#0f0f2e')
  bgGrad.addColorStop(1, '#1a0a2e')
  ctx.fillStyle = bgGrad
  ctx.fillRect(0, 0, canvas.width, canvas.height)

  // 装饰圆
  const drawBlob = (x: number, y: number, r: number, color: string) => {
    const grad = ctx.createRadialGradient(x, y, 0, x, y, r)
    grad.addColorStop(0, color)
    grad.addColorStop(1, 'transparent')
    ctx.fillStyle = grad
    ctx.beginPath()
    ctx.arc(x, y, r, 0, Math.PI * 2)
    ctx.fill()
  }
  drawBlob(50, 50, 120, 'rgba(168,85,247,0.15)')
  drawBlob(canvas.width - 50, canvas.height - 50, 150, 'rgba(6,182,212,0.1)')

  // 标题
  ctx.font = 'bold 14px "Courier New", monospace'
  ctx.fillStyle = '#a855f7'
  ctx.textAlign = 'center'
  ctx.fillText('✦ PIXELPALS 豆豆实验室 ✦', canvas.width / 2, padding + 20)

  ctx.font = '11px "Courier New", monospace'
  ctx.fillStyle = '#6b7280'
  ctx.fillText(`${width} × ${height} px  ·  ${bom.size} 色  ·  ${date}`, canvas.width / 2, padding + 42)

  // 分隔线
  ctx.strokeStyle = 'rgba(168,85,247,0.3)'
  ctx.lineWidth = 1
  ctx.setLineDash([4, 4])
  ctx.beginPath()
  ctx.moveTo(padding, padding + 55)
  ctx.lineTo(canvas.width - padding, padding + 55)
  ctx.stroke()
  ctx.setLineDash([])

  // 像素图主体
  const imgOffsetX = (canvas.width - width * cellSize) / 2
  const imgOffsetY = padding + headerHeight

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const color = mappedColors[y][x]
      ctx.fillStyle = `rgb(${color.rgb[0]},${color.rgb[1]},${color.rgb[2]})`
      ctx.fillRect(imgOffsetX + x * cellSize, imgOffsetY + y * cellSize, cellSize, cellSize)
    }
  }

  // 网格线
  ctx.strokeStyle = 'rgba(0,0,0,0.3)'
  ctx.lineWidth = 0.5
  for (let x = 0; x <= width; x++) {
    ctx.beginPath()
    ctx.moveTo(imgOffsetX + x * cellSize, imgOffsetY)
    ctx.lineTo(imgOffsetX + x * cellSize, imgOffsetY + height * cellSize)
    ctx.stroke()
  }
  for (let y = 0; y <= height; y++) {
    ctx.beginPath()
    ctx.moveTo(imgOffsetX, imgOffsetY + y * cellSize)
    ctx.lineTo(imgOffsetX + width * cellSize, imgOffsetY + y * cellSize)
    ctx.stroke()
  }

  // 图片边框
  ctx.strokeStyle = 'rgba(168,85,247,0.5)'
  ctx.lineWidth = 2
  ctx.strokeRect(imgOffsetX - 2, imgOffsetY - 2, width * cellSize + 4, height * cellSize + 4)

  // BOM 清单
  const bomY = imgOffsetY + height * cellSize + 30
  ctx.font = 'bold 11px "Courier New", monospace'
  ctx.fillStyle = '#a855f7'
  ctx.textAlign = 'center'
  ctx.fillText('— 物料清单 BOM —', canvas.width / 2, bomY)

  ctx.setLineDash([2, 4])
  ctx.strokeStyle = 'rgba(168,85,247,0.2)'
  ctx.lineWidth = 1
  ctx.beginPath()
  ctx.moveTo(padding, bomY + 10)
  ctx.lineTo(canvas.width - padding, bomY + 10)
  ctx.stroke()
  ctx.setLineDash([])

  const bomEntries = [...bom.entries()]
  const colWidth = (canvas.width - padding * 2) / 4
  bomEntries.forEach(([, { color, count }], i) => {
    const col = i % 4
    const row = Math.floor(i / 4)
    const bx = padding + col * colWidth
    const by = bomY + 22 + row * 26

    // 色块
    ctx.fillStyle = `rgb(${color.rgb[0]},${color.rgb[1]},${color.rgb[2]})`
    ctx.fillRect(bx, by, 14, 14)
    ctx.strokeStyle = 'rgba(255,255,255,0.2)'
    ctx.lineWidth = 0.5
    ctx.strokeRect(bx, by, 14, 14)

    // 文字
    ctx.font = '9px "Courier New", monospace'
    ctx.fillStyle = '#9ca3af'
    ctx.textAlign = 'left'
    ctx.fillText(`${color.id} ${color.nameZh}`, bx + 18, by + 8)
    ctx.fillStyle = '#6b7280'
    ctx.fillText(`×${count}`, bx + 18, by + 18)
  })

  // 水印
  ctx.font = '9px "Courier New", monospace'
  ctx.fillStyle = 'rgba(168,85,247,0.3)'
  ctx.textAlign = 'center'
  ctx.fillText('Made with PixelPals 豆豆实验室 · pixelpals.app', canvas.width / 2, canvas.height - 12)

  return canvas
}

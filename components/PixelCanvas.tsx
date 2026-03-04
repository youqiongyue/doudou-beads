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

// 导出用的高清操作图纸（每格标色号 + 行列坐标 + 底部图例）
export function renderExportCanvas(
  mappedColors: BeadColor[][],
  bom: Map<string, { color: BeadColor; count: number }>,
  title = 'PixelPals',
  date = new Date().toLocaleDateString('zh-CN')
): HTMLCanvasElement {
  const rows = mappedColors.length
  const cols = mappedColors[0]?.length ?? 0

  // 格子大小：根据列数自适应，确保色号文字清晰可读
  const cellSize = cols <= 16 ? 64 : cols <= 32 ? 56 : cols <= 64 ? 40 : 30
  const fontSize = Math.max(9, Math.floor(cellSize * 0.38))
  const coordFontSize = Math.max(11, Math.floor(cellSize * 0.28))

  // 坐标轴区域宽度/高度
  const coordMargin = Math.max(32, coordFontSize * 3)
  // 标题区域
  const headerHeight = 70
  // 图例区域
  const bomEntries = [...bom.entries()]
  // 图例每项至少需要 140px 宽度，合理分配列数
  const legendItemMinW = 140
  const availableLegendW = cols * cellSize + coordMargin * 2
  const legendCols = Math.min(bomEntries.length, Math.max(3, Math.floor(availableLegendW / legendItemMinW)))
  const legendRowCount = Math.ceil(bomEntries.length / legendCols)
  const legendHeight = legendRowCount * 32 + 60
  // 总画布尺寸
  const padding = 20
  const gridW = cols * cellSize
  const gridH = rows * cellSize
  const canvasW = gridW + coordMargin * 2 + padding * 2
  const canvasH = headerHeight + coordMargin + gridH + coordMargin + legendHeight + padding * 2

  const canvas = document.createElement('canvas')
  canvas.width = canvasW
  canvas.height = canvasH
  const ctx = canvas.getContext('2d')!

  // ===== 背景 =====
  ctx.fillStyle = '#FFFFFF'
  ctx.fillRect(0, 0, canvasW, canvasH)

  // ===== 标题 =====
  ctx.font = `bold 20px "Courier New", monospace`
  ctx.fillStyle = '#333333'
  ctx.textAlign = 'center'
  ctx.fillText(`${title} · 拼豆图纸`, canvasW / 2, padding + 26)

  ctx.font = `12px "Courier New", monospace`
  ctx.fillStyle = '#888888'
  ctx.fillText(
    `${cols} × ${rows}  ·  ${bom.size} 色  ·  共 ${bomEntries.reduce((s, [, v]) => s + v.count, 0)} 颗  ·  ${date}`,
    canvasW / 2, padding + 48
  )

  // 格子区域起点
  const gridX0 = padding + coordMargin
  const gridY0 = padding + headerHeight + coordMargin

  // ===== 绘制色块 + 色号文字 =====
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const color = mappedColors[r][c]
      const x = gridX0 + c * cellSize
      const y = gridY0 + r * cellSize

      // 色块背景
      ctx.fillStyle = `rgb(${color.rgb[0]},${color.rgb[1]},${color.rgb[2]})`
      ctx.fillRect(x, y, cellSize, cellSize)

      // 色号文字
      const lum = 0.299 * color.rgb[0] + 0.587 * color.rgb[1] + 0.114 * color.rgb[2]
      ctx.fillStyle = lum > 160 ? '#333333' : '#FFFFFF'
      ctx.font = `bold ${fontSize}px "Courier New", monospace`
      ctx.fillText(color.id, x + cellSize / 2, y + cellSize / 2)
    }
  }

  // ===== 网格线 =====
  ctx.strokeStyle = 'rgba(0,0,0,0.2)'
  ctx.lineWidth = 0.5
  for (let c = 0; c <= cols; c++) {
    ctx.beginPath()
    ctx.moveTo(gridX0 + c * cellSize, gridY0)
    ctx.lineTo(gridX0 + c * cellSize, gridY0 + gridH)
    ctx.stroke()
  }
  for (let r = 0; r <= rows; r++) {
    ctx.beginPath()
    ctx.moveTo(gridX0, gridY0 + r * cellSize)
    ctx.lineTo(gridX0 + gridW, gridY0 + r * cellSize)
    ctx.stroke()
  }

  // 每 5/10 格加粗线，方便数格子
  const thickInterval = cols <= 32 ? 5 : 10
  ctx.strokeStyle = 'rgba(0,0,0,0.45)'
  ctx.lineWidth = 1.5
  for (let c = 0; c <= cols; c += thickInterval) {
    ctx.beginPath()
    ctx.moveTo(gridX0 + c * cellSize, gridY0)
    ctx.lineTo(gridX0 + c * cellSize, gridY0 + gridH)
    ctx.stroke()
  }
  for (let r = 0; r <= rows; r += thickInterval) {
    ctx.beginPath()
    ctx.moveTo(gridX0, gridY0 + r * cellSize)
    ctx.lineTo(gridX0 + gridW, gridY0 + r * cellSize)
    ctx.stroke()
  }

  // 外边框
  ctx.strokeStyle = '#333333'
  ctx.lineWidth = 2
  ctx.strokeRect(gridX0, gridY0, gridW, gridH)

  // ===== 行列坐标编号 =====
  // 根据格子大小决定编号间隔，避免数字重叠
  // 预估单个数字宽度，双位数约占 coordFontSize * 1.2
  const maxColDigits = String(cols).length
  const estimatedNumW = coordFontSize * 0.65 * maxColDigits
  const colLabelInterval = estimatedNumW > cellSize * 0.9 ? (cellSize < 40 ? 5 : 2) : 1
  const rowLabelInterval = colLabelInterval

  ctx.font = `bold ${coordFontSize}px "Courier New", monospace`
  ctx.fillStyle = '#555555'

  // 上方列号
  ctx.textAlign = 'center'
  ctx.textBaseline = 'bottom'
  for (let c = 0; c < cols; c++) {
    if ((c + 1) % colLabelInterval === 0 || c === 0) {
      ctx.fillText(`${c + 1}`, gridX0 + c * cellSize + cellSize / 2, gridY0 - 5)
    }
  }
  // 下方列号
  ctx.textBaseline = 'top'
  for (let c = 0; c < cols; c++) {
    if ((c + 1) % colLabelInterval === 0 || c === 0) {
      ctx.fillText(`${c + 1}`, gridX0 + c * cellSize + cellSize / 2, gridY0 + gridH + 5)
    }
  }
  // 左侧行号
  ctx.textAlign = 'right'
  ctx.textBaseline = 'middle'
  for (let r = 0; r < rows; r++) {
    if ((r + 1) % rowLabelInterval === 0 || r === 0) {
      ctx.fillText(`${r + 1}`, gridX0 - 8, gridY0 + r * cellSize + cellSize / 2)
    }
  }
  // 右侧行号
  ctx.textAlign = 'left'
  for (let r = 0; r < rows; r++) {
    if ((r + 1) % rowLabelInterval === 0 || r === 0) {
      ctx.fillText(`${r + 1}`, gridX0 + gridW + 8, gridY0 + r * cellSize + cellSize / 2)
    }
  }

  // ===== 底部图例 =====
  const legendY0 = gridY0 + gridH + coordMargin + 14

  // 分隔线
  ctx.strokeStyle = '#dddddd'
  ctx.lineWidth = 1
  ctx.beginPath()
  ctx.moveTo(padding, legendY0 - 4)
  ctx.lineTo(canvasW - padding, legendY0 - 4)
  ctx.stroke()

  ctx.font = `bold 13px "Courier New", monospace`
  ctx.fillStyle = '#333333'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'top'
  ctx.fillText('— 颜色图例 —', canvasW / 2, legendY0)

  const legendItemW = (canvasW - padding * 2) / legendCols
  const legendStartY = legendY0 + 28

  bomEntries.forEach(([, { color, count }], i) => {
    const col = i % legendCols
    const row = Math.floor(i / legendCols)
    const lx = padding + col * legendItemW + 4
    const ly = legendStartY + row * 30

    // 色块
    ctx.fillStyle = `rgb(${color.rgb[0]},${color.rgb[1]},${color.rgb[2]})`
    ctx.fillRect(lx, ly, 20, 20)
    ctx.strokeStyle = '#cccccc'
    ctx.lineWidth = 0.5
    ctx.strokeRect(lx, ly, 20, 20)

    // 色号 + 中文名 + 数量，单行显示
    ctx.font = `bold 11px "Courier New", monospace`
    ctx.fillStyle = '#333333'
    ctx.textAlign = 'left'
    ctx.textBaseline = 'middle'
    ctx.fillText(`${color.id}`, lx + 24, ly + 7)

    ctx.font = `9px "Courier New", monospace`
    ctx.fillStyle = '#888888'
    ctx.fillText(`×${count}`, lx + 24, ly + 17)
  })

  // ===== 水印 =====
  ctx.font = '9px "Courier New", monospace'
  ctx.fillStyle = '#cccccc'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'bottom'
  ctx.fillText('Made with PixelPals 豆豆实验室', canvasW / 2, canvasH - 6)

  return canvas
}

'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import {
  Upload, Wand2, Download, RotateCcw, Grid3X3,
  Layers, ChevronDown, Sparkles, Info, X
} from 'lucide-react'
// import BGMController from '@/components/BGMController'  // 暂时隐藏音效功能
import PixelCanvas, { renderExportCanvas } from '@/components/PixelCanvas'
import {
  ARTKAL_COLORS, PERLER_COLORS, BeadColor, DitherMode,
  floydSteinbergDither, atkinsonDither, stuckiDither, mapColors, generateBOM, rgbToHex
} from '@/lib/colors'
import {
  playUploadSound, playSuccessSound, playClickSound,
  playExportSound, playErrorSound
} from '@/lib/sounds'

type GridSize = 32 | 64 | 128
type PaletteType = 'artkal' | 'perler'

interface ProcessState {
  status: 'idle' | 'processing' | 'done' | 'error'
  progress: number
  message: string
}

export default function HomePage() {
  const [dragOver, setDragOver] = useState(false)
  const [originalImage, setOriginalImage] = useState<string | null>(null)
  const [mappedColors, setMappedColors] = useState<BeadColor[][] | null>(null)
  const [bom, setBom] = useState<Map<string, { color: BeadColor; count: number }> | null>(null)
  const [gridSize, setGridSize] = useState<GridSize>(64)
  const [palette, setPalette] = useState<PaletteType>('artkal')
  const [ditherMode, setDitherMode] = useState<DitherMode>('none')
  const [numColors, setNumColors] = useState(20)  // K-Means 颜色数量
  const [showGrid, setShowGrid] = useState(true)
  const [cellSize, setCellSize] = useState(16)
  const [editMode, setEditMode] = useState(false)
  const prevCellSizeRef = useRef(16)
  // 调色：记录用户对某个色号的替换映射 { 原色号id -> 新BeadColor }
  const [colorOverrides, setColorOverrides] = useState<Map<string, BeadColor>>(new Map())
  // 调色面板状态
  const [colorPickerTarget, setColorPickerTarget] = useState<{ id: string; color: BeadColor } | null>(null)
  const [processState, setProcessState] = useState<ProcessState>({
    status: 'idle', progress: 0, message: ''
  })
  const [selectedColor, setSelectedColor] = useState<BeadColor | null>(null)
  const [activeTab, setActiveTab] = useState<'canvas' | 'bom'>('canvas')
  const [showTip, setShowTip] = useState(true)

  const fileInputRef = useRef<HTMLInputElement>(null)
  const hiddenCanvasRef = useRef<HTMLCanvasElement>(null)
  const isFirstRender = useRef(true)

  // 切换抖动模式时自动重新转换
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }
    if (originalImage && processState.status !== 'processing') {
      processFromDataUrl(originalImage)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ditherMode])

  // 抖动算法配置
const DITHER_OPTIONS: { value: DitherMode; label: string; desc: string; tooltip: string; emoji: string }[] = [
  { value: 'none',     label: '直接映射', desc: '颜色最准确',  tooltip: '颜色最准确，适合色彩鲜明的图案',           emoji: '🎯' },
  { value: 'floyd',   label: 'Floyd',   desc: '通用过渡',    tooltip: '通用过渡，老朋友，适合大多数图案',           emoji: '🌊' },
  { value: 'atkinson',label: 'Atkinson',desc: '轮廓清晰',    tooltip: '人物/动漫首选，轮廓清晰不模糊（最推荐 ✨）', emoji: '✨' },
  { value: 'stucki',  label: 'Stucki',  desc: '渐变细腻',    tooltip: '风景/渐变首选，过渡最均匀细腻',             emoji: '🎨' },
]

  const processFromDataUrl = useCallback((dataUrl: string) => {
    playUploadSound()
    setProcessState({ status: 'processing', progress: 10, message: '读取图片...' })
    setMappedColors(null)
    setBom(null)

    const img = new Image()
    img.onload = () => {
      setProcessState({ status: 'processing', progress: 30, message: '缩放图片...' })

      const canvas = hiddenCanvasRef.current!

      // gridSize 代表最长边的格子数，短边按原图比例自动计算
      let gw: number, gh: number
      if (img.width >= img.height) {
        gw = gridSize
        gh = Math.max(1, Math.round(gridSize * img.height / img.width))
      } else {
        gh = gridSize
        gw = Math.max(1, Math.round(gridSize * img.width / img.height))
      }
      canvas.width = gw
      canvas.height = gh
      const ctx = canvas.getContext('2d')!

      // === 区域平均采样（Area Average Sampling）===
      // 把原图精确分成 gw × gh 个矩形区域，每个区域所有像素取平均
      // 优点：保留对称结构，不丢失细节，不过度模糊
      const srcCanvas = document.createElement('canvas')
      srcCanvas.width = img.width
      srcCanvas.height = img.height
      const srcCtx = srcCanvas.getContext('2d')!
      srcCtx.drawImage(img, 0, 0)
      const srcData = srcCtx.getImageData(0, 0, img.width, img.height).data

      const dstData = ctx.createImageData(gw, gh)
      const scaleX = img.width / gw
      const scaleY = img.height / gh

      for (let dy = 0; dy < gh; dy++) {
        for (let dx = 0; dx < gw; dx++) {
          // 源图中对应的矩形区域
          const sx0 = Math.floor(dx * scaleX)
          const sy0 = Math.floor(dy * scaleY)
          const sx1 = Math.min(Math.floor((dx + 1) * scaleX), img.width)
          const sy1 = Math.min(Math.floor((dy + 1) * scaleY), img.height)

          let rSum = 0, gSum = 0, bSum = 0, aSum = 0, count = 0
          for (let sy = sy0; sy < sy1; sy++) {
            for (let sx = sx0; sx < sx1; sx++) {
              const si = (sy * img.width + sx) * 4
              rSum += srcData[si]
              gSum += srcData[si + 1]
              bSum += srcData[si + 2]
              aSum += srcData[si + 3]
              count++
            }
          }

          const di = (dy * gw + dx) * 4
          if (count > 0) {
            dstData.data[di] = Math.round(rSum / count)
            dstData.data[di + 1] = Math.round(gSum / count)
            dstData.data[di + 2] = Math.round(bSum / count)
            dstData.data[di + 3] = Math.round(aSum / count)
          }
        }
      }
      ctx.putImageData(dstData, 0, 0)

      // 轻微对比度增强（让颜色更鲜明，但不要吞掉小细节）
      const imageData = ctx.getImageData(0, 0, gw, gh)
      enhanceContrast(imageData.data, 1.1, 1.08)
      ctx.putImageData(imageData, 0, 0)

      setProcessState({ status: 'processing', progress: 60, message: '匹配色号...' })

      // 异步处理颜色映射（避免阻塞 UI）
      setTimeout(() => {
        const freshData = ctx.getImageData(0, 0, gw, gh)
        const paletteColors = palette === 'artkal' ? ARTKAL_COLORS : PERLER_COLORS

        const { mapped } = ditherMode === 'floyd'
          ? floydSteinbergDither(freshData.data, gw, gh, paletteColors)
          : ditherMode === 'atkinson'
          ? atkinsonDither(freshData.data, gw, gh, paletteColors)
          : ditherMode === 'stucki'
          ? stuckiDither(freshData.data, gw, gh, paletteColors)
          : mapColors(freshData.data, gw, gh, paletteColors, numColors)

        setProcessState({ status: 'processing', progress: 90, message: '生成图纸...' })

        setTimeout(() => {
          const bomData = generateBOM(mapped)
          setMappedColors(mapped)
          setBom(bomData)
          setProcessState({ status: 'done', progress: 100, message: `完成！共 ${bomData.size} 种色号` })
          playSuccessSound()
          setActiveTab('canvas')
          // 默认选中中间位置的非白色色块，让用户知道色块可以点击
          const bomEntries = [...bomData.entries()]
          const nonWhiteEntries = bomEntries.filter(([_, v]) => {
            const [r, g, b] = v.color.rgb
            // 排除白色及接近白色的颜色（RGB 都大于 240）
            return !(r > 240 && g > 240 && b > 240)
          })
          const candidates = nonWhiteEntries.length > 0 ? nonWhiteEntries : bomEntries
          const midIdx = Math.floor(candidates.length / 2)
          if (candidates[midIdx]) {
            setSelectedColor(candidates[midIdx][1].color)
          }
        }, 100)
      }, 50)
    }
    img.src = dataUrl
  }, [gridSize, palette, ditherMode, numColors])

  // 处理图片上传（File 对象）
  const processImage = useCallback((file: File) => {
    if (!file.type.startsWith('image/')) {
      playErrorSound()
      setProcessState({ status: 'error', progress: 0, message: '请上传图片文件！' })
      return
    }
    const reader = new FileReader()
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string
      setOriginalImage(dataUrl)
      processFromDataUrl(dataUrl)
    }
    reader.readAsDataURL(file)
  }, [processFromDataUrl])

  // 对比度增强
  function enhanceContrast(data: Uint8ClampedArray, saturation: number, contrast: number) {
    for (let i = 0; i < data.length; i += 4) {
      // 对比度
      data[i] = Math.min(255, Math.max(0, (data[i] - 128) * contrast + 128))
      data[i + 1] = Math.min(255, Math.max(0, (data[i + 1] - 128) * contrast + 128))
      data[i + 2] = Math.min(255, Math.max(0, (data[i + 2] - 128) * contrast + 128))

      // 饱和度（简化版）
      const avg = (data[i] + data[i + 1] + data[i + 2]) / 3
      data[i] = Math.min(255, Math.max(0, avg + (data[i] - avg) * saturation))
      data[i + 1] = Math.min(255, Math.max(0, avg + (data[i + 1] - avg) * saturation))
      data[i + 2] = Math.min(255, Math.max(0, avg + (data[i + 2] - avg) * saturation))
    }
  }

  // 拖拽处理
  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setDragOver(false)
    const file = e.dataTransfer.files[0]
    if (file) processImage(file)
  }, [processImage])

  // 导出图纸（使用 resolvedColors，包含用户调色覆盖）
  const handleExport = useCallback(() => {
    if (!mappedColors || !bom) return
    playExportSound()
    // 用调色后的颜色导出
    const exportColors = mappedColors.map(row =>
      row.map(c => colorOverrides.get(c.id) ?? c)
    )
    // 重新计算调色后的 BOM
    const exportBom = generateBOM(exportColors)
    const canvas = renderExportCanvas(exportColors, exportBom, 'PixelPals', new Date().toLocaleDateString('zh-CN'))
    const link = document.createElement('a')
    const exportW = exportColors[0]?.length ?? gridSize
    const exportH = exportColors.length ?? gridSize
    link.download = `pixelpals_chart_${exportW}x${exportH}_${Date.now()}.png`
    link.href = canvas.toDataURL('image/png')
    link.click()
  }, [mappedColors, bom, gridSize, colorOverrides])

  // 应用调色覆盖，生成最终的 mappedColors
  const resolvedColors = mappedColors
    ? mappedColors.map(row => row.map(c => colorOverrides.get(c.id) ?? c))
    : null

  // 替换某个色号
  const handleColorReplace = (targetId: string, newColor: BeadColor) => {
    setColorOverrides(prev => {
      const next = new Map(prev)
      next.set(targetId, newColor)
      return next
    })
    setColorPickerTarget(null)
    // 重新生成 BOM
    if (mappedColors) {
      const newMapped = mappedColors.map(row => row.map(c => {
        const override = c.id === targetId ? newColor : (colorOverrides.get(c.id) ?? c)
        return override
      }))
      setBom(generateBOM(newMapped))
    }
  }

  // 重置
  const handleReset = () => {
    playClickSound()
    setOriginalImage(null)
    setMappedColors(null)
    setBom(null)
    setProcessState({ status: 'idle', progress: 0, message: '' })
    setSelectedColor(null)
    setColorOverrides(new Map())
    setColorPickerTarget(null)
    setEditMode(false)
  }

  const totalBeads = bom ? [...bom.values()].reduce((s, v) => s + v.count, 0) : 0

  return (
    <main className="min-h-screen pixel-grid-bg relative overflow-hidden">
      {/* 装饰背景圆 */}
      <div className="deco-circle w-96 h-96 bg-purple-600/20 -top-20 -left-20 animate-float" />
      <div className="deco-circle w-80 h-80 bg-pink-600/15 top-1/3 -right-20 animate-float-slow" />
      <div className="deco-circle w-64 h-64 bg-cyan-600/15 bottom-20 left-1/4 animate-float" style={{ animationDelay: '3s' }} />

      {/* BGM 控制器（暂时隐藏） */}
      {/* <BGMController /> */}

      {/* 隐藏画布（用于图像处理） */}
      <canvas ref={hiddenCanvasRef} className="hidden" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 py-8">

        {/* 顶部标题 */}
        <header className="text-center mb-10">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-8 h-8 bg-purple-500 flex items-center justify-center text-lg"
              style={{ imageRendering: 'pixelated' }}>
              🎮
            </div>
            <h1 className="font-pixel text-2xl md:text-3xl gradient-text glow-text tracking-wider">
              PixelPals
            </h1>
            <div className="w-8 h-8 bg-pink-500 flex items-center justify-center text-lg">
              🫧
            </div>
          </div>
          <p className="font-pixel text-[10px] text-purple-300/70 tracking-widest">
            豆豆实验室 · 照片转拼豆图纸
          </p>
          <div className="flex justify-center gap-1 mt-3">
            {['#', '#', '#'].map((_, i) => (
              <div key={i} className={`w-2 h-2 ${i === 1 ? 'bg-purple-400' : 'bg-purple-800'}`} />
            ))}
          </div>
        </header>

        {/* 提示横幅 */}
        {showTip && (
          <div className="glass-card mb-6 px-4 py-3 flex items-center justify-between border-l-2 border-purple-500">
            <div className="flex items-center gap-2 text-xs text-gray-400">
              <Info size={14} className="text-purple-400 shrink-0" />
              <span>上传任意照片，自动转换为可实操的拼豆图纸，支持 Artkal / Perler 色号匹配</span>
            </div>
            <button onClick={() => setShowTip(false)} className="text-gray-600 hover:text-gray-400 ml-3">
              <X size={14} />
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* 左侧：控制面板 */}
          <div className="lg:col-span-1 space-y-4">

            {/* 上传区域 */}
            <div className="glass-card p-4">
              <h2 className="font-pixel text-[10px] text-purple-300 mb-3 flex items-center gap-2">
                <Upload size={12} /> 上传图片
              </h2>

              <div
                className={`upload-zone rounded-none p-6 text-center cursor-pointer transition-all ${dragOver ? 'drag-over' : ''}`}
                onDragOver={e => { e.preventDefault(); setDragOver(true) }}
                onDragLeave={() => setDragOver(false)}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
              >
                {originalImage ? (
                  <div className="relative">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={originalImage}
                      alt="原图"
                      className="max-h-40 mx-auto object-contain"
                      style={{ imageRendering: 'pixelated' }}
                    />
                    <div className="absolute inset-0 bg-black/50 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="font-pixel text-[9px] text-white">点击更换</span>
                    </div>
                  </div>
                ) : (
                  <div className="py-4">
                    <div className="text-4xl mb-3 animate-bounce">📸</div>
                    <p className="font-pixel text-[9px] text-purple-300 mb-1">拖拽或点击上传</p>
                    <p className="text-xs text-gray-500">支持 JPG / PNG / WebP</p>
                  </div>
                )}
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={e => e.target.files?.[0] && processImage(e.target.files[0])}
              />
            </div>

            {/* 参数设置 */}
            <div className="glass-card p-4 space-y-4">
              <h2 className="font-pixel text-[10px] text-purple-300 flex items-center gap-2">
                <Layers size={12} /> 参数设置
              </h2>

              {/* 网格尺寸 */}
              <div>
                <label className="text-xs text-gray-400 mb-2 block">网格尺寸</label>
                <div className="grid grid-cols-3 gap-2">
                  {([32, 64, 128] as GridSize[]).map(size => (
                    <button
                      key={size}
                      onClick={() => { playClickSound(); setGridSize(size) }}
                      className={`py-2 text-[10px] font-pixel border transition-all ${
                        gridSize === size
                          ? 'border-purple-500 bg-purple-500/20 text-purple-300'
                          : 'border-gray-700 text-gray-500 hover:border-gray-500'
                      }`}
                    >
                      {size}×{size}
                    </button>
                  ))}
                </div>
              </div>

              {/* 色库选择 */}
              <div>
                <label className="text-xs text-gray-400 mb-2 block">色库品牌</label>
                <div className="grid grid-cols-2 gap-2">
                  {(['artkal', 'perler'] as PaletteType[]).map(p => (
                    <button
                      key={p}
                      onClick={() => { playClickSound(); setPalette(p) }}
                      className={`py-2 text-[10px] font-pixel border transition-all ${
                        palette === p
                          ? 'border-pink-500 bg-pink-500/20 text-pink-300'
                          : 'border-gray-700 text-gray-500 hover:border-gray-500'
                      }`}
                    >
                      {p === 'artkal' ? 'Artkal 72色' : 'Perler 48色'}
                    </button>
                  ))}
                </div>
              </div>

              {/* 颜色数量（K-Means 量化） */}
              <div>
                <div className="flex justify-between text-xs text-gray-400 mb-1">
                  <span>🎨 颜色数量</span>
                  <span className="text-pink-300 font-bold">{numColors} 色</span>
                </div>
                <input
                  type="range" min="8" max="64" step="2" value={numColors}
                  onChange={e => setNumColors(parseInt(e.target.value))}
                  className="w-full accent-pink-500 cursor-pointer"
                />
                <div className="text-[10px] text-gray-600 mt-0.5">越多越细腻，越少越简洁</div>
              </div>

              {/* 抖动算法选择 */}
              <div>
                <label className="text-xs text-gray-400 mb-2 block">抖动算法</label>
                <div className="grid grid-cols-2 gap-1.5">
                  {DITHER_OPTIONS.map(opt => (
                    <button
                      key={opt.value}
                      title={opt.tooltip}
                      disabled={processState.status === 'processing'}
                      onClick={() => {
                        if (processState.status === 'processing') return
                        playClickSound()
                        setDitherMode(opt.value)
                      }}
                      className={`py-2 px-2 text-left border transition-all ${
                        processState.status === 'processing'
                          ? 'opacity-40 cursor-not-allowed'
                          : ''
                      } ${
                        ditherMode === opt.value
                          ? 'border-purple-500 bg-purple-500/20 text-purple-300'
                          : 'border-gray-700 text-gray-500 hover:border-gray-500'
                      }`}
                    >
                      <div className="text-[10px] font-pixel">{opt.emoji} {opt.label}</div>
                      <div className="text-[9px] text-gray-600 mt-0.5">{opt.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* 网格显示 */}
              <div className="flex items-center justify-between">
                <div className="text-xs text-gray-400">显示网格线</div>
                <button
                  onClick={() => { playClickSound(); setShowGrid(v => !v) }}
                  className={`w-12 h-6 relative transition-colors ${showGrid ? 'bg-cyan-600' : 'bg-gray-700'}`}
                >
                  <div className={`absolute top-1 w-4 h-4 bg-white transition-transform ${showGrid ? 'translate-x-7' : 'translate-x-1'}`} />
                </button>
              </div>

              {/* 像素块大小 */}
              <div>
                <div className="flex justify-between text-xs text-gray-400 mb-1">
                  <span>像素块大小</span>
                  <span className="text-purple-300">{cellSize}px</span>
                </div>
                <input
                  type="range" min="4" max="32" step="2" value={cellSize}
                  onChange={e => setCellSize(parseInt(e.target.value))}
                  className="w-full accent-purple-500 cursor-pointer"
                />
              </div>
            </div>

            {/* 操作按钮 */}
            <div className="space-y-2">
              <button
                onClick={() => originalImage && processFromDataUrl(originalImage)}
                disabled={!originalImage || processState.status === 'processing'}
                className="w-full pixel-btn py-3 bg-purple-600 text-white border-purple-400 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <Wand2 size={14} />
                <span>开始转换</span>
              </button>

              {mappedColors && (
                <>
                  <button
                    onClick={handleExport}
                    className="w-full pixel-btn py-3 bg-pink-600 text-white border-pink-400 flex items-center justify-center gap-2"
                  >
                    <Download size={14} />
                    <span>导出操作图纸</span>
                  </button>
                  <button
                    onClick={handleReset}
                    className="w-full pixel-btn py-2 bg-transparent text-gray-400 border-gray-600 flex items-center justify-center gap-2"
                  >
                    <RotateCcw size={12} />
                    <span className="text-[10px]">重新开始</span>
                  </button>
                </>
              )}
            </div>

            {/* 进度条 */}
            {processState.status === 'processing' && (
              <div className="glass-card p-3">
                <div className="flex justify-between text-xs mb-2">
                  <span className="text-purple-300 font-pixel text-[9px]">{processState.message}</span>
                  <span className="text-gray-500">{processState.progress}%</span>
                </div>
                <div className="h-2 bg-gray-800 overflow-hidden">
                  <div
                    className="h-full progress-bar transition-all duration-300"
                    style={{ width: `${processState.progress}%` }}
                  />
                </div>
              </div>
            )}

            {/* 完成状态 */}
            {processState.status === 'done' && (
              <div className="glass-card p-3 border-l-2 border-green-500">
                <div className="flex items-center gap-2 text-xs">
                  <Sparkles size={12} className="text-green-400" />
                  <span className="text-green-300 font-pixel text-[9px]">{processState.message}</span>
                </div>
                <div className="text-[10px] text-gray-500 mt-1">
                  共 {totalBeads.toLocaleString()} 颗豆豆
                </div>
              </div>
            )}

            {/* 错误状态 */}
            {processState.status === 'error' && (
              <div className="glass-card p-3 border-l-2 border-red-500">
                <span className="text-red-400 text-xs">{processState.message}</span>
              </div>
            )}
          </div>

          {/* 右侧：结果展示 */}
          <div className="lg:col-span-2">
            {!mappedColors ? (
              /* 空状态 */
              <div className="glass-card h-full min-h-96 flex flex-col items-center justify-center p-8">
                <div className="text-6xl mb-4 opacity-30">🎨</div>
                <p className="font-pixel text-[10px] text-gray-600 text-center leading-relaxed">
                  上传一张照片<br />开始你的像素之旅
                </p>
                <div className="mt-6 grid grid-cols-8 gap-1 opacity-20">
                  {Array.from({ length: 64 }).map((_, i) => (
                    <div
                      key={i}
                      className="w-4 h-4"
                      style={{
                        backgroundColor: `hsl(${(i * 37) % 360}, 60%, 50%)`
                      }}
                    />
                  ))}
                </div>
              </div>
            ) : (
              <div className="glass-card overflow-hidden">
                {/* Tab 切换 */}
                <div className="flex border-b border-purple-900/50">
                  <button
                    onClick={() => { playClickSound(); setActiveTab('canvas') }}
                    className={`flex-1 py-3 font-pixel text-[9px] flex items-center justify-center gap-2 transition-colors ${
                      activeTab === 'canvas'
                        ? 'text-purple-300 border-b-2 border-purple-500 bg-purple-500/10'
                        : 'text-gray-500 hover:text-gray-300'
                    }`}
                  >
                    <Grid3X3 size={12} /> 像素图纸
                  </button>
                  <button
                    onClick={() => { playClickSound(); setActiveTab('bom') }}
                    className={`flex-1 py-3 font-pixel text-[9px] flex items-center justify-center gap-2 transition-colors ${
                      activeTab === 'bom'
                        ? 'text-pink-300 border-b-2 border-pink-500 bg-pink-500/10'
                        : 'text-gray-500 hover:text-gray-300'
                    }`}
                  >
                    <Layers size={12} /> 物料清单
                    {bom && (
                      <span className="bg-pink-600 text-white text-[8px] px-1.5 py-0.5 font-pixel">
                        {bom.size}色
                      </span>
                    )}
                  </button>
                </div>

                {/* 像素图纸 Tab */}
                {activeTab === 'canvas' && (
                  <div className="p-4">
                    {/* 信息栏 + 编辑模式开关 */}
                    <div className="flex items-center justify-between mb-3 text-xs text-gray-500">
                      <span className="font-pixel text-[9px] text-purple-300">
                      {resolvedColors![0]?.length ?? gridSize}×{resolvedColors!.length ?? gridSize} · {palette.toUpperCase()} · {numColors}色 · {DITHER_OPTIONS.find(o => o.value === ditherMode)?.label}
                      </span>
                      <button
        onClick={() => {
                  playClickSound()
                  setEditMode(v => !v)
                }}
                        className={`flex items-center gap-1.5 px-2 py-1 text-[9px] font-pixel border transition-all ${
                          editMode
                            ? 'border-yellow-500 bg-yellow-500/20 text-yellow-300'
                            : 'border-gray-700 text-gray-500 hover:border-gray-500'
                        }`}
                      >
                        ✏️ {editMode ? '编辑中' : '编辑模式'}
                      </button>
                    </div>

                    {/* 画布容器 */}
                    <div className="overflow-auto bg-black/30 p-2 flex justify-center"
                      style={{ maxHeight: '65vh' }}>
                      <PixelCanvas
                        mappedColors={resolvedColors!}
                        cellSize={cellSize}
                        showGrid={showGrid}
                        showLabel={editMode}
                        onCellClick={(x, y, color) => {
                          playClickSound()
                          setSelectedColor(color)
                        }}
                      />
                    </div>

                    {/* 选中色号信息 + 调色入口 */}
                    {selectedColor && (
                      <div className="mt-3 glass-card p-3 flex items-center gap-3 border border-purple-500/30">
                        <div
                          className="w-8 h-8 border-2 border-white/20 shrink-0"
                          style={{ backgroundColor: `rgb(${selectedColor.rgb.join(',')})` }}
                        />
                        <div>
                          <div className="font-pixel text-[10px] text-purple-300">{selectedColor.id}</div>
                          <div className="text-sm text-gray-300">{selectedColor.nameZh}</div>
                          <div className="text-xs text-gray-500">{rgbToHex(selectedColor.rgb)}</div>
                        </div>
                        <div className="ml-auto text-xs text-gray-500">
                          共 {bom?.get(selectedColor.id)?.count ?? 0} 颗
                        </div>
                        {editMode && (
                          <button
                            onClick={() => setColorPickerTarget({ id: selectedColor.id, color: selectedColor })}
                            className="ml-2 px-2 py-1 text-[9px] font-pixel border border-yellow-500/50 text-yellow-300 hover:bg-yellow-500/20 transition-colors"
                          >
                            🎨 换色
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {/* BOM 清单 Tab */}
                {activeTab === 'bom' && bom && (
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-pixel text-[9px] text-pink-300">
                        物料清单 · {bom.size} 种色号
                      </span>
                      <span className="text-xs text-gray-500">
                        合计 {totalBeads.toLocaleString()} 颗
                      </span>
                    </div>

                    <div className="space-y-1 max-h-[60vh] overflow-y-auto pr-1">
                      {[...bom.entries()].map(([id, { color, count }], i) => (
                        <div
                          key={id}
                          className="flex items-center gap-3 p-2 hover:bg-white/5 transition-colors cursor-pointer group"
                          onClick={() => { playClickSound(); setSelectedColor(color) }}
                        >
                          {/* 排名 */}
                          <span className="text-[10px] text-gray-600 w-5 text-right shrink-0">
                            {i + 1}
                          </span>

                          {/* 色块 */}
                          <div
                            className="w-6 h-6 shrink-0 border border-white/10 group-hover:scale-110 transition-transform"
                            style={{ backgroundColor: `rgb(${color.rgb.join(',')})` }}
                          />

                          {/* 色号信息 */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="font-pixel text-[9px] text-purple-300">{color.id}</span>
                              <span className="text-xs text-gray-300 truncate">{color.nameZh}</span>
                            </div>
                            <div className="text-[10px] text-gray-600">{rgbToHex(color.rgb)}</div>
                          </div>

                          {/* 数量 */}
                          <div className="text-right shrink-0">
                            <div className="text-sm text-gray-300 font-mono">{count}</div>
                            <div className="text-[10px] text-gray-600">颗</div>
                          </div>

                          {/* 进度条 + 编辑模式换色按钮 */}
                          <div className="w-16 h-1.5 bg-gray-800 shrink-0">
                            <div
                              className="h-full"
                              style={{
                                width: `${(count / totalBeads) * 100}%`,
                                backgroundColor: `rgb(${color.rgb.join(',')})`,
                              }}
                            />
                          </div>
                          {editMode && (
                            <button
                              onClick={e => { e.stopPropagation(); playClickSound(); setColorPickerTarget({ id, color }) }}
                              className="shrink-0 px-1.5 py-0.5 text-[8px] font-pixel border border-yellow-600/40 text-yellow-400/70 hover:bg-yellow-500/20 transition-colors"
                            >
                              换
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* SEO 语义内容（视觉隐藏，搜索引擎可读） */}
        <section className="sr-only" aria-label="关于 PixelPals 豆豆实验室">
          <h2>PixelPals 豆豆实验室 — 免费在线照片转拼豆图纸工具</h2>
          <p>
            PixelPals 是一款免费的在线拼豆图纸生成工具，可以将任意照片自动转换为拼豆图纸。
            支持 Artkal（72色）和 Perler（48色）两大品牌色号自动匹配，提供 Floyd-Steinberg、
            Atkinson、Stucki 多种抖动算法，让像素画效果更精细。工具自动生成物料清单（BOM），
            方便你一键统计所需豆豆数量和色号，导出高清可打印图纸，是拼豆爱好者、手工 DIY 玩家的必备神器。
          </p>
          <h3>主要功能</h3>
          <ul>
            <li>上传照片自动转换拼豆像素图纸</li>
            <li>支持 Artkal 72色 / Perler 48色 色号匹配</li>
            <li>多种抖动算法：直接映射、Floyd-Steinberg、Atkinson、Stucki</li>
            <li>自动生成物料清单（BOM），统计每种色号用量</li>
            <li>在线调色换色，实时预览效果</li>
            <li>导出高清 PNG 图纸，支持海报模式和色号图纸模式</li>
            <li>支持 32×32、64×64、128×128 多种网格尺寸</li>
          </ul>
        </section>

        {/* 底部 */}
        <footer className="text-center mt-10 text-[10px] text-gray-700 font-pixel">
          <div className="flex justify-center gap-2 mb-2">
            {['■', '▲', '●', '◆'].map((s, i) => (
              <span key={i} className="text-purple-900">{s}</span>
            ))}
          </div>
          PIXELPALS · 豆豆实验室 · 2026
        </footer>
      </div>

      {/* 调色面板弹窗 */}
      {colorPickerTarget && (() => {
        const paletteColors = palette === 'artkal' ? ARTKAL_COLORS : PERLER_COLORS
        return (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
            onClick={() => setColorPickerTarget(null)}>
            <div className="glass-card p-5 w-[480px] max-w-[95vw] max-h-[80vh] overflow-y-auto"
              onClick={e => e.stopPropagation()}>
              {/* 标题 */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 border-2 border-white/20"
                    style={{ backgroundColor: `rgb(${colorPickerTarget.color.rgb.join(',')})` }} />
                  <div>
                    <div className="font-pixel text-[10px] text-yellow-300">{colorPickerTarget.color.id} → 替换为</div>
                    <div className="text-xs text-gray-400">{colorPickerTarget.color.nameZh}</div>
                  </div>
                </div>
                <button onClick={() => setColorPickerTarget(null)} className="text-gray-500 hover:text-gray-300">
                  <X size={16} />
                </button>
              </div>

              {/* 色库网格 */}
              <div className="grid grid-cols-8 gap-1.5">
                {paletteColors.map(c => (
                  <button
                    key={c.id}
                    title={`${c.id} ${c.nameZh}`}
                    onClick={() => handleColorReplace(colorPickerTarget.id, c)}
                    className={`relative group aspect-square border-2 transition-all hover:scale-110 ${
                      c.id === colorPickerTarget.color.id
                        ? 'border-yellow-400 scale-110'
                        : 'border-transparent hover:border-white/50'
                    }`}
                    style={{ backgroundColor: `rgb(${c.rgb.join(',')})` }}
                  >
                    {/* hover 时显示色号 */}
                    <div className="absolute inset-0 flex items-end justify-center opacity-0 group-hover:opacity-100 transition-opacity pb-0.5">
                      <span className="text-[6px] font-pixel leading-none px-0.5"
                        style={{ color: (0.299*c.rgb[0]+0.587*c.rgb[1]+0.114*c.rgb[2]) > 128 ? '#000' : '#fff' }}>
                        {c.id}
                      </span>
                    </div>
                  </button>
                ))}
              </div>

              <div className="mt-3 text-[9px] text-gray-600 font-pixel text-center">
                点击色块即可替换 · 此操作会替换图纸中所有该色号
              </div>
            </div>
          </div>
        )
      })()}
    </main>
  )
}

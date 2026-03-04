'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { Music, CloudRain, VolumeX, Volume2 } from 'lucide-react'
import { playClickSound, setSoundEnabled } from '@/lib/sounds'

type BGMMode = 'off' | 'lofi' | 'rain'

// 用 Web Audio API 生成 Lo-fi 氛围音
function createLofiAmbience(ctx: AudioContext): AudioNode[] {
  const nodes: AudioNode[] = []

  // 低频嗡嗡声
  const osc1 = ctx.createOscillator()
  const gain1 = ctx.createGain()
  osc1.type = 'sine'
  osc1.frequency.value = 55
  gain1.gain.value = 0.04
  osc1.connect(gain1)
  gain1.connect(ctx.destination)
  osc1.start()
  nodes.push(osc1, gain1)

  // 中频和弦
  const osc2 = ctx.createOscillator()
  const gain2 = ctx.createGain()
  osc2.type = 'triangle'
  osc2.frequency.value = 220
  gain2.gain.value = 0.02
  osc2.connect(gain2)
  gain2.connect(ctx.destination)
  osc2.start()
  nodes.push(osc2, gain2)

  // 高频泛音
  const osc3 = ctx.createOscillator()
  const gain3 = ctx.createGain()
  osc3.type = 'sine'
  osc3.frequency.value = 440
  gain3.gain.value = 0.01
  osc3.connect(gain3)
  gain3.connect(ctx.destination)
  osc3.start()
  nodes.push(osc3, gain3)

  return nodes
}

// 生成白噪音（雨声）
function createRainNoise(ctx: AudioContext): AudioNode[] {
  const bufferSize = ctx.sampleRate * 2
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * 0.3
  }

  const source = ctx.createBufferSource()
  source.buffer = buffer
  source.loop = true

  // 低通滤波器模拟雨声
  const filter = ctx.createBiquadFilter()
  filter.type = 'lowpass'
  filter.frequency.value = 800
  filter.Q.value = 0.5

  const gain = ctx.createGain()
  gain.gain.value = 0.15

  source.connect(filter)
  filter.connect(gain)
  gain.connect(ctx.destination)
  source.start()

  return [source, filter, gain]
}

export default function BGMController() {
  const [mode, setMode] = useState<BGMMode>('off')
  const [volume, setVolume] = useState(0.5)
  const [showVolume, setShowVolume] = useState(false)
  const audioCtxRef = useRef<AudioContext | null>(null)
  const nodesRef = useRef<AudioNode[]>([])
  const masterGainRef = useRef<GainNode | null>(null)

  const stopAll = useCallback(() => {
    nodesRef.current.forEach(node => {
      try {
        if (node instanceof AudioScheduledSourceNode) node.stop()
        node.disconnect()
      } catch { /* 忽略 */ }
    })
    nodesRef.current = []
  }, [])

  const startMode = useCallback((newMode: BGMMode) => {
    stopAll()
    if (newMode === 'off') return

    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)()
    }
    const ctx = audioCtxRef.current

    // 主音量节点
    if (!masterGainRef.current) {
      masterGainRef.current = ctx.createGain()
      masterGainRef.current.connect(ctx.destination)
    }
    masterGainRef.current.gain.value = volume

    if (newMode === 'lofi') {
      nodesRef.current = createLofiAmbience(ctx)
    } else if (newMode === 'rain') {
      nodesRef.current = createRainNoise(ctx)
    }
  }, [stopAll, volume])

  useEffect(() => {
    if (masterGainRef.current) {
      masterGainRef.current.gain.value = volume
    }
  }, [volume])

  useEffect(() => {
    return () => stopAll()
  }, [stopAll])

  const handleModeChange = (newMode: BGMMode) => {
    const turningOn = newMode !== 'off'
    setSoundEnabled(turningOn)  // 同步控制所有音效
    if (turningOn) playClickSound()  // 只在开启时播放点击音
    setMode(newMode)
    startMode(newMode)
  }

  const modeConfig = {
    off: { icon: VolumeX, label: 'OFF', color: 'text-gray-500' },
    lofi: { icon: Music, label: 'LO-FI', color: 'text-purple-400' },
    rain: { icon: CloudRain, label: 'RAIN', color: 'text-cyan-400' },
  }

  const current = modeConfig[mode]
  const Icon = current.icon

  return (
    <div className="fixed top-4 right-4 z-50 flex items-center gap-2">
      {/* 音量滑块 */}
      {showVolume && mode !== 'off' && (
        <div className="glass-card px-3 py-2 flex items-center gap-2">
          <Volume2 size={12} className="text-purple-400" />
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={volume}
            onChange={e => setVolume(parseFloat(e.target.value))}
            className="w-20 accent-purple-500 cursor-pointer"
          />
        </div>
      )}

      {/* BGM 切换按钮组 */}
      <div className="glass-card flex items-center gap-1 p-1.5">
        {(Object.keys(modeConfig) as BGMMode[]).map(m => {
          const cfg = modeConfig[m]
          const ModeIcon = cfg.icon
          const isActive = mode === m
          return (
            <button
              key={m}
              onClick={() => handleModeChange(m)}
              className={`
                flex items-center gap-1.5 px-2.5 py-1.5 text-[9px] font-pixel
                transition-all duration-150
                ${isActive
                  ? `${cfg.color} bg-white/10 border border-current/50`
                  : 'text-gray-500 hover:text-gray-300'
                }
              `}
              title={cfg.label}
            >
              <ModeIcon size={12} />
              <span className="hidden sm:inline">{cfg.label}</span>
            </button>
          )
        })}

        {/* 音量按钮 */}
        <button
          onClick={() => setShowVolume(v => !v)}
          className="px-2 py-1.5 text-gray-500 hover:text-purple-400 transition-colors"
        >
          <Volume2 size={12} />
        </button>
      </div>

      {/* 状态指示灯 */}
      {mode !== 'off' && (
        <div className={`w-2 h-2 rounded-full animate-pulse ${mode === 'lofi' ? 'bg-purple-400' : 'bg-cyan-400'}`} />
      )}
    </div>
  )
}

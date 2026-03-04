// 8-bit 音效生成器（使用 Web Audio API）
let audioCtx: AudioContext | null = null

// 全局音效开关（默认关闭，避免打扰用户）
let soundEnabled = false

export function setSoundEnabled(enabled: boolean) {
  soundEnabled = enabled
}

export function isSoundEnabled() {
  return soundEnabled
}

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)()
  }
  return audioCtx
}

function playTone(
  frequency: number,
  duration: number,
  type: OscillatorType = 'square',
  volume = 0.15,
  delay = 0
) {
  if (!soundEnabled) return  // 全局静音检查
  try {
    const ctx = getAudioContext()
    const oscillator = ctx.createOscillator()
    const gainNode = ctx.createGain()

    oscillator.connect(gainNode)
    gainNode.connect(ctx.destination)

    oscillator.type = type
    oscillator.frequency.setValueAtTime(frequency, ctx.currentTime + delay)

    gainNode.gain.setValueAtTime(0, ctx.currentTime + delay)
    gainNode.gain.linearRampToValueAtTime(volume, ctx.currentTime + delay + 0.01)
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + duration)

    oscillator.start(ctx.currentTime + delay)
    oscillator.stop(ctx.currentTime + delay + duration)
  } catch {
    // 静默失败
  }
}

// 上传音效 - 上升音阶
export function playUploadSound() {
  const notes = [261, 329, 392, 523]
  notes.forEach((freq, i) => playTone(freq, 0.12, 'square', 0.12, i * 0.08))
}

// 转换完成音效 - 胜利旋律
export function playSuccessSound() {
  const melody = [
    { f: 523, d: 0.1 }, { f: 659, d: 0.1 }, { f: 784, d: 0.1 },
    { f: 1047, d: 0.2 }, { f: 784, d: 0.1 }, { f: 1047, d: 0.3 }
  ]
  let t = 0
  melody.forEach(({ f, d }) => {
    playTone(f, d, 'square', 0.12, t)
    t += d + 0.02
  })
}

// 点击音效 - 短促方波
export function playClickSound() {
  playTone(440, 0.06, 'square', 0.1)
}

// 导出音效 - 下降音阶
export function playExportSound() {
  const notes = [784, 659, 523, 392]
  notes.forEach((freq, i) => playTone(freq, 0.1, 'triangle', 0.12, i * 0.07))
}

// 悬停音效 - 极短高音
export function playHoverSound() {
  playTone(880, 0.04, 'square', 0.05)
}

// 错误音效
export function playErrorSound() {
  playTone(200, 0.15, 'sawtooth', 0.12)
  playTone(150, 0.2, 'sawtooth', 0.12, 0.15)
}

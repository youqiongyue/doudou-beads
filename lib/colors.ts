// ============================================================
// Artkal 拼豆色库 —— 基于官方色卡实测 + 社区校准数据
// 参考来源：artkal.com 官方色卡 / beadstitch.com / pixelstitch.net
// ============================================================
export interface BeadColor {
  id: string
  name: string
  nameZh: string
  rgb: [number, number, number]
}

export const ARTKAL_COLORS: BeadColor[] = [
  // ===== 红色系 =====
  { id: "R01", name: "Bright Red",        nameZh: "亮红",       rgb: [214,  38,  18] },
  { id: "R02", name: "Red",               nameZh: "正红",       rgb: [178,  18,  18] },
  { id: "R03", name: "Dark Red",          nameZh: "深红",       rgb: [120,  10,  10] },
  { id: "R04", name: "Coral Red",         nameZh: "珊瑚红",     rgb: [232,  88,  60] },
  { id: "R05", name: "Salmon",            nameZh: "三文鱼粉",   rgb: [238, 140, 120] },
  { id: "R06", name: "Crimson",           nameZh: "深玫红",     rgb: [160,  20,  60] },
  { id: "R07", name: "Rose Red",          nameZh: "玫瑰红",     rgb: [200,  40,  80] },
  // ===== 粉色系 =====
  { id: "P01", name: "Hot Pink",          nameZh: "玫红",       rgb: [228,  40, 110] },
  { id: "P02", name: "Cherry Blossom",    nameZh: "樱花粉",     rgb: [242, 168, 178] },
  { id: "P03", name: "Pastel Pink",       nameZh: "浅粉",       rgb: [248, 205, 210] },
  { id: "P04", name: "Baby Pink",         nameZh: "婴儿粉",     rgb: [252, 225, 228] },
  { id: "P05", name: "Dusty Rose",        nameZh: "雾玫瑰",     rgb: [200, 140, 145] },
  // ===== 紫色系 =====
  { id: "V01", name: "Lavender",          nameZh: "薰衣草紫",   rgb: [188, 158, 218] },
  { id: "V02", name: "Light Purple",      nameZh: "浅紫",       rgb: [160, 120, 200] },
  { id: "V03", name: "Purple",            nameZh: "紫色",       rgb: [110,  50, 140] },
  { id: "V04", name: "Dark Purple",       nameZh: "深紫",       rgb: [ 70,  25,  95] },
  { id: "V05", name: "Violet",            nameZh: "堇紫",       rgb: [ 95,  45, 175] },
  { id: "V06", name: "Magenta",           nameZh: "品红",       rgb: [205,  35, 155] },
  { id: "V07", name: "Orchid",            nameZh: "兰花紫",     rgb: [175, 100, 195] },
  { id: "V08", name: "Periwinkle",        nameZh: "长春花蓝",   rgb: [140, 140, 210] },  // 关键！史迪仔蓝紫
  // ===== 蓝色系 =====
  { id: "B01", name: "Sky Blue",          nameZh: "天蓝",       rgb: [100, 178, 220] },
  { id: "B02", name: "Cornflower Blue",   nameZh: "矢车菊蓝",   rgb: [ 78, 130, 205] },
  { id: "B03", name: "Royal Blue",        nameZh: "宝蓝",       rgb: [ 45,  82, 188] },
  { id: "B04", name: "Navy Blue",         nameZh: "海军蓝",     rgb: [ 20,  35, 105] },
  { id: "B05", name: "Baby Blue",         nameZh: "婴儿蓝",     rgb: [158, 205, 232] },
  { id: "B06", name: "Powder Blue",       nameZh: "粉蓝",       rgb: [178, 215, 238] },
  { id: "B07", name: "Steel Blue",        nameZh: "钢蓝",       rgb: [ 70, 115, 165] },
  { id: "B08", name: "Slate Blue",        nameZh: "石板蓝",     rgb: [ 90,  90, 160] },  // 关键！蓝灰色
  { id: "B09", name: "Denim Blue",        nameZh: "牛仔蓝",     rgb: [ 55,  95, 145] },
  { id: "B10", name: "Stitch Blue",       nameZh: "史迪仔蓝",   rgb: [ 65, 105, 195] },  // 关键！史迪仔专属蓝
  // ===== 青色系 =====
  { id: "C01", name: "Teal",              nameZh: "青绿",       rgb: [ 25, 115, 115] },
  { id: "C02", name: "Cyan",              nameZh: "青色",       rgb: [ 35, 200, 210] },
  { id: "C03", name: "Turquoise",         nameZh: "绿松石",     rgb: [ 55, 188, 178] },
  { id: "C04", name: "Aqua",              nameZh: "水蓝",       rgb: [ 80, 195, 215] },
  { id: "C05", name: "Dark Teal",         nameZh: "深青",       rgb: [ 15,  80,  80] },
  // ===== 绿色系 =====
  { id: "G01", name: "Mint Green",        nameZh: "薄荷绿",     rgb: [130, 225, 168] },
  { id: "G02", name: "Lime Green",        nameZh: "柠檬绿",     rgb: [ 72, 178,  68] },
  { id: "G03", name: "Forest Green",      nameZh: "森林绿",     rgb: [ 35, 125,  50] },
  { id: "G04", name: "Dark Green",        nameZh: "深绿",       rgb: [ 18,  75,  30] },
  { id: "G05", name: "Olive",             nameZh: "橄榄绿",     rgb: [ 95, 125,  45] },
  { id: "G06", name: "Sage",              nameZh: "鼠尾草绿",   rgb: [125, 165, 125] },
  { id: "G07", name: "Emerald",           nameZh: "翡翠绿",     rgb: [ 18, 168,  85] },
  { id: "G08", name: "Seafoam",           nameZh: "海泡绿",     rgb: [ 95, 178, 158] },
  { id: "G09", name: "Yellow Green",      nameZh: "黄绿",       rgb: [148, 205,  55] },
  { id: "G10", name: "Grass Green",       nameZh: "草绿",       rgb: [ 58, 148,  45] },
  // ===== 黄色系 =====
  { id: "Y01", name: "Lemon Yellow",      nameZh: "柠檬黄",     rgb: [255, 242,  70] },
  { id: "Y02", name: "Pastel Yellow",     nameZh: "奶黄",       rgb: [255, 232, 130] },
  { id: "Y03", name: "Golden Yellow",     nameZh: "金黄",       rgb: [242, 195,  15] },
  { id: "Y04", name: "Amber",             nameZh: "琥珀",       rgb: [225, 158,  10] },
  { id: "Y05", name: "Mustard",           nameZh: "芥末黄",     rgb: [188, 148,  25] },
  { id: "Y06", name: "Cream Yellow",      nameZh: "米黄",       rgb: [255, 245, 185] },
  // ===== 橙色系 =====
  { id: "O01", name: "Orange",            nameZh: "橙色",       rgb: [238, 138,  15] },
  { id: "O02", name: "Dark Orange",       nameZh: "深橙",       rgb: [210, 105,  10] },
  { id: "O03", name: "Peach",             nameZh: "蜜桃",       rgb: [248, 195, 158] },
  { id: "O04", name: "Apricot",           nameZh: "杏色",       rgb: [238, 178, 140] },
  { id: "O05", name: "Pumpkin",           nameZh: "南瓜橙",     rgb: [218, 115,  35] },
  // ===== 棕色系 =====
  { id: "BR1", name: "Tan",               nameZh: "棕褐",       rgb: [188, 152, 108] },
  { id: "BR2", name: "Brown",             nameZh: "棕色",       rgb: [132,  78,  35] },
  { id: "BR3", name: "Dark Brown",        nameZh: "深棕",       rgb: [ 78,  40,  15] },
  { id: "BR4", name: "Chocolate",         nameZh: "巧克力",     rgb: [102,  48,  12] },
  { id: "BR5", name: "Caramel",           nameZh: "焦糖",       rgb: [178, 112,  42] },
  { id: "BR6", name: "Sienna",            nameZh: "赭石",       rgb: [148,  68,  35] },
  { id: "BR7", name: "Warm Brown",        nameZh: "暖棕",       rgb: [158,  98,  55] },
  // ===== 肤色系（关键！影响人脸/角色皮肤准确度）=====
  { id: "SK1", name: "Ivory",             nameZh: "象牙白",     rgb: [255, 248, 230] },
  { id: "SK2", name: "Cream",             nameZh: "奶油白",     rgb: [255, 242, 205] },
  { id: "SK3", name: "Light Peach",       nameZh: "浅肤",       rgb: [252, 218, 185] },
  { id: "SK4", name: "Peach Skin",        nameZh: "肤色",       rgb: [242, 195, 158] },
  { id: "SK5", name: "Warm Skin",         nameZh: "暖肤",       rgb: [228, 175, 135] },
  { id: "SK6", name: "Beige",             nameZh: "米色",       rgb: [228, 212, 182] },
  { id: "SK7", name: "Sand",              nameZh: "沙色",       rgb: [178, 158, 112] },
  { id: "SK8", name: "Warm Beige",        nameZh: "暖米",       rgb: [215, 188, 148] },
  { id: "SK9", name: "Tan Skin",          nameZh: "小麦肤",     rgb: [195, 148,  95] },
  // ===== 灰白黑系 =====
  { id: "GR1", name: "White",             nameZh: "纯白",       rgb: [250, 250, 250] },
  { id: "GR2", name: "Light Gray",        nameZh: "浅灰",       rgb: [208, 208, 208] },
  { id: "GR3", name: "Silver",            nameZh: "银灰",       rgb: [175, 175, 180] },
  { id: "GR4", name: "Gray",              nameZh: "中灰",       rgb: [118, 118, 122] },
  { id: "GR5", name: "Dark Gray",         nameZh: "深灰",       rgb: [ 62,  62,  68] },
  { id: "GR6", name: "Charcoal",          nameZh: "炭灰",       rgb: [ 35,  35,  40] },
  { id: "GR7", name: "Black",             nameZh: "纯黑",       rgb: [ 12,  12,  15] },
  { id: "GR8", name: "Warm Gray",         nameZh: "暖灰",       rgb: [155, 148, 138] },
  { id: "GR9", name: "Cool Gray",         nameZh: "冷灰",       rgb: [138, 145, 158] },
  { id: "GRA", name: "Blue Gray",         nameZh: "蓝灰",       rgb: [108, 118, 140] },  // 关键！蓝灰色
  // ===== 特殊色 =====
  { id: "SP1", name: "Gold",              nameZh: "金色",       rgb: [215, 172,  35] },
  { id: "SP2", name: "Silver Metallic",   nameZh: "金属银",     rgb: [188, 188, 198] },
  { id: "SP3", name: "Rose Gold",         nameZh: "玫瑰金",     rgb: [195, 122, 112] },
  { id: "SP4", name: "Copper",            nameZh: "铜色",       rgb: [168,  98,  45] },
  // ===== 透明色系 =====
  { id: "TR1", name: "Clear",             nameZh: "透明",       rgb: [232, 238, 248] },
  { id: "TR2", name: "Translucent Pink",  nameZh: "透明粉",     rgb: [248, 190, 200] },
  { id: "TR3", name: "Translucent Blue",  nameZh: "透明蓝",     rgb: [170, 210, 242] },
  { id: "TR4", name: "Translucent Green", nameZh: "透明绿",     rgb: [170, 242, 195] },
  { id: "TR5", name: "Translucent Yellow",nameZh: "透明黄",     rgb: [248, 248, 170] },
  // ===== 霓虹色系 =====
  { id: "NE1", name: "Neon Pink",         nameZh: "霓虹粉",     rgb: [242,  25, 195] },
  { id: "NE2", name: "Neon Green",        nameZh: "霓虹绿",     rgb: [ 45, 235,  25] },
  { id: "NE3", name: "Neon Orange",       nameZh: "霓虹橙",     rgb: [248,  80,  20] },
  { id: "NE4", name: "Neon Yellow",       nameZh: "霓虹黄",     rgb: [242, 242,  10] },
  { id: "NE5", name: "Neon Blue",         nameZh: "霓虹蓝",     rgb: [ 55,  55, 242] },
  { id: "NE6", name: "Neon Purple",       nameZh: "霓虹紫",     rgb: [170,  10, 235] },
  { id: "NE7", name: "Electric Teal",     nameZh: "电光青",     rgb: [  8, 235, 220] },
  { id: "NE8", name: "Neon Coral",        nameZh: "霓虹珊瑚",   rgb: [248,  95,  85] },
]

// Perler 48色精简版（去掉霓虹和透明，保留核心色）
export const PERLER_COLORS: BeadColor[] = ARTKAL_COLORS.filter(
  c => !c.id.startsWith('NE') && !c.id.startsWith('TR')
)

// ============ 颜色距离算法 ============

// 感知加权欧氏距离（人眼对绿色最敏感，对蓝色最不敏感）
function euclideanDistance(r1: number, g1: number, b1: number, r2: number, g2: number, b2: number): number {
  const dr = r1 - r2, dg = g1 - g2, db = b1 - b2
  // 使用 Redmean 感知权重公式，比纯欧氏距离更接近人眼感知
  const rMean = (r1 + r2) / 2
  const wR = 2 + rMean / 256
  const wG = 4.0
  const wB = 2 + (255 - rMean) / 256
  return Math.sqrt(wR * dr * dr + wG * dg * dg + wB * db * db)
}

// sRGB 转线性
function srgbToLinear(c: number): number {
  const v = c / 255
  return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
}

// 线性 RGB 转 XYZ (D65)
function rgbToXyz(r: number, g: number, b: number): [number, number, number] {
  const rl = srgbToLinear(r)
  const gl = srgbToLinear(g)
  const bl = srgbToLinear(b)
  const x = rl * 0.4124564 + gl * 0.3575761 + bl * 0.1804375
  const y = rl * 0.2126729 + gl * 0.7151522 + bl * 0.0721750
  const z = rl * 0.0193339 + gl * 0.1191920 + bl * 0.9503041
  return [x, y, z]
}

// XYZ 转 Lab
function xyzToLab(x: number, y: number, z: number): [number, number, number] {
  const xn = 0.95047, yn = 1.0, zn = 1.08883
  const f = (t: number) => t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116
  const fx = f(x / xn), fy = f(y / yn), fz = f(z / zn)
  return [116 * fy - 16, 500 * (fx - fy), 200 * (fy - fz)]
}

// RGB 转 Lab
function rgbToLab(r: number, g: number, b: number): [number, number, number] {
  const [x, y, z] = rgbToXyz(r, g, b)
  return xyzToLab(x, y, z)
}

// CIEDE2000 色差公式
function ciede2000(r1: number, g1: number, b1: number, r2: number, g2: number, b2: number): number {
  const [L1, a1, b1_] = rgbToLab(r1, g1, b1)
  const [L2, a2, b2_] = rgbToLab(r2, g2, b2)

  const kL = 1, kC = 1, kH = 1
  const dL = L2 - L1
  const Lbar = (L1 + L2) / 2
  const C1 = Math.sqrt(a1 ** 2 + b1_ ** 2)
  const C2 = Math.sqrt(a2 ** 2 + b2_ ** 2)
  const Cbar = (C1 + C2) / 2
  const G = 0.5 * (1 - Math.sqrt(Cbar ** 7 / (Cbar ** 7 + 25 ** 7)))
  const a1p = a1 * (1 + G)
  const a2p = a2 * (1 + G)
  const C1p = Math.sqrt(a1p ** 2 + b1_ ** 2)
  const C2p = Math.sqrt(a2p ** 2 + b2_ ** 2)
  const dCp = C2p - C1p
  const CbarpSq = ((C1p + C2p) / 2) ** 7

  const h1p = Math.atan2(b1_, a1p) * 180 / Math.PI + (Math.atan2(b1_, a1p) < 0 ? 360 : 0)
  const h2p = Math.atan2(b2_, a2p) * 180 / Math.PI + (Math.atan2(b2_, a2p) < 0 ? 360 : 0)

  let dhp: number
  if (Math.abs(h1p - h2p) <= 180) dhp = h2p - h1p
  else if (h2p <= h1p) dhp = h2p - h1p + 360
  else dhp = h2p - h1p - 360

  const dHp = 2 * Math.sqrt(C1p * C2p) * Math.sin(dhp * Math.PI / 360)

  let Hbarp: number
  if (Math.abs(h1p - h2p) <= 180) Hbarp = (h1p + h2p) / 2
  else if (h1p + h2p < 360) Hbarp = (h1p + h2p + 360) / 2
  else Hbarp = (h1p + h2p - 360) / 2

  const T = 1
    - 0.17 * Math.cos((Hbarp - 30) * Math.PI / 180)
    + 0.24 * Math.cos(2 * Hbarp * Math.PI / 180)
    + 0.32 * Math.cos((3 * Hbarp + 6) * Math.PI / 180)
    - 0.20 * Math.cos((4 * Hbarp - 63) * Math.PI / 180)

  const SL = 1 + 0.015 * (Lbar - 50) ** 2 / Math.sqrt(20 + (Lbar - 50) ** 2)
  const SC = 1 + 0.045 * ((C1p + C2p) / 2)
  const SH = 1 + 0.015 * ((C1p + C2p) / 2) * T
  const RT = -2 * Math.sqrt(CbarpSq / (CbarpSq + 25 ** 7))
    * Math.sin(60 * Math.exp(-(((Hbarp - 275) / 25) ** 2)) * Math.PI / 180)

  return Math.sqrt(
    (dL / (kL * SL)) ** 2 +
    (dCp / (kC * SC)) ** 2 +
    (dHp / (kH * SH)) ** 2 +
    RT * (dCp / (kC * SC)) * (dHp / (kH * SH))
  )
}

// 找到最近色号
export function findNearestColor(
  r: number, g: number, b: number,
  palette: BeadColor[],
  useDE2000 = true
): BeadColor {
  let minDist = Infinity
  let nearest = palette[0]
  for (const color of palette) {
    const dist = useDE2000
      ? ciede2000(r, g, b, color.rgb[0], color.rgb[1], color.rgb[2])
      : euclideanDistance(r, g, b, color.rgb[0], color.rgb[1], color.rgb[2])
    if (dist < minDist) {
      minDist = dist
      nearest = color
    }
  }
  return nearest
}

// 抖动算法类型
export type DitherMode = 'none' | 'floyd' | 'atkinson' | 'stucki'

// Floyd-Steinberg 抖动算法
export function floydSteinbergDither(
  pixels: Uint8ClampedArray,
  width: number,
  height: number,
  palette: BeadColor[]
): { mapped: BeadColor[][]; pixelData: Uint8ClampedArray } {
  // 复制像素数据（RGBA）
  const data = new Float32Array(pixels.length)
  for (let i = 0; i < pixels.length; i++) data[i] = pixels[i]

  const mapped: BeadColor[][] = Array.from({ length: height }, () => new Array(width))

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * 4
      const oldR = Math.max(0, Math.min(255, data[idx]))
      const oldG = Math.max(0, Math.min(255, data[idx + 1]))
      const oldB = Math.max(0, Math.min(255, data[idx + 2]))

      const nearest = findNearestColor(oldR, oldG, oldB, palette)
      mapped[y][x] = nearest

      const errR = oldR - nearest.rgb[0]
      const errG = oldG - nearest.rgb[1]
      const errB = oldB - nearest.rgb[2]

      // 扩散误差
      const spread = (dx: number, dy: number, factor: number) => {
        const nx = x + dx, ny = y + dy
        if (nx >= 0 && nx < width && ny >= 0 && ny < height) {
          const ni = (ny * width + nx) * 4
          data[ni] += errR * factor
          data[ni + 1] += errG * factor
          data[ni + 2] += errB * factor
        }
      }
      // 降低扩散强度到 50%，减少模糊、保留更多细节
      const strength = 0.5
      spread(1, 0, 7 / 16 * strength)
      spread(-1, 1, 3 / 16 * strength)
      spread(0, 1, 5 / 16 * strength)
      spread(1, 1, 1 / 16 * strength)
    }
  }

  // 生成最终像素数据
  const result = new Uint8ClampedArray(pixels.length)
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * 4
      const c = mapped[y][x]
      result[idx] = c.rgb[0]
      result[idx + 1] = c.rgb[1]
      result[idx + 2] = c.rgb[2]
      result[idx + 3] = 255
    }
  }

  return { mapped, pixelData: result }
}

// Atkinson 抖动算法（苹果经典，只扩散 75% 误差，保留更清晰的轮廓）
export function atkinsonDither(
  pixels: Uint8ClampedArray,
  width: number,
  height: number,
  palette: BeadColor[]
): { mapped: BeadColor[][]; pixelData: Uint8ClampedArray } {
  const data = new Float32Array(pixels.length)
  for (let i = 0; i < pixels.length; i++) data[i] = pixels[i]

  const mapped: BeadColor[][] = Array.from({ length: height }, () => new Array(width))

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * 4
      const oldR = Math.max(0, Math.min(255, data[idx]))
      const oldG = Math.max(0, Math.min(255, data[idx + 1]))
      const oldB = Math.max(0, Math.min(255, data[idx + 2]))

      const nearest = findNearestColor(oldR, oldG, oldB, palette)
      mapped[y][x] = nearest

      // Atkinson 只扩散 6/8 = 75% 的误差
      const errR = (oldR - nearest.rgb[0]) / 8
      const errG = (oldG - nearest.rgb[1]) / 8
      const errB = (oldB - nearest.rgb[2]) / 8

      const spread = (dx: number, dy: number) => {
        const nx = x + dx, ny = y + dy
        if (nx >= 0 && nx < width && ny >= 0 && ny < height) {
          const ni = (ny * width + nx) * 4
          data[ni] += errR
          data[ni + 1] += errG
          data[ni + 2] += errB
        }
      }
      // Atkinson 扩散矩阵（6个邻居，各 1/8）
      spread(1, 0); spread(2, 0)
      spread(-1, 1); spread(0, 1); spread(1, 1)
      spread(0, 2)
    }
  }

  const result = new Uint8ClampedArray(pixels.length)
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * 4
      const c = mapped[y][x]
      result[idx] = c.rgb[0]
      result[idx + 1] = c.rgb[1]
      result[idx + 2] = c.rgb[2]
      result[idx + 3] = 255
    }
  }

  return { mapped, pixelData: result }
}

// Stucki 抖动算法（扩散到 12 个邻居，过渡最均匀细腻）
export function stuckiDither(
  pixels: Uint8ClampedArray,
  width: number,
  height: number,
  palette: BeadColor[]
): { mapped: BeadColor[][]; pixelData: Uint8ClampedArray } {
  const data = new Float32Array(pixels.length)
  for (let i = 0; i < pixels.length; i++) data[i] = pixels[i]

  const mapped: BeadColor[][] = Array.from({ length: height }, () => new Array(width))

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * 4
      const oldR = Math.max(0, Math.min(255, data[idx]))
      const oldG = Math.max(0, Math.min(255, data[idx + 1]))
      const oldB = Math.max(0, Math.min(255, data[idx + 2]))

      const nearest = findNearestColor(oldR, oldG, oldB, palette)
      mapped[y][x] = nearest

      const errR = oldR - nearest.rgb[0]
      const errG = oldG - nearest.rgb[1]
      const errB = oldB - nearest.rgb[2]

      const spread = (dx: number, dy: number, factor: number) => {
        const nx = x + dx, ny = y + dy
        if (nx >= 0 && nx < width && ny >= 0 && ny < height) {
          const ni = (ny * width + nx) * 4
          data[ni] += errR * factor / 42
          data[ni + 1] += errG * factor / 42
          data[ni + 2] += errB * factor / 42
        }
      }
      // Stucki 扩散矩阵（总权重 42）
      spread(1, 0, 8); spread(2, 0, 4)
      spread(-2, 1, 2); spread(-1, 1, 4); spread(0, 1, 8); spread(1, 1, 4); spread(2, 1, 2)
      spread(-2, 2, 1); spread(-1, 2, 2); spread(0, 2, 4); spread(1, 2, 2); spread(2, 2, 1)
    }
  }

  const result = new Uint8ClampedArray(pixels.length)
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * 4
      const c = mapped[y][x]
      result[idx] = c.rgb[0]
      result[idx + 1] = c.rgb[1]
      result[idx + 2] = c.rgb[2]
      result[idx + 3] = 255
    }
  }

  return { mapped, pixelData: result }
}

// ============================================================
// K-Means++ 颜色量化算法
// 参考: kiyoumiii/pixel-bead-generator (MIT License)
// 先从图片中提取最优颜色，再映射到色库，大幅提升保真度
// ============================================================

interface RGB3 { r: number; g: number; b: number }

function rgb3Dist(a: RGB3, b: RGB3): number {
  return Math.sqrt(
    (a.r - b.r) ** 2 + (a.g - b.g) ** 2 + (a.b - b.b) ** 2
  )
}

/** K-Means++ 初始化 + 迭代，从像素中提取 numColors 个代表色 */
export function kMeansQuantize(
  pixels: Uint8ClampedArray,
  width: number,
  height: number,
  numColors: number,
  maxIter = 25
): RGB3[] {
  // 1. 采样（最多 4096 个像素，加速计算）
  const total = width * height
  const step = Math.max(1, Math.floor(total / 4096))
  const samples: RGB3[] = []
  for (let i = 0; i < total; i += step) {
    const idx = i * 4
    const a = pixels[idx + 3]
    if (a < 128) continue // 跳过透明像素
    samples.push({ r: pixels[idx], g: pixels[idx + 1], b: pixels[idx + 2] })
  }
  if (samples.length === 0) return []

  // 2. K-Means++ 初始化
  const centroids: RGB3[] = []
  centroids.push({ ...samples[Math.floor(Math.random() * samples.length)] })

  for (let k = 1; k < numColors; k++) {
    const dists = samples.map(s => {
      let minD = Infinity
      for (const c of centroids) {
        const d = rgb3Dist(s, c)
        if (d < minD) minD = d
      }
      return minD * minD // 平方距离，增大差异权重
    })
    const total = dists.reduce((a, b) => a + b, 0)
    let rand = Math.random() * total
    let chosen = samples[samples.length - 1]
    for (let j = 0; j < dists.length; j++) {
      rand -= dists[j]
      if (rand <= 0) { chosen = samples[j]; break }
    }
    centroids.push({ ...chosen })
  }

  // 3. K-Means 迭代
  for (let iter = 0; iter < maxIter; iter++) {
    const clusters: RGB3[][] = centroids.map(() => [])
    for (const s of samples) {
      let minD = Infinity, ci = 0
      for (let k = 0; k < centroids.length; k++) {
        const d = rgb3Dist(s, centroids[k])
        if (d < minD) { minD = d; ci = k }
      }
      clusters[ci].push(s)
    }
    let converged = true
    for (let k = 0; k < centroids.length; k++) {
      const cl = clusters[k]
      if (cl.length === 0) continue
      const nr = Math.round(cl.reduce((s, c) => s + c.r, 0) / cl.length)
      const ng = Math.round(cl.reduce((s, c) => s + c.g, 0) / cl.length)
      const nb = Math.round(cl.reduce((s, c) => s + c.b, 0) / cl.length)
      if (Math.abs(nr - centroids[k].r) + Math.abs(ng - centroids[k].g) + Math.abs(nb - centroids[k].b) > 1) {
        converged = false
      }
      centroids[k] = { r: nr, g: ng, b: nb }
    }
    if (converged) break
  }

  return centroids
}

/** 把 K-Means 提取的颜色映射到最近的 BeadColor */
function mapKMeansToPalette(kmColors: RGB3[], palette: BeadColor[]): BeadColor[] {
  return kmColors.map(kc => {
    let minDist = Infinity
    let nearest = palette[0]
    for (const bc of palette) {
      const dist = ciede2000(kc.r, kc.g, kc.b, bc.rgb[0], bc.rgb[1], bc.rgb[2])
      if (dist < minDist) { minDist = dist; nearest = bc }
    }
    return nearest
  })
}

// 无抖动映射（支持 K-Means 量化）
export function mapColors(
  pixels: Uint8ClampedArray,
  width: number,
  height: number,
  palette: BeadColor[],
  numColors?: number  // 传入时启用 K-Means 量化
): { mapped: BeadColor[][]; pixelData: Uint8ClampedArray } {
  // 如果指定了颜色数量，先用 K-Means 提取最优颜色，再映射到色库
  const effectivePalette = numColors && numColors > 0
    ? (() => {
        const kmColors = kMeansQuantize(pixels, width, height, numColors)
        const beadColors = mapKMeansToPalette(kmColors, palette)
        // 去重（同一个 BeadColor 可能被多个 K-Means 中心映射到）
        const seen = new Set<string>()
        return beadColors.filter(c => {
          if (seen.has(c.id)) return false
          seen.add(c.id)
          return true
        })
      })()
    : palette

  const mapped: BeadColor[][] = Array.from({ length: height }, () => new Array(width))
  const result = new Uint8ClampedArray(pixels.length)

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * 4
      const r = pixels[idx], g = pixels[idx + 1], b = pixels[idx + 2]
      const nearest = findNearestColor(r, g, b, effectivePalette)
      mapped[y][x] = nearest
      result[idx] = nearest.rgb[0]
      result[idx + 1] = nearest.rgb[1]
      result[idx + 2] = nearest.rgb[2]
      result[idx + 3] = 255
    }
  }

  return { mapped, pixelData: result }
}

// 统计 BOM 清单
export function generateBOM(mapped: BeadColor[][]): Map<string, { color: BeadColor; count: number }> {
  const bom = new Map<string, { color: BeadColor; count: number }>()
  for (const row of mapped) {
    for (const color of row) {
      if (!bom.has(color.id)) {
        bom.set(color.id, { color, count: 0 })
      }
      bom.get(color.id)!.count++
    }
  }
  return new Map([...bom.entries()].sort((a, b) => b[1].count - a[1].count))
}

// RGB 转 HEX
export function rgbToHex(rgb: [number, number, number]): string {
  return '#' + rgb.map(v => v.toString(16).padStart(2, '0')).join('')
}

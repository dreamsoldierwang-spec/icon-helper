// 截图识别用的感知哈希：把图像降采样为 16x16 灰度，再做均值二值化
// 通过比较两张图的汉明距离来查找「相似图标」

export interface ImageHash {
  bits: Uint8Array // 长度 256 (16x16)
  size: number
}

const HASH_SIZE = 16

function loadToGrayHash(
  src: CanvasImageSource,
  sw: number,
  sh: number,
): ImageHash {
  const canvas = document.createElement('canvas')
  canvas.width = HASH_SIZE
  canvas.height = HASH_SIZE
  const ctx = canvas.getContext('2d')!
  ctx.drawImage(src, 0, 0, HASH_SIZE, HASH_SIZE)
  const data = ctx.getImageData(0, 0, HASH_SIZE, HASH_SIZE).data
  const gray = new Float64Array(HASH_SIZE * HASH_SIZE)
  let sum = 0
  for (let i = 0; i < HASH_SIZE * HASH_SIZE; i++) {
    const r = data[i * 4]
    const g = data[i * 4 + 1]
    const b = data[i * 4 + 2]
    const v = 0.299 * r + 0.587 * g + 0.114 * b
    gray[i] = v
    sum += v
  }
  const avg = sum / (HASH_SIZE * HASH_SIZE)
  const bits = new Uint8Array(HASH_SIZE * HASH_SIZE)
  for (let i = 0; i < bits.length; i++) bits[i] = gray[i] >= avg ? 1 : 0
  return { bits, size: HASH_SIZE }
}

/** 从文件（用户上传的截图）计算哈希 */
export function hashFromFile(file: File): Promise<ImageHash> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    const url = URL.createObjectURL(file)
    img.onload = () => {
      const hash = loadToGrayHash(img, img.width, img.height)
      URL.revokeObjectURL(url)
      resolve(hash)
    }
    img.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('图片解析失败'))
    }
    img.src = url
  })
}

/** 从 SVG 字符串计算哈希（用于把候选图标栅格化后比对） */
export function hashFromSvg(svg: string): Promise<ImageHash> {
  return new Promise((resolve, reject) => {
    const blob = new Blob([svg], { type: 'image/svg+xml' })
    const url = URL.createObjectURL(blob)
    const img = new Image()
    img.onload = () => {
      const hash = loadToGrayHash(img, img.width, img.height)
      URL.revokeObjectURL(url)
      resolve(hash)
    }
    img.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('SVG 栅格化失败'))
    }
    img.src = url
  })
}

/** 汉明距离：两图不同像素位的数量（越小越相似） */
export function hammingDistance(a: ImageHash, b: ImageHash): number {
  let dist = 0
  for (let i = 0; i < a.bits.length; i++) {
    if (a.bits[i] !== b.bits[i]) dist++
  }
  return dist
}

// 通用 UI 工具：复制到剪贴板、文件下载、SVG 转 PNG

export async function copyText(text: string): Promise<void> {
  await navigator.clipboard.writeText(text)
}

export function triggerDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export function downloadText(text: string, filename: string, type = 'text/plain') {
  triggerDownload(new Blob([text], { type }), filename)
}

/** 把 SVG 字符串栅格化为 PNG Blob */
export function svgToPng(svg: string, size: number): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const scale = 4 // 高清倍数
    const blob = new Blob([svg], { type: 'image/svg+xml' })
    const url = URL.createObjectURL(blob)
    const img = new Image()
    img.onload = () => {
      const canvas = document.createElement('canvas')
      canvas.width = size * scale
      canvas.height = size * scale
      const ctx = canvas.getContext('2d')!
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
      URL.revokeObjectURL(url)
      canvas.toBlob((b) => {
        if (b) resolve(b)
        else reject(new Error('PNG 生成失败'))
      }, 'image/png')
    }
    img.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('SVG 渲染失败'))
    }
    img.src = url
  })
}

/** 由图标名生成 React 组件代码片段 */
export function reactSnippet(icon: string): string {
  const [prefix, name] = icon.split(':')
  const comp = `${prefix}_${name
    .split(/[-_]/)
    .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
    .join('')}`
  return `import { Icon } from '@iconify/react'\n\n<Icon icon="${icon}" />\n// 或自定义组件：\nexport const ${comp} = () => <Icon icon="${icon}" />`
}

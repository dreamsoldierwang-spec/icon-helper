import { useState } from 'react'
import { Icon } from '@iconify/react'
import { fetchSvg } from '../lib/iconify'
import { glossaryName } from '../data/iconGlossary'
import { hashFromFile, hashFromSvg, hammingDistance, type ImageHash } from '../lib/hash'

interface Match {
  icon: string
  dist: number
}

export function ScreenshotTab({
  icons,
  color,
  size,
  onPick,
}: {
  icons: string[]
  color: string
  size: number
  onPick: (icon: string) => void
}) {
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string>('')
  const [targetHash, setTargetHash] = useState<ImageHash | null>(null)
  const [matches, setMatches] = useState<Match[]>([])
  const [scanning, setScanning] = useState(false)
  const [error, setError] = useState('')

  const onUpload = async (f: File) => {
    setError('')
    setMatches([])
    setFile(f)
    setPreview(URL.createObjectURL(f))
    try {
      const h = await hashFromFile(f)
      setTargetHash(h)
    } catch (e) {
      setError('图片解析失败，请换一张试试。')
    }
  }

  const runScan = async () => {
    if (!targetHash) return
    setScanning(true)
    setError('')
    const pool = icons.length ? icons : []
    if (pool.length === 0) {
      setError('当前没有可匹配的图标，请先在「图标库」里加载一些图标。')
      setScanning(false)
      return
    }
    // 分批栅格化并比对，避免一次性大量请求
    const results: Match[] = []
    const BATCH = 20
    for (let i = 0; i < pool.length; i += BATCH) {
      const slice = pool.slice(i, i + BATCH)
      const batch = await Promise.all(
        slice.map(async (icon) => {
          try {
            const svg = await fetchSvg(icon, '#000000', 64)
            const h = await hashFromSvg(svg)
            return { icon, dist: hammingDistance(targetHash, h) }
          } catch {
            return { icon, dist: 999 }
          }
        }),
      )
      results.push(...batch)
    }
    results.sort((a, b) => a.dist - b.dist)
    setMatches(results.slice(0, 24))
    setScanning(false)
  }

  return (
    <div className="screenshot">
      <div className="screenshot-intro">
        <h2>截图识别</h2>
        <p>
          上传一张图标截图，系统会在「图标库」当前已加载的图标中，按形状相似度找出最匹配的官方 SVG 图标。
        </p>
      </div>

      <div className="screenshot-body">
        <div className="upload-card">
          <label className="dropzone">
            <input
              type="file"
              accept="image/*"
              onChange={(e) => e.target.files && onUpload(e.target.files[0])}
            />
            {preview ? (
              <img src={preview} alt="截图预览" className="preview-img" />
            ) : (
              <div className="dropzone-hint">
                <Icon icon="tabler:upload" width={36} height={36} />
                <span>点击上传图标截图</span>
              </div>
            )}
          </label>
          {preview && (
            <button
              className="ghost-btn"
              onClick={() => {
                setPreview('')
                setFile(null)
                setTargetHash(null)
                setMatches([])
              }}
            >
              重新上传
            </button>
          )}
          <button
            className="primary-btn"
            disabled={!targetHash || scanning}
            onClick={runScan}
          >
            {scanning ? '比对中…' : '开始匹配'}
          </button>
        </div>

        <div className="match-result">
          {error && <p className="scan-error">{error}</p>}
          {scanning && (
            <div className="grid-state">
              <div className="spinner" />
              <p>正在逐图标比对形状…</p>
            </div>
          )}
          {!scanning && matches.length > 0 && (
            <>
              <div className="result-meta">
                最相似的 <b>{matches.length}</b> 个图标（越靠前越相似）
              </div>
              <div className="icon-grid">
                {matches.map((m) => {
                  const en = m.icon.split(':')[1]
                  const cn = glossaryName(en)
                  return (
                    <button
                      key={m.icon}
                      className="icon-cell"
                      onClick={() => onPick(m.icon)}
                      title={`${cn} · ${en} · 差异 ${m.dist}`}
                    >
                      <Icon
                        icon={m.icon}
                        color={color}
                        width={Math.min(size, 48)}
                        height={Math.min(size, 48)}
                      />
                      <span className="icon-name-cn">{cn}</span>
                      <span className="icon-name-en">{en}</span>
                    </button>
                  )
                })}
              </div>
            </>
          )}
          {!scanning && !error && matches.length === 0 && !targetHash && (
            <p className="hint-empty">上传截图后点击「开始匹配」。</p>
          )}
        </div>
      </div>
    </div>
  )
}

import { useEffect, useState } from 'react'
import { Icon } from '@iconify/react'
import { fetchSvg, parseIcon } from '../lib/iconify'
import { LIBRARY_MAP } from '../data/libraries'
import { glossaryName } from '../data/iconGlossary'
import { copyText, downloadText, svgToPng, reactSnippet } from '../lib/ui'

export function IconModal({
  icon,
  color,
  size,
  onClose,
}: {
  icon: string
  color: string
  size: number
  onClose: () => void
}) {
  const [svg, setSvg] = useState<string>('')
  const [copied, setCopied] = useState<string>('')
  const { prefix, name } = parseIcon(icon)
  const cn = glossaryName(name)
  const lib = LIBRARIES_find(prefix)

  useEffect(() => {
    let alive = true
    fetchSvg(icon, color, 512)
      .then((s) => alive && setSvg(s))
      .catch(() => alive && setSvg(''))
    return () => {
      alive = false
    }
  }, [icon, color])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const flash = (label: string) => {
    setCopied(label)
    setTimeout(() => setCopied(''), 1500)
  }

  const handleCopy = async (kind: 'svg' | 'react' | 'datauri') => {
    if (kind === 'react') {
      await copyText(reactSnippet(icon))
      flash('已复制 React 代码')
      return
    }
    if (!svg) return
    if (kind === 'svg') {
      await copyText(svg)
      flash('已复制 SVG')
    } else {
      const uri = `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
      await copyText(uri)
      flash('已复制 Data URI')
    }
  }

  const handleDownload = async (kind: 'svg' | 'png') => {
    if (kind === 'svg') {
      if (svg) downloadText(svg, `${name}.svg`, 'image/svg+xml')
    } else {
      if (svg) {
        const blob = await svgToPng(svg, size)
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `${name}.png`
        a.click()
        setTimeout(() => URL.revokeObjectURL(url), 1000)
      }
    }
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          ×
        </button>
        <div className="modal-preview" style={{ color }}>
          <Icon icon={icon} width={160} height={160} />
        </div>
        <div className="modal-info">
          <h3>{name}</h3>
          <p className="modal-cn">{cn}</p>
          <p className="modal-meta">
            {prefix}
            {lib && <span className="modal-license">· {lib.license}</span>}
          </p>
          <div className="modal-actions">
            <button onClick={() => handleCopy('svg')}>复制 SVG</button>
            <button onClick={() => handleCopy('react')}>复制 React</button>
            <button onClick={() => handleCopy('datauri')}>复制 Data URI</button>
            <button onClick={() => handleDownload('svg')}>下载 SVG</button>
            <button onClick={() => handleDownload('png')}>下载 PNG</button>
          </div>
          {copied && <div className="modal-toast">{copied}</div>}
          {svg && (
            <pre className="modal-code">
              {svg.length > 600 ? svg.slice(0, 600) + '\n…' : svg}
            </pre>
          )}
        </div>
      </div>
    </div>
  )
}

function LIBRARIES_find(prefix: string) {
  for (const l of Object.values(LIBRARY_MAP)) {
    if (l.prefixes.includes(prefix)) return l
  }
  return undefined
}

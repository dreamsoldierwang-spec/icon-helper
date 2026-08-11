import { Icon } from '@iconify/react'
import { glossaryName } from '../data/iconGlossary'

export function IconGrid({
  icons,
  color,
  size,
  loading,
  total,
  onSelect,
}: {
  icons: string[]
  color: string
  size: number
  loading: boolean
  total: number
  onSelect: (icon: string) => void
}) {
  if (loading) {
    return (
      <div className="grid-state">
        <div className="spinner" />
        <p>正在读取图标库…</p>
      </div>
    )
  }
  if (icons.length === 0) {
    return (
      <div className="grid-state">
        <p>没有找到匹配的图标，换个关键词或放宽筛选试试。</p>
      </div>
    )
  }
  return (
    <>
      <div className="result-meta">
        共找到 <b>{total}</b> 个相关图标（已展示 {icons.length} 个）
      </div>
      <div className="icon-grid">
        {icons.map((icon) => {
          const en = icon.split(':')[1]
          const cn = glossaryName(en)
          return (
            <button
              key={icon}
              className="icon-cell"
              onClick={() => onSelect(icon)}
              title={`${cn} · ${en}`}
            >
              <Icon
                icon={icon}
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
  )
}

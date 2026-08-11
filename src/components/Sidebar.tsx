import { CATEGORIES } from '../data/categories'
import { LIBRARIES, STYLE_OPTIONS, type StyleId } from '../data/libraries'

export function Sidebar({
  category,
  setCategory,
  selectedLibIds,
  toggleLib,
  style,
  setStyle,
}: {
  category: string
  setCategory: (id: string) => void
  selectedLibIds: string[]
  toggleLib: (id: string) => void
  style: StyleId | null
  setStyle: (s: StyleId | null) => void
}) {
  return (
    <aside className="sidebar">
      {/* 分类 */}
      <div className="sidebar-section">
        <h3 className="sidebar-title">分类</h3>
        <div className="sidebar-list">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              className={`sidebar-item ${category === c.id ? 'active' : ''}`}
              onClick={() => setCategory(c.id)}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* 风格 */}
      <div className="sidebar-section">
        <h3 className="sidebar-title">风格</h3>
        <div className="sidebar-list">
          <button
            className={`sidebar-item ${style === null ? 'active' : ''}`}
            onClick={() => setStyle(null)}
          >
            全部
          </button>
          {STYLE_OPTIONS.map((s) => (
            <button
              key={s.id}
              className={`sidebar-item ${style === s.id ? 'active' : ''}`}
              onClick={() => setStyle(style === s.id ? null : s.id)}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* 图标库 */}
      <div className="sidebar-section">
        <h3 className="sidebar-title">图标库</h3>
        <div className="sidebar-list">
          {LIBRARIES.map((l) => (
            <button
              key={l.id}
              className={`sidebar-item ${selectedLibIds.includes(l.id) ? 'active' : ''}`}
              onClick={() => toggleLib(l.id)}
              title={`${l.label} · ${l.license}`}
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>
    </aside>
  )
}

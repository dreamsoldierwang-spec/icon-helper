import { PPT_COLORS } from '../data/colors'

export function FilterBar({
  color,
  setColor,
  size,
  setSize,
}: {
  color: string
  setColor: (c: string) => void
  size: number
  setSize: (n: number) => void
}) {
  return (
    <div className="topbar">
      {/* PPT 推荐色 */}
      <div className="topbar-row">
        <span className="topbar-label">PPT 推荐色</span>
        <div className="color-row">
          {PPT_COLORS.map((c) => (
            <button
              key={c.hex}
              className={`color-dot ${color.toLowerCase() === c.hex.toLowerCase() ? 'active' : ''}`}
              style={{ background: c.hex }}
              title={c.name}
              onClick={() => setColor(c.hex)}
            />
          ))}
          <label className="color-custom" title="自定义颜色">
            <input
              type="color"
              value={color}
              onChange={(e) => setColor(e.target.value)}
            />
            <span>自定义</span>
          </label>
        </div>

        {/* 尺寸 */}
        <div className="size-control">
          <span className="topbar-label">尺寸</span>
          <input
            type="range"
            min={16}
            max={96}
            step={4}
            value={size}
            onChange={(e) => setSize(Number(e.target.value))}
          />
          <span className="size-val">{size}px</span>
        </div>
      </div>
    </div>
  )
}

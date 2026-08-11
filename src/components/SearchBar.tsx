const SUGGESTIONS = ['增长趋势', '团队协作', '人工智能', '目标', '安全保障']

export function SearchBar({
  query,
  setQuery,
  onPick,
}: {
  query: string
  setQuery: (q: string) => void
  onPick: (q: string) => void
}) {
  return (
    <section className="hero">
      <h1 className="hero-title">可以用中文搜索的SVG图标库</h1>
      <p className="hero-sub">用中文语义检索、复制、下载并批量匹配适合 PPT 的 SVG 图标</p>
      <div className="search-wrap">
        <svg className="search-icon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="7" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <input
          className="search-input"
          placeholder="搜索图标，如：增长趋势 / 团队协作 / 安全"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        {query && (
          <button className="search-clear" onClick={() => setQuery('')} aria-label="清空">
            ×
          </button>
        )}
      </div>
      <div className="suggestions">
        {SUGGESTIONS.map((s) => (
          <button key={s} className="chip-suggestion" onClick={() => onPick(s)}>
            {s}
          </button>
        ))}
      </div>
      <div className="hero-badge">开源许可已标注</div>
    </section>
  )
}

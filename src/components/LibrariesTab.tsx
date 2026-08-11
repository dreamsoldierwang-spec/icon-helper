import { LIBRARIES } from '../data/libraries'
import { Icon } from '@iconify/react'

export function LibrariesTab() {
  return (
    <div className="opensource">
      <div className="screenshot-intro">
        <h2>开源图标库</h2>
        <p>
          本站的图标全部来自以下开源图标集，均标注了开源许可协议，可放心用于 PPT、网页与产品设计。
        </p>
      </div>
      <div className="lib-grid">
        {LIBRARIES.map((l) => (
          <a key={l.id} className="lib-card" href={l.home} target="_blank" rel="noreferrer">
            <div className="lib-head">
              <Icon icon="tabler:components" width={22} height={22} />
              <span className="lib-name">{l.label}</span>
            </div>
            <div className="lib-meta">
              <span className="lib-license">{l.license}</span>
              <span className="lib-prefix">{l.prefixes.join(', ')}</span>
            </div>
          </a>
        ))}
      </div>
    </div>
  )
}

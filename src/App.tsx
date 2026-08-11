import { useCallback, useEffect, useMemo, useState } from 'react'
import { Header, type Tab } from './components/Header'
import { SearchBar } from './components/SearchBar'
import { FilterBar } from './components/FilterBar'
import { Sidebar } from './components/Sidebar'
import { IconGrid } from './components/IconGrid'
import { IconModal } from './components/IconModal'
import { ScreenshotTab } from './components/ScreenshotTab'
import { LibrariesTab } from './components/LibrariesTab'
import { CATEGORY_MAP } from './data/categories'
import {
  LIBRARIES,
  resolvePrefixes,
  type StyleId,
} from './data/libraries'
import { translateQuery } from './data/dictionary'
import { DEFAULT_COLOR, DEFAULT_SIZE } from './data/colors'
import { searchMany, listCollection } from './lib/iconify'

// 默认浏览用的「种子关键词」：覆盖各分类的高频通用图标，拼出一组完整的代表集
const SEEDS = [
  'home', 'user', 'users', 'settings', 'mail', 'star', 'heart', 'check', 'search',
  'arrow', 'chart', 'cloud', 'lock', 'bell', 'camera', 'book', 'calendar',
  'phone', 'gift', 'bolt', 'flag', 'gear', 'globe', 'image', 'file', 'share',
  'plus', 'eye', 'key', 'tag', 'map', 'rocket', 'shield', 'lightbulb', 'target',
  'briefcase', 'laptop', 'money', 'coin', 'growth', 'trend', 'database', 'graph',
  'cpu', 'server', 'wifi', 'robot', 'code', 'team', 'group', 'handshake',
  'message', 'chat', 'comment', 'video', 'like', 'notification', 'speech',
  'document', 'folder', 'photo', 'music', 'play', 'pdf', 'text', 'edit', 'media',
  'warning', 'alert', 'error', 'info', 'success', 'fingerprint', 'protect',
  'building', 'cart', 'credit', 'send', 'link', 'filter', 'grid', 'list',
]

function dedupe(arr: string[]): string[] {
  return Array.from(new Set(arr))
}

async function defaultBrowse(prefixes: string[]): Promise<{ icons: string[]; total: number }> {
  return searchMany(SEEDS, prefixes, 60)
}

export default function App() {
  const [tab, setTab] = useState<Tab>('library')
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [selectedLibIds, setSelectedLibIds] = useState<string[]>([])
  const [style, setStyle] = useState<StyleId | null>(null)
  const [color, setColor] = useState(DEFAULT_COLOR)
  const [size, setSize] = useState(DEFAULT_SIZE)

  const [icons, setIcons] = useState<string[]>([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selectedIcon, setSelectedIcon] = useState<string | null>(null)

  const toggleLib = useCallback((id: string) => {
    setSelectedLibIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    )
  }, [])

  const runSearch = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      let eff = resolvePrefixes(selectedLibIds, style)
      const cat = CATEGORY_MAP[category]
      // 分类若限定了图标库（如品牌 Logo），做交集
      if (cat?.prefixes) {
        eff = eff.filter((p) => cat.prefixes!.includes(p))
      }
      const q = query.trim()
      let result: string[] = []
      let totalCount = 0

      if (q) {
        // 中文/英文查询：拆词后多词合并（Iconify 不支持空格多词查询）
        const words = translateQuery(q).split(/\s+/).filter(Boolean)
        if (words.length > 0) {
          const r = await searchMany(words, eff, 150)
          result = r.icons
          totalCount = r.total
        } else {
          // 中文完全未命中词库：回退到推荐图标，避免空白网格
          const r = await defaultBrowse(eff)
          result = r.icons.slice(0, 360)
          totalCount = r.total
        }
      } else if (category !== 'all') {
        if (cat?.query) {
          // 分类关键词拆成多个词分别搜索再合并，避免整串空格查询返回空
          const r = await searchMany(cat.query.split(/\s+/), eff, 80)
          result = r.icons
          totalCount = r.total
        } else if (cat?.prefixes) {
          const listed = (
            await Promise.all(cat.prefixes.map((p) => listCollection(p, 240)))
          ).flat()
          result = listed
          totalCount = listed.length
        }
      } else {
        const r = await defaultBrowse(eff)
        result = r.icons.slice(0, 360)
        totalCount = r.total
      }

      // 仅选中「品牌 Logo」类库（simple-icons）且无通用词结果时，回退到整库列举
      if (result.length === 0 && eff.includes('simple-icons')) {
        const listed = await listCollection('simple-icons', 240)
        result = listed
        totalCount = listed.length
      }

      setIcons(dedupe(result))
      setTotal(totalCount)
    } catch {
      setError('加载失败：图标数据来自 Iconify 公共接口，请确认网络连接后重试。')
      setIcons([])
      setTotal(0)
    } finally {
      setLoading(false)
    }
  }, [query, category, selectedLibIds, style])

  // 输入防抖后触发搜索
  useEffect(() => {
    const t = setTimeout(runSearch, 280)
    return () => clearTimeout(t)
  }, [runSearch])

  const onPickSuggestion = (q: string) => {
    setCategory('all')
    setQuery(q)
  }

  const selectedLibLabels = useMemo(
    () => LIBRARIES.filter((l) => selectedLibIds.includes(l.id)).map((l) => l.label),
    [selectedLibIds],
  )

  return (
    <div className="app">
      <Header active={tab} onChange={setTab} />

      {tab === 'library' && (
        <main className="layout-body">
          <div className="layout-inner">
            <Sidebar
              category={category}
              setCategory={setCategory}
              selectedLibIds={selectedLibIds}
              toggleLib={toggleLib}
              style={style}
              setStyle={setStyle}
            />
            <div className="main-area">
              <SearchBar
                query={query}
                setQuery={setQuery}
                onPick={onPickSuggestion}
              />
              <FilterBar
                color={color}
                setColor={setColor}
                size={size}
                setSize={setSize}
              />
              {error && <div className="banner-error">{error}</div>}
              {selectedLibLabels.length > 0 && (
                <div className="active-filter">
                  已选图标库：{selectedLibLabels.join('、')}
                  {style && ` · 风格：${style}`}
                </div>
              )}
              <IconGrid
                icons={icons}
                color={color}
                size={size}
                loading={loading}
                total={total}
                onSelect={setSelectedIcon}
              />
            </div>
          </div>
        </main>
      )}

      {tab === 'screenshot' && (
        <main className="container">
          <ScreenshotTab
            icons={icons}
            color={color}
            size={size}
            onPick={(icon) => {
              setSelectedIcon(icon)
            }}
          />
        </main>
      )}

      {tab === 'opensource' && (
        <main className="container">
          <LibrariesTab />
        </main>
      )}

      <footer className="footer">
        <span>图标小帮手 · 中文搜索 SVG 图标</span>
        <span className="footer-note">
          图标数据由 <a href="https://iconify.design" target="_blank" rel="noreferrer">Iconify</a> 公共接口提供，开源许可已标注
        </span>
        <span className="footer-author">By DreamSoldier · 喂自己袋盐 @2026-8</span>
      </footer>

      {selectedIcon && (
        <IconModal
          icon={selectedIcon}
          color={color}
          size={size}
          onClose={() => setSelectedIcon(null)}
        />
      )}
    </div>
  )
}

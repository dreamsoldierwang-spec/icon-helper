// Iconify 公共 API 封装（等价于原站后端 /api/icons/svg 的角色）
// 文档: https://iconify.design/docs/api/
const API = 'https://api.iconify.design'

// 结果缓存：相同参数直接复用，避免重复网络请求（切换分类/库时秒回）
const cache = new Map<string, Promise<SearchResponse>>()

export interface SearchResponse {
  icons: string[]
  total: number
  limit: number
  start: number
}

/** 搜索图标：query 仅支持「单个英文关键词」；prefixes 限定图标库 */
export async function searchIcons(
  query: string,
  prefixes: string[] = [],
  limit = 120,
): Promise<SearchResponse> {
  const params = new URLSearchParams()
  params.set('query', query)
  params.set('limit', String(limit))
  if (prefixes.length) params.set('prefixes', prefixes.join(','))
  const key = `${query}|${prefixes.join(',')}|${limit}`
  const cached = cache.get(key)
  if (cached) return cached
  const p = (async () => {
    const res = await fetch(`${API}/search?${params.toString()}`)
    if (!res.ok) throw new Error(`搜索失败 (${res.status})`)
    return res.json()
  })()
  cache.set(key, p)
  return p
}

/**
 * 多关键词搜索并合并去重。
 * Iconify 的 /search 不支持空格分隔的多词查询（会返回空），
 * 因此把每个关键词单独搜一遍再合并，用于「分类浏览 / 默认浏览」。
 */
export async function searchMany(
  keywords: string[],
  prefixes: string[] = [],
  limitPerKeyword = 60,
): Promise<{ icons: string[]; total: number }> {
  const sets = await Promise.all(
    keywords.map((kw) =>
      searchIcons(kw, prefixes, limitPerKeyword)
        .then((r) => r.icons)
        .catch(() => [] as string[]),
    ),
  )
  const icons = Array.from(new Set(sets.flat()))
  return { icons, total: icons.length }
}

/** 取单个图标的原始 SVG 文本，可指定颜色与尺寸 */
export async function fetchSvg(
  icon: string,
  color: string,
  size: number,
): Promise<string> {
  const [prefix, name] = icon.split(':')
  const params = new URLSearchParams({
    color,
    width: String(size),
    height: String(size),
  })
  const res = await fetch(`${API}/${prefix}/${name}.svg?${params.toString()}`)
  if (!res.ok) throw new Error(`SVG 获取失败 (${res.status})`)
  return res.text()
}

/** 列出某个图标集内的全部图标名（用于整库浏览，如品牌 Logo） */
export async function listCollection(prefix: string, limit = 240): Promise<string[]> {
  const res = await fetch(`${API}/collection?prefix=${prefix}`)
  if (!res.ok) throw new Error(`图标集读取失败 (${res.status})`)
  const data = await res.json()
  const names = Object.keys(data.icons || {})
  return names.slice(0, limit).map((n) => `${prefix}:${n}`)
}

/** 把图标名拆成 {prefix, name, setName} */
export function parseIcon(icon: string): {
  prefix: string
  name: string
  setName: string
} {
  const [prefix, name] = icon.split(':')
  return { prefix, name, setName: prefix }
}

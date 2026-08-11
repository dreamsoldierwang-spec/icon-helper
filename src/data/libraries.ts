// 图标库定义：对应原站「选择图标库」的 16 个来源
// prefix 为 Iconify 数据集标识；styles 用于「风格」筛选归类

export type StyleId =
  | 'line'
  | 'filled'
  | 'thin'
  | 'bold'
  | 'rounded'
  | 'sharp'
  | 'mixed'

export interface IconLibrary {
  id: string
  label: string
  prefixes: string[]
  /** 该库主要归属的风格标签 */
  styles: StyleId[]
  /** 开源协议（用于「开源库」页展示） */
  license: string
  /** 官网 */
  home: string
}

export const LIBRARIES: IconLibrary[] = [
  {
    id: 'material-symbols',
    label: 'Material Symbols',
    prefixes: ['material-symbols'],
    styles: ['line', 'filled', 'rounded'],
    license: 'Apache-2.0',
    home: 'https://fonts.google.com/icons',
  },
  {
    id: 'tabler',
    label: 'Tabler Icons',
    prefixes: ['tabler'],
    styles: ['line', 'thin', 'bold'],
    license: 'MIT',
    home: 'https://tabler.io/icons',
  },
  {
    id: 'lucide',
    label: 'Lucide',
    prefixes: ['lucide'],
    styles: ['line', 'thin'],
    license: 'ISC',
    home: 'https://lucide.dev',
  },
  {
    id: 'phosphor',
    label: 'Phosphor',
    prefixes: ['ph'],
    styles: ['line', 'filled', 'mixed'],
    license: 'MIT',
    home: 'https://phosphoricons.com',
  },
  {
    id: 'hugeicons',
    label: 'Hugeicons',
    prefixes: ['hugeicons'],
    styles: ['line', 'filled', 'mixed', 'rounded'],
    license: 'MIT',
    home: 'https://hugeicons.com',
  },
  {
    id: 'mdi',
    label: 'Material Design Icons',
    prefixes: ['mdi'],
    styles: ['filled', 'sharp'],
    license: 'Apache-2.0',
    home: 'https://pictogrammers.com/library/mdi/',
  },
  {
    id: 'carbon',
    label: 'Carbon',
    prefixes: ['carbon'],
    styles: ['line', 'sharp'],
    license: 'Apache-2.0',
    home: 'https://carbondesignsystem.com/guidelines/icons/library/',
  },
  {
    id: 'heroicons',
    label: 'Heroicons',
    prefixes: ['heroicons-outline', 'heroicons-solid'],
    styles: ['line', 'filled', 'thin'],
    license: 'MIT',
    home: 'https://heroicons.com',
  },
  {
    id: 'bootstrap',
    label: 'Bootstrap Icons',
    prefixes: ['bootstrap'],
    styles: ['filled', 'line', 'bold'],
    license: 'MIT',
    home: 'https://icons.getbootstrap.com',
  },
  {
    id: 'simple-icons',
    label: 'Simple Icons',
    prefixes: ['simple-icons'],
    styles: ['filled'],
    license: 'CC0-1.0',
    home: 'https://simpleicons.org',
  },
  {
    id: 'remix',
    label: 'Remix Icon',
    prefixes: ['ri'],
    styles: ['line', 'filled'],
    license: 'Apache-2.0',
    home: 'https://remixicon.com',
  },
  {
    id: 'fluent',
    label: 'Fluent UI System Icons',
    prefixes: ['fluent'],
    styles: ['line', 'filled', 'rounded', 'thin'],
    license: 'MIT',
    home: 'https://fluenticons.co',
  },
  {
    id: 'ant-design',
    label: 'Ant Design Icons',
    prefixes: ['ant-design'],
    styles: ['line', 'filled', 'mixed', 'rounded'],
    license: 'MIT',
    home: 'https://ant.design/components/icon/',
  },
  {
    id: 'iconoir',
    label: 'Iconoir',
    prefixes: ['iconoir'],
    styles: ['line', 'sharp'],
    license: 'MIT',
    home: 'https://iconoir.com',
  },
  {
    id: 'fa6-solid',
    label: 'Font Awesome 6 Solid',
    prefixes: ['fa6-solid'],
    styles: ['filled', 'bold'],
    license: 'CC BY 4.0',
    home: 'https://fontawesome.com',
  },
  {
    id: 'fa6-regular',
    label: 'Font Awesome 6 Regular',
    prefixes: ['fa6-regular'],
    styles: ['line'],
    license: 'CC BY 4.0',
    home: 'https://fontawesome.com',
  },
]

export const LIBRARY_MAP: Record<string, IconLibrary> = Object.fromEntries(
  LIBRARIES.map((l) => [l.id, l]),
)

// 风格筛选：风格 -> 命中的图标库 id
export const STYLE_OPTIONS: { id: StyleId; label: string }[] = [
  { id: 'line', label: '线性' },
  { id: 'filled', label: '面性' },
  { id: 'mixed', label: '线面结合' },
  { id: 'thin', label: '细线' },
  { id: 'bold', label: '粗线' },
  { id: 'rounded', label: '圆角' },
  { id: 'sharp', label: '锐角' },
]

/** 把「选中的图标库 + 风格」解析成实际请求的 Iconify prefix 列表 */
export function resolvePrefixes(
  selectedLibIds: string[],
  style: StyleId | null,
): string[] {
  let libs = LIBRARIES.filter(
    (l) => selectedLibIds.length === 0 || selectedLibIds.includes(l.id),
  )
  if (style) libs = libs.filter((l) => l.styles.includes(style))
  const prefixes = libs.flatMap((l) => l.prefixes)
  return Array.from(new Set(prefixes))
}

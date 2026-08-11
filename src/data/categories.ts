// 分类筛选（对应原站「全部 / 商业办公 / 数据分析 ...」）
// query 为用于 Iconify 搜索的英文关键词（多个词以空格分隔，API 会做相关度排序）

export interface Category {
  id: string
  label: string
  query?: string
  /** 限定只在这些 prefix 中搜索（如品牌 Logo 仅用 simple-icons） */
  prefixes?: string[]
}

export const CATEGORIES: Category[] = [
  { id: 'all', label: '全部' },
  {
    id: 'business',
    label: '商业办公',
    query:
      'business office work briefcase meeting mail phone calendar document clipboard presentation laptop award money coin',
  },
  {
    id: 'data',
    label: '数据分析',
    query:
      'chart graph analytics data statistics report database pie bar trend dashboard monitor',
  },
  {
    id: 'tech',
    label: '科技互联网',
    query:
      'code cpu chip server cloud network wifi internet ai robot bug terminal api web globe rocket atom',
  },
  {
    id: 'people',
    label: '人物团队',
    query: 'user users team group people person friend customer handshake community',
  },
  {
    id: 'process',
    label: '流程箭头',
    query: 'arrow flow process steps direction route path cycle refresh sync loop target',
  },
  {
    id: 'comm',
    label: '沟通协作',
    query:
      'message chat comment mail phone call video share like bell notification speech collaboration',
  },
  {
    id: 'file',
    label: '文件媒体',
    query: 'file document folder image photo video music play camera pdf text note edit media film',
  },
  {
    id: 'security',
    label: '安全状态',
    query:
      'shield lock secure key warning alert check error info success star heart flag eye fingerprint protect',
  },
  {
    id: 'brand',
    label: '品牌 Logo',
    prefixes: ['simple-icons'],
  },
]

export const CATEGORY_MAP: Record<string, Category> = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c]),
)

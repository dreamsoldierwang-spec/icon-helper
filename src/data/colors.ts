// PPT 推荐色（对应原站「PPT 推荐色」面板）
export interface PptColor {
  name: string
  hex: string
}

export const PPT_COLORS: PptColor[] = [
  { name: '石墨黑', hex: '#1F2937' },
  { name: '中国红', hex: '#B54747' },
  { name: '天青蓝', hex: '#3458C7' },
  { name: '浅蓝', hex: '#6FA3DE' },
  { name: '竹绿', hex: '#3F7D55' },
  { name: '金黄', hex: '#B7791F' },
  { name: '暖橙', hex: '#C65D2E' },
  { name: '丁香紫', hex: '#79548F' },
  { name: '高级灰', hex: '#596579' },
  { name: '海蓝', hex: '#234E8A' },
  { name: '松绿', hex: '#147D75' },
  { name: '米白', hex: '#F5F3EE' },
]

export const DEFAULT_COLOR = '#6FA3DE'
export const DEFAULT_SIZE = 40

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// 本地开发 / 预览 / 后续部署到 GitHub Pages 均可使用
export default defineConfig({
  // GitHub Pages 项目页部署需指定 base 路径
  base: '/icon-helper/',
  plugins: [react()],
  server: {
    port: 5173,
    host: true,
  },
  preview: {
    port: 4173,
    host: true,
  },
})

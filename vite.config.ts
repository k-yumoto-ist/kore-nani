import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // 相対パスにすることで、GitHub Pagesのプロジェクト配下でも配信できます。
  base: './',
  plugins: [react()],
})

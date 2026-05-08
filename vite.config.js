import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  server: {
    port: 5173,
    open: true,
    // API 代理配置 - 后续替换为真实后端地址
    proxy: {
      '/api': {
        target: 'http://localhost:3000', // 真实后端地址
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '')
      }
    }
  },
  // 路径别名
  resolve: {
    alias: {
      '@': '/src'
    }
  }
})

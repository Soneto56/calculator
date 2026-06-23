import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
  base: './', // 新增这一行，解决打包后双击html空白、资源路径错误
  plugins: [vue()],
})
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'
import WindiCSS from 'vite-plugin-windicss'
import { fileURLToPath, URL } from 'node:url'



// https://vite.dev/config/
export default defineConfig({
  // css: {
  //   transformer: 'lightningcss',
  //   lightningcss: {
  //     errorRecovery: true, // 跳过未知伪元素/伪类，不中断构建
  //   },
  // },
  resolve: {
    alias: {
      // '@':resolve(__dirname,"./src"),
      '@': fileURLToPath(new URL("./src", import.meta.url))
    }
  },
  server: {
    // open: 'true',
    proxy: {
      '/api': {
        target: 'http://ceshi13.dishait.cn',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '')
      },
    }
  },
  plugins: [
    vue(),
    WindiCSS(),
    AutoImport({
      resolvers: [ElementPlusResolver()],
    }),
    Components({
      resolvers: [ElementPlusResolver()],
    }),
  ],
})

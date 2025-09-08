import { defineConfig } from "vite"
import vue from "@vitejs/plugin-vue"

export default defineConfig({
  plugins: [vue()],
  build: {
    lib: {
      entry: "src/Plugin.vue",   // 插件入口
      name: "Plugin",            // 导出名称
      fileName: "plugin"         // 输出文件名
    },
    rollupOptions: {
      external: ["vue"],         // 避免重复打包 vue
      output: {
        globals: {
          vue: "Vue"
        }
      }
    }
  }
})

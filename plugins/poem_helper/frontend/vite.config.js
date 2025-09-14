import { defineConfig } from "vite"
import vue from "@vitejs/plugin-vue"

export default defineConfig({
  plugins: [vue()],
  build: {
    lib: {
      entry: "src/Plugin.vue",   // 插件入口
      name: "Plugin",            // 插件名
      fileName: "plugin",        // 输出基准名
      formats: ["es",],         // 只打包 ESM 格式
      sourcemap: false
    },
    rollupOptions: {
      // 不要把 vue 打包进去，让宿主应用自己提供 Vue
      external: ["vue"],
      output: {
        globals: {
          // 防止生成 hash 文件名，方便在插件加载时使用固定路径
        entryFileNames: `[name].js`,
        chunkFileNames: `[name].js`,
        assetFileNames: `[name].[ext]`
        }
      }
    }
  }
})

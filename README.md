# 📖 插件开发规范

## 1. 插件目录结构

每个插件是一个独立文件夹，例如 `poem_helper/`：

```
poem_helper/
├── backend/
│   └── plugin.py
├──frontend/
    ├── src/
    │   └── Plugin.vue     # 插件的主组件
    ├── package.json
    ├── vite.config.js
├── plugin_info.json
```

---
## 2. plugin.py 示例
```python
expose_funcs = ["save_poem",] # 这里的函数会通过pywebview暴露给前端调用

def save_poem(data):
    return True
```

## 3. Plugin.vue 示例

```vue
<template>
  <div class="poem-box">
    <h3>诗词助手插件</h3>
    <p>{{ current }}</p>
    <button @click="nextLine">下一句</button>
  </div>
</template>

<script>
export default {
  name: "PoemHelper",
  props: { hostApi: Object },
  data() {
    return {
      index: 0,
      lines: [
        "床前明月光",
        "疑是地上霜",
        "举头望明月",
        "低头思故乡"
      ]
    }
  },
  computed: {
    current() {
      return this.lines[this.index]
    }
  },
  methods: {
    nextLine() {
      this.index = (this.index + 1) % this.lines.length
      this.sendMessage()
    },
    sendMessage() {
      // 触发特定事件，主应用可以监听该事件，按事件类型处理传递的数据
      this.hostApi.onPluginEvent("intert_content", this.current)
    }
  }
}
</script>

<style>
.poem-box {
  border: 2px solid #42b983;
  border-radius: 8px;
  padding: 10px;
  background: #b1afb3;
}

.poem-box h3 {
  color: #2c3e50;
  margin-bottom: 5px;
}
</style>
```

---
## 4. vite.config.js

```js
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
      // 不把 vue 打包进去，让主应用提供 Vue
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
```
## 5. plugin_info.json示例
```json
{
    "name": "诗词写作助手",
    "version": "0.1.0",
    "description": "辅助诗词创作的插件",
    "author": "AsWriter"
        }
```
---

## 6. 前端打包输出

前端vue组件需要打包成js文件后，才能通过import动态加载到主页面。

运行：

```bash
npm install
npm run build
```

生成目录：

```
poem_helper/
└── dist/
    ├── plugin.mjs
    └── style.css
```

---

## 7. 主程序加载

最终一个完整的插件，其目录结构及所包含的文件如下：

```
poem_helper/
├── backend/
│   └── plugin.py
frontend/
    ├── plugin.mjs
    └── style.css
├── plugin_info.json
```

Vue 主程序会在plugin_area.vue中自动加载放入plugins文件夹下的插件。

---
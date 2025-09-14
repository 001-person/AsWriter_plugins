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

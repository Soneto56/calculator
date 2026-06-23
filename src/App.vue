<template>
  <div id="app">
    <Calculator />
  </div>
</template>

<script setup>
import Calculator from './components/Calculator/Calculator.vue'
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  /* Win11 桌面背景色 */
  background-color: #1a1a1a;
  /* 模拟 Win11 默认壁纸的暗色渐变 */
  background-image: 
    radial-gradient(ellipse at 50% 0%, rgba(0, 120, 212, 0.15) 0%, transparent 60%),
    radial-gradient(ellipse at 80% 100%, rgba(0, 100, 180, 0.08) 0%, transparent 50%);
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  font-family: 'Segoe UI Variable', system-ui, -apple-system, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

#app {
  /* 计算器容器居中 */
}

@media (max-width: 400px) {
  body {
    background-color: #1f1f1f;
    background-image: none;
  }
}
</style>
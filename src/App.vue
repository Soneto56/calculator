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
  background-color: #1a1a1a;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  font-family: system-ui, 'Segoe UI Variable', sans-serif;
}

#app {
  /* 计算器容器居中 */
}
</style>
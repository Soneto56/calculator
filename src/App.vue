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
  /* 窗口入场动画 */
  animation: windowIn 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes windowIn {
  from {
    opacity: 0;
    transform: scale(0.92) translateY(10px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

@media (max-width: 400px) {
  body {
    background-color: #1f1f1f;
    background-image: none;
  }
  
  #app {
    animation: mobileSlideUp 0.25s ease-out;
  }
  
  @keyframes mobileSlideUp {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
}
</style>
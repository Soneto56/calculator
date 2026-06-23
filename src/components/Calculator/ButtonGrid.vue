<template>
  <div class="button-grid">
    <!-- 内存按钮行 -->
    <div class="memory-row">
      <button class="btn-memory">MC</button>
      <button class="btn-memory">MR</button>
      <button class="btn-memory">M+</button>
      <button class="btn-memory">M-</button>
      <button class="btn-memory">MS</button>
    </div>
    <!-- 第一行：功能按钮 -->
    <div class="button-row">
      <button class="btn-function">%</button>
      <button class="btn-function">CE</button>
      <button class="btn-function">C</button>
      <button class="btn-function">⌫</button>
    </div>
    <!-- 第二行：科学运算 + 除号 -->
    <div class="button-row">
      <button class="btn-function">¹/x</button>
      <button class="btn-function">x²</button>
      <button class="btn-function">²√x</button>
      <button class="btn-operator">÷</button>
    </div>
    <!-- 第三行：7 8 9 × -->
    <div class="button-row">
      <button class="btn-number">7</button>
      <button class="btn-number">8</button>
      <button class="btn-number">9</button>
      <button class="btn-operator">×</button>
    </div>
    <!-- 第四行：4 5 6 - -->
    <div class="button-row">
      <button class="btn-number">4</button>
      <button class="btn-number">5</button>
      <button class="btn-number">6</button>
      <button class="btn-operator">-</button>
    </div>
    <!-- 第五行：1 2 3 + -->
    <div class="button-row">
      <button class="btn-number">1</button>
      <button class="btn-number">2</button>
      <button class="btn-number">3</button>
      <button class="btn-operator">+</button>
    </div>
    <!-- 第六行：± 0 . = -->
    <div class="button-row">
      <button class="btn-function">±</button>
      <button class="btn-number btn-zero">0</button>
      <button class="btn-number">.</button>
      <button class="btn-equals">=</button>
    </div>
  </div>
</template>

<script setup>
</script>

<style scoped>
.button-grid {
  flex: 1;
  padding: 2px;
  display: flex;
  flex-direction: column;
}

.memory-row {
  display: flex;
  gap: 2px;
  margin-bottom: 2px;
}

.btn-memory {
  flex: 1;
  height: 36px;
  background-color: #1f1f1f;
  border: none;
  border-radius: 4px;
  color: #ffffff;
  font-size: 13px;
  cursor: pointer;
  transition: background-color 0.1s;
}

.btn-memory:hover {
  background-color: #2d2d2d;
}

.btn-memory:active {
  background-color: #252525;
}

.button-row {
  display: flex;
  gap: 2px;
  margin-bottom: 2px;
}

.btn-function {
  flex: 1;
  height: 44px;
  background-color: #2d2d2d;
  border: none;
  border-radius: 4px;
  color: #ffffff;
  font-size: 16px;
  cursor: pointer;
  transition: background-color 0.1s;
}

.btn-function:hover {
  background-color: #3d3d3d;
}

.btn-function:active {
  background-color: #252525;
}

.btn-operator {
  flex: 1;
  height: 44px;
  background-color: #323232;
  border: none;
  border-radius: 4px;
  color: #ffffff;
  font-size: 18px;
  cursor: pointer;
  transition: background-color 0.1s;
}

.btn-operator:hover {
  background-color: #424242;
}

.btn-operator:active {
  background-color: #282828;
}

.btn-number {
  flex: 1;
  height: 44px;
  background-color: #3b3b3b;
  border: none;
  border-radius: 4px;
  color: #ffffff;
  font-size: 18px;
  cursor: pointer;
  transition: background-color 0.1s;
}

.btn-number:hover {
  background-color: #4b4b4b;
}

.btn-number:active {
  background-color: #2b2b2b;
}

.btn-zero {
  flex: 2;
}

.btn-equals {
  flex: 1;
  height: 44px;
  background-color: #4cc2ff;
  border: none;
  border-radius: 4px;
  color: #1a1a1a;
  font-size: 20px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.1s;
}

.btn-equals:hover {
  background-color: #6cd4ff;
}

.btn-equals:active {
  background-color: #3ab0ee;
}
</style>
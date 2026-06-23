<template>
  <div class="button-grid">
    <!-- 内存按钮行 -->
    <div class="memory-row">
      <button class="btn-memory" @click="$emit('memory-clear')">MC</button>
      <button class="btn-memory" @click="$emit('memory-recall')">MR</button>
      <button class="btn-memory" @click="$emit('memory-add')">M+</button>
      <button class="btn-memory" @click="$emit('memory-subtract')">M-</button>
      <button class="btn-memory" @click="$emit('memory-store')">MS</button>
    </div>
    <!-- 第一行：功能按钮 -->
    <div class="button-row">
      <button class="btn-function" @click="$emit('percentage')">%</button>
      <button class="btn-function" @click="$emit('clear-entry')">CE</button>
      <button class="btn-function" @click="$emit('clear')">C</button>
      <button class="btn-function" @click="$emit('backspace')">⌫</button>
    </div>
    <!-- 第二行：科学运算 + 除号 -->
    <div class="button-row">
      <button class="btn-function" @click="$emit('reciprocal')">¹/x</button>
      <button class="btn-function" @click="$emit('square')">x²</button>
      <button class="btn-function" @click="$emit('square-root')">²√x</button>
      <button class="btn-operator" @click="$emit('operator', '÷')">÷</button>
    </div>
    <!-- 第三行 -->
    <div class="button-row">
      <button class="btn-number" @click="$emit('number', '7')">7</button>
      <button class="btn-number" @click="$emit('number', '8')">8</button>
      <button class="btn-number" @click="$emit('number', '9')">9</button>
      <button class="btn-operator" @click="$emit('operator', '×')">×</button>
    </div>
    <!-- 第四行 -->
    <div class="button-row">
      <button class="btn-number" @click="$emit('number', '4')">4</button>
      <button class="btn-number" @click="$emit('number', '5')">5</button>
      <button class="btn-number" @click="$emit('number', '6')">6</button>
      <button class="btn-operator" @click="$emit('operator', '-')">-</button>
    </div>
    <!-- 第五行 -->
    <div class="button-row">
      <button class="btn-number" @click="$emit('number', '1')">1</button>
      <button class="btn-number" @click="$emit('number', '2')">2</button>
      <button class="btn-number" @click="$emit('number', '3')">3</button>
      <button class="btn-operator" @click="$emit('operator', '+')">+</button>
    </div>
    <!-- 第六行 -->
    <div class="button-row">
      <button class="btn-function" @click="$emit('toggle-sign')">±</button>
      <button class="btn-number btn-zero" @click="$emit('number', '0')">0</button>
      <button class="btn-number" @click="$emit('number', '.')">.</button>
      <button class="btn-equals" @click="$emit('calculate')">=</button>
    </div>
  </div>
</template>

<script setup>
defineEmits([
  'number',
  'operator',
  'calculate',
  'clear',
  'clear-entry',
  'backspace',
  'percentage',
  'toggle-sign',
  'reciprocal',
  'square',
  'square-root',
  'memory-store',
  'memory-recall',
  'memory-add',
  'memory-subtract',
  'memory-clear'
])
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
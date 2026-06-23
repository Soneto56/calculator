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
  padding: 4px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.memory-row {
  display: flex;
  gap: 2px;
}

.btn-memory {
  flex: 1;
  height: 32px;
  background-color: #1f1f1f;
  border: none;
  border-radius: 4px;
  color: #9e9e9e;
  font-size: 12px;
  font-weight: 400;
  cursor: pointer;
  transition: all 0.1s ease;
  user-select: none;
}

.btn-memory:hover {
  background-color: #2a2a2a;
  color: #ffffff;
}

.btn-memory:active {
  background-color: #333333;
  transform: scale(0.95);
}

.button-row {
  display: flex;
  gap: 2px;
}

.btn-function {
  flex: 1;
  height: 46px;
  background-color: #2d2d2d;
  border: none;
  border-radius: 4px;
  color: #ffffff;
  font-size: 14px;
  font-weight: 400;
  cursor: pointer;
  transition: all 0.1s ease;
  user-select: none;
  position: relative;
  overflow: hidden;
}

.btn-function:hover {
  background-color: #3a3a3a;
}

.btn-function:active {
  background-color: #404040;
  transform: scale(0.95);
}

.btn-operator {
  flex: 1;
  height: 46px;
  background-color: #323232;
  border: none;
  border-radius: 4px;
  color: #ffffff;
  font-size: 20px;
  font-weight: 300;
  cursor: pointer;
  transition: all 0.1s ease;
  user-select: none;
}

.btn-operator:hover {
  background-color: #3f3f3f;
}

.btn-operator:active {
  background-color: #454545;
  transform: scale(0.95);
}

.btn-number {
  flex: 1;
  height: 46px;
  background-color: #3b3b3b;
  border: none;
  border-radius: 4px;
  color: #ffffff;
  font-size: 18px;
  font-weight: 400;
  cursor: pointer;
  transition: all 0.1s ease;
  user-select: none;
}

.btn-number:hover {
  background-color: #484848;
}

.btn-number:active {
  background-color: #505050;
  transform: scale(0.95);
}

.btn-zero {
  flex: 2;
}

.btn-equals {
  flex: 1;
  height: 46px;
  background-color: #4cc2ff;
  border: none;
  border-radius: 4px;
  color: #1a1a1a;
  font-size: 22px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.1s ease;
  user-select: none;
}

.btn-equals:hover {
  background-color: #70d0ff;
}

.btn-equals:active {
  background-color: #3ab0ee;
  transform: scale(0.95);
}

/* 按钮涟漪效果 */
.btn-number::after,
.btn-function::after,
.btn-operator::after,
.btn-equals::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 0;
  height: 0;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
  transform: translate(-50%, -50%);
  transition: width 0.3s, height 0.3s;
}

.btn-number:active::after,
.btn-function:active::after,
.btn-operator:active::after,
.btn-equals:active::after {
  width: 200px;
  height: 200px;
}

@media (max-width: 400px) {
  .btn-memory {
    height: 28px;
    font-size: 11px;
  }
  
  .btn-function,
  .btn-operator,
  .btn-number,
  .btn-equals {
    height: 42px;
  }
  
  .btn-function {
    font-size: 13px;
  }
  
  .btn-operator {
    font-size: 18px;
  }
  
  .btn-number {
    font-size: 16px;
  }
  
  .btn-equals {
    font-size: 20px;
  }
}
</style>
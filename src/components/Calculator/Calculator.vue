<template>
  <div class="calculator">
    <TitleBar @menu-click="toggleHistory" />
    <Display 
      :expression="expression" 
      :result="currentInput" 
    />
    <ButtonGrid 
      @number="appendNumber"
      @operator="setOperator"
      @calculate="calculate"
      @clear="clearAll"
      @clear-entry="clearEntry"
      @backspace="backspace"
      @percentage="percentage"
      @toggle-sign="toggleSign"
      @reciprocal="reciprocal"
      @square="square"
      @square-root="squareRoot"
      @memory-store="memoryStore"
      @memory-recall="memoryRecall"
      @memory-add="memoryAdd"
      @memory-subtract="memorySubtract"
      @memory-clear="memoryClear"
    />
    <HistoryPanel 
      :history="history"
      :show="showHistory"
      @select="selectHistory"
      @clear="clearHistory"
      @close="showHistory = false"
    />
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue'
import TitleBar from './TitleBar.vue'
import Display from './Display.vue'
import ButtonGrid from './ButtonGrid.vue'
import HistoryPanel from './HistoryPanel.vue'

// 计算器状态
const currentInput = ref('0')
const previousInput = ref('')
const operator = ref(null)
const expression = ref('')
const shouldResetInput = ref(false)

// 内存
const memory = ref(0)
const hasMemory = ref(false)

// 历史记录 - 从 localStorage 读取
const STORAGE_KEY = 'win11-calc-history'
const savedHistory = localStorage.getItem(STORAGE_KEY)
const history = ref(savedHistory ? JSON.parse(savedHistory) : [])
const showHistory = ref(false)

// 监听历史记录变化，自动保存
watch(history, (newVal) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(newVal))
}, { deep: true })

// 切换历史面板
function toggleHistory() {
  showHistory.value = !showHistory.value
}

// 数字输入
function appendNumber(num) {
  if (shouldResetInput.value) {
    currentInput.value = ''
    shouldResetInput.value = false
  }
  if (currentInput.value === '0' && num !== '.') {
    currentInput.value = num
  } else if (currentInput.value.length < 16) {
    if (num === '.' && currentInput.value.includes('.')) return
    currentInput.value += num
  }
  updateExpression()
}

// 运算符
function setOperator(op) {
  if (operator.value && !shouldResetInput.value) {
    calculate()
  }
  previousInput.value = currentInput.value
  operator.value = op
  shouldResetInput.value = true
  updateExpression()
}

// 计算
function calculate() {
  if (!operator.value || !previousInput.value) return
  
  const prev = parseFloat(previousInput.value)
  const curr = parseFloat(currentInput.value)
  let result

  switch (operator.value) {
    case '+':
      result = prev + curr
      break
    case '-':
      result = prev - curr
      break
    case '×':
      result = prev * curr
      break
    case '÷':
      result = curr === 0 ? NaN : prev / curr
      break
    default:
      return
  }

  const expressionStr = `${previousInput.value} ${operator.value} ${currentInput.value} =`
  
  if (isNaN(result) || !isFinite(result)) {
    currentInput.value = '未定义'
  } else {
    currentInput.value = formatResult(result)
    history.value.unshift({
      expression: expressionStr,
      result: currentInput.value
    })
    if (history.value.length > 50) {
      history.value.pop()
    }
  }

  previousInput.value = ''
  operator.value = null
  expression.value = ''
  shouldResetInput.value = true
}

function formatResult(num) {
  const str = num.toString()
  if (str.length > 15) {
    return num.toPrecision(12)
  }
  return str
}

// 清除
function clearAll() {
  currentInput.value = '0'
  previousInput.value = ''
  operator.value = null
  expression.value = ''
  shouldResetInput.value = false
}

function clearEntry() {
  if (currentInput.value === '0') {
    clearAll()
  } else {
    currentInput.value = '0'
  }
}

function backspace() {
  if (shouldResetInput.value) return
  if (currentInput.value.length > 1) {
    currentInput.value = currentInput.value.slice(0, -1)
  } else {
    currentInput.value = '0'
  }
}

// 百分比
function percentage() {
  const num = parseFloat(currentInput.value)
  if (!isNaN(num)) {
    currentInput.value = formatResult(num / 100)
  }
}

// 正负号
function toggleSign() {
  if (currentInput.value === '0') return
  if (currentInput.value.startsWith('-')) {
    currentInput.value = currentInput.value.slice(1)
  } else {
    currentInput.value = '-' + currentInput.value
  }
}

// 科学运算
function reciprocal() {
  const num = parseFloat(currentInput.value)
  if (num === 0) {
    currentInput.value = '未定义'
  } else if (!isNaN(num)) {
    currentInput.value = formatResult(1 / num)
  }
}

function square() {
  const num = parseFloat(currentInput.value)
  if (!isNaN(num)) {
    currentInput.value = formatResult(num * num)
  }
}

function squareRoot() {
  const num = parseFloat(currentInput.value)
  if (num < 0) {
    currentInput.value = '无效输入'
  } else if (!isNaN(num)) {
    currentInput.value = formatResult(Math.sqrt(num))
  }
}

// 内存操作
function memoryStore() {
  memory.value = parseFloat(currentInput.value) || 0
  hasMemory.value = true
}

function memoryRecall() {
  if (hasMemory.value) {
    currentInput.value = formatResult(memory.value)
    shouldResetInput.value = true
  }
}

function memoryAdd() {
  memory.value += parseFloat(currentInput.value) || 0
  hasMemory.value = true
}

function memorySubtract() {
  memory.value -= parseFloat(currentInput.value) || 0
  hasMemory.value = true
}

function memoryClear() {
  memory.value = 0
  hasMemory.value = false
}

// 历史记录
function selectHistory(item) {
  currentInput.value = item.result
  expression.value = item.expression
  shouldResetInput.value = true
  showHistory.value = false
}

function clearHistory() {
  history.value = []
  localStorage.removeItem(STORAGE_KEY)
}

function updateExpression() {
  if (operator.value) {
    expression.value = `${previousInput.value} ${operator.value}`
  } else {
    expression.value = ''
  }
}
// 键盘事件处理
function handleKeydown(e) {
  // 数字键
  if (e.key >= '0' && e.key <= '9') {
    e.preventDefault()
    appendNumber(e.key)
    return
  }
  
  // 小数点
  if (e.key === '.') {
    e.preventDefault()
    appendNumber('.')
    return
  }
  
  // 运算符
  const operatorMap = {
    '+': '+',
    '-': '-',
    '*': '×',
    '/': '÷',
  }
  if (operatorMap[e.key]) {
    e.preventDefault()
    setOperator(operatorMap[e.key])
    return
  }
  
  // 等号
  if (e.key === 'Enter' || e.key === '=') {
    e.preventDefault()
    calculate()
    return
  }
  
  // 退格
  if (e.key === 'Backspace') {
    e.preventDefault()
    backspace()
    return
  }
  
  // Escape 清除
  if (e.key === 'Escape') {
    e.preventDefault()
    clearAll()
    return
  }
  
  // 百分比
  if (e.key === '%') {
    e.preventDefault()
    percentage()
    return
  }
  
  // Ctrl+H 切换历史面板
  if (e.ctrlKey && e.key === 'h') {
    e.preventDefault()
    toggleHistory()
    return
  }
  
  // Ctrl+M = MS 存储
  if (e.ctrlKey && e.key === 'm') {
    e.preventDefault()
    memoryStore()
    return
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<style scoped>
.calculator {
  width: 340px;
  min-height: 560px;
  background-color: #1f1f1f;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  position: relative;
  /* Win11 窗口阴影 */
  box-shadow: 
    0 2px 8px rgba(0, 0, 0, 0.3),
    0 8px 24px rgba(0, 0, 0, 0.2),
    0 16px 48px rgba(0, 0, 0, 0.15);
  /* 模拟 Mica 材质背景 */
  backdrop-filter: blur(2px);
  -webkit-backdrop-filter: blur(2px);
}

/* 窗口顶部微妙的渐变高光 */
.calculator::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(255, 255, 255, 0.1) 20%,
    rgba(255, 255, 255, 0.15) 50%,
    rgba(255, 255, 255, 0.1) 80%,
    transparent 100%
  );
  z-index: 10;
  pointer-events: none;
}

/* 窗口底部微妙的边框高光 */
.calculator::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 1px;
  right: 1px;
  height: 1px;
  background: rgba(255, 255, 255, 0.03);
  z-index: 10;
  pointer-events: none;
}

@media (max-width: 400px) {
  .calculator {
    width: 100%;
    min-height: 100vh;
    border-radius: 0;
    border: none;
    box-shadow: none;
  }
  
  .calculator::before,
  .calculator::after {
    display: none;
  }
}
</style>
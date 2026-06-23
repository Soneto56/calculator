<template>
  <div class="display">
    <div class="expression" :class="{ 'has-content': expression }">{{ expression || '&nbsp;' }}</div>
    <div class="result" :class="{ 'small': result.length > 10, 'tiny': result.length > 14 }">{{ result }}</div>
  </div>
</template>

<script setup>
defineProps({
  expression: {
    type: String,
    default: ''
  },
  result: {
    type: String,
    default: '0'
  }
})
</script>

<style scoped>
.display {
  padding: 20px 24px;
  text-align: right;
  min-height: 100px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  background-color: #1a1a1a;
  margin: 4px 4px 0 4px;
  border-radius: 8px;
}

.expression {
  font-size: 13px;
  color: #8a8a8a;
  min-height: 20px;
  line-height: 20px;
  word-break: break-all;
  transition: color 0.2s;
  font-weight: 300;
}

.expression.has-content {
  color: #b0b0b0;
}

.result {
  font-size: 42px;
  font-weight: 300;
  color: #ffffff;
  word-break: break-all;
  line-height: 1.2;
  margin-top: 4px;
  transition: font-size 0.15s ease;
}

.result.small {
  font-size: 32px;
}

.result.tiny {
  font-size: 24px;
}

@media (max-width: 400px) {
  .display {
    padding: 16px;
    min-height: 80px;
  }
  .result {
    font-size: 36px;
  }
  .result.small {
    font-size: 28px;
  }
  .result.tiny {
    font-size: 20px;
  }
}
</style>
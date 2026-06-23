<template>
  <div class="display">
    <div class="expression">{{ expression }}</div>
    <div class="result">{{ result }}</div>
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
  padding: 16px 20px;
  text-align: right;
  min-height: 90px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
}

.expression {
  font-size: 12px;
  color: #9e9e9e;
  min-height: 20px;
  word-break: break-all;
}

.result {
  font-size: 36px;
  font-weight: 300;
  color: #ffffff;
  word-break: break-all;
}
</style>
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
    <!-- 其他按钮将在后续添加 -->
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
</style>
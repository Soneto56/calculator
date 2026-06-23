<template>
  <div class="title-bar">
    <button class="menu-btn" title="历史记录" @click="$emit('menu-click')">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <rect y="2" width="16" height="1.5" rx="0.75" fill="currentColor"/>
        <rect y="7" width="16" height="1.5" rx="0.75" fill="currentColor"/>
        <rect y="12" width="16" height="1.5" rx="0.75" fill="currentColor"/>
      </svg>
    </button>
    <span class="title-text">标准</span>
    <div class="window-controls">
      <button class="control-btn minimize" title="最小化">
        <svg width="10" height="10" viewBox="0 0 10 10">
          <rect y="4" width="10" height="1" fill="currentColor"/>
        </svg>
      </button>
      <button class="control-btn maximize" title="最大化">
        <svg width="10" height="10" viewBox="0 0 10 10">
          <rect x="0.5" y="0.5" width="9" height="9" stroke="currentColor" stroke-width="1" fill="none"/>
        </svg>
      </button>
      <button class="control-btn close" title="关闭">
        <svg width="10" height="10" viewBox="0 0 10 10">
          <line x1="1" y1="1" x2="9" y2="9" stroke="currentColor" stroke-width="1.2"/>
          <line x1="9" y1="1" x2="1" y2="9" stroke="currentColor" stroke-width="1.2"/>
        </svg>
      </button>
    </div>
  </div>
</template>

<script setup>
defineEmits(['menu-click'])
</script>

<style scoped>
.title-bar {
  display: flex;
  align-items: center;
  height: 40px;
  padding: 0 4px;
  flex-shrink: 0;
}

.menu-btn {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: none;
  color: #ffffff;
  border-radius: 6px;
  cursor: pointer;
}

.menu-btn:hover {
  background-color: #383838;
}

.title-text {
  flex: 1;
  text-align: center;
  font-size: 14px;
  color: #ffffff;
  user-select: none;
}

.window-controls {
  display: flex;
  gap: 2px;
}

.control-btn {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: none;
  color: #ffffff;
  border-radius: 6px;
  cursor: pointer;
}

.control-btn:hover {
  background-color: #383838;
}

.control-btn.close:hover {
  background-color: #c42b1c;
  color: #ffffff;
}
</style>
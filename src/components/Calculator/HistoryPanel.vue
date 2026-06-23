<template>
  <div class="history-panel" v-if="show">
    <div class="history-header">
      <span>历史记录</span>
      <button class="close-btn" @click="$emit('close')">✕</button>
    </div>
    <ul class="history-list" v-if="history.length > 0">
      <li 
        v-for="(item, index) in history" 
        :key="index"
        @click="$emit('select', item)"
        class="history-item"
      >
        <div class="history-expression">{{ item.expression }}</div>
        <div class="history-result">{{ item.result }}</div>
      </li>
    </ul>
    <div class="history-empty" v-else>
      暂无历史记录
    </div>
    <button 
      class="clear-history-btn" 
      v-if="history.length > 0"
      @click="$emit('clear')"
    >
      清除历史
    </button>
  </div>
</template>

<script setup>
defineProps({
  history: {
    type: Array,
    default: () => []
  },
  show: {
    type: Boolean,
    default: false
  }
})

defineEmits(['select', 'clear', 'close'])
</script>

<style scoped>
.history-panel {
  position: absolute;
  right: -292px;
  top: 0;
  width: 280px;
  height: 100%;
  background-color: #1f1f1f;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  z-index: 20;
  box-shadow: 
    0 4px 16px rgba(0, 0, 0, 0.4),
    0 8px 32px rgba(0, 0, 0, 0.3);
  /* 滑入动画 */
  animation: slideInRight 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes slideInRight {
  from {
    opacity: 0;
    transform: translateX(-16px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

/* 历史记录项入场动画 */
.history-item {
  padding: 12px 16px;
  border-bottom: 1px solid #2d2d2d;
  cursor: pointer;
  animation: fadeInUp 0.2s ease-out;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* 其余样式保持不变 */
.history-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  border-bottom: 1px solid #383838;
  color: #ffffff;
  font-size: 14px;
  flex-shrink: 0;
}

.close-btn {
  background: none;
  border: none;
  color: #9e9e9e;
  cursor: pointer;
  font-size: 14px;
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  transition: all 0.15s;
}

.close-btn:hover {
  color: #ffffff;
  background-color: #383838;
}

.history-list {
  flex: 1;
  list-style: none;
  overflow-y: auto;
  padding: 0;
  margin: 0;
}

.history-list::-webkit-scrollbar {
  width: 4px;
}

.history-list::-webkit-scrollbar-track {
  background: transparent;
}

.history-list::-webkit-scrollbar-thumb {
  background: #3b3b3b;
  border-radius: 2px;
}

.history-list::-webkit-scrollbar-thumb:hover {
  background: #4b4b4b;
}

.history-item:hover {
  background-color: #2d2d2d;
}

.history-expression {
  font-size: 12px;
  color: #9e9e9e;
  margin-bottom: 4px;
}

.history-result {
  font-size: 20px;
  color: #ffffff;
  text-align: right;
  font-weight: 300;
}

.history-empty {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #7a7a7a;
  font-size: 13px;
}

.clear-history-btn {
  margin: 8px 16px;
  padding: 8px;
  background: none;
  border: 1px solid #383838;
  border-radius: 4px;
  color: #9e9e9e;
  font-size: 13px;
  cursor: pointer;
  flex-shrink: 0;
  transition: all 0.15s;
}

.clear-history-btn:hover {
  color: #ffffff;
  border-color: #555;
  background-color: rgba(255, 255, 255, 0.03);
}

@media (max-width: 600px) {
  .history-panel {
    right: 0;
    width: 100%;
    border-radius: 8px 8px 0 0;
    height: 80%;
    top: auto;
    bottom: 0;
    animation: slideUp 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  }
  
  @keyframes slideUp {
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
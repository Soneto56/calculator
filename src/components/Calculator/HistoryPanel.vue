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
  background-color: #202020;
  border-radius: 12px;
  border: 1px solid #383838;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.history-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  border-bottom: 1px solid #383838;
  color: #ffffff;
  font-size: 14px;
}

.close-btn {
  background: none;
  border: none;
  color: #9e9e9e;
  cursor: pointer;
  font-size: 14px;
}

.close-btn:hover {
  color: #ffffff;
}

.history-list {
  flex: 1;
  list-style: none;
  overflow-y: auto;
  padding: 0;
  margin: 0;
}

.history-item {
  padding: 12px 16px;
  border-bottom: 1px solid #2d2d2d;
  cursor: pointer;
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
  color: #9e9e9e;
  font-size: 14px;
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
}

.clear-history-btn:hover {
  color: #ffffff;
  border-color: #555;
}
</style>
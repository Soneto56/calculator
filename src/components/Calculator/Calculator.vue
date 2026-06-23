<template>
  <div class="calculator">
    <TitleBar />
    <Display />
    <ButtonGrid />
    <HistoryPanel />
  </div>
</template>

<script setup>
import TitleBar from './TitleBar.vue'
import Display from './Display.vue'
import ButtonGrid from './ButtonGrid.vue'
import HistoryPanel from './HistoryPanel.vue'
</script>

<style scoped>
.calculator {
  width: 320px;
  min-height: 500px;
  background-color: #202020;
  border-radius: 12px;
  border: 1px solid #383838;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
}
</style>
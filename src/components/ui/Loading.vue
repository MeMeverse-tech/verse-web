<template>
  <div class="loading-indicator">
    <div class="loading-spinner"></div>
    <span>Loading....</span>
  </div>
</template>

<script setup lang="ts">
// 这个组件目前不需要任何脚本逻辑
</script>

<style scoped lang="scss">
.loading-indicator {
  color: rgba(255, 255, 255, 0.4);
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 200px;
}

.loading-spinner {
  width: 16px;
  height: 16px;
  border: 3px solid #f3f3f3;
  border-top: 3px solid rgba(253, 201, 26, 1);
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 8px;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
</style>

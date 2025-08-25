<template>
  <div>
    <nav class="flex gap-4">
      <router-link to="/">首页</router-link>
      <router-link to="/products">产品</router-link>
      <router-link to="/about">关于</router-link>
    </nav>
    <appkit-button balance="hidden" label="Connect" />
  </div>
</template>

<script setup lang="ts">
// 目前不需要脚本逻辑，但保留 setup 以备将来扩展
</script>

<style scoped>
/* 您可以在这里为 header 添加特定的样式 */
header {
  padding: 1rem;
  border-bottom: 1px solid #e2e8f0;
}
</style>

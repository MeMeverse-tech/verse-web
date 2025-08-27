<template>
  <div>
    <nav class="flex gap-4">
      <router-link to="/">Home</router-link>
      <router-link to="/meme-create">Create</router-link>
      <router-link to="/voting">Voting</router-link>
      <router-link to="/launch">Launch</router-link>
      <router-link to="/dashboard">Dashboard</router-link>
    </nav>
    <appkit-button label="Connect" />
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

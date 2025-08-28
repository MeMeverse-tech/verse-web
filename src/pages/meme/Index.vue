<template>
  <div>
    <h2>Meme Section</h2>
    <router-link to="/meme/create">Create Meme</router-link>
    <router-link to="/meme/detail/1">Meme Detail</router-link>
    <router-view />
  </div>
</template>

<script setup lang="ts">
// 这个组件可以包含/meme/下所有页面的通用布局和逻辑
</script>

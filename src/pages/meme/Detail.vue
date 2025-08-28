<template>
  <div>
    <h1>Meme 详情</h1>
    <p v-if="id">Meme ID: {{ id }}</p>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  id: number
}>()
</script>

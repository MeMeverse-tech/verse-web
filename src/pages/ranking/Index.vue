<script setup lang="ts">
import { client } from '@/utils/client'
import { onMounted, onUnmounted } from 'vue'

const { request, unmount } = client.bindComponent()
onMounted(async () => {
  const result = await request({
    url: '/meme/weekly/rank',
  })
  console.log('result', result)
})

onUnmounted(() => {
  unmount()
})
</script>

<template>
  <h1>Ranking</h1>
</template>

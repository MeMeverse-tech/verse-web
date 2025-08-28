<template>
  <div>
    <h1>Meme 详情</h1>
    <p v-if="id">Meme ID: {{ id }}</p>
  </div>
</template>

<script setup lang="ts">
import { useHead } from '@unhead/vue'

defineProps<{
  id: number
}>()

useHead({
  title: 'Meme 详情',
  meta: [
    {
      name: 'description',
      content: 'Meme 详情',
    },
  ],
})
</script>

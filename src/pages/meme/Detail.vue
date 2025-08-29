<template>
  <div>
    <h1>Meme 详情</h1>
    <p v-if="id">Meme ID: {{ id }}</p>
  </div>
  <vote-history></vote-history>
  <heat-history></heat-history>
</template>

<script setup lang="ts">
import VoteHistory from './views/VoteHistory.vue'
import HeatHistory from './views/HeatHistory.vue'

defineProps<{
  id: number
}>()
</script>

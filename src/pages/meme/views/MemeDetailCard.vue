<template>
  <h2 class="text-white">{{ meme?.memeDesc }}</h2>
  <p class="text-white">{{ meme?.createTime }}</p>
</template>
<script setup lang="ts">
import type { MemeDetail } from '@/const/model/meme'
defineProps<{
  meme?: MemeDetail
}>()
</script>

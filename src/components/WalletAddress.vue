<template>
  <div v-if="current?.user">
    {{ truncateInMiddle(current?.user?.address, 4) }}
  </div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useSessionStore } from '@/stores/session'
import { truncateInMiddle } from '@/utils/string'

const loginStore = useSessionStore()
const { current } = storeToRefs(loginStore)
</script>

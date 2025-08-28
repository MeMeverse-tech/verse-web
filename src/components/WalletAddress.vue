<template>
  <div v-if="isAuthenticated && user">
    {{ truncateInMiddle(user.address, 4) }}
  </div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useLoginStore } from '@/stores/login'
import { truncateInMiddle } from '@/utils/string'

const loginStore = useLoginStore()
const { isAuthenticated, user } = storeToRefs(loginStore)
</script>

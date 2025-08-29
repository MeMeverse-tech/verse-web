<template>
  <div>
    <nav class="flex gap-4">
      <router-link to="/">Home</router-link>
      <router-link :to="{ name: 'MemeCreate' }">Create</router-link>
      <router-link to="/voting">Voting</router-link>
      <router-link to="/launch">Launch</router-link>
      <router-link to="/dashboard">Dashboard</router-link>
    </nav>
    <wallet-address v-if="current?.user" />
  </div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useSessionStore } from '@/stores/session'
import WalletAddress from './WalletAddress.vue'

const loginStore = useSessionStore()
const { current } = storeToRefs(loginStore)
</script>

<style scoped>
/* 您可以在这里为 header 添加特定的样式 */
header {
  padding: 1rem;
  border-bottom: 1px solid #e2e8f0;
}
</style>

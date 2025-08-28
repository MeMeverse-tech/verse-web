<template>
  <div>
    <nav class="flex gap-4">
      <router-link to="/">Home</router-link>
      <router-link :to="{ name: 'MemeCreate' }">Create</router-link>
      <router-link to="/voting">Voting</router-link>
      <router-link to="/launch">Launch</router-link>
      <router-link to="/dashboard">Dashboard</router-link>
    </nav>
    <appkit-button v-if="!isAuthenticated" label="Connect" />
    <wallet-address v-else />
  </div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useLoginStore } from '@/stores/login'
import WalletAddress from './WalletAddress.vue'

const loginStore = useLoginStore()
const { isAuthenticated } = storeToRefs(loginStore)
</script>

<style scoped>
/* 您可以在这里为 header 添加特定的样式 */
header {
  padding: 1rem;
  border-bottom: 1px solid #e2e8f0;
}
</style>

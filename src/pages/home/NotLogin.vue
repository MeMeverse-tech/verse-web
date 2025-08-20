<template>
  <div class="page-container">您没有登录，请先登录</div>
  <div class="flex gap-4">
    <button @click="loginStore.login('metamask')">MetaMask</button>
    <button @click="loginStore.login('okx')">OKX</button>
    <button @click="loginStore.login('walletConnect')">walletConnect</button>
  </div>
</template>

<script setup lang="ts">
import { useLoginStore } from '@/stores/login'
const loginStore = useLoginStore()
</script>

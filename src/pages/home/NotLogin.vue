<template>
  <div class="page-container">您没有登录，请先登录</div>
  <div class="flex gap-4">
    <button @click="walletStore.connect('metamask')">MetaMask</button>
    <button @click="walletStore.connect('okx')">OKX</button>
    <button @click="walletStore.connect('walletConnect')">walletConnect</button>
  </div>
</template>

<script setup lang="ts">
import { useWalletStore } from '@/stores/wallet'
const walletStore = useWalletStore()
</script>
